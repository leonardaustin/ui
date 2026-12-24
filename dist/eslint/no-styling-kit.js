import { libraryImport as e } from "./utils.js";
//#region src/eslint/no-styling-kit.ts
var t = new Set([
	"cn",
	"toneClasses",
	"badgeColors"
]), n = { create(n) {
	function r(e, r) {
		t.has(r) && n.report({
			node: e,
			message: `${r} is internal. Use component props (X1).`
		});
	}
	return {
		ImportSpecifier(e) {
			e.parent.type === "ImportDeclaration" && e.parent.source.value === "@leonardaustin/ui" && e.imported.type === "Identifier" && r(e, e.imported.name);
		},
		MemberExpression(i) {
			i.object.type === "Identifier" && !i.computed && i.property.type === "Identifier" && t.has(i.property.name) && e(n, i, i.object.name) === "ImportNamespaceSpecifier" && r(i, i.property.name);
		}
	};
} };
//#endregion
export { n as default };
