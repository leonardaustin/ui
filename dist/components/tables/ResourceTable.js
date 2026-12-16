import { cn as e } from "../../lib/cn.js";
import { Table as t, TableBody as n, TableCell as r, TableEmptyRow as i, TableHead as a, TableHeaderCell as o, TableRow as s } from "./Table.js";
import { sortRows as c } from "./sortRows.js";
import { createElement as l, useMemo as u, useState as d } from "react";
import { jsx as f, jsxs as p } from "react/jsx-runtime";
import { ArrowDown as m, ArrowUp as h } from "lucide-react";
//#region src/components/tables/ResourceTable.tsx
var g = { "--ui-table-cell-padding-y": "0px" };
function _({ data: _, columns: v, getRowId: y, onRowClick: b, emptyMessage: x = "No data", sortKey: S, sortDir: C, onSortChange: w, caption: T, loading: E = !1, loadingMessage: D = "Loading…", className: O, tableProps: k, getRowProps: A, isRowSelected: j, ref: M, ...N }) {
	let P = w !== void 0, [F, I] = d(null), [L, R] = d("asc"), z = P ? S ?? null : F, B = P ? C ?? "asc" : L, V = u(() => P ? _ : c(_, v, z, B), [
		P,
		_,
		v,
		z,
		B
	]);
	function H(e) {
		let t = z === e && B === "asc" ? "desc" : "asc";
		if (P) {
			w(e, t);
			return;
		}
		I(e), R(t);
	}
	return /* @__PURE__ */ p(t, {
		...k,
		wrapperProps: {
			...N,
			ref: M
		},
		wrapperClassName: O,
		beforeTable: E && /* @__PURE__ */ f("span", {
			role: "status",
			className: "sr-only",
			children: D
		}),
		caption: T || void 0,
		captionClassName: "text-text-secondary px-3 py-2 text-left text-xs",
		"aria-busy": E || k?.["aria-busy"],
		className: e("font-data", !k?.compact && "text-xs", k?.className),
		style: {
			...g,
			...k?.style
		},
		children: [/* @__PURE__ */ f(a, { children: /* @__PURE__ */ f(s, { children: v.map((t) => /* @__PURE__ */ f(o, {
			pin: t.pin,
			lowPriority: t.lowPriority,
			align: t.align,
			className: e("text-2xs h-7", t.sortable && "hover:text-text-table-header-hover cursor-pointer select-none"),
			style: { width: t.width },
			sort: t.sortable ? z === t.key ? B === "asc" ? "ascending" : "descending" : "none" : void 0,
			children: t.sortable ? /* @__PURE__ */ p("button", {
				type: "button",
				onClick: () => H(t.key),
				"aria-label": t.sortLabel,
				style: { textTransform: "inherit" },
				className: "inline-flex cursor-pointer items-center gap-1 text-left focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
				children: [t.header, z === t.key && f(B === "asc" ? h : m, {
					"aria-hidden": "true",
					className: "h-3 w-3"
				})]
			}) : t.header
		}, t.key)) }) }), /* @__PURE__ */ f(n, { children: V.length === 0 ? /* @__PURE__ */ f(i, {
			colSpan: v.length,
			cellClassName: "h-32 px-0 text-center",
			children: E ? D : x
		}) : V.map((t) => {
			let n = A?.(t) ?? {}, i = j?.(t) ?? n["aria-selected"], a = i === !0 || i === "true";
			return /* @__PURE__ */ l(s, {
				tabIndex: b ? 0 : void 0,
				...n,
				key: y(t),
				selected: a,
				interactive: !!b,
				className: e("h-8", !a && "hover:bg-bg-hover", b && "focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-[-2px]", n.className),
				onClick: (e) => {
					n.onClick?.(e), e.defaultPrevented || b?.(t);
				},
				onKeyDown: (e) => {
					n.onKeyDown?.(e), !(!b || e.defaultPrevented || e.repeat || e.target !== e.currentTarget || e.key !== "Enter" && e.key !== " ") && (e.preventDefault(), b(t));
				}
			}, v.map((e) => /* @__PURE__ */ f(r, {
				pin: e.pin,
				lowPriority: e.lowPriority,
				align: e.align,
				nowrap: !e.wrap,
				className: e.cellClassName,
				onClick: e.interactive ? (e) => e.stopPropagation() : void 0,
				children: e.render(t)
			}, e.key)));
		}) })]
	});
}
//#endregion
export { _ as ResourceTable };
