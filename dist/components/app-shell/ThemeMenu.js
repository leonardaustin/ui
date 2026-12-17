import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { mergeRefs as n } from "../../lib/mergeRefs.js";
import { usePortalContainer as r } from "../../hooks/usePortalContainer.js";
import { accentItems as ee, darkThemes as te, fontOptions as i, lightThemes as a, themeItems as o } from "../../config/theme.js";
import { useAnchoredPopup as s } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as c } from "../../hooks/useDismiss.js";
import { useSettings as l } from "../../hooks/useSettings.js";
import { usesThemeAccent as u } from "../../providers/accentColors.js";
import { useToast as d } from "../ui/Toast.js";
import { useApplyTheme as ne } from "../../hooks/useApplyTheme.js";
import { InternalButton as f } from "../ui/InternalButton.js";
import { SectionHeader as p } from "../ui/SectionHeader.js";
import m from "../ui/SelectListbox.js";
import { Slider as h } from "../ui/Slider.js";
import { ThemePreview as g } from "../ui/ThemePreview.js";
import { Toggle as _ } from "../ui/Toggle.js";
import { THEME_MENU_EVENT as v } from "./themeMenuEvents.js";
import { useCallback as y, useEffect as b, useMemo as x, useRef as S, useState as C } from "react";
import { Fragment as w, jsx as T, jsxs as E } from "react/jsx-runtime";
import { Monitor as D, Moon as O, Palette as re, Sun as k } from "lucide-react";
import { createPortal as A } from "react-dom";
//#region src/components/app-shell/ThemeMenu.tsx
var j = [
	{
		value: "dark",
		label: "Dark",
		Icon: O
	},
	{
		value: "light",
		label: "Light",
		Icon: k
	},
	{
		value: "system",
		label: "System",
		Icon: D
	}
];
function M({ className: D, respondToOpenEvent: O = !0, onClick: k, ref: M, ...N }) {
	t("ThemeMenu", D);
	let [P, F] = C(!1), I = r(), [L, R] = C(!1), z = S(null), B = x(() => n(z, M), [M]), V = S(null), H = l(), U = ne(), { toast: W } = d(), G = y(() => {
		F(!1), R(!1);
	}, []);
	c(P, G, [V], [z], { outsideClick: !L }), s(P, z, V, {
		side: "bottom",
		align: "end",
		gap: 6,
		onAnchorHidden: L ? void 0 : G
	});
	function K() {
		if (P) {
			G();
			return;
		}
		F(!0);
	}
	b(() => {
		if (!O) return;
		let e = () => {
			F(!0), R(!0);
		};
		return document.addEventListener(v, e), () => document.removeEventListener(v, e);
	}, [O]);
	let { colorMode: q, setColorMode: J, preferredDarkTheme: Y, preferredLightTheme: X, accentColor: Z, setAccentColor: ie, fontSize: ae, setFontSize: oe, uiFont: se, setUiFont: ce, headingFont: le, setHeadingFont: ue, proseFont: de, setProseFont: fe, codeFont: pe, setCodeFont: me, borderRadius: he, setBorderRadius: ge, borderWidth: _e, setBorderWidth: ve, tracking: ye, setTracking: be, lineHeight: xe, setLineHeight: Se, density: Ce, setDensity: we, reducedMotion: Te, setReducedMotion: Ee, saveThemeCustomization: De, resetThemeCustomization: Oe, hasThemeOverrides: ke, isCustomized: Q, resolvedTheme: $ } = H, Ae = u($);
	return /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T("button", {
		type: "button",
		...N,
		ref: B,
		onClick: (e) => {
			k?.(e), !e.defaultPrevented && K();
		},
		"aria-label": "Theme settings",
		"aria-haspopup": "dialog",
		"aria-expanded": P,
		title: "Theme",
		className: e("flex h-7 w-7 cursor-pointer items-center justify-center rounded transition-colors duration-[100ms]", P ? "text-accent-fg bg-accent-muted" : "text-text-tertiary hover:text-text-primary hover:bg-bg-hover", D),
		children: /* @__PURE__ */ T(re, { className: "h-4 w-4" })
	}), P && A(/* @__PURE__ */ T("div", {
		ref: V,
		role: "dialog",
		"aria-label": "Theme settings",
		className: "ui-theme-menu ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] flex w-80 flex-col overflow-y-auto rounded-md border p-3 shadow-lg",
		style: { maxHeight: "80vh" },
		children: /* @__PURE__ */ E("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Mode"
				}), /* @__PURE__ */ T("div", {
					className: "bg-bg-secondary border-border flex gap-1 rounded-md border p-1.5",
					children: j.map(({ value: t, label: n, Icon: r }) => /* @__PURE__ */ E("button", {
						type: "button",
						onClick: () => J(t),
						className: e("font-navigation flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2 py-1 text-xs transition-colors duration-[100ms]", q === t ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
						children: [/* @__PURE__ */ T(r, { className: "h-3.5 w-3.5" }), n]
					}, t))
				})] }),
				/* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Dark themes"
				}), /* @__PURE__ */ T("div", {
					className: "grid grid-cols-2 gap-2",
					children: te.map((e) => /* @__PURE__ */ T(g, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: Y === e.value,
						onClick: () => U(e.value)
					}, e.value))
				})] }),
				/* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Light themes"
				}), /* @__PURE__ */ T("div", {
					className: "grid grid-cols-2 gap-2",
					children: a.map((e) => /* @__PURE__ */ T(g, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: X === e.value,
						onClick: () => U(e.value)
					}, e.value))
				})] }),
				!Ae && /* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Accent"
				}), /* @__PURE__ */ T("div", {
					className: "flex flex-wrap gap-1.5",
					children: ee.map((t) => /* @__PURE__ */ T("button", {
						type: "button",
						onClick: () => ie(t.value),
						className: e("h-6 w-6 cursor-pointer rounded-full transition-transform duration-[100ms] hover:scale-110", Z === t.value && "ring-offset-bg-tertiary scale-110 ring-2 ring-offset-1"),
						style: {
							backgroundColor: t.color,
							...Z === t.value ? { "--utility-ring-color": t.color } : {}
						},
						title: t.value.charAt(0).toUpperCase() + t.value.slice(1),
						"aria-label": t.value
					}, t.value))
				})] }),
				/* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Fonts"
				}), /* @__PURE__ */ E("div", {
					className: "grid grid-cols-2 gap-2",
					children: [
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "UI / Body",
							options: i,
							value: se,
							onValueChange: (e) => ce(e)
						}),
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "Headings",
							options: i,
							value: le,
							onValueChange: (e) => ue(e)
						}),
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "Prose",
							options: i,
							value: de,
							onValueChange: (e) => fe(e)
						}),
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "Code",
							options: i,
							value: pe,
							onValueChange: (e) => me(e)
						})
					]
				})] }),
				/* @__PURE__ */ E("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ T(h, {
							label: "Font size",
							min: 11,
							max: 18,
							value: ae,
							onValueChange: oe,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Corner radius",
							min: 0,
							max: 16,
							value: he,
							onValueChange: ge,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Border width",
							min: 1,
							max: 3,
							value: _e,
							onValueChange: ve,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Letter spacing",
							min: 0,
							max: .3,
							step: .01,
							value: ye,
							onValueChange: be,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Line height",
							min: 1.2,
							max: 2,
							step: .05,
							value: xe,
							onValueChange: Se,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Density",
							min: .18,
							max: .32,
							step: .01,
							value: Ce,
							onValueChange: we,
							showValue: !0
						})
					]
				}),
				/* @__PURE__ */ T(_, {
					label: "Reduced motion",
					checked: Te,
					onCheckedChange: Ee
				}),
				/* @__PURE__ */ E("div", {
					className: "border-border flex items-center gap-2 border-t pt-3",
					children: [/* @__PURE__ */ T(f, {
						variant: "primary",
						size: "sm",
						disabled: !Q,
						onClick: () => {
							De(), W({
								tone: "success",
								message: `Saved customization for ${o.find((e) => e.value === $)?.label ?? $}`
							});
						},
						children: "Save for theme"
					}), /* @__PURE__ */ T(f, {
						variant: "secondary",
						size: "sm",
						disabled: !ke && !Q,
						onClick: () => {
							Oe(), W({
								tone: "info",
								message: "Reset to theme defaults"
							});
						},
						children: "Reset"
					})]
				})
			]
		})
	}), I ?? document.body)] });
}
//#endregion
export { M as ThemeMenu };
