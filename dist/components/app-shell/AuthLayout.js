import { cn as e } from "../../lib/cn.js";
import { AuthLayoutTitle as t, PageRegistration as n } from "../../providers/PageRegistration.js";
import { useContext as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/app-shell/AuthLayout.tsx
function o({ title: o, children: s, className: c, ref: l, ...u }) {
	let d = r(n);
	return /* @__PURE__ */ a("div", {
		ref: l,
		...u,
		className: e("ui-auth ui-glass-shell bg-bg-primary relative z-0 flex min-h-svh items-center justify-center p-4", !d && "pt-[calc(4*var(--spacing)+var(--titlebar-height,0px))]", c),
		children: [
			/* @__PURE__ */ i("div", {
				className: "pointer-events-none absolute inset-0 opacity-30",
				style: {
					zIndex: -1,
					background: "radial-gradient(ellipse at 50% 30%, var(--accent-muted) 0%, transparent 60%)"
				}
			}),
			!d?.hasPage && o && /* @__PURE__ */ i("title", { children: o }),
			/* @__PURE__ */ i(t, {
				value: o,
				children: s
			})
		]
	});
}
//#endregion
export { o as AuthLayout };
