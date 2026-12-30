/** Physical layouts only. Narrative roles and company policy belong to Company OS. */
export const DESIGN_PROFILE = 'slt-slides-2026-11' as const;
export const LAYOUTS = {
  CoverSlide: { maxItems: 2, description: '表紙', maxTitle: 36 },
  SectionDivider: { maxItems: 1, description: '章扉', maxTitle: 24 },
  ContentSlide: { maxItems: 4, description: '本文・比較表・図版', maxTitle: 26 },
  ProfileSlide: { maxItems: 4, description: '会社・担当する役割', maxTitle: 26 },
  ConceptSlide: { maxItems: 4, description: '主張と四つの要素', maxTitle: 26 },
  ResultsSlide: { maxItems: 3, description: '三分類の記録・実績', maxTitle: 26 },
  TimelineSlide: { maxItems: 5, description: '日付と出来事', maxTitle: 26 },
  SummarySlide: { maxItems: 3, description: '三つの要点', maxTitle: 26 },
  QuestionsSlide: { maxItems: 6, description: '意見交換の問い', maxTitle: 26 },
  ClosingSlide: { maxItems: 3, description: '締め・連絡先', maxTitle: 28 },
} as const;
export type LayoutName = keyof typeof LAYOUTS;
export type SectionBrand = 'corporate' | 'sound-laboratory' | 'ai-dash';
export const SLOT_LAYOUTS: Record<string, LayoutName> = {
  S01:'CoverSlide', S02:'ContentSlide', S03:'SectionDivider', S04:'ContentSlide',
  S05:'ContentSlide', S09:'ContentSlide', S10:'ContentSlide', S16:'ProfileSlide',
  S18:'ConceptSlide', S20:'ClosingSlide', S21:'ContentSlide', S23:'ContentSlide',
  S28:'ContentSlide', S29:'ContentSlide', S30:'SummarySlide', S31:'TimelineSlide',
};
export type Card = { title: string; body?: string; eyebrow?: string; owner?: string };
export type CompositionName = 'statement'|'scope-flow'|'process'|'evaluation'|'readiness'|'principles'|'comparison';
export type DiagramSpec={kind:'flow'|'cycle'|'tree'|'gap'|'gantt'|'matrix'|'hub'|'layers'|'nested'|'swimlane'|'entities'|'position'|'drivers'|'journey'|'heatmap'|'scenarios';labels:string[];details?:string[];rows?:string[][];columns?:string[];xLabel?:string;yLabel?:string;note?:string};
export type ModernSlide = {
  diagram?: DiagramSpec;
  composition?: CompositionName; statement?: string; support?: string; steps?: string[]; deliverables?: string[];
  layout?: LayoutName; slot?: string; headline: string; lead?: string;
  section?: string; sectionBrand?: SectionBrand; eyebrow?: string; date?: string;
  recipient?: string; items?: string[]; cards?: Card[];
  table?: { columns: string[]; rows: string[][] };
  left?: string[]; right?: string[];
  image?: { src: string; caption?: string; width: number; height: number };
  source?: string; notes?: string; page?: number;
};
export type ModernDeck = {
  designProfile: typeof DESIGN_PROFILE; title: string; sample: boolean; slides: ModernSlide[];
};
export function resolveLayout(s: ModernSlide): LayoutName {
  const name = s.layout ?? SLOT_LAYOUTS[s.slot ?? ''];
  if (!name || !Object.hasOwn(LAYOUTS, name)) throw new Error('未対応のレイアウトです');
  if (s.layout && s.slot && SLOT_LAYOUTS[s.slot] !== s.layout) throw new Error('layoutとslotの対応が異なります');
  if(s.sectionBrand && !['corporate','sound-laboratory','ai-dash'].includes(s.sectionBrand))throw new Error('未対応の章色です');
  if(s.cards && s.items)throw new Error('cardsとitemsは同時に指定できません');
  const units=(value:string)=>Array.from(value).reduce((n,c)=>n+(/^[\x00-\x7f]$/.test(c)?.55:1),0);
  const check=(value:string|undefined,max:number,label:string)=>{if(value && units(value)>max)throw new Error(`${label}が長すぎます。内容を分けてください`);};
  check(s.lead,64,'リード');check(s.source,40,'表示用の出典');check(s.section,48,'章名');
  if((s.headline?.split('\n').length??0)>2)throw new Error('見出しは2行までです');
  for(const card of s.cards??[]){check(card.title,26,'カードの見出し');check(card.body,name==='TimelineSlide'?48:s.image?24:72,'カードの本文');check(card.eyebrow,16,'カードの補足');}
  for(const item of s.items??[])check(item,26,'項目');
  if(s.image){check(s.image.caption,32,'画像の説明');if((s.cards?.length??s.items?.length??0)>3)throw new Error('画像と併記する項目は3件までです');}
  if(name==='TimelineSlide' && s.cards?.some(c=>c.body?.includes('\n')))throw new Error('年表の本文は1行で記入してください');
  if(s.diagram && (!s.diagram.labels.length || s.diagram.labels.length>6))throw new Error('図解の項目は1〜6件です');
  if(s.composition){
    const names=['statement','scope-flow','process','evaluation','readiness','principles','comparison'];
    if(!names.includes(s.composition))throw new Error('未登録のcompositionです');
    const count=s.cards?.length??0;
    if(['statement','process','readiness','principles'].includes(s.composition)&&count!==3)throw new Error('この構成には3項目が必要です');
    if(['statement','readiness'].includes(s.composition)&&!s.statement)throw new Error('statementを記入してください');
    if(s.composition==='scope-flow'&&(s.steps?.length!==3||s.deliverables?.length!==3||count<2))throw new Error('範囲図には工程3件・残すもの3件・対象外の説明が必要です');
    if(s.composition==='process'&&s.cards?.some(v=>!v.owner))throw new Error('工程には担当を記入してください');
    if(['evaluation','comparison'].includes(s.composition)&&(!s.table||s.table.columns.length!==(s.composition==='evaluation'?2:3)||s.table.rows.length!==3))throw new Error('構成に合う列数と本文3行の表が必要です');
  }
  const n = s.cards?.length ?? s.items?.length ?? 0;
  if (n > LAYOUTS[name].maxItems) throw new Error(`${name}: 項目数が上限を超えています`);
  if (!s.headline?.trim() || s.headline.length > LAYOUTS[name].maxTitle) throw new Error(`${name}: 見出しを短くしてください`);
  if (s.table) {
    if (!s.table.columns.length || s.table.columns.length > 4 || s.table.rows.length > 3) throw new Error('表は見出しを除き3行・4列までです');
    const width=1680/s.table.columns.length-48;
    s.table.columns.forEach(v=>check(v,Math.floor(width/30),'表の見出し'));
    s.table.rows.flat().forEach(v=>check(v,3*Math.floor(width/28),'表の本文'));
    if (s.table.rows.some(r=>r.length!==s.table!.columns.length)) throw new Error('表の列数が一致していません');
  }
  if ((s.left || s.right) && (s.left?.length !== s.right?.length || (s.left?.length ?? 0)>4)) throw new Error('比較の左右は同じ行数で4行までです');
  if (s.image && (!(s.image.width>0) || !(s.image.height>0))) throw new Error('画像の元の幅と高さが必要です');
  return name;
}
