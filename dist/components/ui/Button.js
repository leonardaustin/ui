import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { DialogBodyContext as i, PrimaryActions as ee, useActionGroup as a } from "./ActionGroup.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { useBelowBreakpoint as s } from "../../hooks/useBelowBreakpoint.js";
import { checkBackLink as te, checkTone as ne } from "../../lib/actions.js";
import { useDangerAction as re } from "../../lib/useDangerAction.js";
import { buttonBaseStyles as c, sizeStyles as l, variantStyles as u } from "./buttonStyles.js";
import { DisabledReason as d } from "./DisabledReason.js";
import { Tooltip as f } from "./Tooltip.js";
import { useContext as p, useEffect as ie, useId as m } from "react";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
import { Loader2 as ae } from "lucide-react";
//#region src/components/ui/Button.tsx
var oe = {
	xs: "h-6 w-6",
	sm: "h-7 w-7",
	md: "h-8 w-8",
	lg: "h-9 w-9"
}, v = {
	xs: "text-2xs gap-1",
	sm: "text-xs gap-1.5",
	md: "text-xs gap-2",
	lg: "text-sm gap-2"
}, se = {
	xs: "h-3 w-3",
	sm: "h-3.5 w-3.5",
	md: "h-3.5 w-3.5",
	lg: "h-4 w-4"
}, ce = {
	sm: "hidden sm:inline",
	md: "hidden md:inline",
	lg: "hidden lg:inline"
}, y = {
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
function b(e) {
	n("Button", e.className);
	let r = a();
	return t(!!(e.variant || r), "Button:variant", "[ui/Button] Choose a variant (D11). See RULEBOOK.md#d11."), t(typeof e.children == "string" && !!e.children.trim(), "Button:children", "[ui/Button] Supply a text label (D10). See RULEBOOK.md#d10."), /* @__PURE__ */ g(x, { ...e });
}
function x({ busy: n, variant: b, size: x = "sm", loading: C, busyLabel: w, pressed: T, icon: E, hideLabel: D, multiline: O, className: le, children: k, disabled: ue, disabledReason: A, renderLink: j, tone: M, confirm: N, undo: P, ...F }) {
	let I = C && w && k ? w : k;
	te(F.href, F["aria-label"] ?? I);
	let L = m(), R = m(), z = a(), B = p(ee), V = b ?? (M === "danger" ? "danger" : z ?? "secondary");
	ie(() => {
		if (!(!B || V !== "primary")) return B.add(L), t(B.size <= 1, "Button:primary", "[ui/Button] Use only one primary action per group (D12). See RULEBOOK.md#d12."), () => {
			B.delete(L);
		};
	}, [
		B,
		V,
		L
	]), t(!p(i) || !!B, "Dialog:button", "[ui/Dialog] Move body buttons to actions (D1). See RULEBOOK.md#d1."), t(!j || F.href !== void 0, "Button:renderLink", "[ui/Button] Supply href with renderLink (N5). See RULEBOOK.md#n5.");
	let H = re("Button"), U = F.href === void 0 ? F.type ?? "button" : "button", W = !ne("Button", {
		tone: M,
		confirm: N,
		undo: P
	}, F.href !== void 0 || j ? "link" : U === "submit" ? "submit" : void 0) || !A && (ue || C && !n), G = W || n || !!A;
	function K(e) {
		return !G && M !== "danger" ? e : (t) => {
			if (G) return (A || C) && t.stopPropagation(), t.preventDefault();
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
				})), !i && n instanceof HTMLButtonElement && (U === "submit" && n.form?.requestSubmit(n), U === "reset" && n.form?.reset()), i;
			};
			if (N) {
				t.preventDefault(), t.stopPropagation();
				let e = F.href === void 0 ? void 0 : S(F, j);
				H.activate({
					tone: M,
					confirm: N
				}, r, e);
			} else P && H.activate({
				tone: M,
				undo: P
			}, r, void 0, typeof I == "string" ? I : F["aria-label"]);
		};
	}
	let q = r(), J = V === "icon", Y = V === "link", X = T ?? (F["aria-pressed"] === !0 || F["aria-pressed"] === "true"), Z = D === !0 ? "sm" : D === !1 ? void 0 : D, de = s(Z), Q = {
		"data-control-size": q,
		"data-variant": V,
		"data-size": x,
		"data-pressed": T !== void 0 || F["aria-pressed"] !== void 0 ? String(X) : void 0,
		"data-hide-label": Z && !J ? "" : void 0,
		"data-multiline": O && !J && !Y ? "" : void 0,
		className: e((!Y || q === "comfortable") && "ui-sized-control", c, O && !J && !Y && "ui-button-multiline", u[V], X && (V === "secondary" || V === "ghost" || J) && "text-text-primary", J ? oe[x] : Y ? v[x] : l[x], Z && !J && !Y && y[Z]?.[x], le),
		"aria-labelledby": F["aria-labelledby"] ?? (Z && I && !F["aria-label"] ? L : void 0),
		"aria-disabled": n || !!A || F["aria-disabled"],
		"aria-describedby": [F["aria-describedby"], A && R].filter(Boolean).join(" ") || void 0,
		"data-disabled-reason": A ? "" : void 0,
		"aria-pressed": T ?? F["aria-pressed"],
		children: /* @__PURE__ */ _(h, { children: [
			C && /* @__PURE__ */ g(ae, { className: "h-3.5 w-3.5 animate-spin" }),
			E && !C && /* @__PURE__ */ g(E, { className: se[x] }),
			I && (J && E ? /* @__PURE__ */ g("span", {
				id: L,
				className: "sr-only",
				children: I
			}) : Z ? /* @__PURE__ */ g("span", {
				id: L,
				className: ce[Z],
				children: I
			}) : I),
			A && /* @__PURE__ */ g(d, {
				id: R,
				reason: A
			})
		] })
	}, $;
	if (N && F.href !== void 0) {
		let e = { ...F };
		delete e.href, delete e.target, delete e.rel, delete e.download;
		let t = e, n = K(t.onClick);
		$ = /* @__PURE__ */ g("button", {
			...t,
			...Q,
			type: "button",
			disabled: W,
			onClick: n,
			onAuxClick: (e) => {
				t.onAuxClick?.(e), e.button === 1 && !e.defaultPrevented && n?.(e);
			}
		});
	} else if (F.href !== void 0) {
		let e = {
			...F,
			...Q,
			onClick: K(F.onClick)
		};
		$ = G || C ? /* @__PURE__ */ g(o, {
			...e,
			...A && {
				role: "link",
				tabIndex: 0
			},
			href: void 0,
			"aria-disabled": !0
		}) : /* @__PURE__ */ g(o, {
			...e,
			renderLink: j
		});
	} else $ = /* @__PURE__ */ g("button", {
		...F,
		...Q,
		type: U,
		onClick: K(F.onClick),
		disabled: W
	});
	return /* @__PURE__ */ _(h, { children: [(Z || J && E) && typeof I == "string" ? /* @__PURE__ */ g(f, {
		content: !A && (J || de) ? I : "",
		children: $
	}) : $, H.dialog] });
}
function S({ href: e, target: t, rel: n, download: r }, i) {
	return {
		href: e,
		target: t,
		rel: n,
		download: r,
		renderLink: i
	};
}
//#endregion
export { b as Button, x as ButtonBase };
