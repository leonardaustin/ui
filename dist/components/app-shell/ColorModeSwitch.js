import { useSettings as e } from "../../hooks/useSettings.js";
import { InternalRadioPill as t } from "../ui/RadioPill.js";
import { jsx as n } from "react/jsx-runtime";
import { Monitor as r, Moon as i, Sun as a } from "lucide-react";
//#region src/components/app-shell/ColorModeSwitch.tsx
var o = [
	{
		value: "light",
		label: "Light"
	},
	{
		value: "dark",
		label: "Dark"
	},
	{
		value: "system",
		label: "System"
	}
], s = {
	light: a,
	dark: i,
	system: r
}, c = {
	dark: "light",
	light: "system",
	system: "dark"
};
function l({ compact: r }) {
	let { colorMode: i, setColorMode: a } = e();
	if (!r) return /* @__PURE__ */ n(t, {
		component: "ColorModeSwitch",
		"aria-label": "Theme",
		options: o,
		icons: s,
		value: i,
		onValueChange: a
	});
	let l = s[i], u = o.find((e) => e.value === i)?.label;
	return /* @__PURE__ */ n("button", {
		type: "button",
		onClick: () => a(c[i]),
		className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded",
		"aria-label": `Color mode: ${u}. Click to cycle.`,
		title: u,
		children: /* @__PURE__ */ n(l, { className: "h-4 w-4" })
	});
}
//#endregion
export { l as ColorModeSwitch };
