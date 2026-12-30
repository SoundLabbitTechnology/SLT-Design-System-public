import { PROFILE, compileDeck, type Scene } from './scene';
import type { ModernDeck } from './catalog';
export { DESIGN_PROFILE, LAYOUTS, SLOT_LAYOUTS, resolveLayout } from './catalog';
export type { ModernDeck, ModernSlide, LayoutName } from './catalog';
const escape=(s:string)=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
export function renderScene(scene:Scene):string{
  const nodes=scene.nodes.map(n=>{
    const box=`position:absolute;left:${n.x}px;top:${n.y}px;width:${n.w}px;height:${n.h}px;box-sizing:border-box;`;
    if(n.kind==='rect')return `<div aria-hidden="true" style="${box}background:${n.fill};border-radius:${n.radius??0}px;${n.border?`border:1px solid ${n.border};`:''}"></div>`;
    if(n.kind==='image')return `<img alt="" src="${escape(n.src??'')}" style="${box}object-fit:contain">`;
    return `<p style="${box}margin:0;color:${n.color};font-family:'${escape(n.font??'')}',sans-serif;font-size:${n.size}px;font-weight:${n.bold?700:400};text-align:${n.align??'left'};line-height:${n.lineHeight??1.12};white-space:pre-wrap;overflow-wrap:anywhere">${escape(n.text??'')}</p>`;
  }).join('');
  const tables=(scene.tables??[]).map(t=>`<table style="position:absolute;left:${t.x}px;top:${t.y}px;width:${t.w}px;border-collapse:collapse;table-layout:fixed;font-family:'M PLUS 1',sans-serif;font-size:28px;line-height:1.5"><colgroup>${t.columns.map(w=>`<col style="width:${w}px">`).join('')}</colgroup>${t.rows.map((r,ri)=>`<tr style="height:${t.heights[ri]}px">${r.map((v,ci)=>`<${ri?'td':'th'} style="padding:12px 20px;text-align:left;vertical-align:middle;border:1.5px solid ${PROFILE.color['table-rule']};background:${ri===0?PROFILE.color['navy-2']:t.cells?.[ri-1]?.[ci]?PROFILE.color[t.cells[ri-1][ci] as keyof typeof PROFILE.color]:ci===0?PROFILE.color['table-label-surface']:PROFILE.color['table-surface']};color:${ri===0?PROFILE.color['ink']:ci===t.emphasis?PROFILE.color['accent']:PROFILE.color['ink-paper']};font-weight:${ri===0||ci===0||ci===t.emphasis?700:400}">${escape(v)}</${ri?'td':'th'}>`).join('')}</tr>`).join('')}</table>`).join('');
  return `<article class="slt-slide-2026" style="position:relative;width:1920px;height:1080px;background:${scene.background};overflow:hidden;break-after:page">${nodes}${tables}</article>`;
}
export function renderModernDeck(deck:ModernDeck,assets:Record<string,string>={}):string{
  return compileDeck(deck,assets).map(renderScene).join('\n');
}
