import { chartName as e, definition as t } from "./utils.js";
//#region src/eslint/no-free-chart-colors.ts
function n(e) {
	if (e.type === "Identifier") return e.name;
	if (e.type === "Literal") return String(e.value);
}
var r = { create(r) {
	let i = r.sourceCode;
	return { "JSXAttribute[name.name=/^(color|nodeColors|data|series|segments|bar|line|links|items|nodes|tooltipRows)$/]"(a) {
		let o = e(r, a.parent);
		if (!o) return;
		let s = i.getFirstToken(a).value;
		function c() {
			r.report({
				node: a,
				message: "Use a chart tone or the series palette instead of a free colour (G2)."
			});
		}
		if (s === "color" || s === "nodeColors") return c();
		if (s === "data" && /^(BarLine|Line|StackedArea|StackedBar)Chart$/.test(o)) return;
		let l = /* @__PURE__ */ new Set();
		function u(e, i) {
			if (!e) return !1;
			switch (e.type) {
				case "Identifier": {
					let a = t(r, e, e.name);
					if (a?.type !== "Variable" || l.has(e)) return !1;
					l.add(e);
					let { id: o, init: s } = a.node;
					if (o.type === "ObjectPattern") {
						let t = o.properties.find((t) => t.type === "Property" && t.value.type === "Identifier" && t.value.name === e.name);
						if (t?.type !== "Property" || t.computed) return !1;
						i = n(t.key);
					}
					return u(s, i);
				}
				case "ArrayExpression": return e.elements.some((e) => u(e?.type === "SpreadElement" ? e.argument : e));
				case "ObjectExpression": return e.properties.some((e) => e.type === "SpreadElement" ? u(e.argument, i) : !e.computed && n(e.key) === (i ?? "color") && (!i || u(e.value)));
				case "ConditionalExpression": return u(e.consequent, i) || u(e.alternate, i);
				case "CallExpression": {
					let { callee: t } = e, r = e.arguments[0];
					return t.type === "MemberExpression" && n(t.property) === "map" && !!r && r.type !== "SpreadElement" && u(r);
				}
				case "FunctionExpression":
				case "ArrowFunctionExpression": return e.body.type === "BlockStatement" ? e.body.body.some((e) => e.type === "ReturnStatement" && u(e.argument)) : u(e.body);
				default: return !1;
			}
		}
		let d = a.value?.expression;
		d && u(d) && c();
	} };
} };
//#endregion
export { r as default };
