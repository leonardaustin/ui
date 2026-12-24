import { libraryImport as e } from "./utils.js";
//#region src/eslint/no-navigate-onclick.ts
var t = { create(t) {
	let n = t.sourceCode;
	function r(e) {
		if (e.type === "Identifier") return e.name === "navigate";
		if (e.type === "MemberExpression") return n.getText(e) === "router.push";
		if (e.type !== "ArrowFunctionExpression" && e.type !== "FunctionExpression") return !1;
		let t = e.body;
		if (t.type === "BlockStatement") {
			if (t.body.length !== 1) return !1;
			let [e] = t.body;
			if (e.type === "ReturnStatement" && e.argument) t = e.argument;
			else if (e.type === "ExpressionStatement") t = e.expression;
			else return !1;
		}
		if (t.type !== "CallExpression" || t.arguments.length !== 1) return !1;
		let [r] = t.arguments;
		return ["navigate", "router.push"].includes(n.getText(t.callee)) && (r.type === "TemplateLiteral" || r.type === "Literal" && typeof r.value == "string");
	}
	return { "JSXAttribute[name.name=\"onClick\"] > JSXExpressionContainer > *"(i) {
		e(t, i, n.getFirstToken(i.parent.parent.parent, 1).value) && r(i) && t.report({
			node: i,
			message: "Use href for navigation instead of an onClick handler (N5)."
		});
	} };
} };
//#endregion
export { t as default };
