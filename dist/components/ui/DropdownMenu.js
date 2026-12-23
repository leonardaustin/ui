import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { DialogBodyContext as i, dangerLink as a } from "./ActionGroup.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { mergeRefs as s } from "../../lib/mergeRefs.js";
import { usePortalContainer as c } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as l } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as ee } from "../../hooks/useDismiss.js";
import { checkTone as te } from "../../lib/actions.js";
import { useDangerAction as ne } from "../../lib/useDangerAction.js";
import { ButtonBase as re } from "./Button.js";
import { findTypeaheadMatch as ie, isTypeaheadKey as ae } from "../../lib/typeahead.js";
import { Fragment as u, cloneElement as d, isValidElement as oe, useCallback as se, useEffect as ce, useId as le, useMemo as ue, useRef as f, useState as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
import { Check as de } from "lucide-react";
import { createPortal as fe } from "react-dom";
//#region src/components/ui/DropdownMenu.tsx
var pe = (e) => !e.divider;
function me(e) {
	return e.checked === void 0 ? "menuitem" : e.type === "radio" ? "menuitemradio" : "menuitemcheckbox";
}
function g({ trigger: g, triggerIcon: _, triggerLabel: v, triggerSize: he = "xs", items: y, header: b, renderLink: x, align: ge = "right", ref: S, id: _e, className: C, onKeyDown: ve, onFocus: ye, onBlur: be, ...xe }) {
	n("DropdownMenu", C);
	let Se = r() === "comfortable", w = ne("DropdownMenu"), T = _ ? /* @__PURE__ */ m(re, {
		variant: "icon",
		size: he,
		hideLabel: !0,
		icon: _,
		"aria-label": v,
		title: v
	}) : g, [E, D] = p(!1), O = b != null && b !== !1, Ce = c(), [k, we] = p(0), [Te, Ee] = p(""), [A, j] = p(-1), M = f(null), N = f(null), P = f(null), F = f(null);
	function I() {
		return Array.from(P.current?.querySelectorAll("[data-ui-menu-item]") ?? []);
	}
	let L = f(!1), R = le(), z = _e ?? `${R}menu`, B = `${R}header`, V = oe(T) && T.type !== u ? T : null, H = V?.props.id, U = typeof H == "string" && H ? H : `${R}trigger`, W = [];
	y.forEach((e) => {
		if (!pe(e)) return;
		let n = e.href === void 0 ? te("DropdownMenu", e) : !("tone" in e && e.tone === "danger") && !("confirm" in e) && !("undo" in e);
		t(e.href === void 0 || n, "DropdownMenu:danger-link", "[ui/DropdownMenu] Destructive actions must be action items (D4). See RULEBOOK.md#d4."), n || (e = {
			...e,
			disabled: !0
		}), W.push({
			item: e,
			index: W.length
		});
	});
	let G = W.filter(({ item: e }) => !e.disabled), De = () => {
		let e = M.current;
		return e ? V ? [...e.querySelectorAll("[id]")].find((e) => e.id === U) ?? e.querySelector("button, a[href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])") ?? e.firstElementChild ?? e : e : null;
	}, K = se((e) => {
		D(!1), j(-1), (e === "escape" || e === "select" || e === "tab") && N.current?.focus();
	}, []);
	ee(E, K, [F], [M]), l(E, N, F, {
		side: "bottom",
		align: ge === "left" ? "start" : "end",
		gap: 4,
		onAnchorHidden: K
	}), ce(() => {
		E && (A >= 0 ? I()[A] : P.current)?.focus();
	}, [
		E,
		A,
		O
	]);
	function q(e) {
		let t = De();
		N.current = t, Ee(t?.id ?? ""), we(t?.getBoundingClientRect().width ?? 0), D(!0), j((e === "first" ? G[0] : e === "last" ? G.at(-1) : null)?.index ?? -1);
	}
	function Oe(e) {
		if (!(L.current && (L.current = !1, e.detail === 0))) {
			if (E) {
				K();
				return;
			}
			q(e.detail === 0 ? "first" : "menu");
		}
	}
	function ke(e) {
		L.current = !1, e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), q(e.key === "ArrowDown" ? "first" : "last")) : !V && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), E ? K("select") : q("first"));
	}
	function J(e) {
		if (!e || e.item.disabled) return;
		e.item.keepOpen ? I()[e.index]?.focus() : K("select");
		let t = e.item;
		if (t.href === void 0 && t.tone === "danger") return w.activate(t, () => t.onClick(), void 0, t.label);
		t.onClick?.();
	}
	function Y(e, t) {
		let n = W.length, r = e === -1 && t === -1 ? n : e;
		for (let e = 1; e <= n; e++) {
			let i = W[(r + t * e + n * 2) % n];
			if (!i.item.disabled) return i.index;
		}
		return -1;
	}
	function Ae(e) {
		let t = ie(W.map((e) => e.item.label), (e) => !!W[e].item.disabled, A, e);
		return t === -1 ? A : W[t].index;
	}
	function je(e) {
		let { key: t } = e, n = null;
		if (t === "ArrowDown") n = Y(A, 1);
		else if (t === "ArrowUp") n = Y(A, -1);
		else if (t === "Home") n = G[0]?.index ?? -1;
		else if (t === "End") n = G.at(-1)?.index ?? -1;
		else if (t === "Enter" || t === " ") {
			let n = I(), r = n.indexOf(e.target), i = r === -1 ? void 0 : W[r];
			if (!i || i.item.disabled) {
				e.preventDefault();
				return;
			}
			if (i.item.keepOpen && e.repeat) return e.preventDefault();
			if (i.item.href !== void 0 && t === "Enter") return;
			e.preventDefault(), t === " " && !i.item.keepOpen && (L.current = !0), i.item.href === void 0 ? J(i) : n[r].click();
			return;
		} else if (t === "Tab") {
			K("tab");
			return;
		} else t !== " " && ae(e) && (n = Ae(t));
		n !== null && (e.preventDefault(), j(n));
	}
	let Me = ue(() => s(P, O ? void 0 : F, S), [S, O]), X = {
		"aria-haspopup": "menu",
		"aria-expanded": E,
		"aria-controls": E ? z : void 0
	}, Z = -1, Q = 0, $ = E ? /* @__PURE__ */ m("div", {
		...xe,
		ref: Me,
		id: z,
		role: "menu",
		"aria-labelledby": Te || U,
		"aria-describedby": O ? B : void 0,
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
		className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max rounded-md border py-1 shadow-lg focus:outline-none", C),
		style: { minWidth: k },
		children: y.map(function t(n, r) {
			if (r < Q) return null;
			if (n.divider && n.title === void 0) return /* @__PURE__ */ m("div", {
				className: "border-border my-1 border-t",
				role: "separator"
			}, `divider-${r}`);
			if (n.divider) {
				let i = r > 0 && t({ divider: !0 }, r), a = [];
				for (Q = r + 1; y[Q] && !y[Q].divider;) a.push(t(y[Q], Q)), Q++;
				let o = `${R}heading-${r}`;
				return [i, /* @__PURE__ */ h("div", {
					role: "group",
					"aria-labelledby": o,
					children: [/* @__PURE__ */ m("div", {
						id: o,
						role: "presentation",
						className: e("px-4 text-xs", r === 0 ? "text-text-primary border-border mb-1 border-b pt-1 pb-2 font-semibold" : "text-text-secondary py-1"),
						onMouseDown: (e) => e.preventDefault(),
						children: n.title
					}), a]
				}, o)];
			}
			Z++;
			let i = W[Z];
			n = i.item;
			let s = n.checked !== void 0, c = /* @__PURE__ */ h("button", {
				type: "button",
				"data-ui-menu-item": "",
				role: me(n),
				"aria-checked": s ? n.checked : void 0,
				"aria-disabled": n.disabled || void 0,
				tabIndex: i.index === A ? 0 : -1,
				onClick: () => J(i),
				onMouseDown: n.disabled ? (e) => e.preventDefault() : void 0,
				onFocus: () => j(i.index),
				onMouseMove: () => {
					!n.disabled && i.index !== A && j(i.index);
				},
				className: e("flex h-7 w-full items-center gap-2 px-4 text-left text-xs", Se && "ui-touch-target", "transition-colors duration-[100ms]", "focus:outline-none", n.disabled ? "text-text-secondary cursor-not-allowed opacity-50" : a in n || "tone" in n && n.tone === "danger" ? "text-danger-fg hover:bg-danger-muted focus:bg-danger-muted cursor-pointer" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover focus:text-text-primary focus:bg-bg-hover cursor-pointer"),
				children: [
					n.icon && /* @__PURE__ */ m("span", {
						className: "flex h-3.5 w-3.5 shrink-0 items-center",
						children: n.icon
					}),
					/* @__PURE__ */ m("span", {
						className: "flex-1",
						children: n.label
					}),
					n.badge != null && /* @__PURE__ */ m("span", {
						className: "ml-auto",
						children: n.badge
					}),
					n.shortcut && /* @__PURE__ */ m("span", {
						className: "text-2xs text-text-tertiary ml-auto pl-4 font-mono",
						children: n.shortcut
					}),
					n.checked && /* @__PURE__ */ m(de, { className: "text-accent ml-auto h-3.5 w-3.5 shrink-0" })
				]
			}, `item-${r}`);
			if (n.href === void 0) return c;
			let l = {
				...c.props,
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
					e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || J(i);
				},
				onAuxClick: n.disabled ? (e) => e.preventDefault() : void 0
			};
			return delete l.key, /* @__PURE__ */ m(u, { children: x ? x(l, n) : /* @__PURE__ */ m(o, { ...l }) }, `item-${r}`);
		})
	}) : null;
	return /* @__PURE__ */ h(i, {
		value: !1,
		children: [
			/* @__PURE__ */ m("div", {
				ref: M,
				onClick: Oe,
				onKeyDown: ke,
				...V ? {} : {
					...X,
					id: U,
					role: "button",
					tabIndex: 0
				},
				children: V ? d(V, {
					...X,
					id: U
				}) : T
			}),
			w.dialog,
			$ && fe(O ? /* @__PURE__ */ h("div", {
				ref: F,
				onMouseDown: (e) => {
					P.current?.contains(e.target) || e.preventDefault();
				},
				className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max rounded-md border py-1 shadow-lg focus:outline-none", C),
				style: { minWidth: k },
				children: [/* @__PURE__ */ m("div", {
					id: B,
					className: "border-border border-b px-4 py-2",
					children: b
				}), d($, {
					className: "focus:outline-none",
					style: void 0
				})]
			}) : $, Ce ?? document.body)
		]
	});
}
//#endregion
export { g as DropdownMenu };
