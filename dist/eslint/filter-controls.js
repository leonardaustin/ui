import { component as e, prop as t } from "./card-title.js";
import { binding as n } from "./no-framed-table-in-card.js";
//#region src/eslint/filter-controls.ts
function r(e, t) {
	let r = t;
	if (r?.type !== "Identifier") return r;
	let i = n(e, r, r.name);
	if (i?.type === "Variable" && i.parent.kind === "const") return i.node.init;
}
function i(e, t) {
	let n = e;
	if (n?.type === "ObjectExpression") {
		for (let e of n.properties) if (!(e.type !== "Property" || e.computed) && (e.key.type === "Identifier" ? e.key.name === t : e.key.type === "Literal" && e.key.value === t)) return e.value;
	}
}
function a(e, n, a) {
	let o = r(e, a === "TablePage" ? i(r(e, t(n, "toolbar")), "filters") : a === "Toolbar" ? t(n, "filters") : void 0);
	return o?.type === "ArrayExpression" ? o.elements : [];
}
var o = { create(n) {
	let o = "Use kind=\"filter\" inside Toolbar and kind=\"field\" outside (F1).";
	return { JSXOpeningElement(s) {
		let c = e(n, s);
		if (c === "Select") {
			let r = t(s, "kind")?.value;
			if (r !== "filter" && r !== "field") return;
			let i = !1, a = n.sourceCode.getAncestors(s).slice(0, -1).some((t) => {
				let r = t;
				if (String(t.type) === "JSXElement") {
					let t = e(n, r);
					return t && (i = !0), t === "Toolbar";
				}
				return String(t.type) === "JSXAttribute" && n.sourceCode.getFirstToken(t)?.value === "toolbar" && e(n, r.parent) === "TablePage";
			});
			(r === "field" ? a : i && !a) && n.report({
				node: s,
				message: o
			});
		}
		for (let e of a(n, s, c)) {
			let t = i(r(n, e), "kind");
			t?.type === "Literal" && t.value === "field" && n.report({
				node: t,
				message: o
			});
		}
	} };
} };
//#endregion
export { o as default, i as field, a as filterItems, r as literal };
