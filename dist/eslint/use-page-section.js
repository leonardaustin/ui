import { libraryImport as e } from "./utils.js";
//#region src/eslint/use-page-section.ts
function t(t, n) {
	let r = t.sourceCode, i = r.getFirstToken(n, 1);
	if (!i || r.getFirstToken(n)?.value !== "<") return;
	let a = e(t, n, i.value);
	if (a === "ImportNamespaceSpecifier" && r.getTokenAfter(i)?.value === ".") return r.getTokenAfter(i, 1)?.value;
	if (a === "ImportSpecifier") for (let e of r.ast.body) {
		if (e.type !== "ImportDeclaration" || e.source.value !== "@leonardaustin/ui") continue;
		let t = e.specifiers.find((e) => e.local.name === i.value);
		if (t?.type === "ImportSpecifier" && t.imported.type === "Identifier") return t.imported.name;
	}
}
var n = { create(e) {
	return { JSXOpeningElement(n) {
		let r = t(e, n);
		(r === "SectionHeader" || r === "PageHeader") && e.report({
			node: n,
			message: "Use PageSection for a titled section or Page for the page heading (P3)."
		});
	} };
} };
//#endregion
export { t as componentName, n as default };
