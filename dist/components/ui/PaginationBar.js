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
		className: "flex items-center gap-2",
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
			children: [
				s,
				/* @__PURE__ */ l(n, {
					variant: "secondary",
					size: "sm",
					disabled: !t || o,
					onClick: i,
					children: "Previous page"
				}),
				/* @__PURE__ */ l(n, {
					variant: "secondary",
					size: "sm",
					disabled: !r || o,
					onClick: a,
					children: "Next page"
				})
			]
		});
	}
	return /* @__PURE__ */ l(f, {
		sizePicker: s,
		page: e.page,
		pageSize: e.pageSize,
		total: e.total,
		onPageChange: e.onPageChange,
		loading: e.loading
	});
}
function f({ sizePicker: t, page: n, pageSize: r, total: i, summary: o, showTotal: d = !1, loading: f = !1, onPageChange: p, className: m, ref: h, ...g }) {
	let [_, v] = s(i), y = f ? i ?? _ : i;
	Object.is(y, _) || v(y);
	let b = y == null ? 0 : Math.ceil(y / r), x = (n - 1) * r + 1, S = y == null ? 0 : Math.min(n * r, y), C = n > 1 && n > b, w = d && y != null && !(o === void 0 && C), T = typeof o == "function" ? y == null ? null : o(y) : o;
	return o === void 0 && y != null && (T = C ? `${y} in total` : `${Math.min(x, y)}–${S} of ${y}`), /* @__PURE__ */ u("div", {
		ref: h,
		...g,
		className: e("flex items-center justify-between", t && "flex-wrap gap-2", m),
		children: [/* @__PURE__ */ u("div", {
			className: "flex items-center gap-3",
			children: [t, /* @__PURE__ */ u("span", {
				role: "status",
				className: e("text-text-tertiary text-xs", !f && "ui-pagination-count"),
				children: [
					T,
					w && /* @__PURE__ */ u(c, { children: [
						T != null && " · ",
						y,
						" in total"
					] }),
					f && /* @__PURE__ */ u(c, { children: [(T != null || w) && " · ", "Loading results..."] })
				]
			})]
		}), /* @__PURE__ */ l(a, {
			page: n,
			totalPages: b,
			onPageChange: p,
			loading: f
		})]
	});
}
//#endregion
export { d as PaginationBar };
