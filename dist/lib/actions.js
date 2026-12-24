import { devCheck as e, isDevelopment as t } from "./dev.js";
//#region src/lib/actions.ts
var n = ({ label: e, busyLabel: t, loading: n }) => n && t || e;
function r(n, r) {
	if (n === void 0 || !t()) return;
	let i = Array.isArray(r) ? r.filter((e) => typeof e == "string").join("") : r;
	e(typeof i != "string" || !/^(←\s*)?back(\s+to\b|$)/i.test(i), "ActionLink:back", "[ui/ActionLink] Leave going back to the browser and the breadcrumb (P11). See RULEBOOK.md#p11.");
}
function i(t, n) {
	e(n.trim().toLowerCase() !== "confirm", `${t}:confirm`, `[ui/${t}] Name the action instead of "Confirm" (D2). See RULEBOOK.md#d2.`);
}
function a(t, { tone: n, confirm: r, undo: a }, o) {
	if (a && o) return e(!1, t + ":undo-" + o, `[ui/${t}] Use confirm for destructive links and submits (D4). See RULEBOOK.md#d4.`), !1;
	let s = n === "danger" ? !!r != !!a : !r && !a;
	return e(s, t + ":danger", `[ui/${t}] Use tone="danger" with exactly one of confirm or undo (D4). See RULEBOOK.md#d4.`), r && i(t, r.label), s;
}
//#endregion
export { n as actionLabel, i as checkActionLabel, r as checkBackLink, a as checkTone };
