import { jsxOwner as e } from "./utils.js";
//#region src/eslint/no-count-in-title.ts
var t = { create(t) {
	let n = "JSXAttribute[name.name=\"title\"]";
	return { [`${n} :matches(Literal, TemplateElement, JSXText), ${n} :matches(TemplateLiteral, JSXExpressionContainer, BinaryExpression[operator="+"]) > :matches(Identifier[name=/^(count|length|total)\$/], MemberExpression[computed=false][property.name="length"])`](n) {
		let r = e(t, n);
		!r || !/^[A-Z]/.test(r) || (n.type === "Identifier" || n.type === "MemberExpression" || /\(\s*[\d,]+\+?\s*\)/.test(t.sourceCode.getText(n))) && t.report({
			node: n,
			message: "Move the count out of the title and into count (Y4)."
		});
	} };
} };
//#endregion
export { t as default };
