import { component as e, prop as t } from "./card-title.js";
import { literal as n } from "./filter-controls.js";
//#region src/eslint/no-visible-page-title.ts
function r(e, t) {
	let r = n(e, t);
	if (r?.type === "Literal" && typeof r.value == "string") return r.value;
	if (r?.type === "TemplateLiteral" && !r.expressions.length) return r.quasis[0].value.cooked;
}
var i = { create(i) {
	return { JSXOpeningElement(a) {
		let o = e(i, a);
		if (o !== "Page" && o !== "TablePage") return;
		let s = t(a, "showTitle"), c = n(i, s) ?? s;
		if (a.attributes.some((e) => e.name?.name === "showTitle") && !(c?.type === "Literal" && !c.value) && !(c?.type === "Identifier" && c.name === "undefined") && r(i, s) !== "" && i.report({
			node: a,
			message: "Are you sure you want to put a page title in? They often use up a lot of space; put the page title in the breadcrumb instead."
		}), o !== "Page") return;
		let l = r(i, t(a, "title"));
		if (l == null) return;
		let { children: u } = a.parent, d = u.find((e) => !(e.type === "JSXText" && !e.value?.trim()) && e.expression?.type !== "JSXEmptyExpression")?.openingElement;
		d && e(i, d) === "PageSection" && r(i, t(d, "title")) === l && i.report({
			node: d,
			message: "This section repeats the page title that the breadcrumb already shows (P3)."
		});
	} };
} };
//#endregion
export { i as default, r as staticText };
