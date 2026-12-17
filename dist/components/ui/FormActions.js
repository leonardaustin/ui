import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { PrimaryActions as r } from "./ActionGroup.js";
import { checkActionLabel as i } from "../../lib/actions.js";
import { InternalButton as a } from "./InternalButton.js";
import { ActionButton as o } from "./ActionButton.js";
import { useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/FormActions.tsx
function u(e) {
	return /* @__PURE__ */ c(f, {
		...e,
		confirmation: !1
	});
}
function d(e, t) {
	return t && e.tone === "danger" && e.confirm === void 0 && e.undo === void 0;
}
function f({ actions: u, confirmation: f, loading: p, onCancel: m, resetOnCancel: h, className: g, ..._ }) {
	n("FormActions", g);
	let [v] = s(() => /* @__PURE__ */ new Set());
	if (t("FormActions", "actions", u, "D1"), !u) return null;
	let { secondary: y, cancel: b, confirm: x } = u, S = p || x && "loading" in x && x.loading, C;
	if (!x) C = null;
	else if (d(x, f)) {
		let { label: e, tone: t, ...n } = x;
		i("FormActions", e), C = /* @__PURE__ */ c(a, {
			...n,
			size: "sm",
			variant: t,
			loading: S,
			busy: S,
			children: e
		});
	} else if ("type" in x && x.type === "submit") {
		let { label: e, ...t } = x;
		i("FormActions", e), C = /* @__PURE__ */ c(a, {
			...t,
			size: "sm",
			variant: x.tone === "danger" ? "danger" : "primary",
			loading: S,
			busy: S,
			children: e
		});
	} else C = /* @__PURE__ */ c(o, {
		action: {
			...x,
			loading: S
		},
		busy: S,
		variant: x.tone === "danger" ? "danger" : "primary"
	});
	return /* @__PURE__ */ c(r, {
		value: v,
		children: /* @__PURE__ */ l("div", {
			..._,
			className: e("ui-dialog-actions flex w-full flex-wrap items-center justify-end gap-2", g),
			"aria-busy": S || void 0,
			children: [
				y?.length ? /* @__PURE__ */ c("div", {
					className: "flex flex-1 flex-wrap gap-2",
					children: y.map((e) => /* @__PURE__ */ c(o, {
						action: e,
						busy: S || e.loading,
						variant: e.tone === "danger" ? "danger" : "secondary"
					}, e.label))
				}) : null,
				b === !0 ? (m || h) && /* @__PURE__ */ c(a, {
					size: "sm",
					variant: "ghost",
					type: h ? "reset" : "button",
					onClick: m,
					busy: S,
					children: "Cancel"
				}) : b && /* @__PURE__ */ c(o, {
					action: b,
					busy: S || b.loading,
					variant: b.tone === "danger" ? "danger" : "ghost"
				}),
				C
			]
		})
	});
}
//#endregion
export { u as FormActions, f as FormActionsBase };
