import { libraryComponent as e } from "./utils.js";
//#region src/eslint/no-busy-label-ternary.ts
var t = /^(?:is)?(?:busy|loading|pending|saving|submitting|deleting|working|sending)$/i, n = { create(n) {
	return { ":matches(JSXElement, JSXAttribute[name.name=\"children\"]) > JSXExpressionContainer > ConditionalExpression"(r) {
		if (r.type !== "ConditionalExpression") return;
		let i = r.parent.parent;
		e(n, String(i.type) === "JSXAttribute" ? i.parent : i) === "Button" && n.sourceCode.getTokens(r.test).some((e) => e.type === "Identifier" && t.test(e.value)) && n.report({
			node: r,
			message: "Keep the Button label stable. Set loading, and busyLabel for a busy wording (D3)."
		});
	} };
} };
//#endregion
export { n as default };
