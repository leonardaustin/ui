import { useSyncExternalStore as e } from "react";
//#region src/hooks/useBelowBreakpoint.ts
function t(e) {
	let t, n = () => t ??= window.matchMedia(`(width < ${e}rem)`);
	return {
		subscribe(e) {
			return n().addEventListener("change", e), () => n().removeEventListener("change", e);
		},
		matches: () => n().matches
	};
}
var n = {
	sm: t(40),
	md: t(48),
	lg: t(64)
}, r = () => !1, i = {
	subscribe: () => () => {},
	matches: r
};
function a(t) {
	let a = t ? n[t] : i;
	return e(a.subscribe, a.matches, r);
}
//#endregion
export { a as useBelowBreakpoint };
