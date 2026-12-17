import { devCheck as e } from "./dev.js";
//#region src/lib/actions.ts
function t(t, n) {
	e(n.trim().toLowerCase() !== "confirm", `${t}:confirm`, `[ui/${t}] Name the action instead of "Confirm" (D2). See RULEBOOK.md#d2.`);
}
function n(n, { tone: r, confirm: i, undo: a }, o) {
	if (a && o) return e(!1, n + ":undo-" + o, `[ui/${n}] Use confirm for destructive links and submits (D4). See RULEBOOK.md#d4.`), !1;
	let s = r === "danger" ? !!i != !!a : !i && !a;
	return e(s, n + ":danger", `[ui/${n}] Use tone="danger" with exactly one of confirm or undo (D4). See RULEBOOK.md#d4.`), i && t(n, i.label), s;
}
//#endregion
export { t as checkActionLabel, n as checkTone };
