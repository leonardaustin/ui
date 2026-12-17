import { ActionLinkContext as e } from "../components/ui/ActionGroup.js";
import { createElement as t, useContext as n, useMemo as r } from "react";
//#region src/providers/useLocalRenderLink.ts
function i({ href: e, download: t, target: n }) {
	if (t != null && t !== !1 || n && n.toLowerCase() !== "_self") return !1;
	let r = e.trim();
	if (r.startsWith("#")) return !1;
	if (!/^(?:[a-z][\w+.-]*:|[/\\]{2})/i.test(r)) return !0;
	if (typeof window > "u") return !1;
	try {
		let e = new URL(r, window.location.href);
		return (e.protocol === "http:" || e.protocol === "https:") && e.origin === window.location.origin;
	} catch {
		return !1;
	}
}
function a(a) {
	let o = n(e);
	return r(() => a ? (e) => i(e) ? a(e) : t("a", e) : o, [o, a]);
}
//#endregion
export { a as useLocalRenderLink };
