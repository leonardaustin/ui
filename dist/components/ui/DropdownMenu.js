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
function v({ trigger: v, triggerIcon: y, triggerLabel: b, triggerSize: he = "xs", items: x, header: S, renderLink: ge, align: _e = "right", ref: C, id: ve, className: w, onKeyDown: ye, onFocus: be, onBlur: xe, ...Se }) {
	n("DropdownMenu", w);
	let Ce = r() === "comfortable", T = te("DropdownMenu"), E = y ? /* @__PURE__ */ h(re, {
		variant: "icon",
		size: he,
		hideLabel: !0,
		icon: y,
		"aria-label": b,
		title: b
	}) : v, [D, O] = m(!1), k = S != null && S !== !1, we = c(), [Te, Ee] = m(0), [De, Oe] = m(""), [A, j] = m(-1), M = p(null), N = p(null), P = p(null), F = p(null);
	function I() {
		return Array.from(P.current?.querySelectorAll("[data-ui-menu-item]") ?? []);
	}
	let L = p(!1), R = le(), z = ve ?? `${R}menu`, B = `${R}header`, V = oe(E) && E.type !== d ? E : null, H = V?.props.id, U = typeof H == "string" && H ? H : `${R}trigger`, W = [];
	x.forEach((e) => {
		if (!pe(e)) return;
		let n = e.href === void 0 ? ee("DropdownMenu", e) : !("tone" in e && e.tone === "danger") && !("confirm" in e) && !("undo" in e);
		t(e.href === void 0 || n, "DropdownMenu:danger-link", "[ui/DropdownMenu] Destructive actions must be action items (D4). See RULEBOOK.md#d4."), (!n || e.disabledReason) && (e = {
			...e,
			disabled: !0
		}), W.push({
			item: e,
			index: W.length
		});
	});
	let G = W.filter(({ item: e }) => !_(e)), ke = () => {
		let e = M.current;
		return e ? V ? [...e.querySelectorAll("[id]")].find((e) => e.id === U) ?? e.querySelector("button, a[href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])") ?? e.firstElementChild ?? e : e : null;
	}, K = se((e) => {
		O(!1), j(-1), (e === "escape" || e === "select" || e === "tab") && N.current?.focus();
	}, []);
	u(D, K, [F], [M]), l(D, N, F, {
		side: "bottom",
		align: _e === "left" ? "start" : "end",
		gap: 4,
		onAnchorHidden: K
	}), ce(() => {
		D && (A >= 0 ? I()[A] : P.current)?.focus();
	}, [
		D,
		A,
		k
	]);
	function q(e) {
		let t = ke();
		N.current = t, Oe(t?.id ?? ""), Ee(t?.getBoundingClientRect().width ?? 0), O(!0), j((e === "first" ? G[0] : e === "last" ? G.at(-1) : null)?.index ?? -1);
	}
	function Ae(e) {
		if (!(L.current && (L.current = !1, e.detail === 0))) {
			if (D) {
				K();
				return;
			}
			q(e.detail === 0 ? "first" : "menu");
		}
	}
	function je(e) {
		e.target.closest("[data-disabled-reason]") || (L.current = !1, e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), q(e.key === "ArrowDown" ? "first" : "last")) : !V && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), D ? K("select") : q("first")));
	}
	function J(e) {
		if (!e || e.item.disabled) return;
		e.item.keepOpen ? I()[e.index]?.focus() : K("select");
		let t = e.item;
		if (t.href === void 0 && t.tone === "danger") return T.activate(t, () => t.onClick(), void 0, t.label);
		t.onClick?.();
	}
	function Y(e, t) {
		let n = W.length, r = e === -1 && t === -1 ? n : e;
		for (let e = 1; e <= n; e++) {
			let i = W[(r + t * e + n * 2) % n];
			if (!_(i.item)) return i.index;
		}
		return -1;
	}
	function Me(e) {
		let t = ie(W.map((e) => e.item.label), (e) => _(W[e].item), A, e);
		return t === -1 ? A : W[t].index;
	}
	function Ne(e) {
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
		} else t !== " " && ae(e) && (n = Me(t));
		n !== null && (e.preventDefault(), j(n));
	}
	let Pe = ue(() => s(P, k ? void 0 : F, C), [C, k]), X = {
		"aria-haspopup": "menu",
		"aria-expanded": D,
		"aria-controls": D ? z : void 0
	}, Fe = -1, Z = 0, Q = { minWidth: `min(${Te}px, 100vw - 16px)` }, $ = D ? /* @__PURE__ */ h("div", {
		...Se,
		ref: Pe,
		id: z,
		role: "menu",
		"aria-labelledby": De || U,
		"aria-describedby": k ? B : void 0,
		tabIndex: -1,
		onKeyDown: (e) => {
			ye?.(e), !e.defaultPrevented && Ne(e);
		},
		onFocus: (e) => {
			be?.(e), e.stopPropagation();
		},
		onBlur: (e) => {
			xe?.(e), e.stopPropagation();
		},
		className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max max-w-[calc(100vw-16px)] rounded-md border py-1 shadow-lg focus:outline-none", w),
		style: Q,
		children: x.map(function t(n, r) {
			if (r < Z) return null;
			if (n.divider && n.title === void 0) return /* @__PURE__ */ h("div", {
				className: "border-border my-1 border-t",
				role: "separator"
			}, `divider-${r}`);
			if (n.divider) {
				let i = r > 0 && t({ divider: !0 }, r), a = [];
				for (Z = r + 1; x[Z] && !x[Z].divider;) a.push(t(x[Z], Z)), Z++;
				let o = `${R}heading-${r}`;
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
			Fe++;
			let i = W[Fe];
			n = i.item;
			let s = n.checked !== void 0, c = n.disabledReason && `${R}reason-${r}`, l = /* @__PURE__ */ g("button", {
				type: "button",
				"data-ui-menu-item": "",
				role: me(n),
				"aria-checked": s ? n.checked : void 0,
				"aria-disabled": n.disabled || void 0,
				"aria-describedby": c,
				tabIndex: i.index === A ? 0 : -1,
				onClick: () => J(i),
				onMouseDown: n.disabled ? (e) => e.preventDefault() : void 0,
				onFocus: () => j(i.index),
				onMouseMove: () => {
					!_(n) && i.index !== A && j(i.index);
				},
				className: e("flex h-7 w-full items-center gap-2 px-4 text-left text-xs", Ce && "ui-touch-target", "transition-colors duration-[100ms]", "focus:outline-none", n.disabled ? "text-text-secondary focus:bg-bg-hover cursor-not-allowed opacity-50" : a in n || "tone" in n && n.tone === "danger" ? "text-danger-fg hover:bg-danger-muted focus:bg-danger-muted cursor-pointer" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover focus:text-text-primary focus:bg-bg-hover cursor-pointer"),
				children: [
					n.icon && /* @__PURE__ */ h("span", {
						className: "flex h-3.5 w-3.5 shrink-0 items-center",
						children: n.icon
					}),
					/* @__PURE__ */ h("span", {
						className: "min-w-0 flex-1 truncate",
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
					e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || J(i);
				},
				onAuxClick: n.disabled ? (e) => e.preventDefault() : void 0
			};
			return delete u.key, /* @__PURE__ */ h(d, { children: ge ? ge(u, n) : /* @__PURE__ */ h(o, { ...u }) }, `item-${r}`);
		})
	}) : null;
	return /* @__PURE__ */ g(i, {
		value: !1,
		children: [
			/* @__PURE__ */ h("div", {
				ref: M,
				onClick: Ae,
				onKeyDown: je,
				...V ? {} : {
					...X,
					id: U,
					role: "button",
					tabIndex: 0
				},
				children: V ? f(V, {
					...X,
					id: U
				}) : E
			}),
			T.dialog,
			$ && fe(k ? /* @__PURE__ */ g("div", {
				ref: F,
				onMouseDown: (e) => {
					P.current?.contains(e.target) || e.preventDefault();
				},
				className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max max-w-[calc(100vw-16px)] rounded-md border py-1 shadow-lg focus:outline-none", w),
				style: Q,
				children: [/* @__PURE__ */ h("div", {
					id: B,
					className: "border-border border-b px-4 py-2",
					children: S
				}), f($, {
					className: "focus:outline-none",
					style: void 0
				})]
			}) : $, we ?? document.body)
		]
	});
}
//#endregion
export { v as DropdownMenu };
