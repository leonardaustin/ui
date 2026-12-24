import { createContext as e, useContext as t, useEffectEvent as n, useId as r, useLayoutEffect as i } from "react";
//#region src/providers/PageRegistration.ts
var a = e(void 0), o = e(void 0), s = e(null);
function c(e) {
	let a = t(s), o = a?.register, c = r(), l = e && JSON.stringify(e), u = n(() => e);
	return i(() => o?.(c, u()), [
		o,
		c,
		l
	]), i(() => () => o?.(c, null), [o, c]), a;
}
//#endregion
export { a as AuthLayoutTitle, o as CurrentPage, s as PageRegistration, c as usePageRegistration };
