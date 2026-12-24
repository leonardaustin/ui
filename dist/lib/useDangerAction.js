import { devCheck as e } from "./dev.js";
import { useToast as t } from "../components/ui/Toast.js";
import { UndoMessage as n } from "./UndoMessage.js";
import { useState as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/lib/useDangerAction.tsx
function a(a) {
	let { toast: o } = t(), [s, c] = r();
	function l({ confirm: t, undo: r }, s, l, u = "Continue") {
		if (r) {
			let c = !1;
			if (o({
				type: "info",
				get message() {
					return c = !0, /* @__PURE__ */ i(n, { ...r });
				}
			}), c) return s(!1);
			e(c, a + ":undo-provider", `[ui/${a}] Wrap undo actions in ToastProvider (D4). See RULEBOOK.md#d4.`), t = {
				title: r.message,
				label: u
			};
		}
		if (!t) return;
		let d = {
			confirm: t,
			run: () => s(!0),
			link: l,
			close: () => c(null)
		};
		import("../components/ui/DangerConfirmation.js").then(({ DangerConfirmation: e }) => c(/* @__PURE__ */ i(e, { ...d })));
	}
	return {
		activate: l,
		dialog: s
	};
}
//#endregion
export { a as useDangerAction };
