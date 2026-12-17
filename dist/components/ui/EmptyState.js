import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useSurface as r } from "../../providers/SurfaceContext.js";
import { ActionButton as i } from "./ActionButton.js";
import { createElement as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
import { Inbox as c } from "lucide-react";
//#region src/components/ui/EmptyState.tsx
function l({ variant: l, onRetry: u, size: d, icon: f, title: p, description: m, action: h, className: g, ref: _, ...v }) {
	n("EmptyState", g);
	let y = r(), b = d === "inline" || !d && y !== null && y !== "table-page";
	return t(!!f, "EmptyState:icon", "[ui/EmptyState] Supply an icon (S2). See RULEBOOK.md#s2."), t(l !== "error" || typeof u == "function", "EmptyState:retry", "[ui/EmptyState] An error needs onRetry (S2). See RULEBOOK.md#s2."), /* @__PURE__ */ s("div", {
		role: l === "error" ? "alert" : void 0,
		...v,
		ref: _,
		className: e("flex flex-col items-center justify-center px-4 py-12", b && "py-3", g),
		children: [
			/* @__PURE__ */ o("div", {
				className: "bg-bg-tertiary text-text-tertiary mb-3 flex h-10 w-10 items-center justify-center rounded-md",
				children: f ? a(f, {
					size: 20,
					"aria-hidden": !0
				}) : /* @__PURE__ */ o(c, { className: "h-5 w-5" })
			}),
			/* @__PURE__ */ o("p", {
				className: "text-text-primary mb-1 text-sm font-medium",
				children: p
			}),
			m ? /* @__PURE__ */ o("p", {
				className: "text-text-secondary max-w-[300px] text-center text-xs",
				children: m
			}) : null,
			(h || u) && /* @__PURE__ */ s("div", {
				className: "mt-4 flex gap-2",
				children: [h && /* @__PURE__ */ o(i, { action: h }), u && /* @__PURE__ */ o(i, { action: {
					label: "Retry",
					onClick: u
				} })]
			})
		]
	});
}
//#endregion
export { l as EmptyState };
