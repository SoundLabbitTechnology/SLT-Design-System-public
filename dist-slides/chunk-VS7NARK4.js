// src/slides/catalog.ts
var DESIGN_PROFILE = "slt-slides-2026-11";
var LAYOUTS = {
  CoverSlide: { maxItems: 2, description: "\u8868\u7D19", maxTitle: 36 },
  SectionDivider: { maxItems: 1, description: "\u7AE0\u6249", maxTitle: 24 },
  ContentSlide: { maxItems: 4, description: "\u672C\u6587\u30FB\u6BD4\u8F03\u8868\u30FB\u56F3\u7248", maxTitle: 26 },
  ProfileSlide: { maxItems: 4, description: "\u4F1A\u793E\u30FB\u62C5\u5F53\u3059\u308B\u5F79\u5272", maxTitle: 26 },
  ConceptSlide: { maxItems: 4, description: "\u4E3B\u5F35\u3068\u56DB\u3064\u306E\u8981\u7D20", maxTitle: 26 },
  ResultsSlide: { maxItems: 3, description: "\u4E09\u5206\u985E\u306E\u8A18\u9332\u30FB\u5B9F\u7E3E", maxTitle: 26 },
  TimelineSlide: { maxItems: 5, description: "\u65E5\u4ED8\u3068\u51FA\u6765\u4E8B", maxTitle: 26 },
  SummarySlide: { maxItems: 3, description: "\u4E09\u3064\u306E\u8981\u70B9", maxTitle: 26 },
  QuestionsSlide: { maxItems: 6, description: "\u610F\u898B\u4EA4\u63DB\u306E\u554F\u3044", maxTitle: 26 },
  ClosingSlide: { maxItems: 3, description: "\u7DE0\u3081\u30FB\u9023\u7D61\u5148", maxTitle: 28 }
};
var SLOT_LAYOUTS = {
  S01: "CoverSlide",
  S02: "ContentSlide",
  S03: "SectionDivider",
  S04: "ContentSlide",
  S05: "ContentSlide",
  S09: "ContentSlide",
  S10: "ContentSlide",
  S16: "ProfileSlide",
  S18: "ConceptSlide",
  S20: "ClosingSlide",
  S21: "ContentSlide",
  S23: "ContentSlide",
  S28: "ContentSlide",
  S29: "ContentSlide",
  S30: "SummarySlide",
  S31: "TimelineSlide"
};
function resolveLayout(s) {
  const name = s.layout ?? SLOT_LAYOUTS[s.slot ?? ""];
  if (!name || !Object.hasOwn(LAYOUTS, name)) throw new Error("\u672A\u5BFE\u5FDC\u306E\u30EC\u30A4\u30A2\u30A6\u30C8\u3067\u3059");
  if (s.layout && s.slot && SLOT_LAYOUTS[s.slot] !== s.layout) throw new Error("layout\u3068slot\u306E\u5BFE\u5FDC\u304C\u7570\u306A\u308A\u307E\u3059");
  if (s.sectionBrand && !["corporate", "sound-laboratory", "ai-dash"].includes(s.sectionBrand)) throw new Error("\u672A\u5BFE\u5FDC\u306E\u7AE0\u8272\u3067\u3059");
  if (s.cards && s.items) throw new Error("cards\u3068items\u306F\u540C\u6642\u306B\u6307\u5B9A\u3067\u304D\u307E\u305B\u3093");
  const units = (value) => Array.from(value).reduce((n2, c2) => n2 + (/^[\x00-\x7f]$/.test(c2) ? 0.55 : 1), 0);
  const check = (value, max, label) => {
    if (value && units(value) > max) throw new Error(`${label}\u304C\u9577\u3059\u304E\u307E\u3059\u3002\u5185\u5BB9\u3092\u5206\u3051\u3066\u304F\u3060\u3055\u3044`);
  };
  check(s.lead, 64, "\u30EA\u30FC\u30C9");
  check(s.source, 40, "\u8868\u793A\u7528\u306E\u51FA\u5178");
  check(s.section, 48, "\u7AE0\u540D");
  if ((s.headline?.split("\n").length ?? 0) > 2) throw new Error("\u898B\u51FA\u3057\u306F2\u884C\u307E\u3067\u3067\u3059");
  for (const card of s.cards ?? []) {
    check(card.title, 26, "\u30AB\u30FC\u30C9\u306E\u898B\u51FA\u3057");
    check(card.body, name === "TimelineSlide" ? 48 : s.image ? 24 : 72, "\u30AB\u30FC\u30C9\u306E\u672C\u6587");
    check(card.eyebrow, 16, "\u30AB\u30FC\u30C9\u306E\u88DC\u8DB3");
  }
  for (const item of s.items ?? []) check(item, 26, "\u9805\u76EE");
  if (s.image) {
    check(s.image.caption, 32, "\u753B\u50CF\u306E\u8AAC\u660E");
    if ((s.cards?.length ?? s.items?.length ?? 0) > 3) throw new Error("\u753B\u50CF\u3068\u4F75\u8A18\u3059\u308B\u9805\u76EE\u306F3\u4EF6\u307E\u3067\u3067\u3059");
  }
  if (name === "TimelineSlide" && s.cards?.some((c2) => c2.body?.includes("\n"))) throw new Error("\u5E74\u8868\u306E\u672C\u6587\u306F1\u884C\u3067\u8A18\u5165\u3057\u3066\u304F\u3060\u3055\u3044");
  if (s.diagram && (!s.diagram.labels.length || s.diagram.labels.length > 6)) throw new Error("\u56F3\u89E3\u306E\u9805\u76EE\u306F1\u301C6\u4EF6\u3067\u3059");
  if (s.composition) {
    const names = ["statement", "scope-flow", "process", "evaluation", "readiness", "principles", "comparison"];
    if (!names.includes(s.composition)) throw new Error("\u672A\u767B\u9332\u306Ecomposition\u3067\u3059");
    const count = s.cards?.length ?? 0;
    if (["statement", "process", "readiness", "principles"].includes(s.composition) && count !== 3) throw new Error("\u3053\u306E\u69CB\u6210\u306B\u306F3\u9805\u76EE\u304C\u5FC5\u8981\u3067\u3059");
    if (["statement", "readiness"].includes(s.composition) && !s.statement) throw new Error("statement\u3092\u8A18\u5165\u3057\u3066\u304F\u3060\u3055\u3044");
    if (s.composition === "scope-flow" && (s.steps?.length !== 3 || s.deliverables?.length !== 3 || count < 2)) throw new Error("\u7BC4\u56F2\u56F3\u306B\u306F\u5DE5\u7A0B3\u4EF6\u30FB\u6B8B\u3059\u3082\u306E3\u4EF6\u30FB\u5BFE\u8C61\u5916\u306E\u8AAC\u660E\u304C\u5FC5\u8981\u3067\u3059");
    if (s.composition === "process" && s.cards?.some((v) => !v.owner)) throw new Error("\u5DE5\u7A0B\u306B\u306F\u62C5\u5F53\u3092\u8A18\u5165\u3057\u3066\u304F\u3060\u3055\u3044");
    if (["evaluation", "comparison"].includes(s.composition) && (!s.table || s.table.columns.length !== (s.composition === "evaluation" ? 2 : 3) || s.table.rows.length !== 3)) throw new Error("\u69CB\u6210\u306B\u5408\u3046\u5217\u6570\u3068\u672C\u65873\u884C\u306E\u8868\u304C\u5FC5\u8981\u3067\u3059");
  }
  const n = s.cards?.length ?? s.items?.length ?? 0;
  if (n > LAYOUTS[name].maxItems) throw new Error(`${name}: \u9805\u76EE\u6570\u304C\u4E0A\u9650\u3092\u8D85\u3048\u3066\u3044\u307E\u3059`);
  if (!s.headline?.trim() || s.headline.length > LAYOUTS[name].maxTitle) throw new Error(`${name}: \u898B\u51FA\u3057\u3092\u77ED\u304F\u3057\u3066\u304F\u3060\u3055\u3044`);
  if (s.table) {
    if (!s.table.columns.length || s.table.columns.length > 4 || s.table.rows.length > 3) throw new Error("\u8868\u306F\u898B\u51FA\u3057\u3092\u9664\u304D3\u884C\u30FB4\u5217\u307E\u3067\u3067\u3059");
    const width = 1680 / s.table.columns.length - 48;
    s.table.columns.forEach((v) => check(v, Math.floor(width / 30), "\u8868\u306E\u898B\u51FA\u3057"));
    s.table.rows.flat().forEach((v) => check(v, 3 * Math.floor(width / 28), "\u8868\u306E\u672C\u6587"));
    if (s.table.rows.some((r) => r.length !== s.table.columns.length)) throw new Error("\u8868\u306E\u5217\u6570\u304C\u4E00\u81F4\u3057\u3066\u3044\u307E\u305B\u3093");
  }
  if ((s.left || s.right) && (s.left?.length !== s.right?.length || (s.left?.length ?? 0) > 4)) throw new Error("\u6BD4\u8F03\u306E\u5DE6\u53F3\u306F\u540C\u3058\u884C\u6570\u30674\u884C\u307E\u3067\u3067\u3059");
  if (s.image && (!(s.image.width > 0) || !(s.image.height > 0))) throw new Error("\u753B\u50CF\u306E\u5143\u306E\u5E45\u3068\u9AD8\u3055\u304C\u5FC5\u8981\u3067\u3059");
  return name;
}

// src/slides/diagrams.ts
function composeDiagram(d, p) {
  const c2 = p.color, nodes = [], tables = [];
  const rect = (x, y, w, h, fill = c2["card-paper"], radius = 0, border) => nodes.push({ kind: "rect", x, y, w, h, fill, radius, border });
  const text = (v, x, y, w, h, size = 28, bold = false, color = c2["ink-paper"], align = "left") => nodes.push({ kind: "text", text: v, x, y, w, h, size, bold, color, font: p.font.jp, align, lineHeight: 1.45 });
  const line = (x, y, w, h = 2) => rect(x, y, w, h, c2["pill-border"]);
  const arrow = (x, y) => text("\u203A", x, y, 40, 60, 40, true, c2["ink-paper-2"]);
  const panel = (label, detail, x, y, w, h, dark = false) => {
    rect(x, y, w, h, dark ? c2["navy-2"] : c2["card-paper"], p.metrics["card-radius"]);
    text(label, x + 24, y + 24, w - 48, 80, 32, true, dark ? c2.ink : c2["ink-paper"]);
    if (detail) text(detail, x + 24, y + 108, w - 48, h - 125, 26, false, dark ? c2["ink-2"] : c2["ink-paper-2"]);
  };
  const nativeTable = (columns, rows, widths, cells) => tables.push({ x: 120, y: 390, w: 1680, columns: widths ?? columns.map(() => 1680 / columns.length), rows: [columns, ...rows], heights: [80, ...rows.map(() => Math.min(124, 420 / Math.max(1, rows.length)))], cells });
  const labels = d.labels, details = d.details ?? [];
  switch (d.kind) {
    case "flow":
    case "drivers": {
      const n = labels.length, g = 32, w = (1680 - (n - 1) * g) / n;
      labels.forEach((v, i) => {
        panel(v, details[i] ?? "", 120 + i * (w + g), 460, w, 300, i === n - 1);
        if (i < n - 1) arrow(120 + (i + 1) * w + i * g + 2, 568);
      });
      break;
    }
    case "cycle": {
      const w = 512, x = [120, 704, 1288], y = [390, 650];
      labels.forEach((v, i) => {
        const row = i < 3 ? 0 : 1, col = row ? 5 - i : i;
        panel(v, details[i] ?? "", x[col], y[row], w, 200, i === 0);
        if (col < 2 && row === 0) arrow(x[col] + 530, y[row] + 72);
        if (col > 0 && row === 1) text("\u2039", x[col] - 52, y[row] + 72, 40, 50, 40, true);
      });
      text("\u2193", 1510, 595, 80, 55, 36, true);
      text("\u2191", 130, 595, 80, 55, 36, true);
      break;
    }
    case "tree":
    case "scenarios": {
      panel(labels[0], details[0] ?? "", 660, 380, 600, 150, true);
      line(960, 530, 2, 70);
      line(386, 600, 1148);
      const children = labels.slice(1);
      const w = children.length > 3 ? 380 : 500, g = (1680 - w * children.length) / Math.max(1, children.length - 1);
      children.forEach((v, i) => {
        const x = 120 + i * (w + g);
        line(x + w / 2, 600, 2, 42);
        panel(v, details[i + 1] ?? "", x, 642, w, 218);
      });
      break;
    }
    case "gap": {
      panel(labels[0], details[0] ?? "", 120, 410, 620, 400);
      text("\u2192", 785, 500, 300, 90, 70, true, c2.accent, "center");
      text(labels[1], 790, 620, 280, 90, 28, true, c2["ink-paper-2"], "center");
      panel(labels[2], details[2] ?? "", 1180, 410, 620, 400, true);
      break;
    }
    case "matrix": {
      const x = [260, 1030], y = [390, 630];
      labels.slice(0, 4).forEach((v, i) => {
        panel(v, details[i] ?? "", x[i % 2], y[Math.floor(i / 2)], 710, 210, i === 0);
      });
      text(d.yLabel ?? "", 120, 490, 120, 140, 26, true);
      text(d.xLabel ?? "", 600, 875, 1e3, 40, 24, false, c2["ink-paper-2"], "center");
      break;
    }
    case "hub": {
      labels.slice(0, 3).forEach((v, i) => {
        panel(v, details[i] ?? "", 120, 390 + i * 150, 430, 125);
        line(550, 452 + i * 150, 130);
      });
      panel(labels[3] ?? "", details[3] ?? "", 700, 490, 450, 235, true);
      line(1150, 605, 120);
      panel(labels[4] ?? "", details[4] ?? "", 1300, 490, 500, 235);
      break;
    }
    case "layers":
    case "nested": {
      labels.forEach((v, i) => {
        const y = 390 + i * 154;
        rect(120, y, 1680, 130, i % 2 ? c2["card-paper"] : c2["table-label-surface"], p.metrics["card-radius"]);
        text(String(i + 1).padStart(2, "0"), 154, y + 28, 90, 70, 36, true, c2.accent);
        text(v, 280, y + 28, 420, 70, 32, true);
        text(details[i] ?? "", 740, y + 25, 1e3, 88, 28);
        if (i < labels.length - 1) text("\u2193", 920, y + 126, 70, 40, 28, true);
      });
      break;
    }
    case "swimlane": {
      labels.slice(0, 3).forEach((v, i) => {
        const y = 390 + i * 152;
        rect(120, y, 1680, 130, i % 2 ? c2["card-paper"] : c2["table-surface"]);
        text(v, 150, y + 32, 340, 55, 30, true);
        rect(520 + i * 360, y + 16, 410, 98, i === 1 ? c2["navy-2"] : c2["table-label-surface"], 16);
        text(details[i] ?? "", 545 + i * 360, y + 30, 360, 70, 28, true, i === 1 ? c2.ink : c2["ink-paper"]);
      });
      text("\u2193", 1100, 520, 100, 50, 28, true);
      text("\u2193", 1460, 672, 100, 50, 28, true);
      break;
    }
    case "entities": {
      labels.slice(0, 3).forEach((v, i) => {
        const x = 120 + i * 576;
        tables.push({ x, y: 410, w: 528, columns: [528], rows: [[v], ...(details[i] ?? "").split("\uFF0F").map((x2) => [x2])], heights: [80, 96, 96, 96] });
        if (i < 2) {
          line(x + 528, 600, 48);
          text("1:n", x + 526, 550, 80, 40, 24);
        }
      });
      break;
    }
    case "position": {
      line(300, 390, 2, 430);
      line(300, 820, 1400);
      line(1e3, 390, 1, 430);
      line(300, 605, 1400, 1);
      text(d.xLabel ?? "", 820, 850, 1e3, 42, 24, true);
      text(d.yLabel ?? "", 120, 400, 170, 100, 24, true);
      [[650, 690], [1180, 470], [1470, 650]].forEach(([x, y], i) => {
        rect(x, y, 26, 26, c2.accent, 13);
        text(labels[i] ?? "", x + 40, y - 10, 250, 60, 30, true);
      });
      break;
    }
    case "gantt":
    case "journey":
    case "heatmap":
      nativeTable(d.columns ?? [], d.rows ?? [], void 0, d.kind === "gantt" ? (d.rows ?? []).map((r) => r.map((v) => v === "\u5B9F\u65BD" ? "table-label-surface" : "table-surface")) : d.kind === "heatmap" ? (d.rows ?? []).map((r) => r.map((v) => v === "\u25CB" ? "table-label-surface" : "table-surface")) : void 0);
      break;
  }
  if (d.note) text(d.note, 120, 880, 1680, 42, 24, false, c2["ink-paper-2"]);
  return { nodes, tables };
}

// src/slides/compositions.ts
function composeBody(s, p) {
  const c2 = p.color, m = p.metrics, nodes = [], tables = [];
  const rect = (x, y, w, h, fill = c2["card-paper"], radius = 0, border) => nodes.push({ kind: "rect", x, y, w, h, fill, radius, border });
  const text = (value, x, y, w, h, size = m.body, color = c2["ink-paper"], bold = false, en2 = false, align = "left") => nodes.push({ kind: "text", text: value, x, y, w, h, size, color, bold, font: en2 ? p.font.en : p.font.jp, align, lineHeight: 1.5 });
  const line = (x, y, w, color = c2.rule) => rect(x, y, w, m.stroke, color);
  const cards = s.cards ?? [];
  const tag = (label, x, y, dark = false) => text(label, x, y, 640, 38, m.small, dark ? c2.gold : c2.accent, true);
  switch (s.composition) {
    case "statement":
      tag("\u4ECA\u56DE\u306E\u306D\u3089\u3044", 120, 388);
      text(s.statement ?? "", 120, 448, 1e3, 248, m.statement, c2["ink-paper"], true);
      line(120, 735, 920);
      text("\u73FE\u5728\u306E\u8AB2\u984C", 120, 770, 240, 38, m.small, c2["ink-paper-2"], true);
      text(cards[0]?.body ?? "", 120, 822, 930, 58, m.body, c2["ink-paper-2"]);
      rect(1150, 388, 650, 490, c2["navy-2"], m["card-radius"]);
      tag("\u691C\u8A3C\u3059\u308B\u3053\u3068", 1198, 430, true);
      text(cards[1]?.body ?? "", 1198, 496, 550, 220, 40, c2.ink, true);
      line(1198, 730, 554, c2["rule-navy"]);
      text(cards[2]?.body ?? "", 1198, 760, 554, 90, m.body, c2["ink-2"]);
      break;
    case "scope-flow": {
      tag("\u691C\u8A3C\u3059\u308B\u696D\u52D9\u306E\u7BC4\u56F2", 120, 388);
      rect(120, 450, 1120, 218, c2["card-paper"], m["card-radius"]);
      const steps = s.steps ?? [];
      steps.forEach((v, i) => {
        const x = 152 + i * 364;
        text(String(i + 1).padStart(2, "0"), x, 476, 300, 40, m.small, c2.accent, true, true);
        text(v, x, 542, 310, 56, 36, c2["ink-paper"], true);
        if (i < 2) {
          line(x + 315, 555, 30, c2["ink-paper-2"]);
          text("\u203A", x + 326, 530, 36, 50, 38, c2["ink-paper-2"], false, true);
        }
      });
      tag("\u4ECA\u56DE\u306F\u542B\u3081\u306A\u3044\u3053\u3068", 1300, 388);
      line(1300, 450, 500);
      text(cards[1]?.body ?? "", 1300, 490, 500, 150, m.body, c2["ink-paper-2"]);
      line(120, 726, 1680);
      text("\u7D42\u4E86\u6642\u306B\u6B8B\u3059\u3082\u306E", 120, 770, 400, 45, m.small, c2["ink-paper-2"], true);
      (s.deliverables ?? []).forEach((v, i) => {
        const x = 550 + i * 400;
        rect(x, 780, 8, 8, c2.ai);
        text(v, x + 28, 766, 350, 64, m["card-title"], c2["ink-paper"], true);
      });
      break;
    }
    case "process": {
      const phase = cards.map((v, i) => [String(i + 1).padStart(2, "0"), v.title, v.body ?? "", v.owner ?? ""]);
      line(120, 455, 1680);
      phase.forEach(([num, title, body, owner], i) => {
        const x = 120 + i * 576;
        rect(x, 448, 14, 14, c2.ai, 7);
        text(num, x, 370, 500, 76, m.number, i === 1 ? c2.accent : c2["ink-paper"], true, true);
        text(title, x, 500, 500, 70, 40, c2["ink-paper"], true);
        text(body, x, 604, 500, 108, m.body, c2["ink-paper-2"]);
        line(x, 750, 500);
        text("\u62C5\u5F53", x, 790, 90, 40, m.small, c2["ink-paper-2"], true);
        text(owner, x + 110, 785, 390, 55, m.body, c2["ink-paper"], true);
      });
      break;
    }
    case "evaluation":
      tables.push({ x: 120, y: 390, w: 1680, columns: [380, 1300], heights: [88, 120, 120, 120], rows: s.table ? [s.table.columns, ...s.table.rows] : [] });
      if (s.support) text(s.support, 120, 864, 1660, 40, m.small, c2["ink-paper-2"]);
      break;
    case "readiness":
      tag("\u958B\u59CB\u524D\u306B\u305D\u308D\u3048\u308B\u3082\u306E", 120, 380);
      cards.map((v) => [v.title, v.body ?? ""]).forEach(([title, body], i) => {
        const y = 448 + i * 140;
        rect(124, y + 13, 26, 26, c2.paper, 0, c2["ink-paper-2"]);
        text(title, 184, y, 850, 53, m["card-title"], c2["ink-paper"], true);
        text(body, 184, y + 62, 850, 57, m.body, c2["ink-paper-2"]);
        line(184, y + 126, 840);
      });
      rect(1150, 380, 650, 490, c2["navy-2"], m["card-radius"]);
      tag("\u958B\u59CB\u306E\u5224\u65AD", 1198, 426, true);
      text(s.statement ?? "", 1198, 506, 550, 170, 44, c2.ink, true);
      line(1198, 730, 554, c2["rule-navy"]);
      text(s.support ?? "", 1198, 764, 554, 98, m.small, c2["ink-2"]);
      break;
    case "principles":
      cards.forEach((card, i) => {
        const x = 120 + i * 568;
        rect(x, 380, 544, 486, c2["card-paper"], m["card-radius"]);
        text(String(i + 1).padStart(2, "0"), x + 40, 416, 464, 75, m.number, c2.accent, true, true);
        line(x + 40, 520, 464);
        text(card.title, x + 40, 554, 464, 95, 38, c2["ink-paper"], true);
        text(card.body ?? "", x + 40, 688, 464, 120, m.body, c2["ink-paper-2"]);
      });
      break;
    case "comparison":
      if (!s.table) throw new Error("comparison\u306B\u306F\u8868\u306E\u30C7\u30FC\u30BF\u304C\u5FC5\u8981\u3067\u3059");
      tables.push({ x: 120, y: 390, w: 1680, columns: [320, 620, 740], heights: [88, 132, 132, 132], rows: [s.table.columns, ...s.table.rows], emphasis: 2 });
      break;
    default:
      throw new Error("\u672A\u5BFE\u5FDC\u306Ecomposition\u3067\u3059");
  }
  return { nodes, tables };
}

// dist/slides-profile.json
var slides_profile_default = {
  color: {
    navy: "#0F172A",
    "navy-2": "#1E293B",
    "rule-navy": "#334155",
    ink: "#F1F5F9",
    "ink-2": "#94A3B8",
    "ink-soft": "#CBD5E1",
    gold: "#D3C193",
    "gold-light": "#E8D5A3",
    copper: "#C59367",
    paper: "#EAE1CF",
    "card-paper": "#F4EFE6",
    rule: "#CFC5B1",
    "pill-border": "#9C978C",
    "pill-border-navy": "#475569",
    "ink-paper": "#0F172A",
    "ink-paper-2": "#334155",
    accent: "#1D4ED8",
    sl: "#E85A45",
    "sl-text": "#A13629",
    "sl-light": "#F97662",
    ai: "#3B82F6",
    "ai-light": "#5596F8",
    "table-surface": "#FFFFFF",
    "table-label-surface": "#E2E8F0",
    "table-rule": "#94A3B8"
  },
  font: {
    jp: "M PLUS 1",
    en: "Inter"
  },
  metrics: {
    width: 1920,
    height: 1080,
    pad: 120,
    gap: 24,
    "card-radius": 16,
    "pill-radius": 18,
    stroke: 1,
    "body-bottom": 892,
    title: 60,
    statement: 52,
    lead: 36,
    "card-title": 32,
    body: 28,
    small: 24,
    number: 52,
    "table-header": 30,
    "table-row": 132,
    "table-head-row": 88,
    "table-inset": 20
  }
};

// src/slides/scene.ts
var PROFILE = slides_profile_default;
var c = slides_profile_default.color;
var jp = slides_profile_default.font.jp;
var en = slides_profile_default.font.en;
function fitImage(src, width, height, box) {
  if (!(width > 0 && height > 0)) throw new Error("\u753B\u50CF\u30B5\u30A4\u30BA\u304C\u4E0D\u6B63\u3067\u3059");
  const k = Math.min(box.w / width, box.h / height), w = width * k, h = height * k;
  return { kind: "image", src, x: box.x + (box.w - w) / 2, y: box.y + (box.h - h) / 2, w, h };
}
function compileSlide(s, page = 1, assets = {}, sample = true) {
  const layout = resolveLayout(s), dark = ["CoverSlide", "SectionDivider", "ClosingSlide"].includes(layout);
  const scene = { background: dark ? c.navy : c.paper, nodes: [] };
  const rect = (x, y, w2, h2, fill, radius = 0, border) => scene.nodes.push({ kind: "rect", x, y, w: w2, h: h2, fill, radius, border });
  const text = (value, x, y, w2, h2, size = 28, color = dark ? c.ink : c["ink-paper"], bold = false, font = jp, align = "left") => scene.nodes.push({ kind: "text", text: value, x, y, w: w2, h: h2, size, color, bold, font, align });
  const brand = s.sectionBrand ?? "corporate";
  const accent = brand === "sound-laboratory" ? c.sl : brand === "ai-dash" ? c.ai : c.copper;
  const label = brand === "sound-laboratory" ? c["sl-text"] : brand === "ai-dash" ? c.accent : c["ink-paper-2"];
  const badge = (x, y) => {
    rect(x, y, 258, 36, dark ? c.navy : c.paper, 18, dark ? c["pill-border-navy"] : c["pill-border"]);
    text("CONFIDENTIAL", x + 16, y + 2, 230, 32, 24, dark ? c["ink-soft"] : c["ink-paper-2"], true, en);
  };
  const logo = (key, x, y, w2, h2) => {
    if (assets[key]) scene.nodes.push(fitImage(assets[key], key === "logoDark" ? 1524 : 802, key === "logoDark" ? 513 : 272, { x, y, w: w2, h: h2 }));
    else text("Sound Labbit\nTechnology", x, y, w2, h2, 24, dark ? c.ink : c["ink-paper"], true, en);
  };
  if (dark) {
    rect(0, 0, 14, 1080, accent);
    badge(120, 64);
    text(s.date ?? "", 1400, 64, 400, 40, 24, c["ink-2"], false, en, "right");
  } else {
    rect(120, 91, 14, 14, accent, 7);
    text(s.section ?? "SLT \uFF5C \u30B5\u30F3\u30D7\u30EB", 148, 78, 1200, 42, 24, c["ink-paper-2"], true);
    badge(1542, 76);
    rect(120, 140, 10, 82, accent, 5);
    text(s.headline, 158, 136, 1640, 98, 60, c["ink-paper"], true);
    rect(120, 966, 1680, 1, c.rule);
    text("\xA92026 Sound Labbit Technology", 120, 986, 1200, 38, 24, c["ink-paper-2"], false, en);
    logo("logoPaper", 1620, 982, 120, 42);
    text(String(s.page ?? page).padStart(2, "0"), 1754, 984, 46, 36, 24, c["ink-paper"], true, en, "right");
  }
  if (sample) text("SAMPLE / \u521D\u56DE\u30EC\u30D3\u30E5\u30FC\u7528", dark ? 120 : 1260, dark ? 964 : 924, dark ? 1200 : 540, 32, 24, dark ? c["ink-2"] : c["ink-paper-2"], false, en, dark ? "left" : "right");
  if (s.source && !dark) text(s.source, 120, 900, 1100, 40, 24, c["ink-paper-2"]);
  const cards = s.cards ?? (s.items ?? []).map((v) => ({ title: v, body: "", eyebrow: "" }));
  if (layout === "CoverSlide") {
    if (s.recipient) text(s.recipient, 120, 276, 1600, 60, 36, c.ink, true);
    text(s.eyebrow ?? "SLT SAMPLE LIBRARY", 120, 390, 1600, 42, 24, c.gold, true, en);
    text(s.headline, 120, 454, 1600, 230, 88, c.ink, true);
    text(s.lead ?? "", 120, 718, 1600, 90, 36, c["ink-2"]);
    logo("logoDark", 120, 918, 260, 90);
    text("\u682A\u5F0F\u4F1A\u793E Sound Labbit Technology", 420, 954, 1e3, 46, 28, c.ink, true);
    if (sample) scene.nodes.find((n) => n.text === "SAMPLE / \u521D\u56DE\u30EC\u30D3\u30E5\u30FC\u7528").y = 844;
    return scene;
  }
  if (layout === "SectionDivider") {
    text(s.eyebrow ?? "01", 120, 240, 500, 180, 160, c.gold, true, en);
    text(s.headline, 120, 452, 1640, 240, 104, c.ink, true);
    text(s.lead ?? "", 120, 710, 1600, 110, 36, c["ink-2"]);
    return scene;
  }
  if (layout === "ClosingSlide") {
    text(s.headline, 120, 310, 1680, 230, 100, c.ink, true, en, "center");
    text(s.lead ?? "", 320, 550, 1280, 110, 36, c["ink-2"], false, jp, "center");
    cards.forEach((v, i) => text(v.title, 400, 700 + i * 65, 1120, 58, 28, c.ink, false, jp, "center"));
    logo("logoDark", 120, 930, 260, 90);
    if (sample) {
      const mark = scene.nodes.find((n) => n.text === "SAMPLE / \u521D\u56DE\u30EC\u30D3\u30E5\u30FC\u7528");
      mark.x = 1260;
      mark.w = 540;
      mark.align = "right";
    }
    return scene;
  }
  if (s.lead) text(s.lead, 120, 256, 1680, 90, 36, c["ink-paper"], true);
  const top = s.lead ? 380 : 282, bottom = 892, available = bottom - top;
  if (s.diagram) {
    const body = composeDiagram(s.diagram, slides_profile_default);
    scene.nodes.push(...body.nodes);
    scene.tables = body.tables;
    return scene;
  }
  if (s.composition) {
    const body = composeBody(s, slides_profile_default);
    scene.nodes.push(...body.nodes);
    scene.tables = body.tables;
    return scene;
  }
  if (s.table) {
    const cols = s.table.columns.length, cw = 1680 / cols, hh = 86, rh = Math.min(140, (available - hh) / Math.max(1, s.table.rows.length));
    scene.tables = [{ x: 120, y: top, w: 1680, columns: Array(cols).fill(cw), rows: [s.table.columns, ...s.table.rows], heights: [hh, ...s.table.rows.map(() => rh)] }];
    return scene;
  }
  if (s.left || s.right) {
    [s.left ?? [], s.right ?? []].forEach((rows2, i) => {
      const x = 120 + i * 860;
      rect(x, top, 820, available, i ? c["navy-2"] : c["card-paper"], 16, c.rule);
      rows2.forEach((v, j) => text(v, x + 38, top + 42 + j * 110, 744, 96, 30, i ? c.ink : c["ink-paper"], true));
    });
    return scene;
  }
  if (s.image) {
    scene.nodes.push(fitImage(s.image.src, s.image.width, s.image.height, { x: 920, y: top, w: 880, h: available - 64 }));
    text(s.image.caption ?? "", 920, bottom - 50, 880, 46, 24, c["ink-paper-2"]);
    cards.forEach((v, i) => {
      text(v.title, 120, top + i * 150, 740, 78, 34, c["ink-paper"], true);
      if (v.body) text(v.body, 120, top + 88 + i * 150, 740, 60, 28, c["ink-paper-2"]);
    });
    return scene;
  }
  if (layout === "TimelineSlide") {
    const h2 = Math.min(106, available / Math.max(1, cards.length));
    cards.forEach((v, i) => {
      const y = top + i * h2;
      text(v.eyebrow ?? String(i + 1).padStart(2, "0"), 120, y, 250, h2 - 14, 28, label, true, en);
      text(v.title, 410, y, 1320, 48, 32, c["ink-paper"], true);
      text(v.body ?? "", 410, y + 45, 1320, h2 - 50, 24, c["ink-paper-2"]);
      rect(120, y + h2 - 8, 1680, 1, c.rule);
    });
    return scene;
  }
  const columns = layout === "ConceptSlide" || layout === "QuestionsSlide" ? 2 : cards.length === 4 ? 2 : Math.min(3, Math.max(1, cards.length));
  const rows = Math.ceil(cards.length / columns), gap = 28, w = (1680 - gap * (columns - 1)) / columns, h = rows ? Math.min(available, (available - gap * (rows - 1)) / rows) : available;
  cards.forEach((v, i) => {
    const x = 120 + i % columns * (w + gap), y = top + Math.floor(i / columns) * (h + gap), navy = layout === "ResultsSlide";
    rect(x, y, w, h, navy ? c["navy-2"] : c["card-paper"], 16, navy ? void 0 : c.rule);
    const hasTag = Boolean(v.eyebrow) || layout === "QuestionsSlide";
    const compact = h < 280;
    if (hasTag) text(v.eyebrow ?? String(i + 1).padStart(2, "0"), x + 36, y + (compact ? 24 : 30), compact ? 60 : w - 72, 44, 24, navy ? c.gold : label, true, en);
    const tx = x + (compact && hasTag ? 110 : 36), ty = y + (compact ? 24 : hasTag ? 94 : 40);
    text(v.title, tx, ty, w - (tx - x) - 36, 80, 32, navy ? c.ink : c["ink-paper"], true);
    if (v.body) {
      const bodyY = compact ? y + 116 : ty + 102;
      const bodyH = y + h - bodyY - 28;
      if (bodyH < 64) throw new Error("\u672C\u6587\u306E\u5165\u308B\u9AD8\u3055\u304C\u8DB3\u308A\u307E\u305B\u3093\u3002\u9805\u76EE\u3092\u6E1B\u3089\u3059\u304B\u3001\u5225\u30DA\u30FC\u30B8\u3078\u5206\u3051\u3066\u304F\u3060\u3055\u3044");
      text(v.body, x + 36, bodyY, w - 72, bodyH, 28, navy ? c["ink-2"] : c["ink-paper-2"]);
    }
  });
  return scene;
}
function compileDeck(deck, assets = {}) {
  if (deck.designProfile !== DESIGN_PROFILE) throw new Error("\u30C7\u30B6\u30A4\u30F3\u7248\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093");
  if (typeof deck.sample !== "boolean" || typeof deck.title !== "string" || !deck.title.trim()) throw new Error("title\u3068sample\uFF08true/false\uFF09\u306F\u5FC5\u9808\u3067\u3059");
  if (!Array.isArray(deck.slides) || !deck.slides.length) throw new Error("\u7A7A\u306E\u30C7\u30C3\u30AD\u306F\u51FA\u529B\u3067\u304D\u307E\u305B\u3093");
  return deck.slides.map((s, i) => compileSlide(s, i + 1, assets, deck.sample));
}

export {
  composeBody,
  slides_profile_default,
  DESIGN_PROFILE,
  LAYOUTS,
  SLOT_LAYOUTS,
  resolveLayout,
  PROFILE,
  compileDeck
};
//# sourceMappingURL=chunk-VS7NARK4.js.map