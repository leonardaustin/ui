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
function f({ actions: u, confirmation: f, collapseLabels: p, loading: m, onCancel: h, resetOnCancel: g, className: _, ...v }) {
	n("FormActions", _);
	let [y] = s(() => /* @__PURE__ */ new Set());
	if (t("FormActions", "actions", u, "D1"), !u) return null;
	let { secondary: b, cancel: x, confirm: S } = u, C = m || S && "loading" in S && S.loading, w;
	if (!S) w = null;
	else if (d(S, f)) {
		let { label: e, tone: t, ...n } = S;
		i("FormActions", e), w = /* @__PURE__ */ c(a, {
			...n,
			size: "sm",
			variant: t,
			loading: C,
			busy: C,
			children: e
		});
	} else if ("type" in S && S.type === "submit") {
		let { label: e, ...t } = S;
		i("FormActions", e), w = /* @__PURE__ */ c(a, {
			...t,
			hideLabel: p && !!S.icon,
			size: "sm",
			variant: S.tone === "danger" ? "danger" : "primary",
			loading: C,
			busy: C,
			children: e
		});
	} else w = /* @__PURE__ */ c(o, {
		action: {
			...S,
			loading: C
		},
		collapseLabel: p,
		busy: C,
		variant: S.tone === "danger" ? "danger" : "primary"
	});
	return /* @__PURE__ */ c(r, {
		value: y,
		children: /* @__PURE__ */ l("div", {
			...v,
			className: e("ui-dialog-actions flex w-full flex-wrap items-center justify-end gap-2", _),
			"aria-busy": C || void 0,
			children: [
				b?.length ? /* @__PURE__ */ c("div", {
					className: "flex flex-1 flex-wrap gap-2",
					children: b.map((e) => /* @__PURE__ */ c(o, {
						action: e,
						collapseLabel: p,
						busy: C || e.loading,
						variant: e.tone === "danger" ? "danger" : "secondary"
					}, e.label))
				}) : null,
				x === !0 ? (h || g) && /* @__PURE__ */ c(a, {
					size: "sm",
					variant: "ghost",
					type: g ? "reset" : "button",
					onClick: h,
					busy: C,
					children: "Cancel"
				}) : x && /* @__PURE__ */ c(o, {
					action: x,
					collapseLabel: p,
					busy: C || x.loading,
					variant: x.tone === "danger" ? "danger" : "ghost"
				}),
				w
			]
		})
	});
}
//#endregion
export { u as FormActions, f as FormActionsBase };
