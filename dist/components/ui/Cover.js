import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { InternalBadge as n } from "./Badge.js";
import { coverBackground as r, presets as i } from "../../lib/cover.js";
import { useId as a } from "react";
import { jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/Cover.tsx
function c({ preset: i, size: a = "md", caption: c, labels: l, className: u, ...d }) {
	return t("Cover", u), /* @__PURE__ */ s("div", {
		...d,
		className: e("flex items-end flex-wrap gap-1.5 rounded-md", a === "sm" ? "p-4" : "p-5", u),
		style: {
			background: r(i),
			minHeight: a === "sm" ? "calc(var(--spacing) * 32)" : "calc(var(--spacing) * 48)",
			alignContent: "end",
			overflowWrap: "anywhere"
		},
		children: [c && /* @__PURE__ */ o("span", {
			className: "text-text-on-media text-sm font-semibold",
			children: c
		}), l?.map((e) => /* @__PURE__ */ o(n, {
			tone: "default",
			className: "bg-bg-media-badge text-text-on-media",
			children: e
		}, e))]
	});
}
function l({ label: n, name: s, value: c, onValueChange: l, className: u, ...d }) {
	t("CoverPicker", u);
	let f = a();
	return /* @__PURE__ */ o("div", {
		...d,
		role: "radiogroup",
		"aria-label": n,
		className: e("flex min-w-0 flex-wrap gap-2", u),
		children: Object.keys(i).map((e) => {
			let t = e[0].toUpperCase() + e.slice(1);
			return /* @__PURE__ */ o("input", {
				type: "radio",
				name: s ?? f,
				value: e,
				title: t,
				"aria-label": t,
				checked: c === e,
				onChange: () => l(e),
				className: "ui-cover-swatch h-8 w-12 cursor-pointer appearance-none rounded-md focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
				style: { background: r(e) }
			}, e);
		})
	});
}
//#endregion
export { c as Cover, l as CoverPicker };
