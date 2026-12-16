import { cn as e } from "../../lib/cn.js";
import { jsx as t, jsxs as n } from "react/jsx-runtime";
//#region src/components/ui/AuthCard.tsx
function r({ title: r, subtitle: i, icon: a, logo: o, children: s, footer: c, className: l, ref: u, ...d }) {
	return /* @__PURE__ */ t("div", {
		ref: u,
		...d,
		className: e("relative z-10 w-full max-w-sm", l),
		children: /* @__PURE__ */ n("div", {
			className: "bg-bg-secondary border-border rounded-lg border p-8 shadow-lg",
			children: [
				/* @__PURE__ */ n("div", {
					className: "mb-6 flex flex-col items-center",
					children: [
						o == null ? a ? /* @__PURE__ */ t("div", {
							className: "bg-accent-muted mb-3 flex h-12 w-12 items-center justify-center rounded-xl",
							children: /* @__PURE__ */ t(a, { className: "text-accent h-6 w-6" })
						}) : null : /* @__PURE__ */ t("div", {
							className: "mb-3 text-center",
							children: o
						}),
						/* @__PURE__ */ t("h1", {
							className: "text-text-primary text-lg font-semibold",
							children: r
						}),
						i && /* @__PURE__ */ t("p", {
							className: "text-text-secondary mt-1 text-xs",
							children: i
						})
					]
				}),
				s,
				c && /* @__PURE__ */ t("p", {
					className: "text-text-secondary mt-6 text-center text-xs",
					children: c
				})
			]
		})
	});
}
//#endregion
export { r as AuthCard };
