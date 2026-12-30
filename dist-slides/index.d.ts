import { T as TableScene } from './modern-D3VGKdi2.js';
export { r as renderModernDeck } from './modern-D3VGKdi2.js';
import { a as ModernSlide } from './catalog-yu5wEwmi.js';
export { D as DESIGN_PROFILE, L as LAYOUTS, M as ModernDeck, S as SLOT_LAYOUTS } from './catalog-yu5wEwmi.js';

/**
 * slt-html-vessel — 16マスターへ DeckSpec の文字列を差し込む。
 * 寸法は slide-vessel.css。色と型は semantic token（--slide-* / --shape-radius-*）。
 * 旧版の互換入力は renderSlide / renderDeck が保持する。
 */
type SlideTable = {
    columns: string[];
    rows: {
        label: string;
        cells: string[];
    }[];
};
type SlideContent = {
    slot: string;
    headline?: string;
    lead?: string;
    items?: string[];
    notes?: string;
    source?: string;
    left?: string[];
    right?: string[];
    table?: SlideTable;
    page?: number;
    pageCount?: number;
};
declare function renderSlide(slide: SlideContent): string;
declare function renderDeck(slides: SlideContent[]): string;

type Element = {
    objectId: string;
    image?: unknown;
    table?: unknown;
};
type Page = {
    objectId: string;
    pageElements: Element[];
};
type Request = Record<string, unknown>;
/** Updates body objects only. Existing headers, logos and native table IDs are retained. */
declare function createGoogleBodyRequests(slides: ModernSlide[], pages: Page[], prefix?: string): Request[];
declare function styleGoogleTable(objectId: string, t: TableScene, insert?: boolean): Request[];

export { ModernSlide, type SlideContent, type SlideTable, createGoogleBodyRequests, renderDeck, renderSlide, styleGoogleTable };
