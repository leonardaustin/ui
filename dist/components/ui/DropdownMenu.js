import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { DialogBodyContext as i, dangerLink as a } from "./ActionGroup.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { mergeRefs as s } from "../../lib/mergeRefs.js";
import { usePortalContainer as c } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as l } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as u } from "../../hooks/useDismiss.js";
import { checkTone as ee } from "../../lib/actions.js";
import { useDangerAction as te } from "../../lib/useDangerAction.js";
import { DisabledReason as ne } from "./DisabledReason.js";
import { ButtonBase as re } from "./Button.js";
import { findTypeaheadMatch as ie, isTypeaheadKey as ae } from "../../lib/typeahead.js";
import { Fragment as d, cloneElement as f, isValidElement as oe, useCallback as se, useEffect as ce, useId as le, useMemo as ue, useRef as p, useState as m } from "react";
import { jsx as h, jsxs as g } from "react/jsx-runtime";
import { Check as de } from "lucide-react";
import { createPortal as fe } from "react-dom";
//#region src/components/ui/DropdownMenu.tsx
var pe = (e) => !e.divider, _ = (e) => !!e.disabled && !e.disabledReason;
function me(e) {
	return e.checked === void 0 ? "menuitem" : e.type === "radio" ? "menuitemradio" : "menuitemcheckbox";
}
function v({ trigger: v, triggerIcon: y, triggerLabel: b, triggerSize: he = "xs", items: x, header: S, renderLink: C, align: ge = "right", ref: w, id: _e, className: T, onKeyDown: ve, onFocus: ye, onBlur: be, ...xe }) {
	n("DropdownMenu", T);
	let Se = r() === "comfortable", E = te("DropdownMenu"), D = y ? /* @__PURE__ */ h(re, {
		variant: "icon",
		size: he,
		hideLabel: !0,
		icon: y,
		"aria-label": b,
		title: b
	}) : v, [O, k] = m(!1), A = S != null && S !== !1, Ce = c(), [j, we] = m(0), [Te, Ee] = m(""), [M, N] = m(-1), P = p(null), F = p(null), I = p(null), L = p(null);
	function R() {
		return Array.from(I.current?.querySelectorAll("[data-ui-menu-item]") ?? []);
	}
	let z = p(!1), B = le(), V = _e ?? `${B}menu`, H = `${B}header`, U = oe(D) && D.type !== d ? D : null, W = U?.props.id, G = typeof W == "string" && W ? W : `${B}trigger`, K = [];
	x.forEach((e) => {
		if (!pe(e)) return;
		let n = e.href === void 0 ? ee("DropdownMenu", e) : !("tone" in e && e.tone === "danger") && !("confirm" in e) && !("undo" in e);
		t(e.href === void 0 || n, "DropdownMenu:danger-link", "[ui/DropdownMenu] Destructive actions must be action items (D4). See RULEBOOK.md#d4."), (!n || e.disabledReason) && (e = {
			...e,
			disabled: !0
		}), K.push({
			item: e,
			index: K.length
		});
	});
	let q = K.filter(({ item: e }) => !_(e)), De = () => {
		let e = P.current;
		return e ? U ? [...e.querySelectorAll("[id]")].find((e) => e.id === G) ?? e.querySelector("button, a[href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])") ?? e.firstElementChild ?? e : e : null;
	}, J = se((e) => {
		k(!1), N(-1), (e === "escape" || e === "select" || e === "tab") && F.current?.focus();
	}, []);
	u(O, J, [L], [P]), l(O, F, L, {
		side: "bottom",
		align: ge === "left" ? "start" : "end",
		gap: 4,
		onAnchorHidden: J
	}), ce(() => {
		O && (M >= 0 ? R()[M] : I.current)?.focus();
	}, [
		O,
		M,
		A
	]);
	function Y(e) {
		let t = De();
		F.current = t, Ee(t?.id ?? ""), we(t?.getBoundingClientRect().width ?? 0), k(!0), N((e === "first" ? q[0] : e === "last" ? q.at(-1) : null)?.index ?? -1);
	}
	function Oe(e) {
		if (!(z.current && (z.current = !1, e.detail === 0))) {
			if (O) {
				J();
				return;
			}
			Y(e.detail === 0 ? "first" : "menu");
		}
	}
	function ke(e) {
		e.target.closest("[data-disabled-reason]") || (z.current = !1, e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), Y(e.key === "ArrowDown" ? "first" : "last")) : !U && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), O ? J("select") : Y("first")));
	}
	function X(e) {
		if (!e || e.item.disabled) return;
		e.item.keepOpen ? R()[e.index]?.focus() : J("select");
		let t = e.item;
		if (t.href === void 0 && t.tone === "danger") return E.activate(t, () => t.onClick(), void 0, t.label);
		t.onClick?.();
	}
	function Z(e, t) {
		let n = K.length, r = e === -1 && t === -1 ? n : e;
		for (let e = 1; e <= n; e++) {
			let i = K[(r + t * e + n * 2) % n];
			if (!_(i.item)) return i.index;
		}
		return -1;
	}
	function Ae(e) {
		let t = ie(K.map((e) => e.item.label), (e) => _(K[e].item), M, e);
		return t === -1 ? M : K[t].index;
	}
	function je(e) {
		let { key: t } = e, n = null;
		if (t === "ArrowDown") n = Z(M, 1);
		else if (t === "ArrowUp") n = Z(M, -1);
		else if (t === "Home") n = q[0]?.index ?? -1;
		else if (t === "End") n = q.at(-1)?.index ?? -1;
		else if (t === "Enter" || t === " ") {
			let n = R(), r = n.indexOf(e.target), i = r === -1 ? void 0 : K[r];
			if (!i || i.item.disabled) {
				e.preventDefault();
				return;
			}
			if (i.item.keepOpen && e.repeat) return e.preventDefault();
			if (i.item.href !== void 0 && t === "Enter") return;
			e.preventDefault(), t === " " && !i.item.keepOpen && (z.current = !0), i.item.href === void 0 ? X(i) : n[r].click();
			return;
		} else if (t === "Tab") {
			J("tab");
			return;
		} else t !== " " && ae(e) && (n = Ae(t));
		n !== null && (e.preventDefault(), N(n));
	}
	let Me = ue(() => s(I, A ? void 0 : L, w), [w, A]), Ne = {
		"aria-haspopup": "menu",
		"aria-expanded": O,
		"aria-controls": O ? V : void 0
	}, Pe = -1, Q = 0, $ = O ? /* @__PURE__ */ h("div", {
		...xe,
		ref: Me,
		id: V,
		role: "menu",
		"aria-labelledby": Te || G,
		"aria-describedby": A ? H : void 0,
		tabIndex: -1,
		onKeyDown: (e) => {
			ve?.(e), !e.defaultPrevented && je(e);
		},
		onFocus: (e) => {
			ye?.(e), e.stopPropagation();
		},
		onBlur: (e) => {
			be?.(e), e.stopPropagation();
		},
		className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max rounded-md border py-1 shadow-lg focus:outline-none", T),
		style: { minWidth: j },
		children: x.map(function t(n, r) {
			if (r < Q) return null;
			if (n.divider && n.title === void 0) return /* @__PURE__ */ h("div", {
				className: "border-border my-1 border-t",
				role: "separator"
			}, `divider-${r}`);
			if (n.divider) {
				let i = r > 0 && t({ divider: !0 }, r), a = [];
				for (Q = r + 1; x[Q] && !x[Q].divider;) a.push(t(x[Q], Q)), Q++;
				let o = `${B}heading-${r}`;
				return [i, /* @__PURE__ */ g("div", {
					role: "group",
					"aria-labelledby": o,
					children: [/* @__PURE__ */ h("div", {
						id: o,
						role: "presentation",
						className: e("px-4 text-xs", r === 0 ? "text-text-primary border-border mb-1 border-b pt-1 pb-2 font-semibold" : "text-text-secondary py-1"),
						onMouseDown: (e) => e.preventDefault(),
						children: n.title
					}), a]
				}, o)];
			}
			Pe++;
			let i = K[Pe];
			n = i.item;
			let s = n.checked !== void 0, c = n.disabledReason && `${B}reason-${r}`, l = /* @__PURE__ */ g("button", {
				type: "button",
				"data-ui-menu-item": "",
				role: me(n),
				"aria-checked": s ? n.checked : void 0,
				"aria-disabled": n.disabled || void 0,
				"aria-describedby": c,
				tabIndex: i.index === M ? 0 : -1,
				onClick: () => X(i),
				onMouseDown: n.disabled ? (e) => e.preventDefault() : void 0,
				onFocus: () => N(i.index),
				onMouseMove: () => {
					!_(n) && i.index !== M && N(i.index);
				},
				className: e("flex h-7 w-full items-center gap-2 px-4 text-left text-xs", Se && "ui-touch-target", "transition-colors duration-[100ms]", "focus:outline-none", n.disabled ? "text-text-secondary focus:bg-bg-hover cursor-not-allowed opacity-50" : a in n || "tone" in n && n.tone === "danger" ? "text-danger-fg hover:bg-danger-muted focus:bg-danger-muted cursor-pointer" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover focus:text-text-primary focus:bg-bg-hover cursor-pointer"),
				children: [
					n.icon && /* @__PURE__ */ h("span", {
						className: "flex h-3.5 w-3.5 shrink-0 items-center",
						children: n.icon
					}),
					/* @__PURE__ */ h("span", {
						className: "flex-1",
						children: n.label
					}),
					n.badge != null && /* @__PURE__ */ h("span", {
						className: "ml-auto",
						children: n.badge
					}),
					n.shortcut && /* @__PURE__ */ h("span", {
						className: "text-2xs text-text-tertiary ml-auto pl-4 font-mono",
						children: n.shortcut
					}),
					n.checked && /* @__PURE__ */ h(de, { className: "text-accent ml-auto h-3.5 w-3.5 shrink-0" }),
					n.disabledReason && c && /* @__PURE__ */ h(ne, {
						id: c,
						reason: n.disabledReason
					})
				]
			}, `item-${r}`);
			if (n.href === void 0) return l;
			let u = {
				...l.props,
				type: void 0,
				href: n.disabled ? void 0 : n.href,
				target: n.target,
				rel: n.rel,
				download: n.download,
				"aria-current": n["aria-current"],
				onClick: (e) => {
					if (n.disabled) {
						e.preventDefault();
						return;
					}
					e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || X(i);
				},
				onAuxClick: n.disabled ? (e) => e.preventDefault() : void 0
			};
			return delete u.key, /* @__PURE__ */ h(d, { children: C ? C(u, n) : /* @__PURE__ */ h(o, { ...u }) }, `item-${r}`);
		})
	}) : null;
	return /* @__PURE__ */ g(i, {
		value: !1,
		children: [
			/* @__PURE__ */ h("div", {
				ref: P,
				onClick: Oe,
				onKeyDown: ke,
				...U ? {} : {
					...Ne,
					id: G,
					role: "button",
					tabIndex: 0
				},
				children: U ? f(U, {
					...Ne,
					id: G
				}) : D
			}),
			E.dialog,
			$ && fe(A ? /* @__PURE__ */ g("div", {
				ref: L,
				onMouseDown: (e) => {
					I.current?.contains(e.target) || e.preventDefault();
				},
				className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max rounded-md border py-1 shadow-lg focus:outline-none", T),
				style: { minWidth: j },
				children: [/* @__PURE__ */ h("div", {
					id: H,
					className: "border-border border-b px-4 py-2",
					children: S
				}), f($, {
					className: "focus:outline-none",
					style: void 0
				})]
			}) : $, Ce ?? document.body)
		]
	});
}
//#endregion
export { v as DropdownMenu };
