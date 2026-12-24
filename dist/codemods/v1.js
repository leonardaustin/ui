import { attr as e, bind as t, field as n, literal as r, runCli as i, value as a } from "./shared.js";
import o from "typescript";
//#region src/codemods/v1.ts
var s = {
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
}, c = new Set([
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
]), l = new Map(Object.entries({
	active: "success",
	inactive: "neutral",
	pending: "warning",
	error: "danger"
})), u = /Chart$|^(SparkLine|CalendarHeatmap|Treemap|Histogram|ChartLegend)$/, d = (e) => o.isJsxOpeningElement(e) || o.isJsxSelfClosingElement(e);
function f(e, t) {
	t(e), e.forEachChild((e) => f(e, t));
}
function p(e) {
	let t = e.text;
	if (/[&\r\n]/.test(t)) {
		let n = o.isJsxText(e) ? `<X>${t}</X>` : `<X label=${e.getText()} />`, r = o.transpile(n, { jsx: o.JsxEmit.React }, "label.tsx");
		t = "", f(o.createSourceFile("label.js", r, o.ScriptTarget.Latest), (e) => {
			o.isStringLiteral(e) && (t = e.text);
		});
	}
	return t;
}
function m(e) {
	let t = a(e);
	if (!t || !o.isStringLiteralLike(t) || /[\r\n]/.test(t.getText())) return;
	let n = t === e.initializer && o.isStringLiteral(t) ? p(t) : t.text;
	if (!/[\r\n]/.test(n)) return JSON.stringify(n);
}
function h(e) {
	return e.children.filter((e) => !o.isJsxText(e) || e.text.trim());
}
function g(i, g) {
	let { root: _, checker: v, imports: y, lists: b, declaration: x, component: S } = t(i, g);
	if (!y.size) return g;
	let C = /* @__PURE__ */ new Set();
	f(_, (e) => {
		o.isIdentifier(e) && !o.isShorthandPropertyAssignment(e.parent) && x(e) === e.parent && !y.has(e.parent) && C.add(e.text);
	});
	let w = /* @__PURE__ */ new Map();
	function T(e, t) {
		if (o.isPropertyAccessExpression(e.tagName)) return e.tagName.expression.getText() + "." + t;
		if (C.has(t)) return;
		for (let [e, n] of y) if (n === t && o.isImportSpecifier(e)) return C.has(e.name.text) ? void 0 : e.name.text;
		let n = t;
		for (; RegExp("\\b" + n + "\\b").test(g);) n = "Ui" + n;
		return w.set(t, n), n;
	}
	let E = /* @__PURE__ */ new Map();
	function D(e, t, n = e.getStart()) {
		E.set(n, {
			end: e.end,
			text: t
		});
	}
	let O = /* @__PURE__ */ new Map();
	function k(e, t) {
		let n = o.findAncestor(e, o.isStatement);
		O.has(n) || O.set(n, /* @__PURE__ */ new Set()), O.get(n).add(t);
	}
	let A = /* @__PURE__ */ new Set();
	function j(t) {
		let n = e(t, "appearance"), i = n ? r(a(n)) : "inline";
		if (i === "inline") return "link";
		if (i === "primary" || i === "secondary") return i;
	}
	function M(e) {
		let t = x(e);
		return t && o.isVariableDeclaration(t) ? t.initializer : t;
	}
	function N(e) {
		return o.isIdentifier(e) && e.text === "arguments" || !!e.forEachChild(N);
	}
	function P(e) {
		let t = o.isIdentifier(e) ? M(e) : e;
		return o.isFunctionLike(t) && !t.parameters.length && !N(t) && !(o.isVariableDeclaration(t.parent) && t.parent.type);
	}
	function F(e, t) {
		k(e, t), A.add(e), f(e, Z);
	}
	function I(t, n, i) {
		let s = () => F(t, i ? "D9" : "S4");
		if (!o.isJsxElement(n)) {
			function e(t) {
				return o.isFunctionLike(t) && o.isPropertyAssignment(t.parent) && ["onClick", "href"].includes(r(t.parent.name) ?? t.parent.name.getText()) ? !1 : o.isJsxChild(t) || !!t.forEachChild(e);
			}
			e(n) && s();
			return;
		}
		let c = n.openingElement, l = S(c.tagName);
		if (l !== "Button" && l !== "ActionLink") return s();
		let u = l === "ActionLink", d = e(c, u ? "appearance" : "variant"), f = u ? j(c) : r(a(d)), m = e(c, "href"), g = m ?? e(c, "onClick"), _ = a(g), v = h(n), [y] = v;
		if (!g || !_ || u && !m || d && !(f === "link" && m) || c.attributes.properties.length !== (d ? 2 : 1) || v.length !== 1 || !o.isJsxText(y) || !m && !P(_)) return s();
		Q(_);
		let b = o.isStringLiteral(_) && _ === g.initializer ? JSON.stringify(p(_)) : $(_), x = `{ label: ${JSON.stringify(p(y))}, ${g.name.getText()}: ${b} }`;
		D(t, i ? `actions={[${x}]}` : `action={${x}}`);
	}
	function L(t, n) {
		let i = a(t), s = r(i), c;
		if (i && o.isJsxElement(i) && S(i.openingElement.tagName) === "Text") {
			let [e, n] = i.children;
			if (!e || i.children.length > 2) return k(t, "C1");
			if (o.isJsxText(e) && (s = e.text.trim()), o.isJsxExpression(e) && (s = r(e.expression)), n) {
				if (!o.isJsxExpression(n) || !n.expression || !s?.endsWith("·")) return k(t, "C1");
				c = n.expression, s = s.slice(0, -1).trimEnd();
			}
		}
		if (i && o.isTemplateExpression(i) && i.templateSpans.length === 1 && !i.templateSpans[0].literal.text && /·\s*$/.test(i.head.text) && (s = i.head.text.replace(/\s*·\s*$/, ""), c = i.templateSpans[0].expression), !s || s.includes("\"") || /·\s*\d+\s*$/.test(s) || c && (e(n, "count") || !(o.isIdentifier(c) || o.isNumericLiteral(c)))) return k(t, "C1");
		D(t, `title="${s}"` + (c ? ` count={${c.getText()}}` : ""));
	}
	function R(t) {
		let n = a(t), i = n && o.isJsxElement(n) && !h(n).length ? n.openingElement : n;
		if (!i || !d(i) || S(i.tagName) !== "DialogActions") return k(t, "D1");
		let s = {};
		for (let e of i.attributes.properties) {
			if (!o.isJsxAttribute(e) || !/^(onConfirm|onCancel|confirmLabel|cancelLabel|confirmVariant|confirmDisabled|busy|busyLabel)$/.test(e.name.getText())) return k(t, "D1");
			let n = e.name.getText();
			if (n === "confirmLabel" || n === "cancelLabel") {
				let r = a(e), i = n === "confirmLabel" && r && !o.isStringLiteralLike(r) && !o.isJsxChild(r) ? r.getText() : m(e);
				if (!i) return k(t, "D1");
				s[n] = i;
			} else s[n] = a(e)?.getText() ?? "true";
		}
		let c = r(a(e(i, "confirmVariant")));
		if (s.confirmVariant && c !== "primary" && c !== "danger") return k(t, "D2");
		if (!s.onConfirm || s.cancelLabel && !s.onCancel) return k(t, "D1");
		s.busyLabel && k(t, "D3"), (!s.confirmLabel || r(a(e(i, "confirmLabel")))?.toLowerCase() === "confirm") && k(t, "D2");
		for (let t of [
			"onConfirm",
			"onCancel",
			"confirmLabel"
		]) {
			let n = a(e(i, t));
			n && !o.isStringLiteralLike(n) && (Q(n), s[t] = $(n));
		}
		let l = ["label: " + (s.confirmLabel ?? "\"Confirm\""), "onClick: " + s.onConfirm];
		c === "danger" && (l.push("tone: \"danger\""), k(t, "D4")), s.confirmDisabled && l.push("disabled: " + s.confirmDisabled), s.busy && l.push("loading: " + s.busy);
		let u = s.onCancel ? `{ label: ${s.cancelLabel ?? "\"Cancel\""}, onClick: ${s.onCancel} }` : "true";
		D(t, `actions={{ confirm: { ${l.join(", ")} }, cancel: ${u} }}`);
	}
	function z(t) {
		let [n, ...i] = h(t);
		if (!n) return;
		let s = o.isJsxElement(n) ? n.openingElement : n;
		if (!d(s)) return;
		let c = S(s.tagName);
		if (c !== "PageHeader" && c !== "SectionHeader") return;
		let l = c === "SectionHeader", u = l ? "P6" : "P2";
		if (o.isJsxElement(t)) {
			let n = t.openingElement, i = n.attributes.properties, s = n.tagName.getText(), c = S(n.tagName);
			if (s === "div") {
				if (i.length !== 1 || r(a(e(n, "className"))) !== "max-w-2xl space-y-6") return;
			} else if (c === "Stack") {
				if (i.length) return;
			} else {
				let e = x(n.tagName);
				if (i.length || !e || !o.isImportSpecifier(e) || (e.propertyName ?? e.name).text !== "Fragment" || r(e.parent.parent.parent.moduleSpecifier) !== "react") return;
			}
		}
		let f = e(s, "title"), m = e(s, "subtitle") ?? e(s, "description"), g = o.isJsxElement(n) ? h(n) : [], [_] = g, v = l && _ && o.isJsxText(_) ? p(_) : void 0;
		if (l && !i.some((e) => !o.isJsxExpression(e) || e.expression) || (f ? g.length > 0 : !v || g.length !== 1) || [a(f), a(m)].some((e) => e && o.isJsxChild(e)) || s.attributes.properties.some((e) => e !== f && e !== m) || !l && o.findAncestor(t.parent, (e) => o.isJsxElement(e) || o.isJsxFragment(e))) return k(t, u);
		let y = T(s, l ? "PageSection" : "Page");
		if (!y) return k(t, u);
		let b = m ? " " + m.getText().replace(/^subtitle/, "description") : "";
		D(n, `<${y}${l ? "" : " width=\"default\""} ${f?.getText() ?? `title={${JSON.stringify(v)}}`}${b}>`, t.getStart()), D(o.isJsxElement(t) ? t.closingElement : t.closingFragment, `</${y}>`), A.add(n);
	}
	function B(e) {
		o.isJsxSelfClosingElement(e) && /^[A-Z]/.test(e.tagName.getText()) && e.attributes.properties.every((e) => o.isJsxAttribute(e) && [
			"className",
			"aria-hidden",
			"size"
		].includes(e.name.getText())) ? D(e, e.tagName.getText()) : (o.isJsxSelfClosingElement(e) || o.isJsxElement(e)) && k(e, "I1");
	}
	function V(e, t) {
		let n = r(e);
		e && (n && l.has(n) ? D(e, JSON.stringify(l.get(n))) : (!n || t === "G2" && /[#(]|^text-/.test(n)) && k(e, t));
	}
	let H = /* @__PURE__ */ new Set(), U = /* @__PURE__ */ new Set();
	function W(t, i) {
		if (!t) return;
		if (i === "columns" && o.isCallExpression(t) && o.isPropertyAccessExpression(t.expression) && t.expression.name.text === "filter" && (t = t.expression.expression), o.isIdentifier(t)) {
			let e = x(t);
			e && o.isVariableDeclaration(e) && e.initializer && o.isVariableDeclarationList(e.parent) && e.parent.flags & o.NodeFlags.Const && (t = e.initializer);
		}
		for (; o.isAsExpression(t) || o.isSatisfiesExpression(t) || o.isParenthesizedExpression(t);) t = t.expression;
		let s = o.isArrayLiteralExpression(t) ? t.elements : i === "spec" ? [t] : [];
		for (let t of s) {
			if (!o.isObjectLiteralExpression(t)) continue;
			if (i === "filterOptions" || i === "fieldOptions") {
				if (W(n(t, "options")?.initializer, i), /^All /.test(r(n(t, "label")?.initializer) ?? "") && [
					"",
					"all",
					"All"
				].includes(r(n(t, "value")?.initializer) ?? "-")) {
					if (i === "fieldOptions") {
						U.add(t), E.delete(t.getStart());
						continue;
					}
					if (k(t, "F2"), U.has(t)) continue;
					let e = g.slice(t.end).match(/^\s*,/);
					E.set(t.getStart(), {
						end: t.end + (e?.[0].length ?? 0),
						text: ""
					});
				}
				continue;
			}
			let s = n(t, "icon");
			if (i === "NavTabs" && s && B(s.initializer), i === "columns") {
				let i = n(t, "align"), o = (e) => t.properties.find((t) => (r(t.name) ?? t.name?.getText()) === e), s = o("render");
				i && r(i.initializer) === "right" && !o("kind") && (s || o("cellClassName") ? k(t, "T2") : D(i, "kind: \"number\"")), s && f(s, (t) => {
					d(t) && S(t.tagName) === "Button" && r(a(e(t, "variant"))) === "ghost" && k(t, "T3");
				});
			} else {
				let [e, r] = i === "NavTabs" ? ["badge", "count"] : i === "DropdownMenu" ? ["heading", "title"] : ["color", "tone"], a = n(t, e);
				if (a && i === "rows" && (H.add(a), E.delete(a.name.getStart()), E.delete(a.initializer.getStart())), a && e === "color" && (H.has(a) || !(n(t, "key") || n(t, "label")) || n(t, "tone"))) {
					k(t, "G2");
					continue;
				}
				a && !n(t, r) && (D(a.name, r), e === "color" && V(a.initializer, "G2"), e === "badge" && o.isJsxElement(a.initializer) && k(a, "N2"));
			}
		}
	}
	function G(t, n, r) {
		let i = a(n);
		if (!i || !(o.isArrowFunction(i) || o.isFunctionExpression(i)) || i.parameters.length !== 1 || N(i.body) || e(t, "onValueChange") || e(t, "multiple") || t.attributes.properties.some(o.isJsxSpreadAttribute)) return F(n, r);
		let [s] = i.parameters;
		if (!o.isIdentifier(s.name) || s.initializer || s.dotDotDotToken) return F(n, r);
		let c = s.name.text, l = [], u = /* @__PURE__ */ new Set(), d = !1;
		if (f(i.body, (e) => {
			if (o.isPropertyAccessExpression(e) && e.name.text === "value" && o.isPropertyAccessExpression(e.expression) && e.expression.name.text === "target" && o.findAncestor(e, o.isFunctionLike) !== i && (d = !0), !o.isIdentifier(e)) return;
			let t = e.parent;
			if (o.isPropertyAccessExpression(t) && t.name === e) return;
			if (e.text !== c) {
				u.add(e.text);
				return;
			}
			let n = t.parent;
			!o.isPropertyAccessExpression(t) || t.name.text !== "target" || !o.isPropertyAccessExpression(n) || n.name.text !== "value" || o.isOptionalChain(n) || o.findAncestor(n, (e) => e === i ? "quit" : o.isForOfStatement(e) || o.isForInStatement(e) ? n.end <= e.initializer.end : o.isBinaryExpression(e) ? n.end <= e.left.end && e.operatorToken.kind >= o.SyntaxKind.FirstAssignment && e.operatorToken.kind <= o.SyntaxKind.LastAssignment : o.isDeleteExpression(e) || o.isPostfixUnaryExpression(e) || o.isPrefixUnaryExpression(e) && /^\+\+|^--/.test(e.getText())) ? d = !0 : l.push(n);
		}), d || !l.length) return F(n, r);
		let p = "value";
		for (let e = 2; u.has(p); e++) p = "value" + e;
		D(n.name, "onValueChange"), D(s, g.slice(i.getStart(), s.getStart()).includes("(") ? p : `(${p})`);
		for (let e of l) D(e, p);
	}
	function K(t) {
		if (e(t, "variant")) return;
		let n = o.findAncestor(t, (e) => o.isJsxElement(e) ? [
			"Toolbar",
			"DialogActions",
			"FormActions"
		].includes(S(e.openingElement.tagName) ?? "") : o.isJsxAttribute(e) && !!S(e.parent.parent.tagName) && /^(actions?|primaryAction|secondaryActions|headerActions|footer|trailing|end)$/.test(e.name.getText())), i = e(t, "tone"), s = i ? r(a(i)) : "default";
		if (n || s !== "default" && s !== "danger") return k(t, "D11");
		Y(t, s === "danger" ? "variant=\"danger\"" : "variant=\"secondary\"", "D11");
	}
	function q(e, t) {
		if (o.isOptionalChain(e)) return !1;
		let n = v.getTypeAtLocation(e);
		if (!n.isUnion()) return !!(n.flags & t);
		let r = o.TypeFlags.StringLiteral | o.TypeFlags.NumberLiteral;
		return n.types.every((e) => e.flags & t & r);
	}
	function J(e, t) {
		let n = e.children, [r, i] = h(e);
		if (r && !i && o.isJsxExpression(r)) {
			t && (!r.expression || !q(r.expression, o.TypeFlags.StringLike)) && k(e, "D10");
			return;
		}
		if (n.length < 2) return;
		for (let t of n) {
			if (o.isJsxText(t)) continue;
			let n = o.isJsxExpression(t) && t.expression;
			if (!n || !(o.isStringLiteralLike(n) || o.isNumericLiteral(n) || o.isTemplateExpression(n) || (o.isIdentifier(n) || o.isPropertyAccessExpression(n)) && q(n, o.TypeFlags.StringLike | o.TypeFlags.NumberLike))) return k(e, "D10");
		}
		let a = n.map((e) => o.isJsxText(e) ? p(e).replace(/[`\\$]/g, "\\$&") : "$" + $(e)).join("");
		D(n[n.length - 1], "{`" + a + "`}", n[0].pos);
	}
	function Y(e, t, n) {
		e.attributes.properties.some(o.isJsxSpreadAttribute) ? k(e, n) : D(e.tagName, e.tagName.getText() + " " + t);
	}
	function ee(t, i) {
		if (i === "Button" && K(t), (i === "Stack" || i === "Inline") && !e(t, "gap") && Y(t, "gap={0}", "P9"), i === "Badge" && !e(t, "tone") && !e(t, "color") && (e(t, "selected") && e(t, "onClick") ? k(t, "K3") : Y(t, "tone=\"default\"", "K3")), i === "ProgressBar" && !e(t, "tone") && !e(t, "color") && Y(t, "tone=\"accent\"", "K2"), i === "TranscriptLine") {
			let n = e(t, "role");
			if (!n) Y(t, "role=\"customer\"", "A1");
			else {
				let e = a(n), i = r(e);
				i === void 0 ? k(t, "A1") : e && i === "patient" && D(e, "\"customer\"");
			}
		}
		i === "ListItemLink" && k(t, "Y7"), i === "Pagination" && k(t, "T9"), i === "PageHeader" && k(t, "P2"), i === "SectionHeader" && k(t, "P6"), i === "DialogActions" && k(t, "D1");
		let l = [
			"Select",
			"SelectDropdown",
			"FilterDropdown"
		].includes(i), f = l && e(t, "kind"), p = f ? r(a(f)) === "filter" : i === "FilterDropdown" || i === "Select" && !!o.findAncestor(t.parent, (e) => o.isJsxElement(e) && S(e.openingElement.tagName) === "Toolbar" || d(e) && S(e.tagName) === "Toolbar");
		i === "FilterDropdown" && k(t, "F1");
		let m = l && e(t, "onChange");
		if (m && G(t, m, p ? "F1" : "F9"), i === "ActionLink" || l) {
			let n = "";
			if (l && !f && (n = p ? " kind=\"filter\"" : " kind=\"field\""), i === "ActionLink") {
				let r = j(t);
				if (!r) return k(t, "N5");
				e(t, "variant") || (n = ` variant="${r}"`);
			}
			let r = i === "Select" ? t.tagName.getText() : T(t, l ? "Select" : "Button");
			if (!r) return k(t, l ? "F9" : "N5");
			D(t.tagName, r + n), o.isJsxOpeningElement(t) && D(t.parent.closingElement.tagName, r);
		}
		for (let d of t.attributes.properties) {
			if (!o.isJsxAttribute(d)) continue;
			let f = d.name.getText(), m = a(d);
			m && (i === "Alert" && f === "actions" || i === "EmptyState" && f === "action") && I(d, m, i === "Alert"), i === "Text" && f === "weight" && ((r(m) !== "medium" || r(a(e(t, "size"))) === "sm") && k(d, "Y1"), D(d, "", d.pos)), f === "icon" && m && (c.has(i) ? B(m) : i === "EmptyState" && o.isJsxChild(m) && k(d, "I1")), (i === "ActionLink" && f === "appearance" || i === "MetadataGrid" && f === "labelWidth" || i === "Card" && f === "gap") && (f === "labelWidth" && r(m) !== "100px" && k(d, "Y3"), f === "gap" && r(m) !== "none" && k(d, "C5"), D(d, "", d.pos)), i === "Card" && f === "header" && (e(t, "title") ? k(t, "C1") : L(d, t)), f === "footer" && (i === "Dialog" || i === "SideSheet") && (e(t, "actions") ? k(t, "D1") : R(d)), f === "items" && ["NavTabs", "DropdownMenu"].includes(i) && W(m, i), f === "columns" && i === "ResourceTable" && W(m, "columns"), f === "tabs" && (i === "Tabs" || i === "Page") && W(m, "NavTabs"), f === "table" && i === "TablePage" && m && o.isObjectLiteralExpression(m) && W(n(m, "columns")?.initializer, "columns"), l && (f === "options" || f === "items") && W(m, p ? "filterOptions" : "fieldOptions"), u.test(i) && ((f === "series" || f === "segments" || i === "BarLineChart" && (f === "bar" || f === "line")) && W(m, "spec"), (f === "data" || f === "items") && W(m, "rows"), f === "color" && k(t, "G2"));
			let h = s[i]?.[f];
			if (h) {
				if (e(t, h)) {
					k(t, h === "tone" ? "K2" : "X1");
					continue;
				}
				D(d.name, h), h === "tone" && i !== "Badge" && i !== "ProgressBar" && V(m, "K2"), h === "actions" && k(t, i === "Toolbar" ? "F1" : i === "DetailPanel" ? "D1" : "Y7");
			}
		}
	}
	let X = /* @__PURE__ */ new Set();
	function Z(e) {
		if (o.isIdentifier(e)) {
			let t = o.isShorthandPropertyAssignment(e.parent) ? v.getShorthandAssignmentValueSymbol(e.parent)?.declarations?.[0] : x(e);
			t && y.has(t) && X.add(t);
		}
	}
	function Q(e) {
		if (o.isImportDeclaration(e) || A.has(e)) return;
		let t = E.get(e.getStart());
		if (!(t && t.end >= e.end)) {
			if (Z(e), (o.isJsxElement(e) || o.isJsxFragment(e)) && z(e), d(e)) {
				let t = S(e.tagName);
				t && ee(e, t);
			}
			if (o.isCallExpression(e) && o.isIdentifier(e.expression) && te(e), e.forEachChild(Q), o.isJsxElement(e)) {
				let t = e.openingElement.tagName, n = S(t);
				(n === "Button" || n === "ActionLink" && E.has(t.getStart())) && J(e, n === "ActionLink");
			}
		}
	}
	function te(e) {
		let t = x(e.expression);
		if (!t || !o.isBindingElement(t) || (t.propertyName ?? t.name).getText() !== "toast") return;
		let i = t.parent.parent, a = o.isVariableDeclaration(i) && i.initializer;
		if (!a || !o.isCallExpression(a) || S(a.expression) !== "useToast") return;
		let [s, c, l] = e.arguments;
		if (s && o.isObjectLiteralExpression(s)) {
			let e = n(s, "type");
			e && !n(s, "tone") && (D(e.name, "tone"), V(e.initializer, "K2"));
		} else if (s && c) {
			let t = r(s) === "error" ? "\"danger\"" : $(s), n = l ? ", duration: " + $(l) : "";
			D(e, `${e.expression.getText()}({ tone: ${t}, message: ${$(c)}${n} })`), r(s) || k(e, "K2");
		}
	}
	_.forEachChild(Q);
	let ne = [
		"ActionLink",
		"DialogActions",
		"FilterDropdown",
		"PageHeader",
		"SectionHeader",
		"SelectDropdown",
		"Text"
	];
	for (let e of b) {
		let t = e.elements.filter((e) => X.has(e) || !ne.includes(y.get(e) ?? ""));
		if (t.length === e.elements.length && !w.size) continue;
		let n = [...t.map((e) => e.getText()), ...[...w].map(([e, t]) => e === t ? e : e + " as " + t)];
		w.clear(), n.length ? D(e, "{ " + n.join(", ") + " }") : D(e.parent.parent, "");
	}
	return $(_);
	function $(e) {
		let t = o.isSourceFile(e) ? 0 : e.getStart();
		for (let [n, r] of O) {
			let i = n.getStart();
			if (i < t || i >= e.end) continue;
			O.delete(n);
			let a = g.slice(n.pos, i), o = a.match(/\s*$/)?.[0].split("\n").pop(), s = [...r].map((e) => "// TODO(ui-1.0): " + e).filter((e) => !a.includes(e)).map((e) => e + "\n" + o).join(""), c = E.get(i);
			E.set(i, {
				end: c?.end ?? i,
				text: s + (c?.text ?? "")
			});
		}
		let n = "", r = t;
		for (let [i, { end: a, text: o }] of [...E].sort(([e], [t]) => e - t)) i < t || a > e.end || (E.delete(i), !(i < r) && (n += g.slice(r, i) + o, r = a));
		return n + g.slice(r, e.end);
	}
}
i("v1", g);
//#endregion
