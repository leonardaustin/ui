import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { useEffect as n, useState as r } from "react";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/CharacterCount.tsx
function o({ value: o, maxLength: s, announcementDelay: c = 1e3, className: l, ref: u, ...d }) {
	t("CharacterCount", l);
	let f = s - o.length, p = Math.abs(f), m = `${p} ${p === 1 ? "character" : "characters"} ${f < 0 ? "over the limit" : "remaining"}`, [h, g] = r(m);
	return n(() => {
		let e = setTimeout(() => g(m), c);
		return () => clearTimeout(e);
	}, [m, c]), /* @__PURE__ */ a("p", {
		ref: u,
		...d,
		className: e("text-2xs", f < 0 ? "text-danger-fg" : "text-text-tertiary", l),
		children: [/* @__PURE__ */ i("span", {
			"aria-hidden": "true",
			children: m
		}), /* @__PURE__ */ i("span", {
			className: "sr-only",
			role: "status",
			"aria-live": "polite",
			"aria-atomic": "true",
			children: h
		})]
	});
}
//#endregion
export { o as CharacterCount };
