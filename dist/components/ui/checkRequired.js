import { devCheck as e } from "../../lib/dev.js";
//#region src/components/ui/checkRequired.ts
function t(t, n, r) {
	for (let [i, a] of Object.entries(r)) e(a != null, t + ":" + i, `[ui/${t}] ${i} is required (${n}). See RULEBOOK.md#${n.toLowerCase()}.`);
}
//#endregion
export { t as checkRequired };
