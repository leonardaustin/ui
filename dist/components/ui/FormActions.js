import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { PrimaryActions as r } from "./ActionGroup.js";
import { checkActionLabel as i } from "../../lib/actions.js";
import { InternalButton as a } from "./InternalButton.js";
import { ActionButton as o } from "./ActionButton.js";
import { useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/FormActions.tsx
function u({ actions: u, loading: d, onCancel: f, resetOnCancel: p, className: m, ...h }) {
	n("FormActions", m);
	let [g] = s(() => /* @__PURE__ */ new Set());
	if (t("FormActions", "actions", u, "D1"), !u) return null;
	let { secondary: _, cancel: v, confirm: y } = u, b = d || "loading" in y && y.loading, x;
	if ("type" in y && y.type === "submit") {
		let { label: e, ...t } = y;
		i("FormActions", e), x = /* @__PURE__ */ c(a, {
			...t,
			size: "sm",
			variant: "primary",
			loading: b,
			busy: b,
			children: e
		});
	} else x = /* @__PURE__ */ c(o, {
		action: {
			...y,
			loading: b
		},
		busy: b,
		variant: y.tone === "danger" ? "danger" : "primary"
	});
	return /* @__PURE__ */ c(r, {
		value: g,
		children: /* @__PURE__ */ l("div", {
			...h,
			className: e("ui-dialog-actions flex w-full flex-wrap items-center justify-end gap-2", m),
			"aria-busy": b || void 0,
			children: [
				_?.length ? /* @__PURE__ */ c("div", {
					className: "flex flex-1 flex-wrap gap-2",
					children: _.map((e) => /* @__PURE__ */ c(o, {
						action: e,
						busy: b || e.loading,
						variant: e.tone === "danger" ? "danger" : "secondary"
					}, e.label))
				}) : null,
				v === !0 ? (f || p) && /* @__PURE__ */ c(a, {
					size: "sm",
					variant: "ghost",
					type: p ? "reset" : "button",
					onClick: f,
					busy: b,
					children: "Cancel"
				}) : v && /* @__PURE__ */ c(o, {
					action: v,
					busy: b || v.loading,
					variant: v.tone === "danger" ? "danger" : "ghost"
				}),
				x
			]
		})
	});
}
//#endregion
export { u as FormActions };
