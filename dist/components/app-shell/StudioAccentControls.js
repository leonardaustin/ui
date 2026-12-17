import { useSettings as e } from "../../hooks/useSettings.js";
import { accentItems as t } from "../../config/theme.js";
import { studioColor as n } from "../../providers/accentColors.js";
import { Button as r } from "../ui/Button.js";
import { Inline as i } from "../ui/Inline.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/app-shell/StudioAccentControls.tsx
function c({ compact: c = !1 }) {
	let { studioAccent: l, accentColor: u, setAccentColor: d, resolvedTheme: f } = e(), p = l?.value ?? u, m = c ? "ui-accent-choice h-5 w-5" : "ui-accent-choice h-6 w-6";
	return /* @__PURE__ */ s(a, { children: [/* @__PURE__ */ o("div", {
		className: "flex flex-wrap gap-1.5",
		children: (l ? [...t, {
			value: "mint",
			color: n("mint")
		}] : t).map(({ value: e, color: t }) => /* @__PURE__ */ o("button", {
			type: "button",
			title: e[0].toUpperCase() + e.slice(1),
			"aria-label": e,
			"aria-pressed": p === e,
			className: m,
			style: { backgroundColor: l && e === "blue" ? n(e, f) : t },
			onClick: () => {
				l ? l.setValue(e) : e !== "mint" && d(e);
			}
		}, e))
	}), l && /* @__PURE__ */ s(i, {
		align: "center",
		gap: 2,
		wrap: !0,
		children: [/* @__PURE__ */ s("label", {
			className: "flex cursor-pointer items-center gap-2 text-xs",
			children: [/* @__PURE__ */ o("input", {
				type: "color",
				className: m,
				style: { backgroundColor: l.color },
				"aria-label": "Custom Studio accent",
				value: l.color,
				onChange: (e) => l.setValue(e.currentTarget.value)
			}), "Custom"]
		}), /* @__PURE__ */ o(r, {
			variant: "ghost",
			disabled: p === "blue",
			onClick: () => l.setValue("blue"),
			children: "Reset to blue"
		})]
	})] });
}
//#endregion
export { c as StudioAccentControls };
