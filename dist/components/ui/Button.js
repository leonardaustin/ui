import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { DialogBodyContext as i, PrimaryActions as a, useActionGroup as o } from "./ActionGroup.js";
import { Anchor as s } from "../../providers/LinkProvider.js";
import { useBelowBreakpoint as c } from "../../hooks/useBelowBreakpoint.js";
import { checkBackLink as l, checkTone as u } from "../../lib/actions.js";
import { useDangerAction as d } from "../../lib/useDangerAction.js";
import { buttonBaseStyles as ee, sizeStyles as te, variantStyles as ne } from "./buttonStyles.js";
import { Tooltip as re } from "./Tooltip.js";
import { useContext as f, useEffect as ie, useId as p } from "react";
import { Fragment as m, jsx as h, jsxs as g } from "react/jsx-runtime";
import { Loader2 as _ } from "lucide-react";
//#region src/components/ui/Button.tsx
var v = {
	xs: "h-6 w-6",
	sm: "h-7 w-7",
	md: "h-8 w-8",
	lg: "h-9 w-9"
}, y = {
	xs: "text-2xs gap-1",
	sm: "text-xs gap-1.5",
	md: "text-xs gap-2",
	lg: "text-sm gap-2"
}, b = {
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-3.5 w-3.5",
	lg: "h-4 w-4"
}, x = {
	sm: "hidden sm:inline",
	md: "hidden md:inline",
	lg: "hidden lg:inline"
}, ae = {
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
	let r = o();
	return t(!!(e.variant || r), "Button:variant", "[ui/Button] Choose a variant (D11). See RULEBOOK.md#d11."), t(typeof e.children == "string" && !!e.children.trim(), "Button:children", "[ui/Button] Supply a text label (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ h(C, { ...e });
}
function C({ busy: n, variant: S, size: C = "sm", loading: w, pressed: T, icon: E, hideLabel: D, multiline: O, className: k, children: A, disabled: j, renderLink: M, tone: N, confirm: P, undo: F, ...I }) {
	l(I.href, I["aria-label"] ?? A);
	let L = p(), R = o(), z = f(a), B = S ?? (N === "danger" ? "danger" : R ?? "secondary");
	ie(() => {
		if (!(!z || B !== "primary")) return z.add(L), t(z.size <= 1, "Button:primary", "[ui/Button] Use only one primary action per group (D12). See RULEBOOK.md#d12."), () => {
			z.delete(L);
		};
	}, [
		z,
		B,
		L
	]), t(!f(i) || !!z, "Dialog:button", "[ui/Dialog] Move body buttons to actions (D1). See RULEBOOK.md#d1."), t(!M || I.href !== void 0, "Button:renderLink", "[ui/Button] Supply href with renderLink (N5). See RULEBOOK.md#n5.");
	let V = d("Button"), H = I.href === void 0 ? I.type ?? "button" : "button", U = u("Button", {
		tone: N,
		confirm: P,
		undo: F
	}, I.href !== void 0 || M ? "link" : H === "submit" ? "submit" : void 0), W = !U || j || w && !n, G = W || n;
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
				let e = I.href === void 0 ? void 0 : oe(I, M);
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
	let q = r(), J = B === "icon", Y = B === "link", X = T ?? (I["aria-pressed"] === !0 || I["aria-pressed"] === "true"), Z = D === !0 ? "sm" : D === !1 ? void 0 : D, se = c(Z), Q = {
		"data-control-size": q,
		"data-variant": B,
		"data-size": C,
		"data-pressed": T !== void 0 || I["aria-pressed"] !== void 0 ? String(X) : void 0,
		"data-hide-label": Z && !J ? "" : void 0,
		"data-multiline": O && !J && !Y ? "" : void 0,
		className: e((!Y || q === "comfortable") && "ui-sized-control", ee, O && !J && !Y && "ui-button-multiline", ne[B], X && (B === "secondary" || B === "ghost" || J) && "text-text-primary", J ? v[C] : Y ? y[C] : te[C], Z && !J && !Y && ae[Z]?.[C], k),
		"aria-labelledby": I["aria-labelledby"] ?? (Z && A && !I["aria-label"] ? L : void 0),
		"aria-disabled": n || I["aria-disabled"],
		"aria-pressed": T ?? I["aria-pressed"],
		children: /* @__PURE__ */ g(m, { children: [
			w && /* @__PURE__ */ h(_, { className: "h-3.5 w-3.5 animate-spin" }),
			E && !w && /* @__PURE__ */ h(E, { className: b[C] }),
			A && (J && E ? /* @__PURE__ */ h("span", {
				id: L,
				className: "sr-only",
				children: A
			}) : Z ? /* @__PURE__ */ h("span", {
				id: L,
				className: x[Z],
				children: A
			}) : A)
		] })
	}, $;
	if (P && I.href !== void 0) {
		let e = { ...I };
		delete e.href, delete e.target, delete e.rel, delete e.download;
		let t = e, n = K(t.onClick);
		$ = /* @__PURE__ */ h("button", {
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
		$ = !U || j || w || n ? /* @__PURE__ */ h(s, {
			...e,
			href: void 0,
			"aria-disabled": !0
		}) : /* @__PURE__ */ h(s, {
			...e,
			renderLink: M
		});
	} else $ = /* @__PURE__ */ h("button", {
		...I,
		...Q,
		type: H,
		onClick: K(I.onClick),
		disabled: W
	});
	return /* @__PURE__ */ g(m, { children: [(Z || J && E) && typeof A == "string" ? /* @__PURE__ */ h(re, {
		content: J || se ? A : "",
		children: $
	}) : $, V.dialog] });
}
function oe({ href: e, target: t, rel: n, download: r }, i) {
	return {
		href: e,
		target: t,
		rel: n,
		download: r,
		renderLink: i
	};
}
//#endregion
export { S as Button, C as ButtonBase };
