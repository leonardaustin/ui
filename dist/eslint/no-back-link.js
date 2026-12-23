import { definition as e } from "./utils.js";
import { component as t, prop as n } from "./card-title.js";
import { field as r, literal as i } from "./filter-controls.js";
import { staticText as a } from "./no-visible-page-title.js";
//#region src/eslint/no-back-link.ts
var o = "Leave going back to the browser and the breadcrumb. Use Page.crumbs for the parent link (P11).", s = /^(←\s*)?back(\s+to\b|$)/i, c = { create(c) {
	let l = c.sourceCode;
	function u(e) {
		return e && /^(ArrowLeft|ChevronLeft)$/.test(l.getText(e));
	}
	function d(e) {
		let t = a(c, n(e, "label") ?? n(e, "children"));
		if (t != null) return t;
		let { children: r } = e.parent;
		return r.map((e) => e.type === "JSXText" ? e.value : a(c, e.expression)).join("");
	}
	function f(e) {
		let n = l.getAncestors(e).findLast((e) => String(e.type) === "JSXAttribute");
		return n && /^(action|actions|primaryAction|secondaryActions|rowActions|bulkActions|toolbar|table|detail|empty|footer)$/.test(l.getFirstToken(n).value) && t(c, n.parent);
	}
	function p(t) {
		let n = l.getTokens(t);
		return n.some(({ value: r }, i) => {
			let a = e(c, t, r);
			return a?.type !== "ImportBinding" || a.parent.source.value !== "@leonardaustin/ui" ? !1 : a.node.type === "ImportNamespaceSpecifier" ? n[i + 1]?.value === "." && n[i + 2]?.value === "ActionSpec" : a.node.type === "ImportSpecifier" && a.node.imported.type === "Identifier" && a.node.imported.name === "ActionSpec";
		});
	}
	function m(e) {
		if (f(e)) return !0;
		for (let t of l.getAncestors(e).reverse()) {
			let e = (t.type === "VariableDeclarator" ? t.id : t).typeAnnotation;
			if (e && p(e)) return !0;
			if (t.type === "VariableDeclarator") return l.getDeclaredVariables(t).some((e) => e.references.some((e) => f(e.identifier)));
		}
		return !1;
	}
	let h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new Set();
	function _(t) {
		let n = t.type === "Identifier" && e(c, t, t.name), r = n && n.type === "FunctionName" ? n.node : i(c, t);
		r && h.set(t, r);
	}
	return {
		JSXOpeningElement(e) {
			if (!n(e, "href")) return;
			let r = t(c, e);
			if (r !== "Button" && r !== "ActionLink") return;
			let i = a(c, n(e, "aria-label"));
			(u(n(e, "icon")) || s.test(d(e).trim()) || s.test(i?.trim() ?? "")) && c.report({
				node: e,
				message: o
			});
		},
		ObjectExpression(e) {
			let t = r(e, "onClick");
			if (t && _(t), !r(e, "href")) return;
			let n = a(c, r(e, "label"));
			(u(r(e, "icon")) || n && s.test(n.trim())) && m(e) && c.report({
				node: e,
				message: o
			});
		},
		"JSXAttribute[name.name=\"onClick\"] > JSXExpressionContainer > *": _,
		CallExpression(e) {
			let t = l.getText(e.callee), [n] = e.arguments;
			if (/^(navigate|(window\.)?history\.go)$/.test(t)) {
				if (n?.type !== "UnaryExpression" || n.operator !== "-" || n.argument.type !== "Literal" || n.argument.value !== 1) return;
			} else if (!/^((window\.)?history|router)\.back$/.test(t)) return;
			g.add(l.getScope(e).variableScope.block);
		},
		"Program:exit"() {
			for (let [e, t] of h) g.has(t) && c.report({
				node: e,
				message: o
			});
		}
	};
} };
//#endregion
export { c as default };
