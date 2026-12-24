import { component as e, prop as t } from "./card-title.js";
import { field as n, filterItems as r, literal as i } from "./filter-controls.js";
//#region src/eslint/no-all-sentinel.ts
var a = { create(a) {
	let o = /* @__PURE__ */ new Set();
	function s(e) {
		if (!(e?.type !== "ArrayExpression" || o.has(e))) {
			o.add(e);
			for (let t of e.elements) {
				if (t?.type !== "ObjectExpression") continue;
				let e = n(t, "options");
				if (e) {
					s(i(a, e));
					continue;
				}
				let r = n(t, "label"), o = n(t, "value");
				r?.type === "Literal" && typeof r.value == "string" && r.value.startsWith("All ") && o?.type === "Literal" && (o.value === "all" || o.value === "") && a.report({
					node: t,
					message: "Clear the selection instead of adding an \"All\" option (F2)."
				});
			}
		}
	}
	return { JSXOpeningElement(o) {
		let c = e(a, o);
		c === "Select" && t(o, "kind")?.value === "filter" && s(i(a, t(o, "options")));
		for (let e of r(a, o, c)) s(i(a, n(i(a, e), "options")));
	} };
} };
//#endregion
export { a as default };
