import { chartName as e } from "./utils.js";
//#region src/eslint/no-chart-data-guard.ts
var t = { create(t) {
	let n = t.sourceCode;
	return { "JSXAttribute[name.name=/^(data|segments|links|values|nodes|items)$/]"(r) {
		let i = e(t, r.parent);
		if (!i || i === "ChartLegend") return;
		let a = r.value?.expression;
		if (!a) return;
		let o = n.getText(a);
		for (let e = r.parent; e && !(e.type === "ArrowFunctionExpression" || e.type === "FunctionExpression"); e = e.parent) {
			let r = e.type === "ConditionalExpression" || e.type === "IfStatement" ? e.test : e.type === "LogicalExpression" && e.operator === "&&" ? e.left : void 0;
			if (!r) continue;
			let i = [r];
			for (; i.length;) {
				let r = i.pop();
				if (r.type === "LogicalExpression" && r.operator === "&&") {
					i.push(r.left, r.right);
					continue;
				}
				let a = r;
				if (r.type === "BinaryExpression") {
					let e = r.left.type === "Literal", t = e ? r.left : r.right;
					if (r.left.type === "PrivateIdentifier" || t.type !== "Literal") continue;
					let n = r.operator, i = [
						"==",
						"===",
						"!=",
						"!=="
					], o = e ? ["<", ">="] : [">", "<="], s = e ? ["<=", ">"] : [">=", "<"];
					if (!(t.value === 0 && (o.includes(n) || i.includes(n))) && !(t.value === 1 && s.includes(n))) continue;
					a = e ? r.right : r.left;
				} else r.type === "UnaryExpression" && (a = r.argument);
				if (a.type === "ChainExpression" && (a = a.expression), a.type === "MemberExpression" && a.property.type === "Identifier" && a.property.name === "length" && n.getText(a.object) === o) {
					t.report({
						node: e,
						message: "Let the chart render emptyMessage instead of guarding data length (G3)."
					});
					return;
				}
			}
		}
	} };
} };
//#endregion
export { t as default };
