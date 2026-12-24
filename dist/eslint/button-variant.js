import { libraryComponent as e } from "./utils.js";
//#region src/eslint/button-variant.ts
var t = { create(t) {
	return { "JSXOpeningElement:not(:has(> JSXAttribute[name.name=\"variant\"], > JSXSpreadAttribute, > JSXAttribute[name.name=\"tone\"]:matches([value.value=\"danger\"],[value.expression.value=\"danger\"])))"(n) {
		e(t, n) === "Button" && t.report({
			node: n,
			message: "Set variant on a standalone Button (D11)."
		});
	} };
} };
//#endregion
export { t as default };
