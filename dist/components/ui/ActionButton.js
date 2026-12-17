import { cn as e } from "../../lib/cn.js";
import { useActionGroup as t } from "./ActionGroup.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { checkActionLabel as r } from "../../lib/actions.js";
import { sizeStyles as i, variantStyles as a } from "./buttonStyles.js";
import { ButtonBase as o } from "./Button.js";
import { ActionLink as s } from "./ActionLink.js";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
//#region src/components/ui/ActionButton.tsx
function u({ action: u, busy: d, variant: f, size: p = "sm", hideLabel: m, accessibleName: h, renderLink: g }) {
	let _ = t();
	r("ActionButton", u.label);
	let v = f ?? _ ?? "secondary", y = h ?? (m ? u.label : void 0);
	if (u.tone === "danger" || "confirm" in u || "undo" in u) {
		let { label: e, ...t } = u;
		return /* @__PURE__ */ c(o, {
			..."href" in t && t.href !== void 0 ? {
				...t,
				renderLink: g,
				busy: d
			} : {
				...t,
				busy: d
			},
			variant: f,
			size: p,
			"aria-label": y,
			children: m ? void 0 : e
		});
	}
	if ("href" in u) {
		let t = u.icon;
		return /* @__PURE__ */ l(s, {
			href: u.href,
			appearance: v === "primary" ? "primary" : "secondary",
			renderLink: (e) => {
				let t = {
					...e,
					"data-variant": v,
					"data-size": p
				};
				return /* @__PURE__ */ c(n, {
					...t,
					href: u.disabled || d ? void 0 : t.href,
					renderLink: g
				});
			},
			"aria-disabled": u.disabled || d || void 0,
			tabIndex: d && !u.disabled ? 0 : void 0,
			"aria-label": y,
			className: e(a[v], i[p]),
			children: [t && /* @__PURE__ */ c(t, {
				"aria-hidden": "true",
				className: "h-3.5 w-3.5"
			}), !m && u.label]
		});
	}
	return /* @__PURE__ */ c(o, {
		variant: v,
		size: p,
		icon: u.icon,
		busy: d,
		loading: u.loading,
		disabled: u.disabled,
		"aria-label": y,
		onClick: () => u.onClick(),
		children: m ? void 0 : u.label
	});
}
function d({ actions: e, firstVariant: t, size: n }) {
	return e.map((e, r) => /* @__PURE__ */ c(u, {
		action: e,
		size: n,
		variant: r === 0 ? t : void 0
	}, e.label));
}
//#endregion
export { u as ActionButton, d as ActionButtons };
