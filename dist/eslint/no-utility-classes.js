import { readFileSync as e } from "node:fs";
//#region src/eslint/no-utility-classes.ts
var t = (t) => e(`${import.meta.dirname}/../${t}`, "utf8"), n = t("styles.css").replace("@import \"./generated-utilities.css\";", () => t("generated-utilities.css")), r = new Set(Array.from(n.matchAll(/\.(?!\d)((?:\\.|[\w-])+)(?=[\s,:{>])/g), ([, e]) => e.replace(/\\(.)/g, "$1")));
function i(e) {
	let t = e.parent;
	if (!t) return !1;
	switch (t.type) {
		case "Property": return t.value === e && t.key.type === "Identifier" && t.key.name === "className";
		case "ConditionalExpression": return t.test !== e && i(t);
		case "LogicalExpression": return (t.operator !== "&&" || t.right === e) && i(t);
		case "BinaryExpression": return t.operator === "+" && i(t);
		case "CallExpression": return t.callee !== e && i(t);
		case "ArrayExpression":
		case "TemplateLiteral": return i(t);
		default: {
			let e = t.type;
			return e === "JSXExpressionContainer" ? i(t) : e === "JSXAttribute";
		}
	}
}
var a = { create(e) {
	return { ":matches(JSXAttribute[name.name=/^(class|className)$/], Property[key.name=\"className\"]) :matches(Literal, TemplateElement)"(t) {
		let n = t.type === "TemplateElement" ? t.value.cooked : t.type === "Literal" ? t.value : null;
		if (typeof n != "string" || !i(t)) return;
		let a = n.split(/\s+/).find((e) => r.has(e));
		a && e.report({
			node: t,
			message: `Utility class "${a}" is internal. Use component props (K5).`
		});
	} };
} };
//#endregion
export { a as default };
