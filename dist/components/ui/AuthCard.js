import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { ControlSizeContext as r, useControlSize as i } from "../../providers/ControlSizeContext.js";
import { AuthLayoutTitle as a, usePageRegistration as o } from "../../providers/PageRegistration.js";
import { useBelowBreakpoint as s } from "../../hooks/useBelowBreakpoint.js";
import { useContext as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/ui/AuthCard.tsx
function d({ title: d, description: f, icon: p, logo: m, children: h, alternatives: g, footer: _, className: v, ref: y, ...b }) {
	n("AuthCard", v), t("AuthCard", "icon", p, "I2");
	let x = o(), S = c(a), C = i(s("sm") ? "comfortable" : void 0);
	return /* @__PURE__ */ u("div", {
		ref: y,
		...b,
		className: e("ui-auth relative z-10 w-full max-w-md", v),
		children: [!x && !S && /* @__PURE__ */ l("title", { children: d }), /* @__PURE__ */ u("div", {
			className: "ui-auth-card bg-bg-secondary border-border rounded-lg border p-8 shadow-lg",
			children: [/* @__PURE__ */ u("div", {
				className: "mb-6 flex flex-col items-center text-center",
				children: [
					m != null && /* @__PURE__ */ l("div", {
						className: "mb-3 text-center",
						children: m
					}),
					/* @__PURE__ */ u("h1", {
						className: e("text-text-primary flex items-center text-lg font-semibold", m == null ? "flex-col gap-3" : "gap-2"),
						children: [p && /* @__PURE__ */ l(p, {
							"aria-hidden": "true",
							className: m == null ? "bg-accent-muted text-accent h-12 w-12 rounded-xl p-3" : "h-4 w-4 shrink-0"
						}), d]
					}),
					f && /* @__PURE__ */ l("p", {
						className: "text-text-secondary mt-1 text-xs",
						children: f
					})
				]
			}), /* @__PURE__ */ u(r, {
				value: C,
				children: [
					h,
					g && /* @__PURE__ */ l("div", {
						className: "ui-auth-alternatives border-border mt-6 flex flex-col items-start gap-1.5 border-t pt-4",
						children: g
					}),
					_ && /* @__PURE__ */ l("p", {
						className: "text-text-secondary mt-6 text-center text-xs",
						children: _
					})
				]
			})]
		})]
	});
}
//#endregion
export { d as AuthCard };
