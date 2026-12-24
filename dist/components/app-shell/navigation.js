import { opensInPlace as e } from "./navContent.js";
//#region src/components/app-shell/navigation.ts
function t(e, t) {
	return e || !t ? "lg:hidden" : "md:hidden";
}
function n(e, t) {
	if (e.active !== void 0) return e.active;
	if (!t) return !1;
	if (e.end ?? e.path === "/") return t === e.path;
	let n = e.path.endsWith("/") ? e.path : `${e.path}/`;
	return t === e.path || t.startsWith(n);
}
function r(t, n, r, i) {
	t.defaultPrevented || !e(t, t.currentTarget) || (r && (t.preventDefault(), r(n)), i?.());
}
function i(e, t) {
	if (t) {
		t(e);
		return;
	}
	typeof window < "u" && window.location.assign(e);
}
//#endregion
export { t as drawerVisibilityClass, r as handleAppShellNavigate, n as isAppShellPathActive, i as navigateToPath };
