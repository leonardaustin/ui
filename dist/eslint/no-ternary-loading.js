import { component as e } from "./card-title.js";
//#region src/eslint/no-ternary-loading.ts
function t(e) {
	if (e.type === "Identifier") return e.name;
	if (e.type === "MemberExpression" && !e.computed && e.property.type === "Identifier") return e.property.name;
}
function n(e) {
	return e.type === "LogicalExpression" ? n(e.left) || n(e.right) : e.type === "UnaryExpression" && e.operator === "!" ? n(e.argument) : e.type === "BinaryExpression" ? e.operator === "===" && e.left.type !== "PrivateIdentifier" && t(e.left) === "status" && e.right.type === "Literal" && e.right.value === "loading" : /^(is)?loading$/i.test(t(e) ?? "");
}
var r = { create(t) {
	let r = /* @__PURE__ */ new WeakSet();
	return { "ConditionalExpression > :matches(JSXElement, JSXFragment) JSXOpeningElement"(i) {
		let a = t.sourceCode.getAncestors(i).findLast((e) => e.type === "ConditionalExpression");
		if (a?.type !== "ConditionalExpression" || r.has(a)) return;
		let o = e(t, i);
		(o === "Skeleton" || o === "LoadingSpinner") && n(a.test) && (r.add(a), t.report({
			node: a,
			message: "Keep the header mounted with DataState (S1)."
		}));
	} };
} };
//#endregion
export { r as default };
