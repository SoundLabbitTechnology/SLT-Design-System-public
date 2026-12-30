import {composeDiagram} from './diagrams';
import { composeBody, type TableScene } from './compositions';
import profile from '../../dist/slides-profile.json' with { type: 'json' };
import { DESIGN_PROFILE, resolveLayout, type ModernDeck, type ModernSlide } from './catalog';
import type {Box,Node} from './scene-types';
export type {Box,Node} from './scene-types';
export type Scene = { background:string; nodes:Node[]; tables?:TableScene[] };
export const PROFILE = profile;
const c=profile.color;
const jp=profile.font.jp, en=profile.font.en;
export function fitImage(src:string, width:number, height:number, box:Box):Node {
  if (!(width>0 && height>0)) throw new Error('画像サイズが不正です');
  const k=Math.min(box.w/width,box.h/height), w=width*k,h=height*k;
  return {kind:'image',src,x:box.x+(box.w-w)/2,y:box.y+(box.h-h)/2,w,h};
}
export function compileSlide(s:ModernSlide, page=1, assets:Record<string,string>={}, sample=true):Scene {
  const layout=resolveLayout(s), dark=['CoverSlide','SectionDivider','ClosingSlide'].includes(layout);
  const scene:Scene={background:dark?c.navy:c.paper,nodes:[]};
  const rect=(x:number,y:number,w:number,h:number,fill:string,radius=0,border?:string)=>scene.nodes.push({kind:'rect',x,y,w,h,fill,radius,border});
  const text=(value:string,x:number,y:number,w:number,h:number,size=28,color=dark?c.ink:c['ink-paper'],bold=false,font=jp,align:'left'|'right'|'center'='left')=>scene.nodes.push({kind:'text',text:value,x,y,w,h,size,color,bold,font,align});
  const brand=s.sectionBrand??'corporate';
  const accent=brand==='sound-laboratory'?c.sl:brand==='ai-dash'?c.ai:c.copper;
  const label=brand==='sound-laboratory'?c['sl-text']:brand==='ai-dash'?c.accent:c['ink-paper-2'];
  const badge=(x:number,y:number)=>{rect(x,y,258,36,dark?c.navy:c.paper,18,dark?c['pill-border-navy']:c['pill-border']);text('CONFIDENTIAL',x+16,y+2,230,32,24,dark?c['ink-soft']:c['ink-paper-2'],true,en);};
  const logo=(key:string,x:number,y:number,w:number,h:number)=>{
    if(assets[key]) scene.nodes.push(fitImage(assets[key],key==='logoDark'?1524:802,key==='logoDark'?513:272,{x,y,w,h}));
    else text('Sound Labbit\nTechnology',x,y,w,h,24,dark?c.ink:c['ink-paper'],true,en);
  };
  if(dark){rect(0,0,14,1080,accent);badge(120,64);text(s.date??'',1400,64,400,40,24,c['ink-2'],false,en,'right');}
  else {
    rect(120,91,14,14,accent,7);text(s.section??'SLT ｜ サンプル',148,78,1200,42,24,c['ink-paper-2'],true);badge(1542,76);
    rect(120,140,10,82,accent,5);text(s.headline,158,136,1640,98,60,c['ink-paper'],true);
    rect(120,966,1680,1,c.rule);text('©2026 Sound Labbit Technology',120,986,1200,38,24,c['ink-paper-2'],false,en);
    logo('logoPaper',1620,982,120,42);text(String(s.page??page).padStart(2,'0'),1754,984,46,36,24,c['ink-paper'],true,en,'right');
  }
  if(sample) text('SAMPLE / 初回レビュー用',dark?120:1260,dark?964:924,dark?1200:540,32,24,dark?c['ink-2']:c['ink-paper-2'],false,en,dark?'left':'right');
  if(s.source && !dark)text(s.source,120,900,1100,40,24,c['ink-paper-2']);
  const cards=s.cards??(s.items??[]).map((v)=>({title:v,body:'',eyebrow:''}));
  if(layout==='CoverSlide'){
    if(s.recipient) text(s.recipient,120,276,1600,60,36,c.ink,true);
    text(s.eyebrow??'SLT SAMPLE LIBRARY',120,390,1600,42,24,c.gold,true,en);
    text(s.headline,120,454,1600,230,88,c.ink,true);
    text(s.lead??'',120,718,1600,90,36,c['ink-2']);
    logo('logoDark',120,918,260,90);text('株式会社 Sound Labbit Technology',420,954,1000,46,28,c.ink,true);
    // Keep the sample mark separate from the logo/company row.
    if(sample) scene.nodes.find(n=>n.text==='SAMPLE / 初回レビュー用')!.y=844;
    return scene;
  }
  if(layout==='SectionDivider'){
    text(s.eyebrow??'01',120,240,500,180,160,c.gold,true,en);
    text(s.headline,120,452,1640,240,104,c.ink,true);
    text(s.lead??'',120,710,1600,110,36,c['ink-2']);return scene;
  }
  if(layout==='ClosingSlide'){
    text(s.headline,120,310,1680,230,100,c.ink,true,en,'center');
    text(s.lead??'',320,550,1280,110,36,c['ink-2'],false,jp,'center');
    cards.forEach((v,i)=>text(v.title,400,700+i*65,1120,58,28,c.ink,false,jp,'center'));
    logo('logoDark',120,930,260,90);
    if(sample){const mark=scene.nodes.find(n=>n.text==='SAMPLE / 初回レビュー用')!;mark.x=1260;mark.w=540;mark.align='right';}
    return scene;
  }
  if(s.lead) text(s.lead,120,256,1680,90,36,c['ink-paper'],true);
  const top=s.lead?380:282, bottom=892, available=bottom-top;
  if(s.diagram){const body=composeDiagram(s.diagram,profile);scene.nodes.push(...body.nodes);scene.tables=body.tables;return scene;}
  if(s.composition){const body=composeBody(s,profile);scene.nodes.push(...body.nodes);scene.tables=body.tables;return scene;}
  if(s.table){
    const cols=s.table.columns.length,cw=1680/cols,hh=86,rh=Math.min(140,(available-hh)/Math.max(1,s.table.rows.length));
    scene.tables=[{x:120,y:top,w:1680,columns:Array(cols).fill(cw),rows:[s.table.columns,...s.table.rows],heights:[hh,...s.table.rows.map(()=>rh)]}];
    return scene;
  }
  if(s.left || s.right){
    [s.left??[],s.right??[]].forEach((rows,i)=>{const x=120+i*860;rect(x,top,820,available,i?c['navy-2']:c['card-paper'],16,c.rule);rows.forEach((v,j)=>text(v,x+38,top+42+j*110,744,96,30,i?c.ink:c['ink-paper'],true));});return scene;
  }
  if(s.image){
    scene.nodes.push(fitImage(s.image.src,s.image.width,s.image.height,{x:920,y:top,w:880,h:available-64}));
    text(s.image.caption??'',920,bottom-50,880,46,24,c['ink-paper-2']);
    cards.forEach((v,i)=>{text(v.title,120,top+i*150,740,78,34,c['ink-paper'],true);if(v.body)text(v.body,120,top+88+i*150,740,60,28,c['ink-paper-2']);});return scene;
  }
  if(layout==='TimelineSlide'){
    const h=Math.min(106,available/Math.max(1,cards.length));
    cards.forEach((v,i)=>{const y=top+i*h;text(v.eyebrow??String(i+1).padStart(2,'0'),120,y,250,h-14,28,label,true,en);text(v.title,410,y,1320,48,32,c['ink-paper'],true);text(v.body??'',410,y+45,1320,h-50,24,c['ink-paper-2']);rect(120,y+h-8,1680,1,c.rule);});return scene;
  }
  const columns=layout==='ConceptSlide'||layout==='QuestionsSlide'?2:cards.length===4?2:Math.min(3,Math.max(1,cards.length));
  const rows=Math.ceil(cards.length/columns), gap=28, w=(1680-gap*(columns-1))/columns,h=rows?Math.min(available,(available-gap*(rows-1))/rows):available;
  cards.forEach((v,i)=>{
    const x=120+(i%columns)*(w+gap),y=top+Math.floor(i/columns)*(h+gap),navy=layout==='ResultsSlide';
    rect(x,y,w,h,navy?c['navy-2']:c['card-paper'],16,navy?undefined:c.rule);
    const hasTag=Boolean(v.eyebrow)||layout==='QuestionsSlide';
    const compact=h<280;
    if(hasTag)text(v.eyebrow??String(i+1).padStart(2,'0'),x+36,y+(compact?24:30),compact?60:w-72,44,24,navy?c.gold:label,true,en);
    const tx=x+(compact&&hasTag?110:36),ty=y+(compact?24:hasTag?94:40);
    text(v.title,tx,ty,w-(tx-x)-36,80,32,navy?c.ink:c['ink-paper'],true);
    if(v.body){const bodyY=compact?y+116:ty+102;const bodyH=y+h-bodyY-28;
      if(bodyH<64)throw new Error('本文の入る高さが足りません。項目を減らすか、別ページへ分けてください');
      text(v.body,x+36,bodyY,w-72,bodyH,28,navy?c['ink-2']:c['ink-paper-2']);
    }
  });
  return scene;
}
export function compileDeck(deck:ModernDeck,assets:Record<string,string>={}):Scene[]{
  if(deck.designProfile!==DESIGN_PROFILE) throw new Error('デザイン版が一致しません');
  if(typeof deck.sample!=='boolean' || typeof deck.title!=='string' || !deck.title.trim())throw new Error('titleとsample（true/false）は必須です');
  if(!Array.isArray(deck.slides) || !deck.slides.length) throw new Error('空のデッキは出力できません');
  return deck.slides.map((s,i)=>compileSlide(s,i+1,assets,deck.sample));
}
