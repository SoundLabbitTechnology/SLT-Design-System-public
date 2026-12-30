import pptxgen from 'pptxgenjs';
import { M as ModernDeck } from './catalog-yu5wEwmi.js';

/** 1920 logical pixels correspond to 960 points / 13⅓ inches. */
declare const logicalPxToPt: (px: number) => number;
declare function createPresentation(deck: ModernDeck, assets?: Record<string, string>): pptxgen;

export { createPresentation, logicalPxToPt };
