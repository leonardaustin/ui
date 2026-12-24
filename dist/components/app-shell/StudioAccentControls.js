import { cn as e } from "../../lib/cn.js";
import { Text as t } from "../ui/Text.js";
import { useControlSize as n } from "../../providers/ControlSizeContext.js";
import { accentItems as r } from "../../config/theme.js";
import { useSettings as i } from "../../hooks/useSettings.js";
import { studioColor as a, usesThemeAccent as o } from "../../providers/accentColors.js";
import { Button as s } from "../ui/Button.js";
import { Inline as c } from "../ui/Inline.js";
import { Fragment as l, jsx as u, jsxs as d } from "react/jsx-runtime";
//#region src/components/app-shell/StudioAccentControls.tsx
function f() {
	let { fixedAccent: e, resolvedTheme: n } = i();
	return e || o(n) ? /* @__PURE__ */ u(t, {
		tone: "secondary",
		children: "This theme uses its own accent."
	}) : /* @__PURE__ */ u(c, {
		gap: 2,
		align: "center",
		wrap: !0,
		children: /* @__PURE__ */ u(p, { page: !0 })
	});
}
function p({ compact: t = !1, page: o = !1 }) {
	let { studioAccent: f, accentColor: p, setAccentColor: m, resolvedTheme: h } = i(), g = f?.value ?? p, _ = n(), v = e("ui-accent-choice", o ? "h-9 w-9" : t ? "h-5 w-5" : "h-6 w-6", o && _ === "comfortable" && "ui-touch-target"), y = f ? [...r, {
		value: "mint",
		color: a("mint")
	}] : r;
	return /* @__PURE__ */ d(l, { children: [
		/* @__PURE__ */ u("div", {
			className: o ? "contents" : "flex flex-wrap gap-1.5",
			children: y.map(({ value: e, color: t }) => /* @__PURE__ */ u("button", {
				type: "button",
				title: e[0].toUpperCase() + e.slice(1),
				"aria-label": e,
				"aria-pressed": g === e,
				className: v,
				style: { backgroundColor: f && e === "blue" ? a(e, h) : t },
				onClick: () => {
					f ? f.setValue(e) : e !== "mint" && m(e);
				}
			}, e))
		}),
		!f && /* @__PURE__ */ u(s, {
			variant: "ghost",
			pressed: g === void 0,
			onClick: () => m(void 0),
			children: "Theme default"
		}),
		f && /* @__PURE__ */ d(c, {
			align: "center",
			gap: 2,
			wrap: !0,
			children: [/* @__PURE__ */ d("label", {
				className: "flex cursor-pointer items-center gap-2 text-xs",
				children: [/* @__PURE__ */ u("input", {
					type: "color",
					className: v,
					style: { backgroundColor: f.color },
					"aria-label": "Custom Studio accent",
					value: f.color,
					onChange: (e) => f.setValue(e.currentTarget.value)
				}), "Custom"]
			}), /* @__PURE__ */ u(s, {
				variant: "ghost",
				disabled: g === "blue",
				onClick: () => f.setValue("blue"),
				children: "Reset to blue"
			})]
		})
	] });
}
//#endregion
export { f as AccentPicker, p as StudioAccentControls };
