import { M as ModernDeck } from './catalog-yu5wEwmi.js';

type Box = {
    x: number;
    y: number;
    w: number;
    h: number;
};
type Node = Box & {
    kind: 'rect' | 'text' | 'image';
    color?: string;
    fill?: string;
    border?: string;
    radius?: number;
    text?: string;
    font?: string;
    size?: number;
    bold?: boolean;
    align?: 'left' | 'right' | 'center';
    lineHeight?: number;
    src?: string;
};

type TableScene = {
    x: number;
    y: number;
    w: number;
    columns: number[];
    rows: string[][];
    heights: number[];
    emphasis?: number;
    cells?: string[][];
};

type Scene = {
    background: string;
    nodes: Node[];
    tables?: TableScene[];
};

declare function renderScene(scene: Scene): string;
declare function renderModernDeck(deck: ModernDeck, assets?: Record<string, string>): string;

export { type TableScene as T, renderScene as a, renderModernDeck as r };
