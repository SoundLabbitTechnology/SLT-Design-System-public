import profile from '../../dist/slides-profile.json' with {type:'json'};
import {composeBody,type TableScene} from './compositions';
import {resolveLayout,type ModernSlide} from './catalog';
import {roundedParts} from './shape-parts';
type Element={objectId:string;image?:unknown;table?:unknown};
type Page={objectId:string;pageElements:Element[]};
type Request=Record<string,unknown>;
const rgb=(hex:string)=>({red:parseInt(hex.slice(1,3),16)/255,green:parseInt(hex.slice(3,5),16)/255,blue:parseInt(hex.slice(5,7),16)/255});
/** Updates body objects only. Existing headers, logos and native table IDs are retained. */
export function createGoogleBodyRequests(slides:ModernSlide[],pages:Page[],prefix='quality'):Request[]{
 if(slides.length!==pages.length)throw new Error('ページ数が一致しません');
 const requests:Request[]=[];let count=0;
 const id=()=>`${prefix}_${++count}`;
 const shape=(page:string,x:number,y:number,w:number,h:number,fill:string,type='RECTANGLE',border?:string)=>{
  const objectId=id();requests.push({createShape:{objectId,shapeType:type,elementProperties:{pageObjectId:page,size:{width:{magnitude:w/2,unit:'PT'},height:{magnitude:h/2,unit:'PT'}},transform:{scaleX:1,scaleY:1,translateX:x/2,translateY:y/2,unit:'PT'}}}},
  {updateShapeProperties:{objectId,shapeProperties:{shapeBackgroundFill:{solidFill:{color:{rgbColor:rgb(fill)}}},outline:border?{outlineFill:{solidFill:{color:{rgbColor:rgb(border)}}},weight:{magnitude:.5,unit:'PT'},dashStyle:'SOLID'}:{propertyState:'NOT_RENDERED'}},fields:'shapeBackgroundFill,outline'}});return objectId;
 };
 slides.forEach((slide,index)=>{
  resolveLayout(slide);
  const page=pages[index],body=composeBody(slide,profile);
  const existingTable=page.pageElements.find(e=>e.table);
  for(const e of page.pageElements){if(e.image||e.table)continue;const n=Number(e.objectId.split('_i')[1]);if(e.objectId.startsWith('rev2_')||e.objectId.startsWith('quality_')||(Number.isFinite(n)&&n>=14))requests.push({deleteObject:{objectId:e.objectId}});}
  for(const node of body.nodes){
   if(node.kind==='rect'){
    const parts=roundedParts(node).map(part=>shape(page.objectId,part.x,part.y,part.w,part.h,node.fill!,part.ellipse?'ELLIPSE':'RECTANGLE',node.border));
    if(parts.length>1)requests.push({groupObjects:{groupObjectId:id(),childrenObjectIds:parts}});
   }else if(node.kind==='text'){
    const objectId=id();requests.push({createShape:{objectId,shapeType:'TEXT_BOX',elementProperties:{pageObjectId:page.objectId,size:{width:{magnitude:node.w/2,unit:'PT'},height:{magnitude:node.h/2,unit:'PT'}},transform:{scaleX:1,scaleY:1,translateX:node.x/2,translateY:node.y/2,unit:'PT'}}}},
     {updateShapeProperties:{objectId,shapeProperties:{shapeBackgroundFill:{propertyState:'NOT_RENDERED'},outline:{propertyState:'NOT_RENDERED'},contentAlignment:'TOP'},fields:'shapeBackgroundFill,outline,contentAlignment'}},
     {insertText:{objectId,text:node.text??'',insertionIndex:0}},
     {updateTextStyle:{objectId,textRange:{type:'ALL'},style:{fontFamily:node.font,fontSize:{magnitude:node.size!/2,unit:'PT'},bold:node.bold??false,foregroundColor:{opaqueColor:{rgbColor:rgb(node.color!)}}},fields:'fontFamily,fontSize,bold,foregroundColor'}},
     {updateParagraphStyle:{objectId,textRange:{type:'ALL'},style:{alignment:node.align==='center'?'CENTER':node.align==='right'?'END':'START',lineSpacing:(node.lineHeight??1.5)*100,spaceAbove:{magnitude:0,unit:'PT'},spaceBelow:{magnitude:0,unit:'PT'}},fields:'alignment,lineSpacing,spaceAbove,spaceBelow'}});
   }
  }
  for(const table of body.tables){
   const objectId=existingTable?.objectId??id();
   if(!existingTable)requests.push({createTable:{objectId,rows:table.rows.length,columns:table.columns.length,elementProperties:{pageObjectId:page.objectId,size:{width:{magnitude:table.w/2,unit:'PT'},height:{magnitude:1,unit:'PT'}},transform:{scaleX:1,scaleY:1,translateX:table.x/2,translateY:table.y/2,unit:'PT'}}}});
   else requests.push({updatePageElementTransform:{objectId,applyMode:'ABSOLUTE',transform:{scaleX:1,scaleY:1,translateX:table.x/2,translateY:table.y/2,unit:'PT'}}});
   requests.push(...styleGoogleTable(objectId,table,!existingTable));
  }
 });return requests;
}
export function styleGoogleTable(objectId:string,t:TableScene,insert=false):Request[]{
 const c=profile.color,requests:Request[]=[];
 t.columns.forEach((w,i)=>requests.push({updateTableColumnProperties:{objectId,columnIndices:[i],tableColumnProperties:{columnWidth:{magnitude:w/2,unit:'PT'}},fields:'columnWidth'}}));
 t.heights.forEach((h,i)=>requests.push({updateTableRowProperties:{objectId,rowIndices:[i],tableRowProperties:{minRowHeight:{magnitude:h/2,unit:'PT'}},fields:'minRowHeight'}}));
 t.rows.forEach((row,ri)=>row.forEach((value,ci)=>{
  const cellLocation={rowIndex:ri,columnIndex:ci},range={location:cellLocation,rowSpan:1,columnSpan:1};
  if(insert)requests.push({insertText:{objectId,cellLocation,text:value,insertionIndex:0}});
  requests.push({updateTableCellProperties:{objectId,tableRange:range,tableCellProperties:{tableCellBackgroundFill:{solidFill:{color:{rgbColor:rgb(ri===0?c['navy-2']:ci===0?c['table-label-surface']:c['table-surface'])}}},contentAlignment:'MIDDLE'},fields:'tableCellBackgroundFill,contentAlignment'}},
   {updateTextStyle:{objectId,cellLocation,textRange:{type:'ALL'},style:{fontFamily:profile.font.jp,fontSize:{magnitude:ri===0?15:14,unit:'PT'},bold:ri===0||ci===0||ci===t.emphasis,foregroundColor:{opaqueColor:{rgbColor:rgb(ri===0?c.ink:ci===t.emphasis?c.accent:ci===0?c['ink-paper-2']:c['ink-paper'])}}},fields:'fontFamily,fontSize,bold,foregroundColor'}},
   {updateParagraphStyle:{objectId,cellLocation,textRange:{type:'ALL'},style:{alignment:'START',lineSpacing:150,spaceAbove:{magnitude:0,unit:'PT'},spaceBelow:{magnitude:0,unit:'PT'},indentStart:{magnitude:10,unit:'PT'},indentEnd:{magnitude:10,unit:'PT'}},fields:'alignment,lineSpacing,spaceAbove,spaceBelow,indentStart,indentEnd'}});
 }));
 requests.push({updateTableBorderProperties:{objectId,borderPosition:'ALL',tableBorderProperties:{tableBorderFill:{solidFill:{color:{rgbColor:rgb(c['table-rule'])},alpha:1}}},fields:'tableBorderFill'}},
 {updateTableBorderProperties:{objectId,borderPosition:'ALL',tableBorderProperties:{tableBorderFill:{solidFill:{color:{rgbColor:rgb(c['table-rule'])}}},weight:{magnitude:.75,unit:'PT'},dashStyle:'SOLID'},fields:'tableBorderFill,weight,dashStyle'}});
 return requests;
}
