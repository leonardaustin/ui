import { definition as e } from "./utils.js";
import { component as t, prop as n } from "./card-title.js";
import { field as r, filterItems as i, literal as a } from "./filter-controls.js";
import { isPageFile as o } from "./page-root.js";
//#region src/eslint/table-state-in-url.ts
function s(e) {
	if (e?.type !== "Variable" || e.parent.kind !== "const") return !1;
	let { id: t, init: n } = e.node;
	if (t.type !== "ArrayPattern" || t.elements[1] !== e.name || n?.type !== "CallExpression") return !1;
	let { callee: r } = n;
	return r.type === "Identifier" ? r.name === "useState" : r.type === "MemberExpression" && !r.computed && r.object.type === "Identifier" && r.object.name === "React" && r.property.type === "Identifier" && r.property.name === "useState";
}
var c = { create(c) {
	if (!o(c)) return {};
	function l(t) {
		let n = t.type === "Identifier" && e(c, t, t.name);
		if (n && s(n)) return !0;
		let r = n && n.type === "FunctionName" ? n.node : a(c, t);
		if (r?.type === "CallExpression") return r.arguments.some((t) => t.type === "Identifier" && s(e(c, t, t.name)));
		if (r?.type !== "FunctionDeclaration" && r?.type !== "ArrowFunctionExpression" && r?.type !== "FunctionExpression") return !1;
		let i = c.sourceCode.getScope(r), o = i.variables.filter((e) => e.defs[0]?.type === "Parameter").flatMap((e) => e.references);
		return i.through.some(({ identifier: e, resolved: t }) => {
			let n = e.parent;
			return n?.type === "CallExpression" && n.callee === e && s(t?.defs[0]) && o.some((e) => c.sourceCode.getAncestors(e.identifier).includes(n));
		});
	}
	function u(e) {
		e && l(e) && c.report({
			node: e,
			message: "Keep view state in the URL with useUrlTableState or useUrlState from @leonardaustin/ui (P12)."
		});
	}
	return { JSXOpeningElement(e) {
		let o = t(c, e);
		if (o === "Calendar" && (u(n(e, "onViewChange")), u(n(e, "onDateChange"))), o === "ResourceTable" || o === "TablePage") {
			let t = a(c, n(e, "table")), i = (i) => o === "TablePage" ? r(t, i) : n(e, i);
			u(i("onSortChange"));
			let s = a(c, i("pagination"));
			u(r(s, "onPageChange")), u(r(s, "onPageSizeChange"));
		}
		if (o === "Toolbar" || o === "TablePage") {
			let t = a(c, n(e, "toolbar"));
			for (let i of ["search", "view"]) u(r(a(c, o === "TablePage" ? r(t, i) : n(e, i)), "onValueChange"));
			for (let t of i(c, e, o)) u(r(a(c, t), "onValueChange"));
		}
	} };
} };
//#endregion
export { c as default };
