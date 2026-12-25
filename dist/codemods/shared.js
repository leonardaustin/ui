import e from "typescript";
import { lstatSync as t, readFileSync as n, readdirSync as r, writeFileSync as i } from "node:fs";
import { basename as a, join as o, resolve as s } from "node:path";
//#region src/codemods/shared.ts
function c(t, n) {
	return t.attributes.properties.find((t) => e.isJsxAttribute(t) && t.name.getText() === n);
}
function l(t) {
	let n = t?.initializer;
	return n && e.isJsxExpression(n) ? n.expression : n;
}
function u(t) {
	return t && e.isStringLiteralLike(t) ? t.text : void 0;
}
function d(t, n) {
	return t.properties.find((t) => e.isPropertyAssignment(t) && (u(t.name) ?? t.name.getText()) === n);
}
function f(t, n) {
	let r = {
		allowJs: !0,
		noResolve: !0,
		noLib: !0,
		strictNullChecks: !0,
		jsx: e.JsxEmit.Preserve
	}, i = e.createCompilerHost(r);
	i.getSourceFile = (r) => r === t ? e.createSourceFile(r, n, e.ScriptTarget.Latest, !0) : void 0;
	let a = e.createProgram([t], r, i), o = a.getSourceFile(t), s = a.getTypeChecker(), c = (e) => s.getSymbolAtLocation(e)?.declarations?.[0], l = /* @__PURE__ */ new Map(), d = [];
	for (let t of o.statements) {
		if (!e.isImportDeclaration(t) || u(t.moduleSpecifier) !== "@leonardaustin/ui" || t.importClause?.isTypeOnly) continue;
		let n = t.importClause?.namedBindings;
		if (n) if (e.isNamespaceImport(n)) l.set(n, "*");
		else {
			d.push(n);
			for (let e of n.elements) e.isTypeOnly || l.set(e, (e.propertyName ?? e.name).text);
		}
	}
	let f = (e) => l.get(c(e) ?? e);
	function p(t) {
		return e.isPropertyAccessExpression(t) && f(t.expression) === "*" ? t.name.text : f(t);
	}
	return {
		root: o,
		checker: s,
		imports: l,
		lists: d,
		declaration: c,
		component: p
	};
}
var p = new Set([
	"node_modules",
	".git",
	"dist",
	"build",
	".next",
	"out",
	"coverage"
]);
function m(c, l) {
	function u(e) {
		let s = t(e);
		if (s.isDirectory()) {
			if (p.has(a(e))) return;
			for (let t of r(e)) u(o(e, t));
		} else if (s.isFile() && /\.[jt]sx?$/.test(e) && !e.endsWith(".d.ts")) {
			let t = n(e, "utf8");
			if (!t.includes("@leonardaustin/ui")) return;
			let r = l(e, t);
			r !== t && i(e, r);
		}
	}
	let d = process.argv.slice(2);
	if (!d.length) {
		console.error(`Usage: node dist/codemods/${c}.js <file-or-directory> [...]`), process.exitCode = 1;
		return;
	}
	if (typeof e.createProgram != "function") {
		let t = c.slice(1), n = d.map((e) => /^[\w./@-]+$/.test(e) ? e : `'${e.replaceAll("'", "'\\''")}'`);
		console.error(`This codemod needs TypeScript 5.9 or 6.0. Found ${e.version}, which has no JavaScript compiler API. No files were changed.
To keep your TypeScript version, run the codemod from a temporary folder:

  npm install --prefix /tmp/ui-codemod typescript@6.0 @leonardaustin/ui@${t}
  node /tmp/ui-codemod/node_modules/@leonardaustin/ui/dist/codemods/${c}.js ${n.join(" ")}`), process.exitCode = 1;
		return;
	}
	for (let e of d) u(s(e));
}
//#endregion
export { c as attr, f as bind, d as field, u as literal, m as runCli, l as value };
