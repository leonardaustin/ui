import { devCheck as e } from "../../lib/dev.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { createContext as n, useCallback as r, useContext as i, useEffect as a, useRef as o } from "react";
//#region src/components/ui/useNamedControl.ts
var s = n(void 0);
function c(e, t, n) {
	let r = i(s);
	return n ?? (e || t ? void 0 : r);
}
function l(t, n, r, i) {
	let a = c(n, r, i);
	return e(!!(a?.trim() || r?.trim() || (typeof n == "string" ? n.trim() : n)), t + ":name", "[ui/" + t + "] Supply label, aria-label or aria-labelledby (F6). See RULEBOOK.md#f6."), a;
}
function u(n, i) {
	let s = o(null);
	return a(() => {
		try {
			if (process.env.NODE_ENV === "production") return;
		} catch {
			return;
		}
		let t = s.current;
		if (!t || t.type === "hidden") return;
		let r = t.getAttribute("aria-labelledby")?.split(/\s+/);
		e(!!(t.getAttribute("aria-label")?.trim() || r?.some((e) => t.ownerDocument.getElementById(e)?.textContent?.trim()) || Array.from(t.labels ?? []).some((e) => e.textContent?.trim())), n + ":name", `[ui/${n}] Add a label, aria-label, aria-labelledby or FormField (F6). See RULEBOOK.md#f6.`);
	}, [n]), r((e) => t(s, i)(e), [i]);
}
//#endregion
export { s as SettingLabelContext, l as useControlName, u as useNamedControl, c as useSettingLabel };
