import { binding as e, tableTag as t } from "./no-framed-table-in-card.js";
//#region src/eslint/column-kind.ts
var n = { create(n) {
	function r(t, r) {
		if (r?.type === "Identifier") {
			let i = e(n, t, r.name);
			i?.type === "Variable" && i.parent.kind === "const" && (r = i.node.init);
		}
		if (r?.type === "ArrayExpression") for (let e of r.elements) e?.type === "ObjectExpression" && (e.properties.some((e) => e.type === "SpreadElement" || (e.key.type === "Identifier" ? e.key.name === "kind" : e.key.type === "Literal" && e.key.value === "kind")) || n.report({
			node: e,
			message: "Declare a kind on every table column (T2)."
		}));
	}
	return {
		"JSXAttribute[name.name=\"columns\"] > JSXExpressionContainer > *"(e) {
			t(n, e.parent.parent.parent) === "ResourceTable" && r(e, e);
		},
		"JSXAttribute[name.name=\"table\"] > JSXExpressionContainer > ObjectExpression > Property[key.name=\"columns\"]"(e) {
			e.type === "Property" && t(n, e.parent.parent.parent.parent) === "TablePage" && r(e, e.value);
		}
	};
} };
//#endregion
export { n as default };
