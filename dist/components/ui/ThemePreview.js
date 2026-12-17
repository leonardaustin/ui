import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/ThemePreview.tsx
function a({ label: a, active: o, icon: s, preview: c, onClick: l, className: u, ref: d, ...f }) {
	return n("ThemePreview", u), t("ThemePreview", "active", o, "Y1"), t("ThemePreview", "preview", c, "Y1"), /* @__PURE__ */ i("button", {
		ref: d,
		...f,
		type: "button",
		onClick: l,
		className: e("flex cursor-pointer flex-col items-center gap-2 rounded-md border p-3 transition-colors duration-[100ms]", o ? "border-accent bg-accent-muted" : "border-border bg-bg-secondary hover:bg-bg-hover hover:border-border-strong", u),
		children: [/* @__PURE__ */ r("div", {
			className: "border-border-strong/20 flex h-10 w-full items-center justify-center rounded border",
			style: { backgroundColor: c?.bg },
			children: /* @__PURE__ */ r("div", {
				className: "h-1.5 w-8 rounded-md",
				style: { backgroundColor: c?.fg }
			})
		}), /* @__PURE__ */ i("div", {
			className: "flex items-center gap-1.5",
			children: [s && /* @__PURE__ */ r(s, { className: "h-3 w-3" }), /* @__PURE__ */ r("span", {
				className: "text-xs font-medium",
				children: a
			})]
		})]
	});
}
//#endregion
export { a as ThemePreview };
