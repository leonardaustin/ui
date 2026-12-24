import { component as e, prop as t } from "./card-title.js";
//#region src/eslint/title-icon.ts
var n = { create(n) {
	return { JSXOpeningElement(r) {
		let i = e(n, r);
		i !== "Card" && i !== "Dialog" && i !== "SideSheet" || !t(r, "title") || t(r, "icon") || r.attributes.some((e) => e.type === "JSXSpreadAttribute") || n.report({
			node: r,
			message: `Give titled ${i} a Lucide icon (${i === "Card" ? "C1" : "D13"}).`
		});
	} };
} };
//#endregion
export { n as default };
