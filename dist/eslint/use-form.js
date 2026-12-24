import { libraryComponent as e } from "./utils.js";
//#region src/eslint/use-form.ts
var t = { create(t) {
	let n = (e) => t.report({
		node: e,
		message: "Use Form with an actions spec (F5)."
	});
	return {
		"JSXOpeningElement[name.type=\"JSXIdentifier\"][name.name=\"form\"]": n,
		"JSXAttribute[name.name=\"as\"]:matches([value.value=\"form\"], [value.expression.value=\"form\"])"(r) {
			e(t, r.parent) === "Stack" && n(r);
		}
	};
} };
//#endregion
export { t as default };
