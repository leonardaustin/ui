import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { usePageRegistration as r } from "../../providers/PageRegistration.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/AuthCard.tsx
function o({ title: o, description: s, icon: c, logo: l, children: u, footer: d, className: f, ref: p, ...m }) {
	return n("AuthCard", f), t("AuthCard", "icon/logo", c ?? l, "I2"), r(), /* @__PURE__ */ i("div", {
		ref: p,
		...m,
		className: e("ui-auth relative z-10 w-full max-w-sm", f),
		children: /* @__PURE__ */ a("div", {
			className: "bg-bg-secondary border-border rounded-lg border p-8 shadow-lg",
			children: [
				/* @__PURE__ */ a("div", {
					className: "mb-6 flex flex-col items-center",
					children: [
						l == null ? c ? /* @__PURE__ */ i("div", {
							className: "bg-accent-muted mb-3 flex h-12 w-12 items-center justify-center rounded-xl",
							children: /* @__PURE__ */ i(c, { className: "text-accent h-6 w-6" })
						}) : null : /* @__PURE__ */ i("div", {
							className: "mb-3 text-center",
							children: l
						}),
						/* @__PURE__ */ i("h1", {
							className: "text-text-primary text-lg font-semibold",
							children: o
						}),
						s && /* @__PURE__ */ i("p", {
							className: "text-text-secondary mt-1 text-xs",
							children: s
						})
					]
				}),
				u,
				d && /* @__PURE__ */ i("p", {
					className: "text-text-secondary mt-6 text-center text-xs",
					children: d
				})
			]
		})
	});
}
//#endregion
export { o as AuthCard };
