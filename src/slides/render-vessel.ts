/**
 * slt-html-vessel — 16マスターへ DeckSpec の文字列を差し込む。
 * 寸法は slide-vessel.css。色と型は semantic token（--slide-* / --shape-radius-*）。
 * 旧版の互換入力は renderSlide / renderDeck が保持する。
 */

export type SlideTable = {
  columns: string[];
  rows: { label: string; cells: string[] }[];
};

export type SlideContent = {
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

type Master = {
  id: string;
  family: "cover" | "section" | "close" | "paper";
  chrome: "frame" | "full";
  logoInset?: boolean;
  maxItems?: number;
};

const MASTERS: Record<string, Master> = {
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
  S31: { id: "10", family: "paper", chrome: "full", maxItems: 5 },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function text(value: string | undefined): string {
  return escapeHtml(value ?? "");
}

function assertLimit(slot: string, count: number, max: number | undefined, label: string) {
  if (max != null && count > max) {
    throw new Error(`${slot} の${label}は ${max} までです（${count}）`);
  }
}

function pageLabel(page: number | undefined): string {
  if (page == null) return "";
  return String(page).padStart(2, "0");
}

function chrome(master: Master, slide: SlideContent): string {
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
    `<p class="slt-slide__page${pageInset}">${pageLabel(slide.page)}</p>`,
  ].join("");
}

function body(master: Master, slide: SlideContent): string {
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
        const [label, value] = item.split("：");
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
        throw new Error("S28 は左右の行数を揃えてください");
      }
      const lines = (rows: string[]) => rows.map((row) => `<p>${text(row)}</p>`).join("");
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__compare"><div class="slt-slide__panel">${lines(left)}</div><div class="slt-slide__card">${lines(right)}</div></div>`;
    }
    case "S23": {
      const table = slide.table;
      if (!table) throw new Error("S23 には table が必要です");
      if (table.columns.length > 4) throw new Error("S23 の列は 4 までです");
      const heads = table.columns
        .map((col, i) => `<div class="slt-slide__th" data-col="${i}">${text(col)}</div>`)
        .join("");
      const rows = table.rows
        .map(
          (row) =>
            `<div class="slt-slide__th-row">${text(row.label)}</div>${row.cells
              .map((cell, i) => `<div class="slt-slide__td" data-col="${i}">${text(cell)}</div>`)
              .join("")}`
        )
        .join("");
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__table" style="--cols:${table.columns.length}">${heads}${rows}</div>`;
    }
    case "S29":
      return `<p class="slt-slide__lead">${text(slide.lead)}</p><div class="slt-slide__frames">${items
        .map((item) => `<figure><div class="slt-slide__frame"></div><figcaption>${text(item)}</figcaption></figure>`)
        .join("")}</div>`;
    case "S20":
      return `<h1 class="slt-slide__close">${text(slide.headline)}</h1><div class="slt-slide__contact">${items.map((item) => `<p>${text(item)}</p>`).join("")}</div>`;
    default:
      return "";
  }
}

export function renderSlide(slide: SlideContent): string {
  const master = MASTERS[slide.slot];
  if (!master) {
    throw new Error(`${slide.slot} は slt-html-vessel の16マスターにありません`);
  }
  return `<article class="slt-slide" data-slot="${slide.slot}" data-master="${master.id}" data-family="${master.family}">${chrome(master, slide)}<div class="slt-slide__body">${body(master, slide)}</div></article>`;
}

export function renderDeck(slides: SlideContent[]): string {
  return slides
    .map((slide, index) =>
      renderSlide({
        ...slide,
        page: slide.page ?? index + 1,
        pageCount: slide.pageCount ?? slides.length,
      })
    )
    .join("\n");
}
