import { jsxOwner as e } from "./utils.js";
//#region src/eslint/no-locale-string-in-jsx.ts
var t = { create(t) {
	let n = /^toLocale(Date|Time)?String$/;
	return { [`JSXExpressionContainer CallExpression[callee.type="MemberExpression"]:matches([callee.computed=false][callee.property.name=${n}], [callee.property.value=${n}])`](n) {
		let r = t.sourceCode, i = r.getAncestors(n).findLast((e) => /^JSX(Attribute|Element)$/.test(e.type));
		i && /^on[A-Z]/.test(r.getFirstToken(i).value) || e(t, n) && t.report({
			node: n,
			message: "Use a shared date or number formatter in JSX (Y5)."
		});
	} };
} };
//#endregion
export { t as default };
