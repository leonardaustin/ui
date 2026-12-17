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
	let t = m(e);
	if (!t || !s.isStringLiteralLike(t) || /[\r\n]/.test(t.getText())) return;
	let n = t.text;
	if (t === e.initializer && n.includes("&")) {
		let e = s.transpile(`<X label=${t.getText()} />`, { jsx: s.JsxEmit.React }, "label.tsx");
		_(s.createSourceFile("label.js", e, s.ScriptTarget.Latest), (e) => {
			s.isStringLiteral(e) && (n = e.text);
		});
	}
	if (!/[\r\n]/.test(n)) return JSON.stringify(n);
}
function y(e, t) {
	let n = {
		allowJs: !0,
		noResolve: !0,
		noLib: !0,
		jsx: s.JsxEmit.Preserve
	}, r = s.createCompilerHost(n);
	r.getSourceFile = (n) => n === e ? s.createSourceFile(n, t, s.ScriptTarget.Latest, !0) : void 0;
	let i = s.createProgram([e], n, r), a = i.getSourceFile(e), o = i.getTypeChecker(), y = (e) => o.getSymbolAtLocation(e)?.declarations?.[0], b = /* @__PURE__ */ new Map(), x = [];
	for (let e of a.statements) {
		if (!s.isImportDeclaration(e) || h(e.moduleSpecifier) !== "@leonardaustin/ui" || e.importClause?.isTypeOnly) continue;
		let t = e.importClause?.namedBindings;
		if (t) if (s.isNamespaceImport(t)) b.set(t, "*");
		else {
			x.push(t);
			for (let e of t.elements) e.isTypeOnly || b.set(e, (e.propertyName ?? e.name).text);
		}
	}
	if (!b.size) return t;
	let S = /* @__PURE__ */ new Set();
	_(a, (e) => {
		s.isIdentifier(e) && !s.isShorthandPropertyAssignment(e.parent) && y(e) === e.parent && !b.has(e.parent) && S.add(e.text);
	});
	let C = (e) => b.get(y(e) ?? e);
	function w(e) {
		return s.isPropertyAccessExpression(e) && C(e.expression) === "*" ? e.name.text : C(e);
	}
	let T = /* @__PURE__ */ new Map();
	function E(e, n) {
		if (s.isPropertyAccessExpression(e.tagName)) return e.tagName.expression.getText() + "." + n;
		if (S.has(n)) return;
		for (let [e, t] of b) if (t === n && s.isImportSpecifier(e)) return S.has(e.name.text) ? void 0 : e.name.text;
		let r = n;
		for (; RegExp("\\b" + r + "\\b").test(t);) r = "Ui" + r;
		return T.set(n, r), r;
	}
	let D = /* @__PURE__ */ new Map();
	function O(e, t, n = e.getStart()) {
		D.set(n, {
			end: e.end,
			text: t
		});
	}
	let k = /* @__PURE__ */ new Map();
	function A(e, t) {
		let n = s.findAncestor(e, s.isStatement);
		k.has(n) || k.set(n, /* @__PURE__ */ new Set()), k.get(n).add(t);
	}
	let j = /* @__PURE__ */ new Set();
	function M(e, t) {
		let n = m(e), r = h(n), i;
		if (n && s.isJsxElement(n) && w(n.openingElement.tagName) === "Text") {
			let [t, a] = n.children;
			if (!t || n.children.length > 2) return A(e, "C1");
			if (s.isJsxText(t) && (r = t.text.trim()), s.isJsxExpression(t) && (r = h(t.expression)), a) {
				if (!s.isJsxExpression(a) || !a.expression || !r?.endsWith("·")) return A(e, "C1");
				i = a.expression, r = r.slice(0, -1).trimEnd();
			}
		}
		if (n && s.isTemplateExpression(n) && n.templateSpans.length === 1 && !n.templateSpans[0].literal.text && /·\s*$/.test(n.head.text) && (r = n.head.text.replace(/\s*·\s*$/, ""), i = n.templateSpans[0].expression), !r || r.includes("\"") || /·\s*\d+\s*$/.test(r) || i && (p(t, "count") || !(s.isIdentifier(i) || s.isNumericLiteral(i)))) return A(e, "C1");
		O(e, `title="${r}"` + (i ? ` count={${i.getText()}}` : ""));
	}
	function N(e) {
		let t = m(e);
		if (!t || !s.isJsxSelfClosingElement(t) || w(t.tagName) !== "DialogActions") return A(e, "D1");
		let n = {};
		for (let r of t.attributes.properties) {
			if (!s.isJsxAttribute(r) || !/^(onConfirm|onCancel|confirmLabel|cancelLabel|confirmVariant|confirmDisabled|busy|busyLabel)$/.test(r.name.getText())) return A(e, "D1");
			let t = r.name.getText();
			if (t === "confirmLabel" || t === "cancelLabel") {
				let i = v(r);
				if (!i) return A(e, "D1");
				n[t] = i;
			} else n[t] = m(r)?.getText() ?? "true";
		}
		let r = h(m(p(t, "confirmVariant")));
		if (n.confirmVariant && r !== "primary" && r !== "danger") return A(e, "D2");
		if (!n.onConfirm) return A(e, "D1");
		n.busyLabel && A(e, "D3"), (!n.confirmLabel || h(m(p(t, "confirmLabel")))?.toLowerCase() === "confirm") && A(e, "D2");
		for (let e of ["onConfirm", "onCancel"]) {
			let r = m(p(t, e));
			r && (H(r), n[e] = G(r));
		}
		let i = ["label: " + (n.confirmLabel ?? "\"Confirm\""), "onClick: " + n.onConfirm];
		r === "danger" && (i.push("tone: \"danger\""), A(e, "D4")), n.confirmDisabled && i.push("disabled: " + n.confirmDisabled), n.busy && i.push("loading: " + n.busy);
		let a = n.onCancel ? `{ label: ${n.cancelLabel ?? "\"Cancel\""}, onClick: ${n.onCancel} }` : "true";
		O(e, `actions={{ confirm: { ${i.join(", ")} }, cancel: ${a} }}`);
	}
	function P(e) {
		let t = e.openingElement;
		if (t.tagName.getText() !== "div" || h(m(p(t, "className"))) !== "max-w-2xl space-y-6") return;
		let n = e.children.find((e) => !s.isJsxText(e) || e.text.trim());
		if (!n || !s.isJsxSelfClosingElement(n) || w(n.tagName) !== "PageHeader") return;
		let r = p(n, "title"), i = p(n, "subtitle") ?? p(n, "description");
		if (!r || [m(r), m(i)].some((e) => e && (s.isJsxElement(e) || s.isJsxFragment(e) || s.isJsxSelfClosingElement(e))) || t.attributes.properties.length !== 1 || n.attributes.properties.length !== (i ? 2 : 1) || s.findAncestor(e.parent, (e) => s.isJsxElement(e) || s.isJsxFragment(e))) return A(e, "P2");
		let a = E(n, "Page");
		if (!a) return A(e, "P2");
		let o = i ? " " + i.getText().replace(/^subtitle/, "description") : "";
		O(n, `<${a} width="default" ${r.getText()}${o}>`, t.getStart()), O(e.closingElement.tagName, a), j.add(n);
	}
	function F(e) {
		s.isJsxSelfClosingElement(e) && /^[A-Z]/.test(e.tagName.getText()) && e.attributes.properties.every((e) => s.isJsxAttribute(e) && [
			"className",
			"aria-hidden",
			"size"
		].includes(e.name.getText())) ? O(e, e.tagName.getText()) : (s.isJsxSelfClosingElement(e) || s.isJsxElement(e)) && A(e, "I1");
	}
	function I(e, t) {
		let n = h(e);
		e && (n && u.has(n) ? O(e, JSON.stringify(u.get(n))) : (!n || t === "G2" && /[#(]|^text-/.test(n)) && A(e, t));
	}
	let L = /* @__PURE__ */ new Set(), R = /* @__PURE__ */ new Set();
	function z(e, n) {
		if (!e) return;
		if (n === "columns" && s.isCallExpression(e) && s.isPropertyAccessExpression(e.expression) && e.expression.name.text === "filter" && (e = e.expression.expression), s.isIdentifier(e)) {
			let t = y(e);
			t && s.isVariableDeclaration(t) && t.initializer && s.isVariableDeclarationList(t.parent) && t.parent.flags & s.NodeFlags.Const && (e = t.initializer);
		}
		for (; s.isAsExpression(e) || s.isSatisfiesExpression(e) || s.isParenthesizedExpression(e);) e = e.expression;
		let r = s.isArrayLiteralExpression(e) ? e.elements : n === "spec" ? [e] : [];
		for (let e of r) {
			if (!s.isObjectLiteralExpression(e)) continue;
			if (n === "filterOptions" || n === "fieldOptions") {
				if (z(g(e, "options")?.initializer, n), /^All /.test(h(g(e, "label")?.initializer) ?? "") && [
					"",
					"all",
					"All"
				].includes(h(g(e, "value")?.initializer) ?? "-")) {
					if (n === "fieldOptions") {
						R.add(e), D.delete(e.getStart());
						continue;
					}
					if (A(e, "F2"), R.has(e)) continue;
					let r = t.slice(e.end).match(/^\s*,/);
					D.set(e.getStart(), {
						end: e.end + (r?.[0].length ?? 0),
						text: ""
					});
				}
				continue;
			}
			let r = g(e, "icon");
			if (n === "NavTabs" && r && F(r.initializer), n === "columns") {
				let t = g(e, "align"), n = (t) => e.properties.find((e) => (h(e.name) ?? e.name?.getText()) === t), r = n("render");
				t && h(t.initializer) === "right" && !n("kind") && (r || n("cellClassName") ? A(e, "T2") : O(t, "kind: \"number\"")), r && _(r, (e) => {
					f(e) && w(e.tagName) === "Button" && h(m(p(e, "variant"))) === "ghost" && A(e, "T3");
				});
			} else {
				let [t, r] = n === "NavTabs" ? ["badge", "count"] : n === "DropdownMenu" ? ["heading", "title"] : ["color", "tone"], i = g(e, t);
				if (i && n === "rows" && (L.add(i), D.delete(i.name.getStart()), D.delete(i.initializer.getStart())), i && t === "color" && (L.has(i) || !(g(e, "key") || g(e, "label")) || g(e, "tone"))) {
					A(e, "G2");
					continue;
				}
				i && !g(e, r) && (O(i.name, r), t === "color" && I(i.initializer, "G2"), t === "badge" && s.isJsxElement(i.initializer) && A(i, "N2"));
			}
		}
	}
	function B(e, t) {
		if (t === "TranscriptLine") {
			let t = p(e, "role");
			if (!t) e.attributes.properties.some(s.isJsxSpreadAttribute) ? A(e, "A1") : O(e.tagName, e.tagName.getText() + " role=\"customer\"");
			else {
				let n = m(t), r = h(n);
				r === void 0 ? A(e, "A1") : n && r === "patient" && O(n, "\"customer\"");
			}
		}
		t === "ListItemLink" && A(e, "Y7"), t === "Pagination" && A(e, "T9"), t === "PageHeader" && A(e, "P2"), t === "DialogActions" && A(e, "D1");
		let n = [
			"Select",
			"SelectDropdown",
			"FilterDropdown"
		].includes(t), r = n && p(e, "kind"), i = r ? h(m(r)) === "filter" : t === "FilterDropdown" || t === "Select" && !!s.findAncestor(e.parent, (e) => s.isJsxElement(e) && w(e.openingElement.tagName) === "Toolbar" || f(e) && w(e.tagName) === "Toolbar");
		if (t === "FilterDropdown" && A(e, "F1"), n && p(e, "onChange") && A(e, i ? "F1" : "F9"), t === "ActionLink" || n) {
			let a = "";
			if (n && !r && (a = i ? " kind=\"filter\"" : " kind=\"field\""), t === "ActionLink") {
				let t = p(e, "appearance"), n = t ? h(m(t)) : "inline";
				if (n !== "inline" && n !== "primary" && n !== "secondary") return A(e, "N5");
				p(e, "variant") || (a = ` variant="${n === "inline" ? "link" : n}"`);
			}
			let o = t === "Select" ? e.tagName.getText() : E(e, n ? "Select" : "Button");
			if (!o) return A(e, n ? "F9" : "N5");
			O(e.tagName, o + a), s.isJsxOpeningElement(e) && O(e.parent.closingElement.tagName, o);
		}
		for (let r of e.attributes.properties) {
			if (!s.isJsxAttribute(r)) continue;
			let a = r.name.getText(), o = m(r);
			t === "Text" && a === "weight" && ((h(o) !== "medium" || h(m(p(e, "size"))) === "sm") && A(r, "Y1"), O(r, "", r.pos)), a === "icon" && o && (l.has(t) ? F(o) : t === "EmptyState" && s.isJsxChild(o) && A(r, "I1")), t === "ActionLink" && a === "appearance" && O(r, "", r.pos), t === "Card" && a === "header" && (p(e, "title") ? A(e, "C1") : M(r, e)), a === "footer" && (t === "Dialog" || t === "SideSheet") && (p(e, "actions") ? A(e, "D1") : N(r)), a === "items" && ["NavTabs", "DropdownMenu"].includes(t) && z(o, t), a === "columns" && t === "ResourceTable" && z(o, "columns"), a === "tabs" && (t === "Tabs" || t === "Page") && z(o, "NavTabs"), a === "table" && t === "TablePage" && o && s.isObjectLiteralExpression(o) && z(g(o, "columns")?.initializer, "columns"), n && (a === "options" || a === "items") && z(o, i ? "filterOptions" : "fieldOptions"), d.test(t) && ((a === "series" || a === "segments" || t === "BarLineChart" && (a === "bar" || a === "line")) && z(o, "spec"), (a === "data" || a === "items") && z(o, "rows"), a === "color" && A(e, "G2"));
			let u = c[t]?.[a];
			if (u) {
				if (p(e, u)) {
					A(e, u === "tone" ? "K2" : "X1");
					continue;
				}
				O(r.name, u), u === "tone" && t !== "Badge" && t !== "ProgressBar" && I(o, "K2"), u === "actions" && A(e, t === "Toolbar" ? "F1" : t === "DetailPanel" ? "D1" : "Y7");
			}
		}
	}
	let V = /* @__PURE__ */ new Set();
	function H(e) {
		if (s.isImportDeclaration(e) || j.has(e)) return;
		let t = D.get(e.getStart());
		if (!(t && t.end >= e.end)) {
			if (s.isIdentifier(e)) {
				let t = s.isShorthandPropertyAssignment(e.parent) ? o.getShorthandAssignmentValueSymbol(e.parent)?.declarations?.[0] : y(e);
				t && b.has(t) && V.add(t);
			}
			if (s.isJsxElement(e) && P(e), f(e)) {
				let t = w(e.tagName);
				t && B(e, t);
			}
			s.isCallExpression(e) && s.isIdentifier(e.expression) && U(e), e.forEachChild(H);
		}
	}
	function U(e) {
		let t = y(e.expression);
		if (!t || !s.isBindingElement(t) || (t.propertyName ?? t.name).getText() !== "toast") return;
		let n = t.parent.parent, r = s.isVariableDeclaration(n) && n.initializer;
		if (!r || !s.isCallExpression(r) || w(r.expression) !== "useToast") return;
		let [i, a, o] = e.arguments;
		if (i && s.isObjectLiteralExpression(i)) {
			let e = g(i, "type");
			e && !g(i, "tone") && (O(e.name, "tone"), I(e.initializer, "K2"));
		} else if (i && a) {
			let t = h(i) === "error" ? "\"danger\"" : i.getText(), n = o ? ", duration: " + o.getText() : "";
			O(e, `${e.expression.getText()}({ tone: ${t}, message: ${a.getText()}${n} })`), h(i) || A(e, "K2");
		}
	}
	a.forEachChild(H);
	let W = [
		"ActionLink",
		"DialogActions",
		"FilterDropdown",
		"PageHeader",
		"SelectDropdown",
		"Text"
	];
	for (let e of x) {
		let t = e.elements.filter((e) => V.has(e) || !W.includes(b.get(e) ?? ""));
		if (t.length === e.elements.length && !T.size) continue;
		let n = [...t.map((e) => e.getText()), ...[...T].map(([e, t]) => e === t ? e : e + " as " + t)];
		T.clear(), n.length ? O(e, "{ " + n.join(", ") + " }") : O(e.parent.parent, "");
	}
	return G(a);
	function G(e) {
		let n = s.isSourceFile(e) ? 0 : e.getStart();
		for (let [r, i] of k) {
			let a = r.getStart();
			if (a < n || a >= e.end) continue;
			k.delete(r);
			let o = t.slice(r.pos, a), s = o.match(/\s*$/)?.[0].split("\n").pop(), c = [...i].map((e) => "// TODO(ui-1.0): " + e).filter((e) => !o.includes(e)).map((e) => e + "\n" + s).join(""), l = D.get(a);
			D.set(a, {
				end: l?.end ?? a,
				text: c + (l?.text ?? "")
			});
		}
		let r = "", i = n;
		for (let [a, { end: o, text: s }] of [...D].sort(([e], [t]) => e - t)) a < n || o > e.end || (D.delete(a), !(a < i) && (r += t.slice(i, a) + s, i = o));
		return r + t.slice(i, e.end);
	}
}
var b = new Set([
	"node_modules",
	".git",
	"dist",
	"build",
	".next",
	"out",
	"coverage"
]);
function x(o) {
	let s = e(o);
	if (s.isDirectory()) {
		if (b.has(i(o))) return;
		for (let e of n(o)) x(a(o, e));
	} else if (s.isFile() && /\.[jt]sx?$/.test(o) && !o.endsWith(".d.ts")) {
		let e = t(o, "utf8");
		if (!e.includes("@leonardaustin/ui")) return;
		let n = y(o, e);
		n !== e && r(o, n);
	}
}
var S = process.argv.slice(2);
S.length || (console.error("Usage: node dist/codemods/v1.js <file-or-directory> [...]"), process.exitCode = 1);
for (let e of S) x(o(e));
//#endregion
