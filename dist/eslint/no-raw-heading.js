//#region src/eslint/no-raw-heading.ts
var e = { create(e) {
	return { "JSXOpeningElement[name.type='JSXIdentifier'][name.name=/^h[1-6]$/]"(t) {
		e.report({
			node: t,
			message: "Use Page or PageSection to derive the heading level (P3)."
		});
	} };
} };
//#endregion
export { e as default };
