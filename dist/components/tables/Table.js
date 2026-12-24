import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { useSurface as i } from "../../providers/SurfaceContext.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
import { ArrowDown as s, ArrowUp as c, ArrowUpDown as l } from "lucide-react";
//#region src/components/tables/Table.tsx
function u(e) {
	return n("Table", e.className), t(!!(e.caption || e["aria-label"]), "Table:name", "[ui/Table] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), /* @__PURE__ */ a(f, { ...e });
}
function d(e) {
	if (!e || typeof ResizeObserver > "u") return;
	let t = () => e.toggleAttribute("data-overflow", e.scrollWidth > e.clientWidth);
	t();
	let n = new ResizeObserver(t);
	return n.observe(e), n.observe(e.lastElementChild), () => n.disconnect();
}
function f({ scrollLabel: t, standalone: n, variant: r, density: s, rowDividers: c = !0, headerAppearance: l, striped: u = !1, caption: f, captionHidden: p = !1, stickyHeader: m = !1, maxHeight: h, className: g, children: _, beforeTable: v, ...y }) {
	let b = i(), x = !n && b === "card";
	return /* @__PURE__ */ o("div", {
		ref: d,
		role: t ? "region" : void 0,
		"aria-label": t,
		tabIndex: t ? 0 : void 0,
		className: e("ui-table-wrap", x && "ui-table-wrap-embedded"),
		style: {
			maxHeight: h,
			...x && {
				inlineSize: "auto",
				marginInline: "calc(var(--spacing) * 2)"
			},
			...h ? { overflow: "auto" } : {}
		},
		children: [v, /* @__PURE__ */ o("table", {
			...y,
			className: e("ui-table", (r === "log" || s === "compact") && "ui-table-compact", r === "log" && "font-mono", c && "ui-table-row-dividers", u === "subtle" ? "ui-table-striped-subtle" : u && "ui-table-striped", l === "plain" && "ui-table-header-plain", l === "band" && "ui-table-header-band", m && "ui-table-sticky", g),
			children: [f != null && /* @__PURE__ */ a("caption", {
				className: p ? "sr-only" : "ui-table-caption",
				children: p ? f : /* @__PURE__ */ a("span", { children: f })
			}), _]
		})]
	});
}
function p({ className: t, ...r }) {
	return n("TableHead", t), /* @__PURE__ */ a("thead", {
		...r,
		className: e("ui-table-head", t)
	});
}
function m({ className: t, ...r }) {
	return n("TableBody", t), /* @__PURE__ */ a("tbody", {
		...r,
		className: e("ui-table-body", t)
	});
}
function h({ className: t, ...r }) {
	return n("TableFoot", t), /* @__PURE__ */ a("tfoot", {
		...r,
		className: e("ui-table-foot", t)
	});
}
function g(e) {
	return n("TableRow", e.className), /* @__PURE__ */ a(_, { ...e });
}
function _({ selected: t, interactive: n = !1, className: r, ...i }) {
	return /* @__PURE__ */ a("tr", {
		...i,
		"data-selected": t ? "" : void 0,
		className: e("ui-table-row", n && "ui-table-interactive", r)
	});
}
function v(e) {
	return n("TableHeaderCell", e.className), /* @__PURE__ */ a(y, { ...e });
}
function y({ pin: t, lowPriority: n = !1, numeric: i = !1, align: u, sort: d, onSort: f, scope: p = "col", className: m, style: h, children: g, ..._ }) {
	let v = r() === "comfortable", y = d ?? _["aria-sort"], b = y === "ascending" ? "descending" : "ascending";
	return /* @__PURE__ */ a("th", {
		..._,
		"data-ui-pin": t,
		scope: p,
		"aria-sort": y ?? (f ? "none" : void 0),
		className: e("ui-table-header-cell", n && "ui-table-low-priority", i && "ui-table-numeric", m),
		style: {
			...u ? { textAlign: u } : {},
			...h
		},
		children: f ? /* @__PURE__ */ o("button", {
			type: "button",
			className: e("ui-table-sort-button", v && "ui-touch-target"),
			onClick: () => f(b),
			children: [
				g,
				/* @__PURE__ */ o("span", {
					className: "sr-only",
					children: [" Sort ", b]
				}),
				/* @__PURE__ */ a("span", {
					className: "ui-table-sort-indicator",
					"aria-hidden": "true",
					children: a(y === "ascending" ? c : y === "descending" ? s : l, {})
				})
			]
		}) : g
	});
}
function b(e) {
	return n("TableCell", e.className), /* @__PURE__ */ a(x, { ...e });
}
function x({ pin: t, lowPriority: n = !1, numeric: r = !1, align: i, nowrap: o = !1, className: s, style: c, ...l }) {
	return /* @__PURE__ */ a("td", {
		...l,
		"data-ui-pin": t,
		className: e("ui-table-cell", n && "ui-table-low-priority", r && "ui-table-numeric", o && "ui-table-nowrap", s),
		style: {
			...i ? { textAlign: i } : {},
			...c
		}
	});
}
function S({ colSpan: r, children: i, className: o, ...s }) {
	return n("TableEmptyRow", o), t(r > 0, "TableEmptyRow:colSpan", "[ui/TableEmptyRow] Supply colSpan (T6). See RULEBOOK.md#t6."), /* @__PURE__ */ a("tr", {
		...s,
		className: e("ui-table-empty-row", o),
		children: /* @__PURE__ */ a("td", {
			colSpan: r,
			className: "ui-table-empty-cell",
			children: i
		})
	});
}
//#endregion
export { f as InternalTable, x as InternalTableCell, y as InternalTableHeaderCell, _ as InternalTableRow, u as Table, m as TableBody, b as TableCell, S as TableEmptyRow, h as TableFoot, p as TableHead, v as TableHeaderCell, g as TableRow };
