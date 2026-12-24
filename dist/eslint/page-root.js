import { definition as e, library as t, libraryComponent as n } from "./utils.js";
import { componentName as r } from "./use-page-section.js";
//#region src/eslint/page-root.ts
function i(e) {
	return /^(Page|TablePage|AuthCard|AuthLayout)$/.test(e ?? "");
}
function a(e) {
	for (; /^(TSAsExpression|TSSatisfiesExpression|TSNonNullExpression|ParenthesizedExpression)$/.test(e.type);) e = e.expression;
	return e;
}
function o(e) {
	let t = e.attributes.findLast((e) => e.name?.name === "overlay" || e.type === "JSXSpreadAttribute");
	return t?.name?.name === "overlay" && (t.value == null || t.value.expression?.value === !0);
}
function s(e) {
	return e.type === "ConditionalExpression" ? s(e.consequent) || s(e.alternate) : e.type === "LogicalExpression" ? s(e.left) || s(e.right) : /^JSX(Element|Fragment)$/.test(e.type) || e.type === "Literal" && e.value === null;
}
function c(e) {
	let t = e.filename.replaceAll("\\", "/");
	return /(^|\/)(pages|routes)\//.test(t) && !/\/_([^/]*)$/.test(t) && e.sourceCode.ast.body.some((e) => e.type === "ImportDeclaration" && e.source.value === "@leonardaustin/ui");
}
var l = { create(l) {
	if (!c(l)) return {};
	let u = l.sourceCode, d = /* @__PURE__ */ new Map(), f = /* @__PURE__ */ new Set();
	function p(t) {
		let n = a(t);
		if (!f.has(n)) if (f.add(n), n.type === "Identifier") {
			let t = e(l, n, n.name);
			t?.type === "FunctionName" && p(t.node), t?.type === "Variable" && t.node.init && p(t.node.init);
		} else n.type === "CallExpression" && n.arguments[0] && /^(React\.)?(memo|forwardRef)$/.test(u.getText(n.callee)) ? p(n.arguments[0]) : /^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration)$/.test(n.type) && d.set(n, []);
	}
	for (let e of u.ast.body) if (e.type === "ExportDefaultDeclaration") p(e.declaration);
	else if (e.type === "ExportNamedDeclaration" && !e.source) {
		let t = e.declaration;
		if (t?.type === "FunctionDeclaration" && t.id && /^[A-Z]/.test(t.id.name) && p(t), t?.type === "VariableDeclaration") for (let { id: e, init: n } of t.declarations) e.type === "Identifier" && /^[A-Z]/.test(e.name) && n && p(n);
		for (let t of e.specifiers) t.exported.type === "Identifier" && (/^[A-Z]/.test(t.exported.name) || t.exported.name === "default" && t.local.type === "Identifier" && /^[A-Z]/.test(t.local.name)) && p(t.local);
	}
	function m(t) {
		let n = t.type;
		if (n === "JSXFragment") return !0;
		if (n !== "JSXElement") return !1;
		let r = u.getText(t.openingElement.name), [i] = r.split("."), a = e(l, t, i);
		return a?.type !== "ImportBinding" || a.parent.source.value !== "react" ? !1 : a.node.type === "ImportSpecifier" ? r === i && a.node.imported.type === "Identifier" && a.node.imported.name === "Fragment" : r === `${i}.Fragment`;
	}
	function h(n, r) {
		let i = e(l, n, r);
		return i?.type === "ImportBinding" ? !["react", t].includes(String(i.parent.source.value)) : i?.type === "Variable" ? !!i.node.init && /^(ArrowFunction|Function|Class)Expression$/.test(a(i.node.init).type) : /^(FunctionName|ClassName)$/.test(i?.type ?? "");
	}
	function g(e) {
		let { children: t } = e, r = 0, a = 0;
		for (let e of t) {
			if (e.type === "JSXText" && !e.value?.trim()) continue;
			let t = e.expression;
			if (t?.type === "JSXEmptyExpression") continue;
			let s = (t?.type === "LogicalExpression" && t.operator === "&&" ? t.right : e).openingElement;
			if (!s) return !1;
			let [c, ...d] = u.getText(s.name).split(".");
			if (d.length > 1) return !1;
			let f = n(l, s);
			if (!t && i(f)) r++;
			else if (f === "Dialog" || f === "SideSheet" || f === "DetailPanel" && o(s) || /^[A-Z]/.test(c) && h(s, c)) a++;
			else return !1;
		}
		return r === 1 && a > 0;
	}
	function _(t, n) {
		let r = a(t);
		if (n.has(r)) return [];
		if (n.add(r), r.type === "Identifier") {
			let t = e(l, r, r.name);
			if (t?.type === "Variable" && t.parent.kind === "const" && t.node.id.type === "Identifier" && t.node.init && u.getScope(t.node).variableScope === u.getScope(r).variableScope) return _(t.node.init, n);
		}
		return r.type === "ConditionalExpression" ? [..._(r.consequent, n), ..._(r.alternate, n)] : [r];
	}
	function v(e) {
		/^(?:<Outlet\b|(?:props\.)?children$)/.test(u.getText(e)) || m(e) && g(e) || i(r(l, e)) || l.report({
			node: e,
			message: "Return Page, TablePage, AuthCard or AuthLayout at the root of a routed page (P2)."
		});
	}
	return {
		ReturnStatement(e) {
			let t = u.getAncestors(e).findLast((e) => /^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration)$/.test(e.type));
			t && d.get(t)?.push(e.argument ?? e);
		},
		ArrowFunctionExpression(e) {
			e.expression && d.get(e)?.push(e.body);
		},
		"Program:exit"() {
			for (let e of d.values()) {
				let t = /* @__PURE__ */ new Set(), n = e.flatMap((e) => _(e, t));
				n.some(s) && n.forEach(v);
			}
		}
	};
} };
//#endregion
export { l as default, c as isPageFile };
