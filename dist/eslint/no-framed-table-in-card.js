import { libraryImport as e } from "./utils.js";
//#region src/eslint/no-framed-table-in-card.ts
function t(e, t, n) {
	let r = e.sourceCode.getScope(t);
	for (; r;) {
		let e = r.set.get(n);
		if (e) return e.defs[0];
		r = r.upper;
	}
}
function n(n, r) {
	let i = n.sourceCode, a = i.getFirstToken(r, 1), o = e(n, r, a.value);
	if (!o) return;
	let s = i.getTokenAfter(a)?.value === ".";
	if (o === "ImportNamespaceSpecifier") return s ? i.getFirstToken(r, 3)?.value : void 0;
	let c = t(n, r, a.value)?.node;
	if (!s && c?.type === "ImportSpecifier" && c.imported.type === "Identifier") return c.imported.name;
}
var r = { create(e) {
	return { JSXOpeningElement(t) {
		let r = n(e, t);
		if (r !== "Table" && r !== "ResourceTable") return;
		let { attributes: i } = t;
		if (!i.some((t) => {
			if (String(t.type) === "JSXSpreadAttribute") return !0;
			let n = e.sourceCode.getFirstToken(t)?.value;
			return r === "ResourceTable" ? n === "state" : n === "variant" || n === "appearance" && /^appearance\s*=\s*\{?\s*["']embedded["']\s*\}?$/.test(e.sourceCode.getText(t));
		})) {
			for (let r of e.sourceCode.getAncestors(t)) if (String(r.type) === "JSXElement" && n(e, r) === "Card") {
				e.report({
					node: t,
					message: "Let Card embed the table instead of framing it (T1)."
				});
				return;
			}
		}
	} };
} };
//#endregion
export { t as binding, r as default, n as tableTag };
