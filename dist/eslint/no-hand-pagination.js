import { tableTag as e } from "./no-framed-table-in-card.js";
//#region src/eslint/no-hand-pagination.ts
var t = { create(t) {
	let n = (e) => t.report({
		node: e,
		message: "Use the table pagination prop for offset or cursor navigation (T9)."
	}), r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Map();
	return {
		JSXOpeningElement(a) {
			let o = e(t, a), s = a.parent?.parent;
			if (o === "Pagination" || o === "PaginationBar") return n(a);
			if (s && ((o === "Table" || o === "ResourceTable") && r.add(s), o === "Button")) {
				let e = i.get(s) ?? [];
				e.push(a.parent), i.set(s, e);
			}
		},
		"Program:exit"() {
			for (let [e, a] of i) {
				if (!r.has(e) && !(e.parent && r.has(e.parent))) continue;
				let i = a.map((e) => t.sourceCode.getText(e)), o = i.findIndex((e) => /\bprev(ious)?\b/i.test(e)), s = i.find((e) => /\bnext\b/i.test(e));
				o >= 0 && s && /\b(page|setPage|onPageChange|nextPage|prevPage|cursor|setCursor)\b/i.test(i[o] + " " + s) && n(a[o]);
			}
		}
	};
} };
//#endregion
export { t as default };
