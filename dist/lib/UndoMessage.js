import { useState as e } from "react";
import { Fragment as t, jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/lib/UndoMessage.tsx
function i({ message: i, onUndo: a }) {
	let [o, s] = e(!1);
	return o ? "Undone" : /* @__PURE__ */ r(t, { children: [
		i,
		" ",
		/* @__PURE__ */ n("button", {
			type: "button",
			className: "text-accent-fg underline",
			onClick: () => {
				s(!0), a();
			},
			children: "Undo"
		})
	] });
}
//#endregion
export { i as UndoMessage };
