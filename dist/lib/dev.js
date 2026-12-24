//#region src/lib/dev.ts
var e = /* @__PURE__ */ new Set();
function t() {
	try {
		return process.env.NODE_ENV !== "production";
	} catch {
		return !1;
	}
}
function n(n, r) {
	t() && (e.has(n) || (e.add(n), console.warn(r)));
}
function r(e, t, r) {
	e || n(t, r);
}
function i(e, t) {
	r(t === void 0, `${e}:className`, `[ui/${e}] className is an escape hatch (X1). See RULEBOOK.md#x1.`);
}
function a(e, t, n, i) {
	r(typeof n == "string" ? !!n.trim() : n != null, `${e}:${t}`, `[ui/${e}] ${t} is required (${i}). See RULEBOOK.md#${i.toLowerCase()}.`);
}
//#endregion
export { a as checkRequired, r as devCheck, t as isDevelopment, i as useClassNameWarning, n as warnOnce };
