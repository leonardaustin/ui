import { isTone as e } from "../lib/tones.js";
import { isSeriesColor as t } from "../lib/seriesColors.js";
import { jsxOwner as n } from "./utils.js";
//#region src/eslint/no-raw-colour.ts
var r = /^(color|background(Color)?|border(Color)?|fill|stroke)$/, i = /#[\da-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|var)\(/i, a = "Use a tone instead of a raw colour (K4).", o = { create(o) {
	let s = "JSXAttribute[name.name=\"tone\"]";
	return {
		[`${s} > Literal, ${s} > JSXExpressionContainer > Literal`](r) {
			r.type !== "Literal" || typeof r.value != "string" || n(o, r) && !e(r.value) && !t(r.value) && ![
				"default",
				"primary",
				"secondary",
				"muted"
			].includes(r.value) && o.report({
				node: r,
				message: a
			});
		},
		[`JSXAttribute[name.name=${r}], JSXAttribute[name.name="style"] Property`](e) {
			let t = o.sourceCode, s = t.getFirstToken(e).value.replace(/["']/g, "");
			if (!r.test(s)) return;
			let c = n(o, e);
			if (!c) return;
			let l = t.getText(e.type === "Property" ? e.value : e), u = e.type !== "Property" && s === "color" && /^[A-Z]/.test(c), d = e.type === "Property" && /^(color|backgroundColor|borderColor)$/.test(s) && e.value.type === "Literal" && typeof e.value.value == "string", f = /["'](?:inherit|currentColor)["']\s*\}?$/.test(l);
			(i.test(l) || (u || d) && !f) && o.report({
				node: e,
				message: a
			});
		}
	};
} };
//#endregion
export { o as default };
