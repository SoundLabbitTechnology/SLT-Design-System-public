import {
  roundedParts
} from "./chunk-EOZPHC2W.js";
import {
  renderModernDeck
} from "./chunk-WIV7KTPF.js";
import {
  DESIGN_PROFILE,
  LAYOUTS,
  SLOT_LAYOUTS,
  composeBody,
  resolveLayout,
  slides_profile_default
} from "./chunk-VS7NARK4.js";

// src/slides/render-vessel.ts
var MASTERS = {
  S01: { id: "01", family: "cover", chrome: "frame" },
  S02: { id: "02", family: "paper", chrome: "full", maxItems: 4 },
  S03: { id: "03", family: "section", chrome: "frame" },
  S04: { id: "04", family: "paper", chrome: "full", maxItems: 3 },
  S05: { id: "06", family: "paper", chrome: "full", logoInset: true, maxItems: 3 },
  S09: { id: "07", family: "paper", chrome: "full", maxItems: 3 },
  S10: { id: "08", family: "paper", chrome: "full", maxItems: 4 },
  S16: { id: "05", family: "paper", chrome: "full", maxItems: 5 },
  S18: { id: "09", family: "paper", chrome: "full", maxItems: 5 },
  S20: { id: "16", family: "close", chrome: "frame" },
  S21: { id: "12", family: "paper", chrome: "full", maxItems: 3 },
  S23: { id: "14", family: "paper", chrome: "full" },
  S28: { id: "13", family: "paper", chrome: "full", maxItems: 4 },
  S29: { id: "15", family: "paper", chrome: "full", maxItems: 2 },
  S30: { id: "11", family: "paper", chrome: "full", maxItems: 4 },
  S31: { id: "10", family: "paper", chrome: "full", maxItems: 5 }
};
function escapeHtml(value) {
  return value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function text(value) {
  return escapeHtml(value ?? "");
}
function assertLimit(slot, count, max, label) {
  if (max != null && count > max) {
    throw new Error(`${slot} \u306E${label}\u306F ${max} \u307E\u3067\u3067\u3059\uFF08${count}\uFF09`);
  }
}
function pageLabel(page) {
  if (page == null) return "";
  return String(page).padStart(2, "0");
}
function chrome(master, slide) {
  const badge = `<p class="slt-slide__badge">Confidential</p>`;
  const footer = `<p class="slt-slide__footer">${text(slide.notes)}</p>`;
  if (master.chrome === "frame") {
    return `${badge}${footer}`;
  }
  const inset = master.logoInset ? " slt-slide__logo--inset" : "";
  const pageInset = master.logoInset ? " slt-slide__page--inset" : "";
  return [
    badge,
    `<p class="slt-slide__logo${inset}">Sound Labbit<br>Technology</p>`,
    slide.slot === "S21" ? "" : `<h1 class="slt-slide__title">${text(slide.headline)}</h1>`,
    footer,
    `<p class="slt-slide__page${pageInset}">${pageLabel(slide.page)}</p>`
  ].join("");
}
function body(master, slide) {
  const items = slide.items ?? [];
  assertLimit(slide.slot, items.length, master.maxItems, "items");
  switch (slide.slot) {
    case "S01":
      return `<div class="slt-slide__cover-lockup"><p>${text(slide.headline)}</p><p class="slt-slide__cover-sub">${items.map(text).join("<br>")}</p></div>`;
    case "S02":
      return `<ol class="slt-slide__agenda">${items.map((item) => `<li>${text(item)}</li>`).join("")}</ol>`;
    case "S03":
      return `<h1 class="slt-slide__section">${text(slide.headline)}</h1>`;
    case "S04":
      return `<div class="slt-slide__split"><div>${items.map((item) => `<p>${text(item)}</p>`).join("")}</div><div class="slt-slide__frame"></div></div>`;
    case "S16":
      return `<div class="slt-slide__who"><div class="slt-slide__frame"></div><dl>${items.map((item) => {
        const [label, value] = item.split("\uFF1A");
        return `<div><dt>${text(label)}</dt><dd>${text(value ?? "")}</dd></div>`;
      }).join("")}</dl></div>`;
    case "S05":
      return `<div class="slt-slide__claim"><div><h2>${text(slide.lead)}</h2>${items.map((item) => `<p>${text(item)}</p>`).join("")}</div><div class="slt-slide__bleed"></div></div>`;
    case "S09":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__cards slt-slide__cards--3">${items.map((item) => `<article><h2>${text(item)}</h2></article>`).join("")}</div>`;
    case "S10":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__cards slt-slide__cards--2">${items.map((item, i) => `<article><span>${i + 1}</span><h2>${text(item)}</h2></article>`).join("")}</div>`;
    case "S18":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__cards slt-slide__cards--5">${items.map((item) => `<article><h2>${text(item)}</h2></article>`).join("")}</div>`;
    case "S31":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><ol class="slt-slide__timeline">${items.map((item, i) => `<li><span>${i + 1}</span><p>${text(item)}</p></li>`).join("")}</ol>`;
    case "S30":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__kpis">${items.map((item) => `<article><p class="slt-slide__kpi">${text(item)}</p></article>`).join("")}</div>`;
    case "S21":
      return `<h2 class="slt-slide__statement">${text(slide.headline)}</h2><ul class="slt-slide__evidence">${items.map((item) => `<li>${text(item)}</li>`).join("")}</ul><p class="slt-slide__source">${text(slide.source)}</p>`;
    case "S28": {
      const left = slide.left ?? [];
      const right = slide.right ?? [];
      assertLimit(slide.slot, left.length, 4, "left");
      assertLimit(slide.slot, right.length, 4, "right");
      if (left.length !== right.length) {
        throw new Error("S28 \u306F\u5DE6\u53F3\u306E\u884C\u6570\u3092\u63C3\u3048\u3066\u304F\u3060\u3055\u3044");
      }
      const lines = (rows) => rows.map((row) => `<p>${text(row)}</p>`).join("");
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__compare"><div class="slt-slide__panel">${lines(left)}</div><div class="slt-slide__card">${lines(right)}</div></div>`;
    }
    case "S23": {
      const table = slide.table;
      if (!table) throw new Error("S23 \u306B\u306F table \u304C\u5FC5\u8981\u3067\u3059");
      if (table.columns.length > 4) throw new Error("S23 \u306E\u5217\u306F 4 \u307E\u3067\u3067\u3059");
      const heads = table.columns.map((col, i) => `<div class="slt-slide__th" data-col="${i}">${text(col)}</div>`).join("");
      const rows = table.rows.map(
        (row) => `<div class="slt-slide__th-row">${text(row.label)}</div>${row.cells.map((cell, i) => `<div class="slt-slide__td" data-col="${i}">${text(cell)}</div>`).join("")}`
      ).join("");
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__table" style="--cols:${table.columns.length}">${heads}${rows}</div>`;
    }
    case "S29":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__frames">${items.map((item) => `<figure><div class="slt-slide__frame"></div><figcaption>${text(item)}</figcaption></figure>`).join("")}</div>`;
    case "S20":
      return `<h1 class="slt-slide__close">${text(slide.headline)}</h1><div class="slt-slide__contact">${items.map((item) => `<p>${text(item)}</p>`).join("")}</div>`;
    default:
      return "";
  }
}
function renderSlide(slide) {
  const master = MASTERS[slide.slot];
  if (!master) {
    throw new Error(`${slide.slot} \u306F slt-html-vessel \u306E16\u30DE\u30B9\u30BF\u30FC\u306B\u3042\u308A\u307E\u305B\u3093`);
  }
  return `<article class="slt-slide" data-slot="${slide.slot}" data-master="${master.id}" data-family="${master.family}">${chrome(master, slide)}<div class="slt-slide__body">${body(master, slide)}</div></article>`;
}
function renderDeck(slides) {
  return slides.map(
    (slide, index) => renderSlide({
      ...slide,
      page: slide.page ?? index + 1,
      pageCount: slide.pageCount ?? slides.length
    })
  ).join("\n");
}

// src/slides/google.ts
var rgb = (hex) => ({ red: parseInt(hex.slice(1, 3), 16) / 255, green: parseInt(hex.slice(3, 5), 16) / 255, blue: parseInt(hex.slice(5, 7), 16) / 255 });
function createGoogleBodyRequests(slides, pages, prefix = "quality") {
  if (slides.length !== pages.length) throw new Error("\u30DA\u30FC\u30B8\u6570\u304C\u4E00\u81F4\u3057\u307E\u305B\u3093");
  const requests = [];
  let count = 0;
  const id = () => `${prefix}_${++count}`;
  const shape = (page, x, y, w, h, fill, type = "RECTANGLE", border) => {
    const objectId = id();
    requests.push(
      { createShape: { objectId, shapeType: type, elementProperties: { pageObjectId: page, size: { width: { magnitude: w / 2, unit: "PT" }, height: { magnitude: h / 2, unit: "PT" } }, transform: { scaleX: 1, scaleY: 1, translateX: x / 2, translateY: y / 2, unit: "PT" } } } },
      { updateShapeProperties: { objectId, shapeProperties: { shapeBackgroundFill: { solidFill: { color: { rgbColor: rgb(fill) } } }, outline: border ? { outlineFill: { solidFill: { color: { rgbColor: rgb(border) } } }, weight: { magnitude: 0.5, unit: "PT" }, dashStyle: "SOLID" } : { propertyState: "NOT_RENDERED" } }, fields: "shapeBackgroundFill,outline" } }
    );
    return objectId;
  };
  slides.forEach((slide, index) => {
    resolveLayout(slide);
    const page = pages[index], body2 = composeBody(slide, slides_profile_default);
    const existingTable = page.pageElements.find((e) => e.table);
    for (const e of page.pageElements) {
      if (e.image || e.table) continue;
      const n = Number(e.objectId.split("_i")[1]);
      if (e.objectId.startsWith("rev2_") || e.objectId.startsWith("quality_") || Number.isFinite(n) && n >= 14) requests.push({ deleteObject: { objectId: e.objectId } });
    }
    for (const node of body2.nodes) {
      if (node.kind === "rect") {
        const parts = roundedParts(node).map((part) => shape(page.objectId, part.x, part.y, part.w, part.h, node.fill, part.ellipse ? "ELLIPSE" : "RECTANGLE", node.border));
        if (parts.length > 1) requests.push({ groupObjects: { groupObjectId: id(), childrenObjectIds: parts } });
      } else if (node.kind === "text") {
        const objectId = id();
        requests.push(
          { createShape: { objectId, shapeType: "TEXT_BOX", elementProperties: { pageObjectId: page.objectId, size: { width: { magnitude: node.w / 2, unit: "PT" }, height: { magnitude: node.h / 2, unit: "PT" } }, transform: { scaleX: 1, scaleY: 1, translateX: node.x / 2, translateY: node.y / 2, unit: "PT" } } } },
          { updateShapeProperties: { objectId, shapeProperties: { shapeBackgroundFill: { propertyState: "NOT_RENDERED" }, outline: { propertyState: "NOT_RENDERED" }, contentAlignment: "TOP" }, fields: "shapeBackgroundFill,outline,contentAlignment" } },
          { insertText: { objectId, text: node.text ?? "", insertionIndex: 0 } },
          { updateTextStyle: { objectId, textRange: { type: "ALL" }, style: { fontFamily: node.font, fontSize: { magnitude: node.size / 2, unit: "PT" }, bold: node.bold ?? false, foregroundColor: { opaqueColor: { rgbColor: rgb(node.color) } } }, fields: "fontFamily,fontSize,bold,foregroundColor" } },
          { updateParagraphStyle: { objectId, textRange: { type: "ALL" }, style: { alignment: node.align === "center" ? "CENTER" : node.align === "right" ? "END" : "START", lineSpacing: (node.lineHeight ?? 1.5) * 100, spaceAbove: { magnitude: 0, unit: "PT" }, spaceBelow: { magnitude: 0, unit: "PT" } }, fields: "alignment,lineSpacing,spaceAbove,spaceBelow" } }
        );
      }
    }
    for (const table of body2.tables) {
      const objectId = existingTable?.objectId ?? id();
      if (!existingTable) requests.push({ createTable: { objectId, rows: table.rows.length, columns: table.columns.length, elementProperties: { pageObjectId: page.objectId, size: { width: { magnitude: table.w / 2, unit: "PT" }, height: { magnitude: 1, unit: "PT" } }, transform: { scaleX: 1, scaleY: 1, translateX: table.x / 2, translateY: table.y / 2, unit: "PT" } } } });
      else requests.push({ updatePageElementTransform: { objectId, applyMode: "ABSOLUTE", transform: { scaleX: 1, scaleY: 1, translateX: table.x / 2, translateY: table.y / 2, unit: "PT" } } });
      requests.push(...styleGoogleTable(objectId, table, !existingTable));
    }
  });
  return requests;
}
function styleGoogleTable(objectId, t, insert = false) {
  const c = slides_profile_default.color, requests = [];
  t.columns.forEach((w, i) => requests.push({ updateTableColumnProperties: { objectId, columnIndices: [i], tableColumnProperties: { columnWidth: { magnitude: w / 2, unit: "PT" } }, fields: "columnWidth" } }));
  t.heights.forEach((h, i) => requests.push({ updateTableRowProperties: { objectId, rowIndices: [i], tableRowProperties: { minRowHeight: { magnitude: h / 2, unit: "PT" } }, fields: "minRowHeight" } }));
  t.rows.forEach((row, ri) => row.forEach((value, ci) => {
    const cellLocation = { rowIndex: ri, columnIndex: ci }, range = { location: cellLocation, rowSpan: 1, columnSpan: 1 };
    if (insert) requests.push({ insertText: { objectId, cellLocation, text: value, insertionIndex: 0 } });
    requests.push(
      { updateTableCellProperties: { objectId, tableRange: range, tableCellProperties: { tableCellBackgroundFill: { solidFill: { color: { rgbColor: rgb(ri === 0 ? c["navy-2"] : ci === 0 ? c["table-label-surface"] : c["table-surface"]) } } }, contentAlignment: "MIDDLE" }, fields: "tableCellBackgroundFill,contentAlignment" } },
      { updateTextStyle: { objectId, cellLocation, textRange: { type: "ALL" }, style: { fontFamily: slides_profile_default.font.jp, fontSize: { magnitude: ri === 0 ? 15 : 14, unit: "PT" }, bold: ri === 0 || ci === 0 || ci === t.emphasis, foregroundColor: { opaqueColor: { rgbColor: rgb(ri === 0 ? c.ink : ci === t.emphasis ? c.accent : ci === 0 ? c["ink-paper-2"] : c["ink-paper"]) } } }, fields: "fontFamily,fontSize,bold,foregroundColor" } },
      { updateParagraphStyle: { objectId, cellLocation, textRange: { type: "ALL" }, style: { alignment: "START", lineSpacing: 150, spaceAbove: { magnitude: 0, unit: "PT" }, spaceBelow: { magnitude: 0, unit: "PT" }, indentStart: { magnitude: 10, unit: "PT" }, indentEnd: { magnitude: 10, unit: "PT" } }, fields: "alignment,lineSpacing,spaceAbove,spaceBelow,indentStart,indentEnd" } }
    );
  }));
  requests.push(
    { updateTableBorderProperties: { objectId, borderPosition: "ALL", tableBorderProperties: { tableBorderFill: { solidFill: { color: { rgbColor: rgb(c["table-rule"]) }, alpha: 1 } } }, fields: "tableBorderFill" } },
    { updateTableBorderProperties: { objectId, borderPosition: "ALL", tableBorderProperties: { tableBorderFill: { solidFill: { color: { rgbColor: rgb(c["table-rule"]) } } }, weight: { magnitude: 0.75, unit: "PT" }, dashStyle: "SOLID" }, fields: "tableBorderFill,weight,dashStyle" } }
  );
  return requests;
}
export {
  DESIGN_PROFILE,
  LAYOUTS,
  SLOT_LAYOUTS,
  createGoogleBodyRequests,
  renderDeck,
  renderModernDeck,
  renderSlide,
  styleGoogleTable
};
//# sourceMappingURL=index.js.map