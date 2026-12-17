import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n } from "react/jsx-runtime";
//#region src/components/ui/Avatar.tsx
var r = {
	xs: "w-5 h-5 text-2xs",
	sm: "w-7 h-7 text-2xs",
	md: "w-10 h-10 text-xs",
	lg: "w-16 h-16 text-lg"
};
function i(e) {
	return e.split(" ").map((e) => e[0]).join("").toUpperCase().slice(0, 2);
}
function a(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	return `hsl(${Math.abs(t) % 360}, 50%, 40%)`;
}
function o({ name: o, src: s, size: c = "md", className: l, ref: u, ...d }) {
	return t("Avatar", l), /* @__PURE__ */ n("div", {
		ref: u,
		...d,
		className: e("text-text-on-avatar flex shrink-0 items-center justify-center rounded-full font-semibold", r[c], l),
		style: { backgroundColor: s ? void 0 : a(o) },
		"aria-label": o,
		children: s ? /* @__PURE__ */ n("img", {
			src: s,
			alt: o,
			className: "h-full w-full rounded-full object-cover"
		}) : i(o)
	});
}
//#endregion
export { o as Avatar };
