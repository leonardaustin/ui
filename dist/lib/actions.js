import { devCheck as e, isDevelopment as t } from "./dev.js";
//#region src/lib/actions.ts
function n(n, r) {
	if (n === void 0 || !t()) return;
	let i = Array.isArray(r) ? r.filter((e) => typeof e == "string").join("") : r;
	e(typeof i != "string" || !/^(←\s*)?back(\s+to\b|$)/i.test(i), "ActionLink:back", "[ui/ActionLink] Leave going back to the browser and the breadcrumb (P11). See RULEBOOK.md#p11.");
}
function r(t, n) {
	e(n.trim().toLowerCase() !== "confirm", `${t}:confirm`, `[ui/${t}] Name the action instead of "Confirm" (D2). See RULEBOOK.md#d2.`);
}
function i(t, { tone: n, confirm: i, undo: a }, o) {
	if (a && o) return e(!1, t + ":undo-" + o, `[ui/${t}] Use confirm for destructive links and submits (D4). See RULEBOOK.md#d4.`), !1;
	let s = n === "danger" ? !!i != !!a : !i && !a;
	return e(s, t + ":danger", `[ui/${t}] Use tone="danger" with exactly one of confirm or undo (D4). See RULEBOOK.md#d4.`), i && r(t, i.label), s;
}
//#endregion
export { r as checkActionLabel, n as checkBackLink, i as checkTone };
