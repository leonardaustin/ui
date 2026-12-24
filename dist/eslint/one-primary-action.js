import { libraryComponent as e } from "./utils.js";
//#region src/eslint/one-primary-action.ts
var t = { create(t) {
	let n = /* @__PURE__ */ new WeakSet();
	return { "JSXAttribute[name.name=\"variant\"]:matches([value.value=\"primary\"],[value.expression.value=\"primary\"])"(r) {
		if (e(t, r.parent) !== "Button") return;
		let i = r.parent.parent.parent;
		for (; i;) {
			let n = i.type;
			if (n === "JSXFragment") break;
			if (n === "JSXElement") {
				if (e(t, i) !== "Tooltip") break;
			} else if (n !== "LogicalExpression" && n !== "JSXExpressionContainer") return;
			i = i.parent;
		}
		i && (n.has(i) && t.report({
			node: r,
			message: "Only one primary Button per action group (D12)."
		}), n.add(i));
	} };
} };
//#endregion
export { t as default };
