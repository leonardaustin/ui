import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Button as n } from "./Button.js";
import { checkRequired as r } from "./checkRequired.js";
import i from "./SelectListbox.js";
import { Pagination as a } from "../tables/Pagination.js";
import { useId as o, useState as s } from "react";
import { Fragment as c, jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/ui/PaginationBar.tsx
function d(e) {
	if (t("PaginationBar", e.mode === void 0 ? e.className : void 0), e.mode === "cursor") {
		let { hasNext: t, hasPrev: n, onNext: i, onPrev: a } = e;
		r("PaginationBar", "T9", {
			hasNext: t,
			hasPrev: n,
			onNext: i,
			onPrev: a
		});
	} else {
		let { page: t, pageSize: n, onPageChange: i } = e;
		r("PaginationBar", "T9", {
			page: t,
			pageSize: n,
			onPageChange: i,
			...e.mode === "offset" && { total: e.total }
		});
	}
	e.mode && (e.pageSizeOptions || e.onPageSizeChange) && r("PaginationBar", "T9", {
		pageSizeOptions: e.pageSizeOptions,
		pageSize: e.pageSize,
		onPageSizeChange: e.onPageSizeChange
	});
	let a = o();
	if (e.mode === void 0) return /* @__PURE__ */ l(f, { ...e });
	let s = e.pageSizeOptions && /* @__PURE__ */ u("div", {
		className: "relative flex items-center gap-2",
		children: [/* @__PURE__ */ l("span", {
			id: a,
			className: "ui-pagination-count text-text-secondary text-xs",
			children: "Rows per page"
		}), /* @__PURE__ */ l(i, {
			kind: "field",
			name: "",
			"aria-labelledby": a,
			disabled: e.loading,
			value: String(e.pageSize),
			options: e.pageSizeOptions.map((e) => ({
				value: String(e),
				label: String(e)
			})),
			onValueChange: (t) => e.onPageSizeChange(Number(t))
		})]
	});
	if (e.mode === "cursor") {
		let { hasPrev: t, hasNext: r, onPrev: i, onNext: a, loading: o } = e;
		return /* @__PURE__ */ u("div", {
			className: "flex flex-wrap items-center justify-end gap-1",
			children: [s, /* @__PURE__ */ u("div", {
				className: "ui-pagination flex items-center gap-1",
				children: [/* @__PURE__ */ l(n, {
					variant: "secondary",
					size: "sm",
					disabled: !t || o,
					onClick: i,
					children: "Previous page"
				}), /* @__PURE__ */ l(n, {
					variant: "secondary",
					size: "sm",
					disabled: !r || o,
					onClick: a,
					children: "Next page"
				})]
			})]
		});
	}
	return /* @__PURE__ */ l(f, {
		sizePicker: s,
		page: e.page,
		pageSize: e.pageSize,
		total: e.total,
		onPageChange: e.onPageChange,
		loading: e.loading,
		announceLoading: e.announceLoading
	});
}
function f({ sizePicker: t, page: n, pageSize: r, total: i, summary: o, showTotal: d = !1, loading: f = !1, announceLoading: p = !0, onPageChange: m, className: h, ref: g, ..._ }) {
	let [v, y] = s(i), b = f ? i ?? v : i;
	Object.is(b, v) || y(b);
	let x = b == null ? 0 : Math.ceil(b / r), S = (n - 1) * r + 1, C = b == null ? 0 : Math.min(n * r, b), w = n > 1 && n > x, T = d && b != null && !(o === void 0 && w), E = typeof o == "function" ? b == null ? null : o(b) : o;
	return o === void 0 && b != null && (E = w ? `${b} in total` : `${Math.min(S, b)}–${C} of ${b}`), /* @__PURE__ */ u("div", {
		ref: g,
		..._,
		className: e("ui-pagination-pages flex items-center justify-between", t && "flex-wrap gap-2", h),
		children: [/* @__PURE__ */ u("div", {
			className: "relative flex items-center gap-3",
			children: [t, /* @__PURE__ */ u("span", {
				role: "status",
				className: e("text-text-tertiary text-xs", !f && "ui-pagination-count"),
				children: [
					E,
					T && /* @__PURE__ */ u(c, { children: [
						E != null && " · ",
						b,
						" in total"
					] }),
					f && /* @__PURE__ */ u("span", {
						"aria-hidden": !p || void 0,
						children: [(E != null || T) && " · ", "Loading results..."]
					})
				]
			})]
		}), /* @__PURE__ */ l(a, {
			page: n,
			totalPages: x,
			onPageChange: m,
			loading: f
		})]
	});
}
//#endregion
export { d as PaginationBar };
