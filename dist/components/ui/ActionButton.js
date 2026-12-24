import { cn as e } from "../../lib/cn.js";
import { useActionGroup as t } from "./ActionGroup.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { actionLabel as r, checkActionLabel as i } from "../../lib/actions.js";
import { sizeStyles as a, variantStyles as o } from "./buttonStyles.js";
import { ButtonBase as s } from "./Button.js";
import { ActionLink as c } from "./ActionLink.js";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
//#region src/components/ui/ActionButton.tsx
function d({ action: d, busy: f, variant: p, size: m = "sm", hideLabel: h, collapseLabel: g, accessibleName: _, renderLink: v }) {
	let y = t();
	i("ActionButton", d.label);
	let b = p ?? y ?? "secondary", x = _ ?? (h ? r(d) : void 0), S = g && !!d.icon, C = !f && d.loading, w = {
		busy: f || C,
		className: C ? "ui-button-loading" : void 0
	};
	if (S || d.download !== void 0 || d.disabledReason || d.tone === "danger" || "confirm" in d || "undo" in d) {
		let { label: e, ...t } = d;
		return /* @__PURE__ */ l(s, {
			..."href" in t && t.href !== void 0 ? {
				...t,
				...w,
				renderLink: v
			} : {
				...t,
				...w
			},
			hideLabel: S,
			variant: p,
			size: m,
			"aria-label": x,
			children: h ? void 0 : e
		});
	}
	if ("href" in d) {
		let t = d.icon;
		return /* @__PURE__ */ u(c, {
			href: d.href,
			appearance: b === "primary" ? "primary" : "secondary",
			renderLink: (e) => {
				let t = {
					...e,
					"data-variant": b,
					"data-size": m
				};
				return /* @__PURE__ */ l(n, {
					...t,
					href: d.disabled || f ? void 0 : t.href,
					renderLink: v
				});
			},
			"aria-disabled": d.disabled || f || void 0,
			tabIndex: f && !d.disabled ? 0 : void 0,
			"aria-label": x,
			className: e(o[b], a[m]),
			children: [t && /* @__PURE__ */ l(t, {
				"aria-hidden": "true",
				className: "h-3.5 w-3.5"
			}), !h && r(d)]
		});
	}
	return /* @__PURE__ */ l(s, {
		variant: b,
		size: m,
		icon: d.icon,
		...w,
		loading: d.loading,
		busyLabel: d.busyLabel,
		disabled: d.disabled,
		"aria-label": x,
		onClick: () => d.onClick(),
		children: h ? void 0 : d.label
	});
}
function f({ actions: e, firstVariant: t, collapseLabels: n, size: r }) {
	return e.map((e, i) => /* @__PURE__ */ l(d, {
		collapseLabel: n,
		action: e,
		size: r,
		variant: i === 0 ? t : void 0
	}, e.label));
}
//#endregion
export { d as ActionButton, f as ActionButtons };
