import { ActionLinkContext as e } from "../components/ui/ActionGroup.js";
import { createElement as t, useContext as n, useMemo as r } from "react";
//#region src/providers/useLocalRenderLink.ts
function i({ download: e, target: t }) {
	return e != null && e !== !1 || t && t.toLowerCase() !== "_self";
}
function a(e) {
	let t = e.trim();
	if (t.startsWith("#")) return !1;
	if (!/^(?:[a-z][\w+.-]*:|[/\\]{2})/i.test(t)) return !0;
	if (typeof window > "u") return !1;
	try {
		let e = new URL(t, window.location.href);
		return (e.protocol === "http:" || e.protocol === "https:") && e.origin === window.location.origin;
	} catch {
		return !1;
	}
}
function o(o) {
	let s = n(e);
	return r(() => o ? (e) => !i(e) && a(e.href) ? o(e) : t("a", e) : s, [s, o]);
}
//#endregion
export { i as hasNativeTarget, a as isLocalHref, o as useLocalRenderLink };
