import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { mergeRefs as n } from "../../lib/mergeRefs.js";
import { useCallback as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/components/ui/Avatar.tsx
var o = {
	xs: "w-5 h-5 text-2xs",
	sm: "w-7 h-7 text-2xs",
	md: "w-10 h-10 text-xs",
	lg: "w-16 h-16 text-lg"
};
function s(e) {
	return e.split(" ").map((e) => e[0]).join("").toUpperCase().slice(0, 2);
}
function c(e) {
	let t = 0;
	for (let n = 0; n < e.length; n++) t = e.charCodeAt(n) + ((t << 5) - t);
	return `hsl(${Math.abs(t) % 360}, 50%, 40%)`;
}
function l({ as: l, name: u, src: d, size: f = "md", className: p, ref: m, ...h }) {
	t("Avatar", p);
	let [g, _] = i();
	g !== void 0 && g !== d && _(void 0);
	let v = d === g ? void 0 : d, y = l ?? "div", b = r((e) => n(m)(e), [m]);
	return /* @__PURE__ */ a(y, {
		ref: m ? b : void 0,
		...h,
		className: e("text-text-on-avatar flex shrink-0 items-center justify-center rounded-full font-semibold", o[f], p),
		style: { backgroundColor: v ? void 0 : c(u) },
		"aria-label": u,
		children: v ? /* @__PURE__ */ a("img", {
			src: v,
			onError: () => _(v),
			alt: u,
			className: "h-full w-full rounded-full object-cover"
		}) : s(u)
	});
}
//#endregion
export { l as Avatar };
