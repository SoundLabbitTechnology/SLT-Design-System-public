// src/slides/shape-parts.ts
function roundedParts(box) {
  const { x, y, w, h } = box;
  if (w <= 0 || h <= 0) throw new Error("\u56F3\u5F62\u306E\u5E45\u3068\u9AD8\u3055\u306F\u6B63\u6570\u3067\u3059");
  const r = Math.min(box.radius ?? 0, w / 2, h / 2);
  if (!r) return [{ x, y, w, h }];
  if (w === h && r === w / 2) return [{ x, y, w, h, ellipse: true }];
  const parts = [];
  if (w > 2 * r) parts.push({ x: x + r, y, w: w - 2 * r, h });
  if (h > 2 * r) parts.push({ x, y: y + r, w, h: h - 2 * r });
  for (const [cx, cy] of [[x, y], [x + w - 2 * r, y], [x, y + h - 2 * r], [x + w - 2 * r, y + h - 2 * r]]) if (!parts.some((p) => p.ellipse && p.x === cx && p.y === cy)) parts.push({ x: cx, y: cy, w: 2 * r, h: 2 * r, ellipse: true });
  return parts;
}

export {
  roundedParts
};
//# sourceMappingURL=chunk-EOZPHC2W.js.map