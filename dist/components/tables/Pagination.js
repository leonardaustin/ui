import { cn as e } from "../../lib/cn.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
import { ChevronLeft as r, ChevronRight as i } from "lucide-react";
//#region src/components/tables/Pagination.tsx
function a({ page: a, totalPages: o, onPageChange: s, loading: c }) {
	if (!(o > 1 || a > 1)) return null;
	let l = [];
	for (let e = 1; e <= o; e++) e === 1 || e === o || e >= a - 1 && e <= a + 1 ? l.push(e) : l[l.length - 1] !== "ellipsis" && l.push("ellipsis");
	return /* @__PURE__ */ n("div", {
		className: "ui-pagination flex items-center gap-1",
		children: [
			/* @__PURE__ */ t("button", {
				type: "button",
				disabled: !c && a === 1,
				"aria-disabled": c || void 0,
				onClick: () => {
					c || s(a - 1);
				},
				className: e("text-text-tertiary flex h-7 w-7 items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-30", !c && "hover:text-text-primary hover:bg-bg-hover"),
				"aria-label": "Previous page",
				children: /* @__PURE__ */ t(r, { className: "h-3.5 w-3.5" })
			}),
			l.map((n, r) => n === "ellipsis" ? /* @__PURE__ */ t("span", {
				className: "text-text-tertiary flex h-7 w-7 items-center justify-center text-xs",
				children: "..."
			}, `e${r}`) : /* @__PURE__ */ t("button", {
				type: "button",
				"aria-current": n === a ? "page" : void 0,
				"aria-disabled": c || void 0,
				onClick: () => {
					c || s(n);
				},
				className: e("flex h-7 w-7 items-center justify-center rounded text-xs font-medium transition-colors duration-[100ms]", n === a ? "bg-accent text-text-on-accent" : "text-text-secondary", !c && n !== a && "hover:text-text-primary hover:bg-bg-hover"),
				children: n
			}, n)),
			/* @__PURE__ */ t("button", {
				type: "button",
				disabled: !c && a >= o,
				"aria-disabled": c || void 0,
				onClick: () => {
					c || s(a + 1);
				},
				className: e("text-text-tertiary flex h-7 w-7 items-center justify-center rounded disabled:cursor-not-allowed disabled:opacity-30", !c && "hover:text-text-primary hover:bg-bg-hover"),
				"aria-label": "Next page",
				children: /* @__PURE__ */ t(i, { className: "h-3.5 w-3.5" })
			})
		]
	});
}
//#endregion
export { a as Pagination };
