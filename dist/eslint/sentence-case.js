import { jsxOwner as e } from "./utils.js";
//#region src/eslint/sentence-case.ts
var t = {
	meta: { schema: [{
		type: "object",
		properties: { allow: {
			type: "array",
			items: { type: "string" }
		} },
		additionalProperties: !1
	}] },
	create(t) {
		let n = new Set(t.options[0]?.allow);
		function r(e) {
			let r = e.type === "Literal" ? e.value : t.sourceCode.getText(e);
			typeof r == "string" && !n.has(r.trim()) && /^(?:[A-Z][a-z]+|[A-Z]+)(?:\s+(?:of|and|the|a|to|for|in|[A-Z][a-z]+|[A-Z]+))*\s+[A-Z][a-z]+$/.test(r.trim()) && t.report({
				node: e,
				message: "Use sentence case for titles and labels (Y8)."
			});
		}
		let i = "JSXAttribute[name.name=/^(title|label)$/]";
		return {
			[`${i} > Literal, ${i} > JSXExpressionContainer > Literal`](n) {
				/^[A-Z]/.test(e(t, n) ?? "") && r(n);
			},
			"JSXElement > JSXExpressionContainer > Literal, JSXText"(n) {
				e(t, n) === "Button" && r(n);
			}
		};
	}
};
//#endregion
export { t as default };
