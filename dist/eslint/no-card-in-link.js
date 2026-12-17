import { component as e } from "./card-title.js";
//#region src/eslint/no-card-in-link.ts
var t = { create(t) {
	let n = t.sourceCode;
	return { JSXOpeningElement(r) {
		e(t, r) === "Card" && n.getAncestors(r).some((r) => String(r.type) === "JSXElement" && (n.getFirstToken(r, 1).value === "a" || [
			"Link",
			"NavLink",
			"ActionLink"
		].includes(e(t, r, !0) ?? ""))) && t.report({
			node: r,
			message: "Use Tile for a linked Card (C3)."
		});
	} };
} };
//#endregion
export { t as default };
