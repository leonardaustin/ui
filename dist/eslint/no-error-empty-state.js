import { component as e, prop as t } from "./card-title.js";
//#region src/eslint/no-error-empty-state.ts
var n = { create(n) {
	return { JSXOpeningElement(r) {
		let i = e(n, r);
		if (!i || i === "Alert") return;
		let a = r.parent?.parent, o = a?.type === "ConditionalExpression" && a.consequent === r.parent && /^(?:\w+\.)?(?:isError|error)$/.test(n.sourceCode.getText(a.test)), s = t(r, "variant")?.value === "error", c = t(r, "onRetry");
		i === "EmptyState" && (s ? !c || c.value === null : o) ? n.report({
			node: r,
			message: "Use Alert or EmptyState variant=\"error\" with onRetry (S2)."
		}) : t(r, "role")?.value === "alert" && n.report({
			node: r,
			message: "Use Alert for role=\"alert\" (S2)."
		});
	} };
} };
//#endregion
export { n as default };
