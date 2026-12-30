import type {ModernSlide} from './catalog';
import type {Node} from './scene-types';
export type TableScene={x:number;y:number;w:number;columns:number[];rows:string[][];heights:number[];emphasis?:number;cells?:string[][]};
type Profile={color:Record<string,string>;font:{jp:string;en:string};metrics:Record<string,number>};
/** Fixed-canvas compositions use the ZIP's type scale, 16px corners and baseline grid. */
export function composeBody(s:ModernSlide,p:Profile):{nodes:Node[];tables:TableScene[]}{
 const c=p.color,m=p.metrics,nodes:Node[]=[],tables:TableScene[]=[];
 const rect=(x:number,y:number,w:number,h:number,fill=c['card-paper'],radius=0,border?:string)=>nodes.push({kind:'rect',x,y,w,h,fill,radius,border});
 const text=(value:string,x:number,y:number,w:number,h:number,size=m.body,color=c['ink-paper'],bold=false,en=false,align:'left'|'center'|'right'='left')=>nodes.push({kind:'text',text:value,x,y,w,h,size,color,bold,font:en?p.font.en:p.font.jp,align,lineHeight:1.5});
 const line=(x:number,y:number,w:number,color=c.rule)=>rect(x,y,w,m.stroke,color);
 const cards=s.cards??[];
 const tag=(label:string,x:number,y:number,dark=false)=>text(label,x,y,640,38,m.small,dark?c.gold:c.accent,true);

 switch(s.composition){
 case 'statement':
  tag('今回のねらい',120,388);
  text(s.statement??'',120,448,1000,248,m.statement,c['ink-paper'],true);
  line(120,735,920);
  text('現在の課題',120,770,240,38,m.small,c['ink-paper-2'],true);
  text(cards[0]?.body??'',120,822,930,58,m.body,c['ink-paper-2']);
  rect(1150,388,650,490,c['navy-2'],m['card-radius']);
  tag('検証すること',1198,430,true);
  text(cards[1]?.body??'',1198,496,550,220,40,c.ink,true);
  line(1198,730,554,c['rule-navy']);
  text(cards[2]?.body??'',1198,760,554,90,m.body,c['ink-2']);break;
 case 'scope-flow':{
  tag('検証する業務の範囲',120,388);
  rect(120,450,1120,218,c['card-paper'],m['card-radius']);
  const steps=s.steps??[];
  steps.forEach((v,i)=>{const x=152+i*364;text(String(i+1).padStart(2,'0'),x,476,300,40,m.small,c.accent,true,true);text(v,x,542,310,56,36,c['ink-paper'],true);if(i<2){line(x+315,555,30,c['ink-paper-2']);text('›',x+326,530,36,50,38,c['ink-paper-2'],false,true);}});
  tag('今回は含めないこと',1300,388);line(1300,450,500);
  text(cards[1]?.body??'',1300,490,500,150,m.body,c['ink-paper-2']);
  line(120,726,1680);text('終了時に残すもの',120,770,400,45,m.small,c['ink-paper-2'],true);
  (s.deliverables??[]).forEach((v,i)=>{const x=550+i*400;rect(x,780,8,8,c.ai);text(v,x+28,766,350,64,m['card-title'],c['ink-paper'],true);});break;}
 case 'process':{
  const phase=cards.map((v,i)=>[String(i+1).padStart(2,'0'),v.title,v.body??'',v.owner??'']);
  line(120,455,1680);
  phase.forEach(([num,title,body,owner],i)=>{const x=120+i*576;rect(x,448,14,14,c.ai,7);text(num,x,370,500,76,m.number,i===1?c.accent:c['ink-paper'],true,true);text(title,x,500,500,70,40,c['ink-paper'],true);text(body,x,604,500,108,m.body,c['ink-paper-2']);line(x,750,500);text('担当',x,790,90,40,m.small,c['ink-paper-2'],true);text(owner,x+110,785,390,55,m.body,c['ink-paper'],true);});break;}
 case 'evaluation':
  tables.push({x:120,y:390,w:1680,columns:[380,1300],heights:[88,120,120,120],rows:s.table?[s.table.columns,...s.table.rows]:[]});
  if(s.support)text(s.support,120,864,1660,40,m.small,c['ink-paper-2']);break;
 case 'readiness':
  tag('開始前にそろえるもの',120,380);
  cards.map(v=>[v.title,v.body??'']).forEach(([title,body],i)=>{const y=448+i*140;rect(124,y+13,26,26,c.paper,0,c['ink-paper-2']);text(title,184,y,850,53,m['card-title'],c['ink-paper'],true);text(body,184,y+62,850,57,m.body,c['ink-paper-2']);line(184,y+126,840);});
  rect(1150,380,650,490,c['navy-2'],m['card-radius']);tag('開始の判断',1198,426,true);
  text(s.statement??'',1198,506,550,170,44,c.ink,true);
  line(1198,730,554,c['rule-navy']);text(s.support??'',1198,764,554,98,m.small,c['ink-2']);break;
 case 'principles':
  cards.forEach((card,i)=>{const x=120+i*568;rect(x,380,544,486,c['card-paper'],m['card-radius']);text(String(i+1).padStart(2,'0'),x+40,416,464,75,m.number,c.accent,true,true);line(x+40,520,464);text(card.title,x+40,554,464,95,38,c['ink-paper'],true);text(card.body??'',x+40,688,464,120,m.body,c['ink-paper-2']);});break;
 case 'comparison':
  if(!s.table)throw new Error('comparisonには表のデータが必要です');
  tables.push({x:120,y:390,w:1680,columns:[320,620,740],heights:[88,132,132,132],rows:[s.table.columns,...s.table.rows],emphasis:2});break;
 default:throw new Error('未対応のcompositionです');
 }
 return {nodes,tables};
}
