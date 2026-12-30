import {
  roundedParts
} from "./chunk-EOZPHC2W.js";
import {
  PROFILE,
  compileDeck
} from "./chunk-VS7NARK4.js";

// src/slides/export-pptx.ts
import pptxgen from "pptxgenjs";
var logicalPxToPt = (px) => px / 2;
var inch = (px) => px / 144;
var color = (value) => value.replace(/^#/, "");
function createPresentation(deck, assets = {}) {
  const pptx = new pptxgen();
  pptx.defineLayout({ name: "SLT_1920", width: 40 / 3, height: 7.5 });
  pptx.layout = "SLT_1920";
  pptx.author = "Sound Labbit Technology";
  pptx.subject = deck.sample ? "SAMPLE / \u521D\u56DE\u30EC\u30D3\u30E5\u30FC\u7528" : "SLT Slides";
  pptx.title = deck.title;
  pptx.theme = { headFontFace: PROFILE.font.jp, bodyFontFace: PROFILE.font.jp };
  compileDeck(deck, assets).forEach((scene, i) => {
    const s = pptx.addSlide();
    s.background = { color: color(scene.background) };
    const table = deck.slides[i].table;
    const top = deck.slides[i].lead ? 380 : 282;
    scene.nodes.forEach((n) => {
      if (table && !scene.tables?.length && n.y >= top && n.y < 892) return;
      const box = { x: inch(n.x), y: inch(n.y), w: inch(n.w), h: inch(n.h) };
      if (n.kind === "rect") roundedParts(n).forEach((part) => s.addShape(part.ellipse ? pptx.ShapeType.ellipse : pptx.ShapeType.rect, { x: inch(part.x), y: inch(part.y), w: inch(part.w), h: inch(part.h), fill: { color: color(n.fill) }, line: { color: color(n.fill), width: 0 } }));
      else if (n.kind === "image") s.addImage({ ...box, ...n.src?.startsWith("data:") ? { data: n.src } : { path: n.src } });
      else s.addText(n.text ?? "", { ...box, fontFace: n.font, fontSize: logicalPxToPt(n.size), color: color(n.color), bold: n.bold, align: n.align ?? "left", valign: "top", margin: 0, breakLine: false, paraSpaceAfter: 0, lineSpacingMultiple: n.lineHeight ?? 1.12, transparency: 0 });
    });
    if (table && !scene.tables?.length) {
      const rows = [table.columns, ...table.rows].map((row, ri) => row.map((text) => ({ text, options: { fill: { color: color(ri === 0 ? PROFILE.color["navy-2"] : PROFILE.color["card-paper"]) }, color: color(ri === 0 ? PROFILE.color.ink : PROFILE.color["ink-paper"]), bold: ri === 0 } })));
      s.addTable(rows, { x: inch(120), y: inch(top), w: inch(1680), h: inch(512), colW: Array(table.columns.length).fill(inch(1680 / table.columns.length)), rowH: inch(128), fontFace: PROFILE.font.jp, fontSize: 14, margin: 8, border: { color: color(PROFILE.color.rule), pt: 0.5 }, autoPage: false });
    }
    for (const t of scene.tables ?? []) {
      const c = PROFILE.color, rows = t.rows.map((row, ri) => row.map((text, ci) => ({ text, options: { fill: { color: color(ri === 0 ? c["navy-2"] : t.cells?.[ri - 1]?.[ci] ? c[t.cells[ri - 1][ci]] : ci === 0 ? c["table-label-surface"] : c["table-surface"]) }, color: color(ri === 0 ? c.ink : ci === t.emphasis ? c.accent : ci === 0 ? c["ink-paper-2"] : c["ink-paper"]), bold: ri === 0 || ci === 0 || ci === t.emphasis } })));
      s.addTable(rows, { x: inch(t.x), y: inch(t.y), w: inch(t.w), colW: t.columns.map(inch), rowH: t.heights.map(inch), fontFace: PROFILE.font.jp, fontSize: 14, margin: [8, 10, 8, 10], border: { color: color(c["table-rule"]), pt: 0.75 }, autoPage: false });
    }
    const notes = [deck.sample ? "\u30B5\u30F3\u30D7\u30EB\u3002\u5B9F\u5728\u306E\u6848\u4EF6\u30FB\u5B9F\u7E3E\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002" : "", deck.slides[i].source, deck.slides[i].notes].filter(Boolean).join("\n");
    if (notes) s.addNotes(notes);
  });
  return pptx;
}
export {
  createPresentation,
  logicalPxToPt
};
//# sourceMappingURL=export-pptx.js.map