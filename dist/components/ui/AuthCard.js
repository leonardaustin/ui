import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { ControlSizeContext as r, useControlSize as i } from "../../providers/ControlSizeContext.js";
import { AuthLayoutTitle as a, usePageRegistration as o } from "../../providers/PageRegistration.js";
import { useBelowBreakpoint as s } from "../../hooks/useBelowBreakpoint.js";
import { isValidElement as c, useContext as l } from "react";
import { jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/ui/AuthCard.tsx
function f({ title: f, description: p, icon: m, logo: h, children: g, alternatives: _, footer: v, className: y, ref: b, ...x }) {
	n("AuthCard", y), t("AuthCard", "icon", m, "I2");
	let S = o(), C = l(a), w = i(s("sm") ? "comfortable" : void 0), T = h == null ? "bg-accent-muted text-accent h-12 w-12 rounded-xl p-3" : "h-4 w-4 shrink-0";
	return /* @__PURE__ */ d("div", {
		ref: b,
		...x,
		className: e("ui-auth relative z-10 w-full max-w-md", y),
		children: [!S && !C && /* @__PURE__ */ u("title", { children: f }), /* @__PURE__ */ d("div", {
			className: "ui-auth-card bg-bg-secondary border-border rounded-lg border p-8 shadow-lg",
			children: [/* @__PURE__ */ d("div", {
				className: "mb-6 flex flex-col items-center text-center",
				children: [
					h != null && /* @__PURE__ */ u("div", {
						className: "mb-3 text-center",
						children: h
					}),
					/* @__PURE__ */ d("h1", {
						className: e("text-text-primary flex items-center text-lg font-semibold", h == null ? "flex-col gap-3" : "gap-2"),
						children: [c(m) ? /* @__PURE__ */ u("span", {
							"aria-hidden": "true",
							className: e(T, "ui-auth-icon flex items-center justify-center"),
							children: m
						}) : m && /* @__PURE__ */ u(m, {
							"aria-hidden": "true",
							className: T
						}), f]
					}),
					p && /* @__PURE__ */ u("p", {
						className: "text-text-secondary mt-1 text-xs",
						children: p
					})
				]
			}), /* @__PURE__ */ d(r, {
				value: w,
				children: [
					g,
					_ && /* @__PURE__ */ u("div", {
						className: "ui-auth-alternatives border-border mt-6 flex flex-col items-start gap-1.5 border-t pt-4",
						children: _
					}),
					v && /* @__PURE__ */ u("p", {
						className: "text-text-secondary mt-6 text-center text-xs",
						children: v
					})
				]
			})]
		})]
	});
}
//#endregion
export { f as AuthCard };
