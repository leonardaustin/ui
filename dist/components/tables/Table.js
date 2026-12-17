import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useSurface as r } from "../../providers/SurfaceContext.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { ArrowDown as o, ArrowUp as s, ArrowUpDown as c } from "lucide-react";
//#region src/components/tables/Table.tsx
function l(e) {
	return n("Table", e.className), t(!!(e.caption || e["aria-label"]), "Table:name", "[ui/Table] Supply caption or aria-label (T11). See RULEBOOK.md#t11."), /* @__PURE__ */ i(u, { ...e });
}
function u({ scrollLabel: t, standalone: n, variant: o, density: s, rowDividers: c, headerAppearance: l, striped: u = !1, caption: d, captionHidden: f = !1, stickyHeader: p = !1, maxHeight: m, className: h, children: g, beforeTable: _, ...v }) {
	let y = r(), b = !n && y === "card", x = b || !n && y === "table-page";
	return /* @__PURE__ */ a("div", {
		role: t ? "region" : void 0,
		"aria-label": t,
		tabIndex: t ? 0 : void 0,
		className: e("ui-table-wrap", x && "ui-table-wrap-embedded"),
		style: {
			maxHeight: m,
			...b && {
				inlineSize: "auto",
				marginInline: "calc(var(--spacing) * 2)"
			},
			...m ? { overflow: "auto" } : {}
		},
		children: [_, /* @__PURE__ */ a("table", {
			...v,
			className: e("ui-table", (o === "log" || s === "compact") && "ui-table-compact", o === "log" && "font-mono", (c ?? !x) && "ui-table-row-dividers", u === "subtle" ? "ui-table-striped-subtle" : (b || u) && "ui-table-striped", l === "plain" && "ui-table-header-plain", l === "band" && "ui-table-header-band", p && "ui-table-sticky", h),
			children: [d != null && /* @__PURE__ */ i("caption", {
				className: f ? "sr-only" : void 0,
				children: d
			}), g]
		})]
	});
}
function d({ className: t, ...r }) {
	return n("TableHead", t), /* @__PURE__ */ i("thead", {
		...r,
		className: e("ui-table-head", t)
	});
}
function f({ className: t, ...r }) {
	return n("TableBody", t), /* @__PURE__ */ i("tbody", {
		...r,
		className: e("ui-table-body", t)
	});
}
function p({ className: t, ...r }) {
	return n("TableFoot", t), /* @__PURE__ */ i("tfoot", {
		...r,
		className: e("ui-table-foot", t)
	});
}
function m(e) {
	return n("TableRow", e.className), /* @__PURE__ */ i(h, { ...e });
}
function h({ selected: t, interactive: n = !1, className: r, ...a }) {
	return /* @__PURE__ */ i("tr", {
		...a,
		"data-selected": t ? "" : void 0,
		className: e("ui-table-row", n && "ui-table-interactive", r)
	});
}
function g(e) {
	return n("TableHeaderCell", e.className), /* @__PURE__ */ i(_, { ...e });
}
function _({ pin: t, lowPriority: n = !1, numeric: r = !1, align: l, sort: u, onSort: d, scope: f = "col", className: p, style: m, children: h, ...g }) {
	let _ = u ?? g["aria-sort"], v = _ === "ascending" ? "descending" : "ascending";
	return /* @__PURE__ */ i("th", {
		...g,
		"data-ui-pin": t,
		scope: f,
		"aria-sort": _ ?? (d ? "none" : void 0),
		className: e("ui-table-header-cell", n && "ui-table-low-priority", r && "ui-table-numeric", p),
		style: {
			...l ? { textAlign: l } : {},
			...m
		},
		children: d ? /* @__PURE__ */ a("button", {
			type: "button",
			className: "ui-table-sort-button",
			onClick: () => d(v),
			children: [
				h,
				/* @__PURE__ */ a("span", {
					className: "sr-only",
					children: [" Sort ", v]
				}),
				/* @__PURE__ */ i("span", {
					className: "ui-table-sort-indicator",
					"aria-hidden": "true",
					children: i(_ === "ascending" ? s : _ === "descending" ? o : c, {})
				})
			]
		}) : h
	});
}
function v(e) {
	return n("TableCell", e.className), /* @__PURE__ */ i(y, { ...e });
}
function y({ pin: t, lowPriority: n = !1, numeric: r = !1, align: a, nowrap: o = !1, className: s, style: c, ...l }) {
	return /* @__PURE__ */ i("td", {
		...l,
		"data-ui-pin": t,
		className: e("ui-table-cell", n && "ui-table-low-priority", r && "ui-table-numeric", o && "ui-table-nowrap", s),
		style: {
			...a ? { textAlign: a } : {},
			...c
		}
	});
}
function b({ colSpan: r, children: a, className: o, ...s }) {
	return n("TableEmptyRow", o), t(r > 0, "TableEmptyRow:colSpan", "[ui/TableEmptyRow] Supply colSpan (T6). See RULEBOOK.md#t6."), /* @__PURE__ */ i("tr", {
		...s,
		className: e("ui-table-empty-row", o),
		children: /* @__PURE__ */ i("td", {
			colSpan: r,
			className: "ui-table-empty-cell",
			children: a
		})
	});
}
//#endregion
export { u as InternalTable, y as InternalTableCell, _ as InternalTableHeaderCell, h as InternalTableRow, l as Table, f as TableBody, v as TableCell, b as TableEmptyRow, p as TableFoot, d as TableHead, g as TableHeaderCell, m as TableRow };
