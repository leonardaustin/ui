import { cn as e } from "../../lib/cn.js";
import { useActionGroup as t } from "./ActionGroup.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { checkActionLabel as r } from "../../lib/actions.js";
import { sizeStyles as i, variantStyles as a } from "./buttonStyles.js";
import { ButtonBase as o } from "./Button.js";
import { ActionLink as s } from "./ActionLink.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/ActionButton.tsx
function u({ action: u, busy: d, variant: f, size: p = "sm", hideLabel: m, collapseLabel: h, accessibleName: g, renderLink: _ }) {
	let v = t();
	r("ActionButton", u.label);
	let y = f ?? v ?? "secondary", b = g ?? (m ? u.label : void 0), x = h && !!u.icon;
	if (x || u.download !== void 0 || u.tone === "danger" || "confirm" in u || "undo" in u) {
		let { label: e, ...t } = u;
		return /* @__PURE__ */ c(o, {
			..."href" in t && t.href !== void 0 ? {
				...t,
				renderLink: _,
				busy: d
			} : {
				...t,
				busy: d
			},
			hideLabel: x,
			variant: f,
			size: p,
			"aria-label": b,
			children: m ? void 0 : e
		});
	}
	if ("href" in u) {
		let t = u.icon;
		return /* @__PURE__ */ l(s, {
			href: u.href,
			appearance: y === "primary" ? "primary" : "secondary",
			renderLink: (e) => {
				let t = {
					...e,
					"data-variant": y,
					"data-size": p
				};
				return /* @__PURE__ */ c(n, {
					...t,
					href: u.disabled || d ? void 0 : t.href,
					renderLink: _
				});
			},
			"aria-disabled": u.disabled || d || void 0,
			tabIndex: d && !u.disabled ? 0 : void 0,
			"aria-label": b,
			className: e(a[y], i[p]),
			children: [t && /* @__PURE__ */ c(t, {
				"aria-hidden": "true",
				className: "h-3.5 w-3.5"
			}), !m && u.label]
		});
	}
	return /* @__PURE__ */ c(o, {
		variant: y,
		size: p,
		icon: u.icon,
		busy: d,
		loading: u.loading,
		disabled: u.disabled,
		"aria-label": b,
		onClick: () => u.onClick(),
		children: m ? void 0 : u.label
	});
}
function d({ actions: e, firstVariant: t, collapseLabels: n, size: r }) {
	return e.map((e, i) => /* @__PURE__ */ c(u, {
		collapseLabel: n,
		action: e,
		size: r,
		variant: i === 0 ? t : void 0
	}, e.label));
}
//#endregion
export { u as ActionButton, d as ActionButtons };
