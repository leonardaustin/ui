//#region src/eslint/utils.ts
var e = "@leonardaustin/ui";
function t(e, t, n) {
	let r = e.sourceCode.getScope(t);
	for (; r;) {
		let e = r.set.get(n);
		if (e) return e.defs[0];
		r = r.upper;
	}
}
function n(e, n, r) {
	let i = t(e, n, r);
	if (i?.type === "ImportBinding" && i.parent.source.value === "@leonardaustin/ui") return i.node;
}
function r(e, t, r) {
	return n(e, t, r)?.type;
}
function i(e, t) {
	let n = o(e, t);
	if (n && /^(?:\w+Chart|BarList|ChartLegend|DependencyGraph|SparkLine|CalendarHeatmap|Heatmap|Histogram|Treemap)$/.test(n)) return n;
}
function a(e, t) {
	return { create(n) {
		return { [`JSXAttribute[name.name="${e}"]`](e) {
			let i = n.sourceCode, a = i.getFirstToken(e.parent, 1), o = r(n, e, a.value);
			o && (o === "ImportNamespaceSpecifier" && i.getTokenAfter(a)?.value !== "." || n.report({
				node: e,
				message: t
			}));
		} };
	} };
}
function o(e, t) {
	let r = e.sourceCode, i = r.getFirstToken(t, 1), a = n(e, t, i.value);
	if (r.getTokenAfter(i)?.value === ".") return a?.type === "ImportNamespaceSpecifier" ? r.getTokenAfter(i, 1)?.value : void 0;
	if (a?.type !== "ImportSpecifier") return;
	let o = a.imported;
	if (o.type === "Identifier") return o.name;
	if (typeof o.value == "string") return o.value;
}
function s(e, t) {
	let n = e.sourceCode, r = t.parent;
	for (; r && !/^JSX(OpeningElement|Element)$/.test(r.type);) r = r.parent;
	if (!r) return;
	let i = o(e, r);
	if (i) return i;
	let a = n.getFirstToken(r, 1);
	if (/^[a-z]/.test(a.value)) return a.value;
}
//#endregion
export { i as chartName, t as definition, s as jsxOwner, e as library, o as libraryComponent, r as libraryImport, a as libraryProp };
