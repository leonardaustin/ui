import { lstatSync as e, readFileSync as t, readdirSync as n, writeFileSync as r } from "node:fs";
import { basename as i, join as a, resolve as o } from "node:path";
import s from "typescript";
//#region src/codemods/v1.ts
var c = {
	Alert: { type: "tone" },
	Badge: { color: "tone" },
	ProgressBar: { color: "tone" },
	StatusDot: { status: "tone" },
	MetricCard: { sub: "description" },
	Dialog: {
		busy: "loading",
		onClose: "onOpenChange"
	},
	SideSheet: { onClose: "onOpenChange" },
	DetailPanel: {
		headerActions: "actions",
		onClose: "onOpenChange"
	},
	Toolbar: { end: "actions" },
	ListItem: { trailing: "actions" },
	AttachmentItem: { size: "bytes" },
	FilterDropdown: { items: "options" }
}, l = new Set([
	"AuthCard",
	"Button",
	"Card",
	"ColumnPicker",
	"FilterDropdown",
	"Icon",
	"MetricCard",
	"SearchInput",
	"Select",
	"ThemePreview"
]), u = new Map(Object.entries({
	active: "success",
	inactive: "neutral",
	pending: "warning",
	error: "danger"
})), d = /Chart$|^(SparkLine|CalendarHeatmap|Treemap|Histogram|ChartLegend)$/, f = (e) => s.isJsxOpeningElement(e) || s.isJsxSelfClosingElement(e);
function p(e, t) {
	return e.attributes.properties.find((e) => s.isJsxAttribute(e) && e.name.getText() === t);
}
function m(e) {
	let t = e?.initializer;
	return t && s.isJsxExpression(t) ? t.expression : t;
}
function h(e) {
	return e && s.isStringLiteralLike(e) ? e.text : void 0;
}
function g(e, t) {
	return e.properties.find((e) => s.isPropertyAssignment(e) && (h(e.name) ?? e.name.getText()) === t);
}
function _(e, t) {
	t(e), e.forEachChild((e) => _(e, t));
}
function v(e) {
	let t = e.text;
	if (/[&\r\n]/.test(t)) {
		let n = s.isJsxText(e) ? `<X>${t}</X>` : `<X label=${e.getText()} />`, r = s.transpile(n, { jsx: s.JsxEmit.React }, "label.tsx");
		t = "", _(s.createSourceFile("label.js", r, s.ScriptTarget.Latest), (e) => {
			s.isStringLiteral(e) && (t = e.text);
		});
	}
	return t;
}
function y(e) {
	let t = m(e);
	if (!t || !s.isStringLiteralLike(t) || /[\r\n]/.test(t.getText())) return;
	let n = t === e.initializer && s.isStringLiteral(t) ? v(t) : t.text;
	if (!/[\r\n]/.test(n)) return JSON.stringify(n);
}
function b(e) {
	return e.children.filter((e) => !s.isJsxText(e) || e.text.trim());
}
function x(e, t) {
	let n = {
		allowJs: !0,
		noResolve: !0,
		noLib: !0,
		strictNullChecks: !0,
		jsx: s.JsxEmit.Preserve
	}, r = s.createCompilerHost(n);
	r.getSourceFile = (n) => n === e ? s.createSourceFile(n, t, s.ScriptTarget.Latest, !0) : void 0;
	let i = s.createProgram([e], n, r), a = i.getSourceFile(e), o = i.getTypeChecker(), x = (e) => o.getSymbolAtLocation(e)?.declarations?.[0], S = /* @__PURE__ */ new Map(), C = [];
	for (let e of a.statements) {
		if (!s.isImportDeclaration(e) || h(e.moduleSpecifier) !== "@leonardaustin/ui" || e.importClause?.isTypeOnly) continue;
		let t = e.importClause?.namedBindings;
		if (t) if (s.isNamespaceImport(t)) S.set(t, "*");
		else {
			C.push(t);
			for (let e of t.elements) e.isTypeOnly || S.set(e, (e.propertyName ?? e.name).text);
		}
	}
	if (!S.size) return t;
	let w = /* @__PURE__ */ new Set();
	_(a, (e) => {
		s.isIdentifier(e) && !s.isShorthandPropertyAssignment(e.parent) && x(e) === e.parent && !S.has(e.parent) && w.add(e.text);
	});
	let T = (e) => S.get(x(e) ?? e);
	function E(e) {
		return s.isPropertyAccessExpression(e) && T(e.expression) === "*" ? e.name.text : T(e);
	}
	let D = /* @__PURE__ */ new Map();
	function O(e, n) {
		if (s.isPropertyAccessExpression(e.tagName)) return e.tagName.expression.getText() + "." + n;
		if (w.has(n)) return;
		for (let [e, t] of S) if (t === n && s.isImportSpecifier(e)) return w.has(e.name.text) ? void 0 : e.name.text;
		let r = n;
		for (; RegExp("\\b" + r + "\\b").test(t);) r = "Ui" + r;
		return D.set(n, r), r;
	}
	let k = /* @__PURE__ */ new Map();
	function A(e, t, n = e.getStart()) {
		k.set(n, {
			end: e.end,
			text: t
		});
	}
	let j = /* @__PURE__ */ new Map();
	function M(e, t) {
		let n = s.findAncestor(e, s.isStatement);
		j.has(n) || j.set(n, /* @__PURE__ */ new Set()), j.get(n).add(t);
	}
	let N = /* @__PURE__ */ new Set();
	function P(e) {
		let t = p(e, "appearance"), n = t ? h(m(t)) : "inline";
		if (n === "inline") return "link";
		if (n === "primary" || n === "secondary") return n;
	}
	function F(e) {
		let t = x(e);
		return t && s.isVariableDeclaration(t) ? t.initializer : t;
	}
	function I(e) {
		return s.isIdentifier(e) && e.text === "arguments" || !!e.forEachChild(I);
	}
	function ee(e) {
		let t = s.isIdentifier(e) ? F(e) : e;
		return s.isFunctionLike(t) && !t.parameters.length && !I(t) && !(s.isVariableDeclaration(t.parent) && t.parent.type);
	}
	function L(e, t) {
		M(e, t), N.add(e), _(e, Z);
	}
	function te(e, t, n) {
		let r = () => L(e, n ? "D9" : "S4");
		if (!s.isJsxElement(t)) {
			function e(t) {
				return s.isFunctionLike(t) && s.isPropertyAssignment(t.parent) && ["onClick", "href"].includes(h(t.parent.name) ?? t.parent.name.getText()) ? !1 : s.isJsxChild(t) || !!t.forEachChild(e);
			}
			e(t) && r();
			return;
		}
		let i = t.openingElement, a = E(i.tagName);
		if (a !== "Button" && a !== "ActionLink") return r();
		let o = a === "ActionLink", c = p(i, o ? "appearance" : "variant"), l = o ? P(i) : h(m(c)), u = p(i, "href"), d = u ?? p(i, "onClick"), f = m(d), g = b(t), [_] = g;
		if (!d || !f || o && !u || c && !(l === "link" && u) || i.attributes.properties.length !== (c ? 2 : 1) || g.length !== 1 || !s.isJsxText(_) || !u && !ee(f)) return r();
		Q(f);
		let y = s.isStringLiteral(f) && f === d.initializer ? JSON.stringify(v(f)) : $(f), x = `{ label: ${JSON.stringify(v(_))}, ${d.name.getText()}: ${y} }`;
		A(e, n ? `actions={[${x}]}` : `action={${x}}`);
	}
	function R(e, t) {
		let n = m(e), r = h(n), i;
		if (n && s.isJsxElement(n) && E(n.openingElement.tagName) === "Text") {
			let [t, a] = n.children;
			if (!t || n.children.length > 2) return M(e, "C1");
			if (s.isJsxText(t) && (r = t.text.trim()), s.isJsxExpression(t) && (r = h(t.expression)), a) {
				if (!s.isJsxExpression(a) || !a.expression || !r?.endsWith("·")) return M(e, "C1");
				i = a.expression, r = r.slice(0, -1).trimEnd();
			}
		}
		if (n && s.isTemplateExpression(n) && n.templateSpans.length === 1 && !n.templateSpans[0].literal.text && /·\s*$/.test(n.head.text) && (r = n.head.text.replace(/\s*·\s*$/, ""), i = n.templateSpans[0].expression), !r || r.includes("\"") || /·\s*\d+\s*$/.test(r) || i && (p(t, "count") || !(s.isIdentifier(i) || s.isNumericLiteral(i)))) return M(e, "C1");
		A(e, `title="${r}"` + (i ? ` count={${i.getText()}}` : ""));
	}
	function z(e) {
		let t = m(e), n = t && s.isJsxElement(t) && !b(t).length ? t.openingElement : t;
		if (!n || !f(n) || E(n.tagName) !== "DialogActions") return M(e, "D1");
		let r = {};
		for (let t of n.attributes.properties) {
			if (!s.isJsxAttribute(t) || !/^(onConfirm|onCancel|confirmLabel|cancelLabel|confirmVariant|confirmDisabled|busy|busyLabel)$/.test(t.name.getText())) return M(e, "D1");
			let n = t.name.getText();
			if (n === "confirmLabel" || n === "cancelLabel") {
				let i = m(t), a = n === "confirmLabel" && i && !s.isStringLiteralLike(i) && !s.isJsxChild(i) ? i.getText() : y(t);
				if (!a) return M(e, "D1");
				r[n] = a;
			} else r[n] = m(t)?.getText() ?? "true";
		}
		let i = h(m(p(n, "confirmVariant")));
		if (r.confirmVariant && i !== "primary" && i !== "danger") return M(e, "D2");
		if (!r.onConfirm || r.cancelLabel && !r.onCancel) return M(e, "D1");
		r.busyLabel && M(e, "D3"), (!r.confirmLabel || h(m(p(n, "confirmLabel")))?.toLowerCase() === "confirm") && M(e, "D2");
		for (let e of [
			"onConfirm",
			"onCancel",
			"confirmLabel"
		]) {
			let t = m(p(n, e));
			t && !s.isStringLiteralLike(t) && (Q(t), r[e] = $(t));
		}
		let a = ["label: " + (r.confirmLabel ?? "\"Confirm\""), "onClick: " + r.onConfirm];
		i === "danger" && (a.push("tone: \"danger\""), M(e, "D4")), r.confirmDisabled && a.push("disabled: " + r.confirmDisabled), r.busy && a.push("loading: " + r.busy);
		let o = r.onCancel ? `{ label: ${r.cancelLabel ?? "\"Cancel\""}, onClick: ${r.onCancel} }` : "true";
		A(e, `actions={{ confirm: { ${a.join(", ")} }, cancel: ${o} }}`);
	}
	function B(e) {
		let [t, ...n] = b(e);
		if (!t) return;
		let r = s.isJsxElement(t) ? t.openingElement : t;
		if (!f(r)) return;
		let i = E(r.tagName);
		if (i !== "PageHeader" && i !== "SectionHeader") return;
		let a = i === "SectionHeader", o = a ? "P6" : "P2";
		if (s.isJsxElement(e)) {
			let t = e.openingElement, n = t.attributes.properties, r = t.tagName.getText(), i = E(t.tagName);
			if (r === "div") {
				if (n.length !== 1 || h(m(p(t, "className"))) !== "max-w-2xl space-y-6") return;
			} else if (i === "Stack") {
				if (n.length) return;
			} else {
				let e = x(t.tagName);
				if (n.length || !e || !s.isImportSpecifier(e) || (e.propertyName ?? e.name).text !== "Fragment" || h(e.parent.parent.parent.moduleSpecifier) !== "react") return;
			}
		}
		let c = p(r, "title"), l = p(r, "subtitle") ?? p(r, "description"), u = s.isJsxElement(t) ? b(t) : [], [d] = u, g = a && d && s.isJsxText(d) ? v(d) : void 0;
		if (a && !n.some((e) => !s.isJsxExpression(e) || e.expression) || (c ? u.length > 0 : !g || u.length !== 1) || [m(c), m(l)].some((e) => e && s.isJsxChild(e)) || r.attributes.properties.some((e) => e !== c && e !== l) || !a && s.findAncestor(e.parent, (e) => s.isJsxElement(e) || s.isJsxFragment(e))) return M(e, o);
		let _ = O(r, a ? "PageSection" : "Page");
		if (!_) return M(e, o);
		let y = l ? " " + l.getText().replace(/^subtitle/, "description") : "";
		A(t, `<${_}${a ? "" : " width=\"default\""} ${c?.getText() ?? `title={${JSON.stringify(g)}}`}${y}>`, e.getStart()), A(s.isJsxElement(e) ? e.closingElement : e.closingFragment, `</${_}>`), N.add(t);
	}
	function V(e) {
		s.isJsxSelfClosingElement(e) && /^[A-Z]/.test(e.tagName.getText()) && e.attributes.properties.every((e) => s.isJsxAttribute(e) && [
			"className",
			"aria-hidden",
			"size"
		].includes(e.name.getText())) ? A(e, e.tagName.getText()) : (s.isJsxSelfClosingElement(e) || s.isJsxElement(e)) && M(e, "I1");
	}
	function H(e, t) {
		let n = h(e);
		e && (n && u.has(n) ? A(e, JSON.stringify(u.get(n))) : (!n || t === "G2" && /[#(]|^text-/.test(n)) && M(e, t));
	}
	let U = /* @__PURE__ */ new Set(), W = /* @__PURE__ */ new Set();
	function G(e, n) {
		if (!e) return;
		if (n === "columns" && s.isCallExpression(e) && s.isPropertyAccessExpression(e.expression) && e.expression.name.text === "filter" && (e = e.expression.expression), s.isIdentifier(e)) {
			let t = x(e);
			t && s.isVariableDeclaration(t) && t.initializer && s.isVariableDeclarationList(t.parent) && t.parent.flags & s.NodeFlags.Const && (e = t.initializer);
		}
		for (; s.isAsExpression(e) || s.isSatisfiesExpression(e) || s.isParenthesizedExpression(e);) e = e.expression;
		let r = s.isArrayLiteralExpression(e) ? e.elements : n === "spec" ? [e] : [];
		for (let e of r) {
			if (!s.isObjectLiteralExpression(e)) continue;
			if (n === "filterOptions" || n === "fieldOptions") {
				if (G(g(e, "options")?.initializer, n), /^All /.test(h(g(e, "label")?.initializer) ?? "") && [
					"",
					"all",
					"All"
				].includes(h(g(e, "value")?.initializer) ?? "-")) {
					if (n === "fieldOptions") {
						W.add(e), k.delete(e.getStart());
						continue;
					}
					if (M(e, "F2"), W.has(e)) continue;
					let r = t.slice(e.end).match(/^\s*,/);
					k.set(e.getStart(), {
						end: e.end + (r?.[0].length ?? 0),
						text: ""
					});
				}
				continue;
			}
			let r = g(e, "icon");
			if (n === "NavTabs" && r && V(r.initializer), n === "columns") {
				let t = g(e, "align"), n = (t) => e.properties.find((e) => (h(e.name) ?? e.name?.getText()) === t), r = n("render");
				t && h(t.initializer) === "right" && !n("kind") && (r || n("cellClassName") ? M(e, "T2") : A(t, "kind: \"number\"")), r && _(r, (e) => {
					f(e) && E(e.tagName) === "Button" && h(m(p(e, "variant"))) === "ghost" && M(e, "T3");
				});
			} else {
				let [t, r] = n === "NavTabs" ? ["badge", "count"] : n === "DropdownMenu" ? ["heading", "title"] : ["color", "tone"], i = g(e, t);
				if (i && n === "rows" && (U.add(i), k.delete(i.name.getStart()), k.delete(i.initializer.getStart())), i && t === "color" && (U.has(i) || !(g(e, "key") || g(e, "label")) || g(e, "tone"))) {
					M(e, "G2");
					continue;
				}
				i && !g(e, r) && (A(i.name, r), t === "color" && H(i.initializer, "G2"), t === "badge" && s.isJsxElement(i.initializer) && M(i, "N2"));
			}
		}
	}
	function K(e, n, r) {
		let i = m(n);
		if (!i || !(s.isArrowFunction(i) || s.isFunctionExpression(i)) || i.parameters.length !== 1 || I(i.body) || p(e, "onValueChange") || p(e, "multiple") || e.attributes.properties.some(s.isJsxSpreadAttribute)) return L(n, r);
		let [a] = i.parameters;
		if (!s.isIdentifier(a.name) || a.initializer || a.dotDotDotToken) return L(n, r);
		let o = a.name.text, c = [], l = /* @__PURE__ */ new Set(), u = !1;
		if (_(i.body, (e) => {
			if (s.isPropertyAccessExpression(e) && e.name.text === "value" && s.isPropertyAccessExpression(e.expression) && e.expression.name.text === "target" && s.findAncestor(e, s.isFunctionLike) !== i && (u = !0), !s.isIdentifier(e)) return;
			let t = e.parent;
			if (s.isPropertyAccessExpression(t) && t.name === e) return;
			if (e.text !== o) {
				l.add(e.text);
				return;
			}
			let n = t.parent;
			!s.isPropertyAccessExpression(t) || t.name.text !== "target" || !s.isPropertyAccessExpression(n) || n.name.text !== "value" || s.isOptionalChain(n) || s.findAncestor(n, (e) => e === i ? "quit" : s.isForOfStatement(e) || s.isForInStatement(e) ? n.end <= e.initializer.end : s.isBinaryExpression(e) ? n.end <= e.left.end && e.operatorToken.kind >= s.SyntaxKind.FirstAssignment && e.operatorToken.kind <= s.SyntaxKind.LastAssignment : s.isDeleteExpression(e) || s.isPostfixUnaryExpression(e) || s.isPrefixUnaryExpression(e) && /^\+\+|^--/.test(e.getText())) ? u = !0 : c.push(n);
		}), u || !c.length) return L(n, r);
		let d = "value";
		for (let e = 2; l.has(d); e++) d = "value" + e;
		A(n.name, "onValueChange"), A(a, t.slice(i.getStart(), a.getStart()).includes("(") ? d : `(${d})`);
		for (let e of c) A(e, d);
	}
	function q(e) {
		if (p(e, "variant")) return;
		let t = s.findAncestor(e, (e) => s.isJsxElement(e) ? [
			"Toolbar",
			"DialogActions",
			"FormActions"
		].includes(E(e.openingElement.tagName) ?? "") : s.isJsxAttribute(e) && !!E(e.parent.parent.tagName) && /^(actions?|primaryAction|secondaryActions|headerActions|footer|trailing|end)$/.test(e.name.getText())), n = p(e, "tone"), r = n ? h(m(n)) : "default";
		if (t || r !== "default" && r !== "danger") return M(e, "D11");
		Y(e, r === "danger" ? "variant=\"danger\"" : "variant=\"secondary\"", "D11");
	}
	function J(e, t) {
		if (s.isOptionalChain(e)) return !1;
		let n = o.getTypeAtLocation(e);
		if (!n.isUnion()) return !!(n.flags & t);
		let r = s.TypeFlags.StringLiteral | s.TypeFlags.NumberLiteral;
		return n.types.every((e) => e.flags & t & r);
	}
	function ne(e, t) {
		let n = e.children, [r, i] = b(e);
		if (r && !i && s.isJsxExpression(r)) {
			t && (!r.expression || !J(r.expression, s.TypeFlags.StringLike)) && M(e, "D10");
			return;
		}
		if (n.length < 2) return;
		for (let t of n) {
			if (s.isJsxText(t)) continue;
			let n = s.isJsxExpression(t) && t.expression;
			if (!n || !(s.isStringLiteralLike(n) || s.isNumericLiteral(n) || s.isTemplateExpression(n) || (s.isIdentifier(n) || s.isPropertyAccessExpression(n)) && J(n, s.TypeFlags.StringLike | s.TypeFlags.NumberLike))) return M(e, "D10");
		}
		let a = n.map((e) => s.isJsxText(e) ? v(e).replace(/[`\\$]/g, "\\$&") : "$" + $(e)).join("");
		A(n[n.length - 1], "{`" + a + "`}", n[0].pos);
	}
	function Y(e, t, n) {
		e.attributes.properties.some(s.isJsxSpreadAttribute) ? M(e, n) : A(e.tagName, e.tagName.getText() + " " + t);
	}
	function re(e, t) {
		if (t === "Button" && q(e), (t === "Stack" || t === "Inline") && !p(e, "gap") && Y(e, "gap={0}", "P9"), t === "Badge" && !p(e, "tone") && !p(e, "color") && (p(e, "selected") && p(e, "onClick") ? M(e, "K3") : Y(e, "tone=\"default\"", "K3")), t === "ProgressBar" && !p(e, "tone") && !p(e, "color") && Y(e, "tone=\"accent\"", "K2"), t === "TranscriptLine") {
			let t = p(e, "role");
			if (!t) Y(e, "role=\"customer\"", "A1");
			else {
				let n = m(t), r = h(n);
				r === void 0 ? M(e, "A1") : n && r === "patient" && A(n, "\"customer\"");
			}
		}
		t === "ListItemLink" && M(e, "Y7"), t === "Pagination" && M(e, "T9"), t === "PageHeader" && M(e, "P2"), t === "SectionHeader" && M(e, "P6"), t === "DialogActions" && M(e, "D1");
		let n = [
			"Select",
			"SelectDropdown",
			"FilterDropdown"
		].includes(t), r = n && p(e, "kind"), i = r ? h(m(r)) === "filter" : t === "FilterDropdown" || t === "Select" && !!s.findAncestor(e.parent, (e) => s.isJsxElement(e) && E(e.openingElement.tagName) === "Toolbar" || f(e) && E(e.tagName) === "Toolbar");
		t === "FilterDropdown" && M(e, "F1");
		let a = n && p(e, "onChange");
		if (a && K(e, a, i ? "F1" : "F9"), t === "ActionLink" || n) {
			let a = "";
			if (n && !r && (a = i ? " kind=\"filter\"" : " kind=\"field\""), t === "ActionLink") {
				let t = P(e);
				if (!t) return M(e, "N5");
				p(e, "variant") || (a = ` variant="${t}"`);
			}
			let o = t === "Select" ? e.tagName.getText() : O(e, n ? "Select" : "Button");
			if (!o) return M(e, n ? "F9" : "N5");
			A(e.tagName, o + a), s.isJsxOpeningElement(e) && A(e.parent.closingElement.tagName, o);
		}
		for (let r of e.attributes.properties) {
			if (!s.isJsxAttribute(r)) continue;
			let a = r.name.getText(), o = m(r);
			o && (t === "Alert" && a === "actions" || t === "EmptyState" && a === "action") && te(r, o, t === "Alert"), t === "Text" && a === "weight" && ((h(o) !== "medium" || h(m(p(e, "size"))) === "sm") && M(r, "Y1"), A(r, "", r.pos)), a === "icon" && o && (l.has(t) ? V(o) : t === "EmptyState" && s.isJsxChild(o) && M(r, "I1")), (t === "ActionLink" && a === "appearance" || t === "MetadataGrid" && a === "labelWidth" || t === "Card" && a === "gap") && (a === "labelWidth" && h(o) !== "100px" && M(r, "Y3"), a === "gap" && h(o) !== "none" && M(r, "C5"), A(r, "", r.pos)), t === "Card" && a === "header" && (p(e, "title") ? M(e, "C1") : R(r, e)), a === "footer" && (t === "Dialog" || t === "SideSheet") && (p(e, "actions") ? M(e, "D1") : z(r)), a === "items" && ["NavTabs", "DropdownMenu"].includes(t) && G(o, t), a === "columns" && t === "ResourceTable" && G(o, "columns"), a === "tabs" && (t === "Tabs" || t === "Page") && G(o, "NavTabs"), a === "table" && t === "TablePage" && o && s.isObjectLiteralExpression(o) && G(g(o, "columns")?.initializer, "columns"), n && (a === "options" || a === "items") && G(o, i ? "filterOptions" : "fieldOptions"), d.test(t) && ((a === "series" || a === "segments" || t === "BarLineChart" && (a === "bar" || a === "line")) && G(o, "spec"), (a === "data" || a === "items") && G(o, "rows"), a === "color" && M(e, "G2"));
			let u = c[t]?.[a];
			if (u) {
				if (p(e, u)) {
					M(e, u === "tone" ? "K2" : "X1");
					continue;
				}
				A(r.name, u), u === "tone" && t !== "Badge" && t !== "ProgressBar" && H(o, "K2"), u === "actions" && M(e, t === "Toolbar" ? "F1" : t === "DetailPanel" ? "D1" : "Y7");
			}
		}
	}
	let X = /* @__PURE__ */ new Set();
	function Z(e) {
		if (s.isIdentifier(e)) {
			let t = s.isShorthandPropertyAssignment(e.parent) ? o.getShorthandAssignmentValueSymbol(e.parent)?.declarations?.[0] : x(e);
			t && S.has(t) && X.add(t);
		}
	}
	function Q(e) {
		if (s.isImportDeclaration(e) || N.has(e)) return;
		let t = k.get(e.getStart());
		if (!(t && t.end >= e.end)) {
			if (Z(e), (s.isJsxElement(e) || s.isJsxFragment(e)) && B(e), f(e)) {
				let t = E(e.tagName);
				t && re(e, t);
			}
			if (s.isCallExpression(e) && s.isIdentifier(e.expression) && ie(e), e.forEachChild(Q), s.isJsxElement(e)) {
				let t = e.openingElement.tagName, n = E(t);
				(n === "Button" || n === "ActionLink" && k.has(t.getStart())) && ne(e, n === "ActionLink");
			}
		}
	}
	function ie(e) {
		let t = x(e.expression);
		if (!t || !s.isBindingElement(t) || (t.propertyName ?? t.name).getText() !== "toast") return;
		let n = t.parent.parent, r = s.isVariableDeclaration(n) && n.initializer;
		if (!r || !s.isCallExpression(r) || E(r.expression) !== "useToast") return;
		let [i, a, o] = e.arguments;
		if (i && s.isObjectLiteralExpression(i)) {
			let e = g(i, "type");
			e && !g(i, "tone") && (A(e.name, "tone"), H(e.initializer, "K2"));
		} else if (i && a) {
			let t = h(i) === "error" ? "\"danger\"" : $(i), n = o ? ", duration: " + $(o) : "";
			A(e, `${e.expression.getText()}({ tone: ${t}, message: ${$(a)}${n} })`), h(i) || M(e, "K2");
		}
	}
	a.forEachChild(Q);
	let ae = [
		"ActionLink",
		"DialogActions",
		"FilterDropdown",
		"PageHeader",
		"SectionHeader",
		"SelectDropdown",
		"Text"
	];
	for (let e of C) {
		let t = e.elements.filter((e) => X.has(e) || !ae.includes(S.get(e) ?? ""));
		if (t.length === e.elements.length && !D.size) continue;
		let n = [...t.map((e) => e.getText()), ...[...D].map(([e, t]) => e === t ? e : e + " as " + t)];
		D.clear(), n.length ? A(e, "{ " + n.join(", ") + " }") : A(e.parent.parent, "");
	}
	return $(a);
	function $(e) {
		let n = s.isSourceFile(e) ? 0 : e.getStart();
		for (let [r, i] of j) {
			let a = r.getStart();
			if (a < n || a >= e.end) continue;
			j.delete(r);
			let o = t.slice(r.pos, a), s = o.match(/\s*$/)?.[0].split("\n").pop(), c = [...i].map((e) => "// TODO(ui-1.0): " + e).filter((e) => !o.includes(e)).map((e) => e + "\n" + s).join(""), l = k.get(a);
			k.set(a, {
				end: l?.end ?? a,
				text: c + (l?.text ?? "")
			});
		}
		let r = "", i = n;
		for (let [a, { end: o, text: s }] of [...k].sort(([e], [t]) => e - t)) a < n || o > e.end || (k.delete(a), !(a < i) && (r += t.slice(i, a) + s, i = o));
		return r + t.slice(i, e.end);
	}
}
var S = new Set([
	"node_modules",
	".git",
	"dist",
	"build",
	".next",
	"out",
	"coverage"
]);
function C(o) {
	let s = e(o);
	if (s.isDirectory()) {
		if (S.has(i(o))) return;
		for (let e of n(o)) C(a(o, e));
	} else if (s.isFile() && /\.[jt]sx?$/.test(o) && !o.endsWith(".d.ts")) {
		let e = t(o, "utf8");
		if (!e.includes("@leonardaustin/ui")) return;
		let n = x(o, e);
		n !== e && r(o, n);
	}
}
var w = process.argv.slice(2);
w.length || (console.error("Usage: node dist/codemods/v1.js <file-or-directory> [...]"), process.exitCode = 1);
for (let e of w) C(o(e));
//#endregion
