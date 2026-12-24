import { tableTag as e } from "./no-framed-table-in-card.js";
//#region src/eslint/no-hand-pagination.ts
var t = { create(t) {
	let n = (e) => t.report({
		node: e,
		message: "Use the table pagination prop for offset or cursor navigation (T9)."
	}), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map(), a = [], o = (e) => !!e && (r.has(e) || !!e.parent && r.has(e.parent)), s = ({ parent: e }) => e && /^(Logical|Conditional)Expression$|^JSXExpressionContainer$/.test(e.type) ? s(e) : e;
	return {
		JSXOpeningElement(o) {
			let s = e(t, o), c = o.parent?.parent;
			if (s === "Pagination") return n(o);
			if (c && (s === "PaginationBar" && a.push(o.parent), (s === "Table" || s === "ResourceTable") && r.add(c), s === "Button")) {
				let e = i.get(c) ?? [];
				e.push(o.parent), i.set(c, e);
			}
		},
		"Program:exit"() {
			for (let e of a) o(s(e)) && n(e);
			for (let [e, r] of i) {
				if (!o(e)) continue;
				let i = r.map((e) => t.sourceCode.getText(e)), a = i.findIndex((e) => /\bprev(ious)?\b/i.test(e)), s = i.find((e) => /\bnext\b/i.test(e));
				a >= 0 && s && /\b(page|setPage|onPageChange|nextPage|prevPage|cursor|setCursor)\b/i.test(i[a] + " " + s) && n(r[a]);
			}
		}
	};
} };
//#endregion
export { t as default };
