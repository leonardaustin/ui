import { attr as e, bind as t, field as n, literal as r, runCli as i, value as a } from "./shared.js";
import o from "typescript";
//#region src/codemods/v2.ts
function s(e) {
	if (o.isPropertyAccessExpression(e)) return s(e.expression);
	if (o.isElementAccessExpression(e)) {
		let t = e.argumentExpression;
		return s(e.expression) && (o.isLiteralExpression(t) || s(t));
	}
	return o.isIdentifier(e);
}
function c(i, c) {
	let { root: l, imports: u, lists: d, component: f } = t(i, c);
	if (!u.size) return c;
	let p = [];
	function m(e, t, n = e.getStart()) {
		p.push({
			start: n,
			end: e.end,
			text: t
		});
	}
	function h(e, t) {
		p.push({
			start: e,
			end: e,
			text: t
		});
	}
	for (let e of d) {
		let t = e.elements.filter((e) => u.get(e) !== "BackLink");
		if (t.length === e.elements.length) continue;
		let n = e.parent;
		t.length ? m(e, "{ " + t.map((e) => e.getText()).join(", ") + " }") : n.name ? m(e, "", n.name.end) : m(n.parent, "");
	}
	function g(e, t, n = !1) {
		let r = c.lastIndexOf("\n", e.getStart() - 1) + 1, i = o.isJsxElement(e.parent) || o.isJsxFragment(e.parent), a = (i || !c.slice(r, e.getStart()).trim() ? e : o.findAncestor(e, o.isStatement)).getStart(), s = "\n" + c.slice(c.lastIndexOf("\n", a - 1) + 1, a).match(/^\s*/)[0], l = i ? "  // " : "// ", u = l + "TODO(ui v2): " + t.replace(/\r\n?|\n|\u2028|\u2029/g, s + l), d = i ? "{" + s + u + s + "}" : u;
		if (n && i) return m(e, d);
		h(a, d + s), n && m(e, o.isJsxAttribute(e.parent) ? "{null}" : "null");
	}
	function _(t) {
		if (o.isJsxElement(t) || o.isJsxSelfClosingElement(t)) {
			let i = o.isJsxElement(t) ? t.openingElement : t, c = f(i.tagName);
			if (c === "BackLink") {
				let n = a(e(i, "to"));
				return g(t, `BackLink to ${r(n) ?? n?.getText() ?? "?"} removed; use Page crumbs`, !0);
			}
			if (c === "Page" || c === "TablePage") {
				let r = e(i, "back"), c = a(r);
				if (r && c) {
					if (m(r.name, "crumbs"), s(c)) {
						let e = c.getText();
						m(c, `${e} ? [${e}] : undefined`);
					} else h(c.getStart(), "["), h(c.end, "]");
					let e = o.isObjectLiteralExpression(c) ? n(c, "label")?.initializer : void 0;
					if (e && o.isStringLiteralLike(e)) {
						let t = e.text.replace(/^\s*←\s*/, "").replace(/^\s*Back\s+to\s+/i, "");
						t !== e.text && m(e, JSON.stringify(t));
					} else g(t, "Check the crumb label for a back prefix");
				}
				let l = e(i, "description");
				l?.initializer && (g(t, "description was: " + l.initializer.getText()), m(l, "", l.pos));
			}
		}
		t.forEachChild(_);
	}
	l.forEachChild(_);
	let v = "", y = 0;
	for (let { start: e, end: t, text: n } of p.sort((e, t) => e.start - t.start)) e < y || (v += c.slice(y, e) + n, y = t);
	return v + c.slice(y);
}
i("v2", c), process.exitCode || console.info("Manual step: choose a Lucide icon for each Card, AuthCard, Tile, DetailPanel and titled Dialog or SideSheet.");
//#endregion
