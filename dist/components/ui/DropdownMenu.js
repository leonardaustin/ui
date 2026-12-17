import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { DialogBodyContext as r, dangerLink as i } from "./ActionGroup.js";
import { Anchor as a } from "../../providers/LinkProvider.js";
import { mergeRefs as o } from "../../lib/mergeRefs.js";
import { usePortalContainer as s } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as c } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as l } from "../../hooks/useDismiss.js";
import { checkTone as ee } from "../../lib/actions.js";
import { useDangerAction as te } from "../../lib/useDangerAction.js";
import { ButtonBase as ne } from "./Button.js";
import { findTypeaheadMatch as re, isTypeaheadKey as ie } from "../../lib/typeahead.js";
import { Fragment as u, cloneElement as d, isValidElement as ae, useCallback as oe, useEffect as se, useId as ce, useMemo as le, useRef as f, useState as p } from "react";
import { jsx as m, jsxs as h } from "react/jsx-runtime";
import { Check as ue } from "lucide-react";
import { createPortal as de } from "react-dom";
//#region src/components/ui/DropdownMenu.tsx
var fe = (e) => !e.divider;
function pe(e) {
	return e.checked === void 0 ? "menuitem" : e.type === "radio" ? "menuitemradio" : "menuitemcheckbox";
}
function g({ trigger: g, triggerIcon: _, triggerLabel: v, triggerSize: me = "xs", items: y, header: b, renderLink: x, align: he = "right", ref: S, id: ge, className: C, onKeyDown: _e, onFocus: ve, onBlur: ye, ...be }) {
	n("DropdownMenu", C);
	let w = te("DropdownMenu"), T = _ ? /* @__PURE__ */ m(ne, {
		variant: "icon",
		size: me,
		hideLabel: !0,
		icon: _,
		"aria-label": v,
		title: v
	}) : g, [E, D] = p(!1), O = b != null && b !== !1, xe = s(), [k, Se] = p(0), [Ce, we] = p(""), [A, j] = p(-1), M = f(null), N = f(null), P = f(null), F = f(null), I = f([]), L = f(!1), R = ce(), z = ge ?? `${R}menu`, B = `${R}header`, V = ae(T) && T.type !== u ? T : null, H = V?.props.id, U = typeof H == "string" && H ? H : `${R}trigger`, W = [];
	y.forEach((e) => {
		if (!fe(e)) return;
		let n = e.href === void 0 ? ee("DropdownMenu", e) : !("tone" in e && e.tone === "danger") && !("confirm" in e) && !("undo" in e);
		t(e.href === void 0 || n, "DropdownMenu:danger-link", "[ui/DropdownMenu] Destructive actions must be action items (D4). See RULEBOOK.md#d4."), n || (e = {
			...e,
			disabled: !0
		}), W.push({
			item: e,
			index: W.length
		});
	});
	let G = W.filter(({ item: e }) => !e.disabled), Te = () => {
		let e = M.current;
		return e ? V ? [...e.querySelectorAll("[id]")].find((e) => e.id === U) ?? e.querySelector("button, a[href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])") ?? e.firstElementChild ?? e : e : null;
	}, K = oe((e) => {
		D(!1), j(-1), (e === "escape" || e === "select" || e === "tab") && N.current?.focus();
	}, []);
	l(E, K, [F], [M]), c(E, N, F, {
		side: "bottom",
		align: he === "left" ? "start" : "end",
		gap: 4,
		onAnchorHidden: K
	}), se(() => {
		E && (A >= 0 ? I.current[A] : P.current)?.focus();
	}, [
		E,
		A,
		O
	]);
	function q(e) {
		let t = Te();
		N.current = t, we(t?.id ?? ""), Se(t?.getBoundingClientRect().width ?? 0), D(!0), j((e === "first" ? G[0] : e === "last" ? G.at(-1) : null)?.index ?? -1);
	}
	function Ee(e) {
		if (!(L.current && (L.current = !1, e.detail === 0))) {
			if (E) {
				K();
				return;
			}
			q(e.detail === 0 ? "first" : "menu");
		}
	}
	function De(e) {
		L.current = !1, e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), q(e.key === "ArrowDown" ? "first" : "last")) : !V && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), E ? K("select") : q("first"));
	}
	function J(e) {
		if (!e || e.item.disabled) return;
		e.item.keepOpen ? I.current[e.index]?.focus() : K("select");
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
	function Oe(e) {
		let t = re(W.map((e) => e.item.label), (e) => !!W[e].item.disabled, A, e);
		return t === -1 ? A : W[t].index;
	}
	function ke(e) {
		let { key: t } = e, n = null;
		if (t === "ArrowDown") n = Y(A, 1);
		else if (t === "ArrowUp") n = Y(A, -1);
		else if (t === "Home") n = G[0]?.index ?? -1;
		else if (t === "End") n = G.at(-1)?.index ?? -1;
		else if (t === "Enter" || t === " ") {
			let n = I.current.indexOf(e.target), r = n === -1 ? void 0 : W[n];
			if (!r || r.item.disabled) {
				e.preventDefault();
				return;
			}
			if (r.item.keepOpen && e.repeat) return e.preventDefault();
			if (r.item.href !== void 0 && t === "Enter") return;
			e.preventDefault(), t === " " && !r.item.keepOpen && (L.current = !0), r.item.href === void 0 ? J(r) : I.current[n]?.click();
			return;
		} else if (t === "Tab") {
			K("tab");
			return;
		} else t !== " " && ie(e) && (n = Oe(t));
		n !== null && (e.preventDefault(), j(n));
	}
	let Ae = le(() => o(P, O ? void 0 : F, S), [S, O]), X = {
		"aria-haspopup": "menu",
		"aria-expanded": E,
		"aria-controls": E ? z : void 0
	}, Z = -1, Q = 0, $ = E ? /* @__PURE__ */ m("div", {
		...be,
		ref: Ae,
		id: z,
		role: "menu",
		"aria-labelledby": Ce || U,
		"aria-describedby": O ? B : void 0,
		tabIndex: -1,
		onKeyDown: (e) => {
			_e?.(e), !e.defaultPrevented && ke(e);
		},
		onFocus: (e) => {
			ve?.(e), e.stopPropagation();
		},
		onBlur: (e) => {
			ye?.(e), e.stopPropagation();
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
			let o = W[Z];
			n = o.item;
			let s = n.checked !== void 0, c = /* @__PURE__ */ h("button", {
				type: "button",
				ref: (e) => {
					I.current[o.index] = e;
				},
				role: pe(n),
				"aria-checked": s ? n.checked : void 0,
				"aria-disabled": n.disabled || void 0,
				tabIndex: o.index === A ? 0 : -1,
				onClick: () => J(o),
				onMouseDown: n.disabled ? (e) => e.preventDefault() : void 0,
				onFocus: () => j(o.index),
				onMouseMove: () => {
					!n.disabled && o.index !== A && j(o.index);
				},
				className: e("flex h-7 w-full items-center gap-2 px-4 text-left text-xs", "transition-colors duration-[100ms]", "focus:outline-none", n.disabled ? "text-text-secondary cursor-not-allowed opacity-50" : i in n || "tone" in n && n.tone === "danger" ? "text-danger-fg hover:bg-danger-muted focus:bg-danger-muted cursor-pointer" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover focus:text-text-primary focus:bg-bg-hover cursor-pointer"),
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
					n.checked && /* @__PURE__ */ m(ue, { className: "text-accent ml-auto h-3.5 w-3.5 shrink-0" })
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
					e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || J(o);
				},
				onAuxClick: n.disabled ? (e) => e.preventDefault() : void 0,
				ref: (e) => {
					I.current[o.index] = e;
				}
			};
			return delete l.key, /* @__PURE__ */ m(u, { children: x ? x(l, n) : /* @__PURE__ */ m(a, { ...l }) }, `item-${r}`);
		})
	}) : null;
	return /* @__PURE__ */ h(r, {
		value: !1,
		children: [
			/* @__PURE__ */ m("div", {
				ref: M,
				onClick: Ee,
				onKeyDown: De,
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
			$ && de(O ? /* @__PURE__ */ h("div", {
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
			}) : $, xe ?? document.body)
		]
	});
}
//#endregion
export { g as DropdownMenu };
