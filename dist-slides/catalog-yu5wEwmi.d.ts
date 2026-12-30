/** Physical layouts only. Narrative roles and company policy belong to Company OS. */
declare const DESIGN_PROFILE: "slt-slides-2026-11";
declare const LAYOUTS: {
    readonly CoverSlide: {
        readonly maxItems: 2;
        readonly description: "表紙";
        readonly maxTitle: 36;
    };
    readonly SectionDivider: {
        readonly maxItems: 1;
        readonly description: "章扉";
        readonly maxTitle: 24;
    };
    readonly ContentSlide: {
        readonly maxItems: 4;
        readonly description: "本文・比較表・図版";
        readonly maxTitle: 26;
    };
    readonly ProfileSlide: {
        readonly maxItems: 4;
        readonly description: "会社・担当する役割";
        readonly maxTitle: 26;
    };
    readonly ConceptSlide: {
        readonly maxItems: 4;
        readonly description: "主張と四つの要素";
        readonly maxTitle: 26;
    };
    readonly ResultsSlide: {
        readonly maxItems: 3;
        readonly description: "三分類の記録・実績";
        readonly maxTitle: 26;
    };
    readonly TimelineSlide: {
        readonly maxItems: 5;
        readonly description: "日付と出来事";
        readonly maxTitle: 26;
    };
    readonly SummarySlide: {
        readonly maxItems: 3;
        readonly description: "三つの要点";
        readonly maxTitle: 26;
    };
    readonly QuestionsSlide: {
        readonly maxItems: 6;
        readonly description: "意見交換の問い";
        readonly maxTitle: 26;
    };
    readonly ClosingSlide: {
        readonly maxItems: 3;
        readonly description: "締め・連絡先";
        readonly maxTitle: 28;
    };
};
type LayoutName = keyof typeof LAYOUTS;
type SectionBrand = 'corporate' | 'sound-laboratory' | 'ai-dash';
declare const SLOT_LAYOUTS: Record<string, LayoutName>;
type Card = {
    title: string;
    body?: string;
    eyebrow?: string;
    owner?: string;
};
type CompositionName = 'statement' | 'scope-flow' | 'process' | 'evaluation' | 'readiness' | 'principles' | 'comparison';
type DiagramSpec = {
    kind: 'flow' | 'cycle' | 'tree' | 'gap' | 'gantt' | 'matrix' | 'hub' | 'layers' | 'nested' | 'swimlane' | 'entities' | 'position' | 'drivers' | 'journey' | 'heatmap' | 'scenarios';
    labels: string[];
    details?: string[];
    rows?: string[][];
    columns?: string[];
    xLabel?: string;
    yLabel?: string;
    note?: string;
};
type ModernSlide = {
    diagram?: DiagramSpec;
    composition?: CompositionName;
    statement?: string;
    support?: string;
    steps?: string[];
    deliverables?: string[];
    layout?: LayoutName;
    slot?: string;
    headline: string;
    lead?: string;
    section?: string;
    sectionBrand?: SectionBrand;
    eyebrow?: string;
    date?: string;
    recipient?: string;
    items?: string[];
    cards?: Card[];
    table?: {
        columns: string[];
        rows: string[][];
    };
    left?: string[];
    right?: string[];
    image?: {
        src: string;
        caption?: string;
        width: number;
        height: number;
    };
    source?: string;
    notes?: string;
    page?: number;
};
type ModernDeck = {
    designProfile: typeof DESIGN_PROFILE;
    title: string;
    sample: boolean;
    slides: ModernSlide[];
};
declare function resolveLayout(s: ModernSlide): LayoutName;

export { DESIGN_PROFILE as D, LAYOUTS as L, type ModernDeck as M, SLOT_LAYOUTS as S, type ModernSlide as a, type LayoutName as b, resolveLayout as r };
