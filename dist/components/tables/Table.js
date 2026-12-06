import { cn as e } from "../../lib/cn.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { ArrowDown as r, ArrowUp as i, ArrowUpDown as a } from "lucide-react";
//#region src/components/tables/Table.tsx
function o({ appearance: r = "framed", compact: i = !1, striped: a = !1, headerAppearance: o = "default", caption: s, captionHidden: c = !1, captionClassName: l, stickyHeader: u = !1, maxHeight: d, wrapperClassName: f, wrapperProps: p, beforeTable: m, className: h, children: g, ..._ }) {
	return /* @__PURE__ */ n("div", {
		...p,
		className: e("ui-table-wrap", r === "embedded" && "ui-table-wrap-embedded", p?.className, f),
		style: {
			maxHeight: d,
			...d ? { overflow: "auto" } : {},
			...p?.style
		},
		children: [m, /* @__PURE__ */ n("table", {
			..._,
			className: e("ui-table", i && "ui-table-compact", a && "ui-table-striped", o === "band" && "ui-table-header-band", u && "ui-table-sticky", h),
			children: [s != null && /* @__PURE__ */ t("caption", {
				className: e(c && "sr-only", l),
				children: s
			}), g]
		})]
	});
}
function s({ className: n, ...r }) {
	return /* @__PURE__ */ t("thead", {
		...r,
		className: e("ui-table-head", n)
	});
}
function c({ className: n, ...r }) {
	return /* @__PURE__ */ t("tbody", {
		...r,
		className: e("ui-table-body", n)
	});
}
function l({ className: n, ...r }) {
	return /* @__PURE__ */ t("tfoot", {
		...r,
		className: e("ui-table-foot", n)
	});
}
function u({ selected: n, interactive: r = !1, className: i, ...a }) {
	return /* @__PURE__ */ t("tr", {
		...a,
		"data-selected": n ? "" : void 0,
		className: e("ui-table-row", r && "ui-table-interactive", i)
	});
}
function d({ lowPriority: o = !1, numeric: s = !1, align: c, sort: l, onSort: u, scope: d = "col", className: f, style: p, children: m, ...h }) {
	let g = l ?? h["aria-sort"], _ = g === "ascending" ? "descending" : "ascending";
	return /* @__PURE__ */ t("th", {
		...h,
		scope: d,
		"aria-sort": g ?? (u ? "none" : void 0),
		className: e("ui-table-header-cell", o && "ui-table-low-priority", s && "ui-table-numeric", f),
		style: {
			...c ? { textAlign: c } : {},
			...p
		},
		children: u ? /* @__PURE__ */ n("button", {
			type: "button",
			className: "ui-table-sort-button",
			onClick: () => u(_),
			children: [
				m,
				/* @__PURE__ */ n("span", {
					className: "sr-only",
					children: [" Sort ", _]
				}),
				/* @__PURE__ */ t("span", {
					className: "ui-table-sort-indicator",
					"aria-hidden": "true",
					children: t(g === "ascending" ? i : g === "descending" ? r : a, {})
				})
			]
		}) : m
	});
}
function f({ lowPriority: n = !1, numeric: r = !1, align: i, nowrap: a = !1, className: o, style: s, ...c }) {
	return /* @__PURE__ */ t("td", {
		...c,
		className: e("ui-table-cell", n && "ui-table-low-priority", r && "ui-table-numeric", a && "ui-table-nowrap", o),
		style: {
			...i ? { textAlign: i } : {},
			...s
		}
	});
}
function p({ colSpan: n, cellClassName: r, children: i, className: a, ...o }) {
	return /* @__PURE__ */ t("tr", {
		...o,
		className: e("ui-table-empty-row", a),
		children: /* @__PURE__ */ t("td", {
			colSpan: n,
			className: e("ui-table-empty-cell", r),
			children: i
		})
	});
}
//#endregion
export { o as Table, c as TableBody, f as TableCell, p as TableEmptyRow, l as TableFoot, s as TableHead, d as TableHeaderCell, u as TableRow };
