import type {DiagramSpec} from './catalog';
import type {Node} from './scene-types';
import type {TableScene} from './compositions';
type Profile={color:Record<string,string>;font:{jp:string;en:string};metrics:Record<string,number>};
export function composeDiagram(d:DiagramSpec,p:Profile):{nodes:Node[];tables:TableScene[]}{
 const c=p.color,nodes:Node[]=[],tables:TableScene[]=[];
 const rect=(x:number,y:number,w:number,h:number,fill=c['card-paper'],radius=0,border?:string)=>nodes.push({kind:'rect',x,y,w,h,fill,radius,border});
 const text=(v:string,x:number,y:number,w:number,h:number,size=28,bold=false,color=c['ink-paper'],align:'left'|'center'='left')=>nodes.push({kind:'text',text:v,x,y,w,h,size,bold,color,font:p.font.jp,align,lineHeight:1.45});
 const line=(x:number,y:number,w:number,h=2)=>rect(x,y,w,h,c['pill-border']);
 const arrow=(x:number,y:number)=>text('›',x,y,40,60,40,true,c['ink-paper-2']);
 const panel=(label:string,detail:string,x:number,y:number,w:number,h:number,dark=false)=>{rect(x,y,w,h,dark?c['navy-2']:c['card-paper'],p.metrics['card-radius']);text(label,x+24,y+24,w-48,80,32,true,dark?c.ink:c['ink-paper']);if(detail)text(detail,x+24,y+108,w-48,h-125,26,false,dark?c['ink-2']:c['ink-paper-2']);};
 const nativeTable=(columns:string[],rows:string[][],widths?:number[],cells?:string[][])=>tables.push({x:120,y:390,w:1680,columns:widths??columns.map(()=>1680/columns.length),rows:[columns,...rows],heights:[80,...rows.map(()=>Math.min(124,420/Math.max(1,rows.length)))],cells});
 const labels=d.labels,details=d.details??[];
 switch(d.kind){
 case 'flow':case 'drivers':{
  const n=labels.length,g=32,w=(1680-(n-1)*g)/n;
  labels.forEach((v,i)=>{panel(v,details[i]??'',120+i*(w+g),460,w,300,i===n-1);if(i<n-1)arrow(120+(i+1)*w+i*g+2,568);});break;}
 case 'cycle':{
  const w=512,x=[120,704,1288],y=[390,650];labels.forEach((v,i)=>{const row=i<3?0:1,col=row?5-i:i;panel(v,details[i]??'',x[col],y[row],w,200,i===0);if(col<2&&row===0)arrow(x[col]+530,y[row]+72);if(col>0&&row===1)text('‹',x[col]-52,y[row]+72,40,50,40,true);});text('↓',1510,595,80,55,36,true);text('↑',130,595,80,55,36,true);break;}
 case 'tree':case 'scenarios':{
  panel(labels[0],details[0]??'',660,380,600,150,true);line(960,530,2,70);line(386,600,1148);const children=labels.slice(1);const w=children.length>3?380:500,g=(1680-w*children.length)/Math.max(1,children.length-1);
  children.forEach((v,i)=>{const x=120+i*(w+g);line(x+w/2,600,2,42);panel(v,details[i+1]??'',x,642,w,218);});break;}
 case 'gap':{
  panel(labels[0],details[0]??'',120,410,620,400);text('→',785,500,300,90,70,true,c.accent,'center');text(labels[1],790,620,280,90,28,true,c['ink-paper-2'],'center');panel(labels[2],details[2]??'',1180,410,620,400,true);break;}
 case 'matrix':{
  const x=[260,1030],y=[390,630];labels.slice(0,4).forEach((v,i)=>{panel(v,details[i]??'',x[i%2],y[Math.floor(i/2)],710,210,i===0);});text(d.yLabel??'',120,490,120,140,26,true);text(d.xLabel??'',600,875,1000,40,24,false,c['ink-paper-2'],'center');break;}
 case 'hub':{
  labels.slice(0,3).forEach((v,i)=>{panel(v,details[i]??'',120,390+i*150,430,125);line(550,452+i*150,130);});panel(labels[3]??'',details[3]??'',700,490,450,235,true);line(1150,605,120);panel(labels[4]??'',details[4]??'',1300,490,500,235);break;}
 case 'layers':case 'nested':{
  labels.forEach((v,i)=>{const y=390+i*154;rect(120,y,1680,130,i%2?c['card-paper']:c['table-label-surface'],p.metrics['card-radius']);text(String(i+1).padStart(2,'0'),154,y+28,90,70,36,true,c.accent);text(v,280,y+28,420,70,32,true);text(details[i]??'',740,y+25,1000,88,28);if(i<labels.length-1)text('↓',920,y+126,70,40,28,true);});break;}
 case 'swimlane':{
  labels.slice(0,3).forEach((v,i)=>{const y=390+i*152;rect(120,y,1680,130,i%2?c['card-paper']:c['table-surface']);text(v,150,y+32,340,55,30,true);rect(520+i*360,y+16,410,98,i===1?c['navy-2']:c['table-label-surface'],16);text(details[i]??'',545+i*360,y+30,360,70,28,true,i===1?c.ink:c['ink-paper']);});text('↓',1100,520,100,50,28,true);text('↓',1460,672,100,50,28,true);break;}
 case 'entities':{
  labels.slice(0,3).forEach((v,i)=>{const x=120+i*576;tables.push({x,y:410,w:528,columns:[528],rows:[[v],...(details[i]??'').split('／').map(x=>[x])],heights:[80,96,96,96]});if(i<2){line(x+528,600,48);text('1:n',x+526,550,80,40,24);}});break;}
 case 'position':{
  line(300,390,2,430);line(300,820,1400);line(1000,390,1,430);line(300,605,1400,1);text(d.xLabel??'',820,850,1000,42,24,true);text(d.yLabel??'',120,400,170,100,24,true);
  [[650,690],[1180,470],[1470,650]].forEach(([x,y],i)=>{rect(x,y,26,26,c.accent,13);text(labels[i]??'',x+40,y-10,250,60,30,true);});break;}
 case 'gantt':case 'journey':case 'heatmap':
  nativeTable(d.columns??[],d.rows??[],undefined,d.kind==='gantt'?(d.rows??[]).map(r=>r.map(v=>v==='実施'?'table-label-surface':'table-surface')):d.kind==='heatmap'?(d.rows??[]).map(r=>r.map(v=>v==='○'?'table-label-surface':'table-surface')):undefined);break;
 }
 if(d.note)text(d.note,120,880,1680,42,24,false,c['ink-paper-2']);
 return {nodes,tables};
}
