import { component as e, prop as t } from "./card-title.js";
//#region src/eslint/no-nested-card.ts
var n = /^(header|as|flush|gap|cover|selected|bodyClassName)$/, r = { create(r) {
	return { JSXOpeningElement(i) {
		if (e(r, i) !== "Card" || !t(i, "title") || i.attributes.some((e) => n.test(e.name?.name ?? ""))) return;
		let a = t(i, "footer");
		if (a && ("value" in a || a.type === "JSXElement")) return;
		let o = r.sourceCode.getAncestors(i).slice(0, -1);
		for (let t of o.reverse()) {
			if (String(t.type) !== "JSXElement") continue;
			let n = e(r, t);
			if ([
				"Dialog",
				"SideSheet",
				"DetailPanel"
			].includes(n ?? "")) return;
			if (n === "Card") {
				r.report({
					node: i,
					message: "Avoid nesting Cards (C2)."
				});
				return;
			}
		}
	} };
} };
//#endregion
export { r as default };
