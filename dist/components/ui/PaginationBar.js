import { cn as e } from "../../lib/cn.js";
import { SelectDropdown as t } from "./SelectDropdown.js";
import { Pagination as n } from "../tables/Pagination.js";
import { useState as r } from "react";
import { Fragment as i, jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/PaginationBar.tsx
var s = [
	{
		value: "10",
		label: "10 per page"
	},
	{
		value: "25",
		label: "25 per page"
	},
	{
		value: "50",
		label: "50 per page"
	}
];
function c({ page: c, pageSize: l, total: u, summary: d, showTotal: f = !1, loading: p = !1, pageSizeOptions: m = s, onPageChange: h, onPageSizeChange: g, className: _, ref: v, ...y }) {
	let [b, x] = r(u), S = p ? u ?? b : u;
	Object.is(S, b) || x(S);
	let C = S == null ? 0 : Math.ceil(S / l), w = (c - 1) * l + 1, T = S == null ? 0 : Math.min(c * l, S), E = c > 1 && c > C, D = f && S != null && !(d === void 0 && E), O = typeof d == "function" ? S == null ? null : d(S) : d;
	return d === void 0 && S != null && (O = E ? `${S} in total` : `${Math.min(w, S)}–${T} of ${S}`), /* @__PURE__ */ o("div", {
		ref: v,
		...y,
		className: e("flex items-center justify-between", _),
		children: [/* @__PURE__ */ o("div", {
			className: "flex items-center gap-3",
			children: [g && /* @__PURE__ */ a(t, {
				size: "sm",
				value: String(l),
				onValueChange: (e) => g(Number(e)),
				options: m,
				className: "w-28",
				role: "group",
				"aria-busy": p || void 0
			}), /* @__PURE__ */ o("span", {
				role: "status",
				className: e("text-text-tertiary text-xs", !p && "ui-pagination-count"),
				children: [
					O,
					D && /* @__PURE__ */ o(i, { children: [
						O != null && " · ",
						S,
						" in total"
					] }),
					p && /* @__PURE__ */ o(i, { children: [(O != null || D) && " · ", "Loading results..."] })
				]
			})]
		}), /* @__PURE__ */ a(n, {
			keepNavigation: !0,
			page: c,
			totalPages: C,
			onPageChange: h,
			loading: p,
			summary: null
		})]
	});
}
//#endregion
export { c as PaginationBar };
