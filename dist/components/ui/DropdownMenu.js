import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { usePortalContainer as n } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as r } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as i } from "../../hooks/useDismiss.js";
import { Button as a } from "./Button.js";
import { findTypeaheadMatch as o, isTypeaheadKey as s } from "../../lib/typeahead.js";
import { Fragment as c, cloneElement as l, isValidElement as ee, useCallback as te, useEffect as ne, useId as re, useMemo as ie, useRef as u, useState as d } from "react";
import { Fragment as ae, jsx as f, jsxs as p } from "react/jsx-runtime";
import { Check as m } from "lucide-react";
import { createPortal as oe } from "react-dom";
//#region src/components/ui/DropdownMenu.tsx
var se = (e) => !e.divider;
function ce(e) {
	return e.checked === void 0 ? "menuitem" : e.type === "radio" ? "menuitemradio" : "menuitemcheckbox";
}
function h({ trigger: h, triggerIcon: g, triggerLabel: _, triggerSize: le = "xs", items: v, header: y, renderLink: b, align: ue = "right", ref: x, id: de, className: S, style: C, onKeyDown: fe, onFocus: pe, onBlur: me, ...he }) {
	let w = g ? /* @__PURE__ */ f(a, {
		variant: "icon",
		size: le,
		hideLabel: !0,
		icon: g,
		"aria-label": _,
		title: _
	}) : h, [T, E] = d(!1), D = y != null && y !== !1, ge = n(), [O, _e] = d(0), [ve, ye] = d(""), [k, A] = d(-1), j = u(null), M = u(null), N = u(null), P = u(null), F = u([]), I = u(!1), L = re(), R = de ?? `${L}menu`, z = `${L}header`, B = ee(w) && w.type !== c ? w : null, V = B?.props.id, H = typeof V == "string" && V ? V : `${L}trigger`, U = [];
	v.forEach((e) => {
		se(e) && U.push({
			item: e,
			index: U.length
		});
	});
	let W = U.filter(({ item: e }) => !e.disabled), be = () => {
		let e = j.current;
		return e ? B ? [...e.querySelectorAll("[id]")].find((e) => e.id === H) ?? e.querySelector("button, a[href], input, select, textarea, [tabindex]:not([tabindex=\"-1\"])") ?? e.firstElementChild ?? e : e : null;
	}, G = te((e) => {
		E(!1), A(-1), (e === "escape" || e === "select" || e === "tab") && M.current?.focus();
	}, []);
	i(T, G, [P], [j]), r(T, M, P, {
		side: "bottom",
		align: ue === "left" ? "start" : "end",
		gap: 4,
		onAnchorHidden: G
	}), ne(() => {
		T && (k >= 0 ? F.current[k] : N.current)?.focus();
	}, [
		T,
		k,
		D
	]);
	function K(e) {
		let t = be();
		M.current = t, ye(t?.id ?? ""), _e(t?.getBoundingClientRect().width ?? 0), E(!0), A((e === "first" ? W[0] : e === "last" ? W.at(-1) : null)?.index ?? -1);
	}
	function q(e) {
		if (!(I.current && (I.current = !1, e.detail === 0))) {
			if (T) {
				G();
				return;
			}
			K(e.detail === 0 ? "first" : "menu");
		}
	}
	function xe(e) {
		I.current = !1, e.key === "ArrowDown" || e.key === "ArrowUp" ? (e.preventDefault(), K(e.key === "ArrowDown" ? "first" : "last")) : !B && (e.key === "Enter" || e.key === " ") && (e.preventDefault(), T ? G("select") : K("first"));
	}
	function J(e) {
		!e || e.item.disabled || (e.item.keepOpen ? F.current[e.index]?.focus() : G("select"), e.item.onClick?.());
	}
	function Y(e, t) {
		let n = U.length, r = e === -1 && t === -1 ? n : e;
		for (let e = 1; e <= n; e++) {
			let i = U[(r + t * e + n * 2) % n];
			if (!i.item.disabled) return i.index;
		}
		return -1;
	}
	function Se(e) {
		let t = o(U.map((e) => e.item.label), (e) => !!U[e].item.disabled, k, e);
		return t === -1 ? k : U[t].index;
	}
	function Ce(e) {
		let { key: t } = e, n = null;
		if (t === "ArrowDown") n = Y(k, 1);
		else if (t === "ArrowUp") n = Y(k, -1);
		else if (t === "Home") n = W[0]?.index ?? -1;
		else if (t === "End") n = W.at(-1)?.index ?? -1;
		else if (t === "Enter" || t === " ") {
			let n = F.current.indexOf(e.target), r = n === -1 ? void 0 : U[n];
			if (!r || r.item.disabled) {
				e.preventDefault();
				return;
			}
			if (r.item.keepOpen && e.repeat) return e.preventDefault();
			if (r.item.href !== void 0 && t === "Enter") return;
			e.preventDefault(), t === " " && !r.item.keepOpen && (I.current = !0), r.item.href === void 0 ? J(r) : F.current[n]?.click();
			return;
		} else if (t === "Tab") {
			G("tab");
			return;
		} else t !== " " && s(e) && (n = Se(t));
		n !== null && (e.preventDefault(), A(n));
	}
	let we = ie(() => t(N, D ? void 0 : P, x), [x, D]), X = {
		"aria-haspopup": "menu",
		"aria-expanded": T,
		"aria-controls": T ? R : void 0
	}, Z = -1, Q = 0, $ = T ? /* @__PURE__ */ f("div", {
		...he,
		ref: we,
		id: R,
		role: "menu",
		"aria-labelledby": ve || H,
		"aria-describedby": D ? z : void 0,
		tabIndex: -1,
		onKeyDown: (e) => {
			fe?.(e), !e.defaultPrevented && Ce(e);
		},
		onFocus: (e) => {
			pe?.(e), e.stopPropagation();
		},
		onBlur: (e) => {
			me?.(e), e.stopPropagation();
		},
		className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max rounded-md border py-1 shadow-lg focus:outline-none", S),
		style: {
			...C,
			minWidth: O
		},
		children: v.map(function t(n, r) {
			if (r < Q) return null;
			if (n.divider && n.heading === void 0) return /* @__PURE__ */ f("div", {
				className: "border-border my-1 border-t",
				role: "separator"
			}, `divider-${r}`);
			if (n.divider) {
				let i = r > 0 && t({ divider: !0 }, r), a = [];
				for (Q = r + 1; v[Q] && !v[Q].divider;) a.push(t(v[Q], Q)), Q++;
				let o = `${L}heading-${r}`;
				return [i, /* @__PURE__ */ p("div", {
					role: "group",
					"aria-labelledby": o,
					children: [/* @__PURE__ */ f("div", {
						id: o,
						role: "presentation",
						className: e("px-4 text-xs", r === 0 ? "text-text-primary border-border mb-1 border-b pt-1 pb-2 font-semibold" : "text-text-secondary py-1"),
						onMouseDown: (e) => e.preventDefault(),
						children: n.heading
					}), a]
				}, o)];
			}
			Z++;
			let i = U[Z], a = n.checked !== void 0, o = /* @__PURE__ */ p("button", {
				type: "button",
				ref: (e) => {
					F.current[i.index] = e;
				},
				role: ce(n),
				"aria-checked": a ? n.checked : void 0,
				"aria-disabled": n.disabled || void 0,
				tabIndex: i.index === k ? 0 : -1,
				onClick: () => J(i),
				onMouseDown: n.disabled ? (e) => e.preventDefault() : void 0,
				onFocus: () => A(i.index),
				onMouseMove: () => {
					!n.disabled && i.index !== k && A(i.index);
				},
				className: e("flex h-7 w-full items-center gap-2 px-4 text-left text-xs", "transition-colors duration-[100ms]", "focus:outline-none", n.disabled ? "text-text-secondary cursor-not-allowed opacity-50" : n.danger ? "text-danger-fg hover:bg-danger-muted focus:bg-danger-muted cursor-pointer" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover focus:text-text-primary focus:bg-bg-hover cursor-pointer"),
				children: [
					n.icon && /* @__PURE__ */ f("span", {
						className: "flex h-3.5 w-3.5 shrink-0 items-center",
						children: n.icon
					}),
					/* @__PURE__ */ f("span", {
						className: "flex-1",
						children: n.label
					}),
					n.badge != null && /* @__PURE__ */ f("span", {
						className: "ml-auto",
						children: n.badge
					}),
					n.shortcut && /* @__PURE__ */ f("span", {
						className: "text-2xs text-text-tertiary ml-auto pl-4 font-mono",
						children: n.shortcut
					}),
					n.checked && /* @__PURE__ */ f(m, { className: "text-accent ml-auto h-3.5 w-3.5 shrink-0" })
				]
			}, `item-${r}`);
			if (n.href === void 0) return o;
			let s = {
				...o.props,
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
				onAuxClick: n.disabled ? (e) => e.preventDefault() : void 0,
				ref: (e) => {
					F.current[i.index] = e;
				}
			};
			return delete s.key, /* @__PURE__ */ f(c, { children: b ? b(s, n) : /* @__PURE__ */ f("a", { ...s }) }, `item-${r}`);
		})
	}) : null;
	return /* @__PURE__ */ p(ae, { children: [/* @__PURE__ */ f("div", {
		ref: j,
		onClick: q,
		onKeyDown: xe,
		...B ? {} : {
			...X,
			id: H,
			role: "button",
			tabIndex: 0
		},
		children: B ? l(B, {
			...X,
			id: H
		}) : w
	}), $ && oe(D ? /* @__PURE__ */ p("div", {
		ref: P,
		onMouseDown: (e) => {
			N.current?.contains(e.target) || e.preventDefault();
		},
		className: e("ui-dropdown-popup ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-max rounded-md border py-1 shadow-lg focus:outline-none", S),
		style: {
			...C,
			minWidth: O
		},
		children: [/* @__PURE__ */ f("div", {
			id: z,
			className: "border-border border-b px-4 py-2",
			children: y
		}), l($, {
			className: "focus:outline-none",
			style: void 0
		})]
	}) : $, ge ?? document.body)] });
}
//#endregion
export { h as DropdownMenu };
