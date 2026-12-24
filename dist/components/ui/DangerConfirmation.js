import { Button as e } from "./Button.js";
import { DialogFrame as t } from "./Dialog.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
import { TriangleAlert as i } from "lucide-react";
//#region src/components/ui/DangerConfirmation.tsx
function a(a) {
	let { confirm: o, run: s, link: c, close: l } = a, u = c ?? { type: "button" }, d = (e) => {
		l();
		let t = s();
		c && t && e.preventDefault();
	};
	return /* @__PURE__ */ n(t, {
		open: !0,
		title: o.title,
		icon: i,
		role: "alertdialog",
		onOpenChange: l,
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
				onClick: l,
				children: "Cancel"
			}), /* @__PURE__ */ n(e, {
				variant: "danger",
				...u,
				onClick: d,
				children: o.label
			})]
		}),
		children: null
	});
}
//#endregion
export { a as DangerConfirmation };
