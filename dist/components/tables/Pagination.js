import { cn as e } from "../../lib/cn.js";
import { Fragment as t, jsx as n, jsxs as r } from "react/jsx-runtime";
import { ChevronLeft as i, ChevronRight as a } from "lucide-react";
//#region src/components/tables/Pagination.tsx
function o({ page: o, totalPages: s, onPageChange: c, loading: l = !1, keepNavigation: u = !1, total: d, summary: f, className: p, ref: m, ...h }) {
	let g = s > 1 || u && o > 1, _ = !g && !l && d === void 0 && f == null, v = f !== null && (l || d !== void 0 || f !== void 0), y = [];
	for (let e = 1; e <= s; e++) e === 1 || e === s || e >= o - 1 && e <= o + 1 ? y.push(e) : y[y.length - 1] !== "ellipsis" && y.push("ellipsis");
	return /* @__PURE__ */ r("div", {
		ref: m,
		...h,
		className: _ ? "contents" : e("flex items-center gap-1", p),
		children: [/* @__PURE__ */ n("span", {
			role: "status",
			className: v ? "text-text-tertiary text-xs" : "sr-only",
			children: v && (l ? "Loading results..." : f === void 0 ? `${d} in total` : typeof f == "function" ? f(d) : f)
		}), g && /* @__PURE__ */ r(t, { children: [
			/* @__PURE__ */ n("button", {
				type: "button",
				disabled: !(u && l) && o === 1,
				"aria-disabled": l || void 0,
				onClick: () => {
					l || c(o - 1);
				},
				className: e("text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-30", l && "cursor-not-allowed opacity-30"),
				"aria-label": "Previous page",
				children: /* @__PURE__ */ n(i, { className: "h-3.5 w-3.5" })
			}),
			y.map((t, r) => t === "ellipsis" ? /* @__PURE__ */ n("span", {
				className: "text-text-tertiary flex h-7 w-7 items-center justify-center text-xs",
				children: "..."
			}, `e${r}`) : /* @__PURE__ */ n("button", {
				type: "button",
				"aria-disabled": l || void 0,
				onClick: () => {
					l || c(t);
				},
				className: e("flex h-7 w-7 cursor-pointer items-center justify-center rounded text-xs font-medium", l && "cursor-not-allowed", "transition-colors duration-[100ms]", t === o ? "bg-accent text-text-on-accent" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
				children: t
			}, t)),
			/* @__PURE__ */ n("button", {
				type: "button",
				disabled: !(u && l) && o >= s,
				"aria-disabled": l || void 0,
				onClick: () => {
					l || c(o + 1);
				},
				className: e("text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-30", l && "cursor-not-allowed opacity-30"),
				"aria-label": "Next page",
				children: /* @__PURE__ */ n(a, { className: "h-3.5 w-3.5" })
			})
		] })]
	});
}
//#endregion
export { o as Pagination };
