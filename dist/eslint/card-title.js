import "./utils.js";
//#region src/eslint/card-title.ts
function e(e, t, n = !1) {
	let r = e.sourceCode, i = r.getFirstToken(t, 1), a = r.getScope(t);
	for (; a.upper && !a.set.has(i.value);) a = a.upper;
	let o = a.set.get(i.value)?.defs[0];
	if (o?.type !== "ImportBinding") return;
	let s = o.node, c = o.parent.source.value, l = r.getTokenAfter(i)?.value === ".";
	if (c !== "@leonardaustin/ui") {
		if (!n) return;
		if (c === "next/link" && s.type === "ImportDefaultSpecifier" && !l) return "Link";
		if (c !== "react-router" && c !== "react-router-dom") return;
	}
	if (l) return s.type === "ImportNamespaceSpecifier" ? r.getFirstToken(t, 3)?.value : void 0;
	if (s.type === "ImportSpecifier" && s.imported.type === "Identifier") return s.imported.name;
}
function t(e, t) {
	let n = e.attributes.find((e) => e.name?.name === t);
	return n?.value?.expression ?? n?.value;
}
var n = { create(n) {
	return { JSXOpeningElement(r) {
		if (e(n, r) !== "Card") return;
		let i = t(r, "title");
		(i ? "value" in i && (typeof i.value != "string" || !i.value.trim()) : !r.attributes.some((e) => e.type === "JSXSpreadAttribute")) && n.report({
			node: r,
			message: "Give Card a title (C1)."
		});
	} };
} };
//#endregion
export { e as component, n as default, t as prop };
