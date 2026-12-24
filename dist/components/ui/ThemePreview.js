import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
//#region src/components/ui/ThemePreview.tsx
function a({ label: a, active: o, size: s = "md", icon: c, preview: l, onClick: u, className: d, ref: f, ...p }) {
	return n("ThemePreview", d), t("ThemePreview", "active", o, "Y1"), t("ThemePreview", "preview", l, "Y1"), /* @__PURE__ */ i("button", {
		ref: f,
		"aria-pressed": o,
		...p,
		type: "button",
		onClick: u,
		className: e("flex cursor-pointer flex-col items-center rounded-md border p-3 transition-colors duration-[100ms]", s === "lg" ? "gap-3" : "gap-2", o ? "border-accent bg-accent-muted" : "border-border bg-bg-secondary hover:bg-bg-hover hover:border-border-strong", d),
		children: [/* @__PURE__ */ r("div", {
			className: e("border-border-strong/20 flex w-full items-center justify-center rounded border", s === "lg" ? "h-12" : "h-10"),
			style: { backgroundColor: l?.bg },
			children: /* @__PURE__ */ r("div", {
				className: "h-1.5 w-8 rounded-md",
				style: { backgroundColor: l?.fg }
			})
		}), /* @__PURE__ */ i("div", {
			className: "flex items-center gap-1.5",
			children: [c && /* @__PURE__ */ r(c, { className: "h-3 w-3" }), /* @__PURE__ */ r("span", {
				className: "text-xs font-medium",
				children: a
			})]
		})]
	});
}
//#endregion
export { a as ThemePreview };
