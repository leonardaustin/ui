import { cn as e } from "../../lib/cn.js";
import { useControlSize as t } from "../../providers/ControlSizeContext.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { ChevronLeft as i, ChevronRight as a } from "lucide-react";
//#region src/components/tables/Pagination.tsx
function o({ page: o, totalPages: s, onPageChange: c, loading: l }) {
	let u = t();
	if (!(s > 1 || o > 1)) return null;
	let d = [];
	for (let e = 1; e <= s; e++) e === 1 || e === s || e >= o - 1 && e <= o + 1 ? d.push(e) : d[d.length - 1] !== "ellipsis" && d.push("ellipsis");
	return /* @__PURE__ */ r("div", {
		className: "ui-pagination flex items-center gap-1",
		"data-control-size": u,
		children: [
			/* @__PURE__ */ n("button", {
				type: "button",
				disabled: !l && o === 1,
				"aria-disabled": l || void 0,
				onClick: () => {
					l || c(o - 1);
				},
				className: e("text-text-tertiary flex h-7 w-7 items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-30", !l && "hover:text-text-primary hover:bg-bg-hover"),
				"aria-label": "Previous page",
				children: /* @__PURE__ */ n(i, { className: "h-3.5 w-3.5" })
			}),
			d.map((t, r) => t === "ellipsis" ? /* @__PURE__ */ n("span", {
				className: "text-text-tertiary flex h-7 w-7 items-center justify-center text-xs",
				children: "..."
			}, `e${r}`) : /* @__PURE__ */ n("button", {
				type: "button",
				"aria-current": t === o ? "page" : void 0,
				"aria-disabled": l || void 0,
				onClick: () => {
					!l && t !== o && c(t);
				},
				className: e("flex h-7 w-7 items-center justify-center rounded text-xs font-medium transition-colors duration-[100ms]", t === o ? "bg-accent text-text-on-accent" : "text-text-secondary", !l && t !== o && "hover:text-text-primary hover:bg-bg-hover"),
				children: t
			}, t)),
			/* @__PURE__ */ n("button", {
				type: "button",
				disabled: !l && o >= s,
				"aria-disabled": l || void 0,
				onClick: () => {
					l || c(o + 1);
				},
				className: e("text-text-tertiary flex h-7 w-7 items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-30", !l && "hover:text-text-primary hover:bg-bg-hover"),
				"aria-label": "Next page",
				children: /* @__PURE__ */ n(a, { className: "h-3.5 w-3.5" })
			})
		]
	});
}
//#endregion
export { o as Pagination };
