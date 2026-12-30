import pptxgen from 'pptxgenjs';
import {roundedParts} from './shape-parts';
import { compileDeck, PROFILE } from './scene';
import type { ModernDeck } from './catalog';
/** 1920 logical pixels correspond to 960 points / 13⅓ inches. */
export const logicalPxToPt=(px:number)=>px/2;
const inch=(px:number)=>px/144;
const color=(value:string)=>value.replace(/^#/,'');
export function createPresentation(deck:ModernDeck,assets:Record<string,string>={}):pptxgen {
  const pptx=new pptxgen();
  pptx.defineLayout({name:'SLT_1920',width:40/3,height:7.5});pptx.layout='SLT_1920';
  pptx.author='Sound Labbit Technology';pptx.subject=deck.sample?'SAMPLE / 初回レビュー用':'SLT Slides';pptx.title=deck.title;
  pptx.theme={headFontFace:PROFILE.font.jp,bodyFontFace:PROFILE.font.jp};
  compileDeck(deck,assets).forEach((scene,i)=>{
    const s=pptx.addSlide();s.background={color:color(scene.background)};
    const table=deck.slides[i].table;const top=deck.slides[i].lead?380:282;
    scene.nodes.forEach(n=>{
      if(table && !scene.tables?.length && n.y>=top && n.y<892)return;
      const box={x:inch(n.x),y:inch(n.y),w:inch(n.w),h:inch(n.h)};
      if(n.kind==='rect')roundedParts(n).forEach(part=>s.addShape(part.ellipse?pptx.ShapeType.ellipse:pptx.ShapeType.rect,{x:inch(part.x),y:inch(part.y),w:inch(part.w),h:inch(part.h),fill:{color:color(n.fill!)},line:{color:color(n.fill!),width:0}}));
      else if(n.kind==='image')s.addImage({...box,...(n.src?.startsWith('data:')?{data:n.src}:{path:n.src})});
      else s.addText(n.text??'',{...box,fontFace:n.font,fontSize:logicalPxToPt(n.size!),color:color(n.color!),bold:n.bold,align:n.align??'left',valign:'top',margin:0,breakLine:false,paraSpaceAfter:0,lineSpacingMultiple:n.lineHeight??1.12,transparency:0});
    });
    if(table && !scene.tables?.length){const rows=[table.columns,...table.rows].map((row,ri)=>row.map(text=>({text,options:{fill:{color:color(ri===0?PROFILE.color['navy-2']:PROFILE.color['card-paper'])},color:color(ri===0?PROFILE.color.ink:PROFILE.color['ink-paper']),bold:ri===0}})));s.addTable(rows,{x:inch(120),y:inch(top),w:inch(1680),h:inch(512),colW:Array(table.columns.length).fill(inch(1680/table.columns.length)),rowH:inch(128),fontFace:PROFILE.font.jp,fontSize:14,margin:8,border:{color:color(PROFILE.color.rule),pt:.5},autoPage:false});}
    for(const t of scene.tables??[]){
      const c=PROFILE.color,rows=t.rows.map((row,ri)=>row.map((text,ci)=>({text,options:{fill:{color:color(ri===0?c['navy-2']:t.cells?.[ri-1]?.[ci]?c[t.cells[ri-1][ci] as keyof typeof c]:ci===0?c['table-label-surface']:c['table-surface'])},color:color(ri===0?c.ink:ci===t.emphasis?c.accent:ci===0?c['ink-paper-2']:c['ink-paper']),bold:ri===0||ci===0||ci===t.emphasis}})));
      s.addTable(rows,{x:inch(t.x),y:inch(t.y),w:inch(t.w),colW:t.columns.map(inch),rowH:t.heights.map(inch),fontFace:PROFILE.font.jp,fontSize:14,margin:[8,10,8,10],border:{color:color(c['table-rule']),pt:.75},autoPage:false});
    }
    const notes=[deck.sample?'サンプル。実在の案件・実績ではありません。':'',deck.slides[i].source,deck.slides[i].notes].filter(Boolean).join('\n');
    if(notes)s.addNotes(notes);
  });return pptx;
}
