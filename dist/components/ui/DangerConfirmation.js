import { Button as e } from "./Button.js";
import { DialogFrame as t } from "./Dialog.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/ui/DangerConfirmation.tsx
function i(i) {
	let { confirm: a, run: o, link: s, close: c } = i, l = s ?? { type: "button" }, u = (e) => {
		c();
		let t = o();
		s && t && e.preventDefault();
	};
	return /* @__PURE__ */ n(t, {
		open: !0,
		title: a.title,
		role: "alertdialog",
		onOpenChange: c,
		hideCloseButton: !0,
		onKeyDown: (e) => {
			if (e.key !== "Tab") return;
			e.stopPropagation(), e.preventDefault();
			let [t, n] = e.currentTarget.querySelectorAll("button, a[href]");
			(e.target === t ? n : t).focus();
		},
		approval: /* @__PURE__ */ r("div", {
			className: "ui-dialog-actions flex justify-end gap-2",
			children: [/* @__PURE__ */ n(e, {
				variant: "ghost",
				onClick: c,
				children: "Cancel"
			}), /* @__PURE__ */ n(e, {
				variant: "danger",
				...l,
				onClick: u,
				children: a.label
			})]
		}),
		children: null
	});
}
//#endregion
export { i as DangerConfirmation };
