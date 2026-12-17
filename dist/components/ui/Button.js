import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { DialogBodyContext as r, PrimaryActions as i, useActionGroup as a } from "./ActionGroup.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { checkTone as s } from "../../lib/actions.js";
import { useDangerAction as ee } from "../../lib/useDangerAction.js";
import { useControlSize as c } from "../../providers/ControlSizeContext.js";
import { buttonBaseStyles as te, sizeStyles as ne, variantStyles as l } from "./buttonStyles.js";
import { Tooltip as u } from "./Tooltip.js";
import { useContext as d, useEffect as re, useId as ie, useSyncExternalStore as f } from "react";
import { Fragment as p, jsx as m, jsxs as h } from "react/jsx-runtime";
import { Loader2 as g } from "lucide-react";
//#region src/components/ui/Button.tsx
var _ = {
	xs: "h-6 w-6",
	sm: "h-7 w-7",
	md: "h-8 w-8",
	lg: "h-9 w-9"
}, v = {
	xs: "text-2xs gap-1",
	sm: "text-xs gap-1.5",
	md: "text-xs gap-2",
	lg: "text-sm gap-2"
}, y = {
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-3.5 w-3.5",
	lg: "h-4 w-4"
}, b = {
	sm: "hidden sm:inline",
	md: "hidden md:inline",
	lg: "hidden lg:inline"
}, x = {
	sm: {
		xs: "px-1 sm:px-2",
		sm: "px-1.5 sm:px-2.5",
		md: "px-2 sm:px-3",
		lg: "px-2.5 sm:px-4"
	},
	md: {
		xs: "px-1 md:px-2",
		sm: "px-1.5 md:px-2.5",
		md: "px-2 md:px-3",
		lg: "px-2.5 md:px-4"
	},
	lg: {
		xs: "px-1 lg:px-2",
		sm: "px-1.5 lg:px-2.5",
		md: "px-2 lg:px-3",
		lg: "px-2.5 lg:px-4"
	}
};
function S(e) {
	n("Button", e.className);
	let r = a();
	return t(!!(e.variant || r), "Button:variant", "[ui/Button] Choose a variant (D11). See RULEBOOK.md#d11."), t(typeof e.children == "string" && !!e.children.trim(), "Button:children", "[ui/Button] Supply a text label (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ m(C, { ...e });
}
function C({ busy: n, variant: f, size: S = "sm", loading: C, pressed: w, icon: T, hideLabel: E, multiline: D, className: k, children: A, disabled: j, renderLink: M, tone: N, confirm: P, undo: F, ...I }) {
	let L = ie(), R = a(), z = d(i), B = f ?? (N === "danger" ? "danger" : R ?? "secondary");
	re(() => {
		if (!(!z || B !== "primary")) return z.add(L), t(z.size <= 1, "Button:primary", "[ui/Button] Use only one primary action per group (D12). See RULEBOOK.md#d12."), () => {
			z.delete(L);
		};
	}, [
		z,
		B,
		L
	]), t(!d(r) || !!z, "Dialog:button", "[ui/Dialog] Move body buttons to actions (D1). See RULEBOOK.md#d1."), t(!M || I.href !== void 0, "Button:renderLink", "[ui/Button] Supply href with renderLink (N5). See RULEBOOK.md#n5.");
	let V = ee("Button"), H = I.href === void 0 ? I.type ?? "button" : "button", U = s("Button", {
		tone: N,
		confirm: P,
		undo: F
	}, I.href !== void 0 || M ? "link" : H === "submit" ? "submit" : void 0), W = !U || j || C && !n, G = W || n;
	function K(e) {
		return !G && N !== "danger" ? e : (t) => {
			if (G) return t.preventDefault();
			let n = t.currentTarget, r = (r) => {
				if (!r) return e?.(t);
				let i = !1;
				return e?.(Object.create(t, {
					currentTarget: { value: n },
					defaultPrevented: { get: () => i },
					isDefaultPrevented: { value: () => i },
					preventDefault: { value: () => {
						i = !0;
					} }
				})), !i && n instanceof HTMLButtonElement && (H === "submit" && n.form?.requestSubmit(n), H === "reset" && n.form?.reset()), i;
			};
			if (P) {
				t.preventDefault(), t.stopPropagation();
				let e = I.href === void 0 ? void 0 : ae(I, M);
				V.activate({
					tone: N,
					confirm: P
				}, r, e);
			} else F && V.activate({
				tone: N,
				undo: F
			}, r, void 0, typeof A == "string" ? A : I["aria-label"]);
		};
	}
	let q = c(), J = B === "icon", Y = B === "link", X = w ?? (I["aria-pressed"] === !0 || I["aria-pressed"] === "true"), Z = E === !0 ? "sm" : E === !1 ? void 0 : E, oe = O(Z), Q = {
		"data-control-size": q,
		"data-variant": B,
		"data-size": S,
		"data-pressed": w !== void 0 || I["aria-pressed"] !== void 0 ? String(X) : void 0,
		"data-hide-label": Z && !J ? "" : void 0,
		"data-multiline": D && !J && !Y ? "" : void 0,
		className: e((!Y || q === "comfortable") && "ui-sized-control", te, D && !J && !Y && "ui-button-multiline", l[B], X && (B === "secondary" || B === "ghost" || J) && "text-text-primary", J ? _[S] : Y ? v[S] : ne[S], Z && !J && !Y && x[Z]?.[S], k),
		"aria-labelledby": I["aria-labelledby"] ?? (Z && A && !I["aria-label"] ? L : void 0),
		"aria-disabled": n || I["aria-disabled"],
		"aria-pressed": w ?? I["aria-pressed"],
		children: /* @__PURE__ */ h(p, { children: [
			C && /* @__PURE__ */ m(g, { className: "h-3.5 w-3.5 animate-spin" }),
			T && !C && /* @__PURE__ */ m(T, { className: y[S] }),
			A && (J && T ? /* @__PURE__ */ m("span", {
				id: L,
				className: "sr-only",
				children: A
			}) : Z ? /* @__PURE__ */ m("span", {
				id: L,
				className: b[Z],
				children: A
			}) : A)
		] })
	}, $;
	if (P && I.href !== void 0) {
		let e = { ...I };
		delete e.href, delete e.target, delete e.rel, delete e.download;
		let t = e, n = K(t.onClick);
		$ = /* @__PURE__ */ m("button", {
			...t,
			...Q,
			type: "button",
			disabled: W,
			onClick: n,
			onAuxClick: (e) => {
				t.onAuxClick?.(e), e.button === 1 && !e.defaultPrevented && n?.(e);
			}
		});
	} else if (I.href !== void 0) {
		let e = {
			...I,
			...Q,
			onClick: K(I.onClick)
		};
		$ = !U || j || C || n ? /* @__PURE__ */ m(o, {
			...e,
			href: void 0,
			"aria-disabled": !0
		}) : /* @__PURE__ */ m(o, {
			...e,
			renderLink: M
		});
	} else $ = /* @__PURE__ */ m("button", {
		...I,
		...Q,
		type: H,
		onClick: K(I.onClick),
		disabled: W
	});
	return /* @__PURE__ */ h(p, { children: [(Z || J && T) && typeof A == "string" ? /* @__PURE__ */ m(u, {
		content: J || oe ? A : "",
		children: $
	}) : $, V.dialog] });
}
function ae({ href: e, target: t, rel: n, download: r }, i) {
	return {
		href: e,
		target: t,
		rel: n,
		download: r,
		renderLink: i
	};
}
function w(e) {
	let t, n = () => t ??= window.matchMedia(`(width < ${e}rem)`);
	return {
		subscribe(e) {
			return n().addEventListener("change", e), () => n().removeEventListener("change", e);
		},
		matches: () => n().matches
	};
}
var T = {
	sm: w(40),
	md: w(48),
	lg: w(64)
}, E = () => !1, D = {
	subscribe: () => () => {},
	matches: E
};
function O(e) {
	let t = e ? T[e] : D;
	return f(t.subscribe, t.matches, E);
}
//#endregion
export { S as Button, C as ButtonBase };
