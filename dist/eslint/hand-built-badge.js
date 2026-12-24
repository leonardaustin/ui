import { jsxOwner as e } from "./utils.js";
//#region src/eslint/hand-built-badge.ts
var t = { create(t) {
	return {
		"JSXAttribute[name.name=/^(tone|color)$/] :matches(ConditionalExpression, MemberExpression[computed=true], CallExpression[callee.property.name=\"get\"])"(n) {
			e(t, n) === "Badge" && t.report({
				node: n,
				message: "Define status labels and tones once with defineStatuses and Status (K1)."
			});
		},
		"JSXAttribute[name.name=\"className\"]"(n) {
			let r = e(t, n), i = t.sourceCode.getText(n);
			(r === "span" || r === "Text" || r === "div") && (/\b(badge|pill)\b/i.test(i) || /\brounded\b/.test(i) && /\btext-(2?xs|sm)\b/.test(i)) && t.report({
				node: n,
				message: "Use Badge or Status for a styled label (K1)."
			});
		}
	};
} };
//#endregion
export { t as default };
