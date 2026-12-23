import { definition as e, libraryComponent as t } from "./utils.js";
import { componentName as n } from "./use-page-section.js";
//#region src/eslint/page-root.ts
function r(e) {
	return e === "Page" || e === "TablePage" || e === "AuthCard";
}
function i(e) {
	for (; /^(TSAsExpression|TSSatisfiesExpression|TSNonNullExpression|ParenthesizedExpression)$/.test(e.type);) e = e.expression;
	return e;
}
function a(e) {
	let t = e.attributes.findLast((e) => e.name?.name === "overlay" || e.type === "JSXSpreadAttribute");
	return t?.name?.name === "overlay" && (t.value == null || t.value.expression?.value === !0);
}
function o(e) {
	return e.type === "ConditionalExpression" ? o(e.consequent) || o(e.alternate) : e.type === "LogicalExpression" ? o(e.left) || o(e.right) : /^JSX(Element|Fragment)$/.test(e.type) || e.type === "Literal" && e.value === null;
}
function s(e) {
	let t = e.filename.replaceAll("\\", "/");
	return /(^|\/)(pages|routes)\//.test(t) && !/\/_([^/]*)$/.test(t) && e.sourceCode.ast.body.some((e) => e.type === "ImportDeclaration" && e.source.value === "@leonardaustin/ui");
}
var c = { create(c) {
	if (!s(c)) return {};
	let l = c.sourceCode, u = /* @__PURE__ */ new Map(), d = /* @__PURE__ */ new Set();
	function f(t) {
		let n = i(t);
		if (!d.has(n)) if (d.add(n), n.type === "Identifier") {
			let t = e(c, n, n.name);
			t?.type === "FunctionName" && f(t.node), t?.type === "Variable" && t.node.init && f(t.node.init);
		} else n.type === "CallExpression" && n.arguments[0] && /^(React\.)?(memo|forwardRef)$/.test(l.getText(n.callee)) ? f(n.arguments[0]) : /^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration)$/.test(n.type) && u.set(n, []);
	}
	for (let e of l.ast.body) if (e.type === "ExportDefaultDeclaration") f(e.declaration);
	else if (e.type === "ExportNamedDeclaration" && !e.source) {
		let t = e.declaration;
		if (t?.type === "FunctionDeclaration" && t.id && /^[A-Z]/.test(t.id.name) && f(t), t?.type === "VariableDeclaration") for (let { id: e, init: n } of t.declarations) e.type === "Identifier" && /^[A-Z]/.test(e.name) && n && f(n);
		for (let t of e.specifiers) t.exported.type === "Identifier" && (/^[A-Z]/.test(t.exported.name) || t.exported.name === "default" && t.local.type === "Identifier" && /^[A-Z]/.test(t.local.name)) && f(t.local);
	}
	function p(t) {
		let n = t.type;
		if (n === "JSXFragment") return !0;
		if (n !== "JSXElement") return !1;
		let r = l.getText(t.openingElement.name), [i] = r.split("."), a = e(c, t, i);
		return a?.type !== "ImportBinding" || a.parent.source.value !== "react" ? !1 : a.node.type === "ImportSpecifier" ? r === i && a.node.imported.type === "Identifier" && a.node.imported.name === "Fragment" : r === `${i}.Fragment`;
	}
	function m(e) {
		let { children: n } = e, i = 0, o = 0;
		for (let e of n) {
			if (e.type === "JSXText" && !e.value?.trim()) continue;
			let n = e.expression;
			if (n?.type === "JSXEmptyExpression") continue;
			let s = (n?.type === "LogicalExpression" && n.operator === "&&" ? n.right : e).openingElement;
			if (!s || l.getText(s.name).split(".").length > 2) return !1;
			let u = t(c, s);
			if (!n && r(u)) i++;
			else if (u === "Dialog" || u === "SideSheet" || u === "DetailPanel" && a(s)) o++;
			else return !1;
		}
		return i === 1 && o > 0;
	}
	function h(t, n) {
		let r = i(t);
		if (n.has(r)) return [];
		if (n.add(r), r.type === "Identifier") {
			let t = e(c, r, r.name);
			if (t?.type === "Variable" && t.parent.kind === "const" && t.node.id.type === "Identifier" && t.node.init && l.getScope(t.node).variableScope === l.getScope(r).variableScope) return h(t.node.init, n);
		}
		return r.type === "ConditionalExpression" ? [...h(r.consequent, n), ...h(r.alternate, n)] : [r];
	}
	function g(e) {
		/^(?:<Outlet\b|(?:props\.)?children$)/.test(l.getText(e)) || p(e) && m(e) || r(n(c, e)) || c.report({
			node: e,
			message: "Return Page, TablePage or AuthCard at the root of a routed page (P2)."
		});
	}
	return {
		ReturnStatement(e) {
			let t = l.getAncestors(e).findLast((e) => /^(ArrowFunctionExpression|FunctionExpression|FunctionDeclaration)$/.test(e.type));
			t && u.get(t)?.push(e.argument ?? e);
		},
		ArrowFunctionExpression(e) {
			e.expression && u.get(e)?.push(e.body);
		},
		"Program:exit"() {
			for (let e of u.values()) {
				let t = /* @__PURE__ */ new Set(), n = e.flatMap((e) => h(e, t));
				n.some(o) && n.forEach(g);
			}
		}
	};
} };
//#endregion
export { c as default, s as isPageFile };
