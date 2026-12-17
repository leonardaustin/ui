import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { mergeRefs as n } from "../../lib/mergeRefs.js";
import { usePortalContainer as r } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as i } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as ee } from "../../hooks/useDismiss.js";
import { useSettings as te } from "../../hooks/useSettings.js";
import { darkThemes as a, fontOptions as o, lightThemes as s, themeItems as c } from "../../config/theme.js";
import { usesThemeAccent as l } from "../../providers/accentColors.js";
import { useToast as u } from "../ui/Toast.js";
import { StudioAccentControls as d } from "./StudioAccentControls.js";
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
import { Monitor as D, Moon as O, Palette as k, Sun as A } from "lucide-react";
import { createPortal as j } from "react-dom";
//#region src/components/app-shell/ThemeMenu.tsx
var M = [
	{
		value: "dark",
		label: "Dark",
		Icon: O
	},
	{
		value: "light",
		label: "Light",
		Icon: A
	},
	{
		value: "system",
		label: "System",
		Icon: D
	}
];
function N({ className: D, respondToOpenEvent: O = !0, onClick: A, ref: N, ...P }) {
	t("ThemeMenu", D);
	let [F, I] = C(!1), L = r(), [R, z] = C(!1), B = S(null), V = x(() => n(B, N), [N]), H = S(null), U = te(), W = ne(), { toast: G } = u(), K = y(() => {
		I(!1), z(!1);
	}, []);
	ee(F, K, [H], [B], { outsideClick: !R }), i(F, B, H, {
		side: "bottom",
		align: "end",
		gap: 6,
		onAnchorHidden: R ? void 0 : K
	});
	function q() {
		if (F) {
			K();
			return;
		}
		I(!0);
	}
	b(() => {
		if (!O) return;
		let e = () => {
			I(!0), z(!0);
		};
		return document.addEventListener(v, e), () => document.removeEventListener(v, e);
	}, [O]);
	let { colorMode: J, setColorMode: Y, preferredDarkTheme: X, preferredLightTheme: Z, fixedAccent: re, fontSize: ie, setFontSize: ae, uiFont: oe, setUiFont: se, headingFont: ce, setHeadingFont: le, proseFont: ue, setProseFont: de, codeFont: fe, setCodeFont: pe, borderRadius: me, setBorderRadius: he, borderWidth: ge, setBorderWidth: _e, tracking: ve, setTracking: ye, lineHeight: be, setLineHeight: xe, density: Se, setDensity: Ce, reducedMotion: we, setReducedMotion: Te, saveThemeCustomization: Ee, resetThemeCustomization: De, hasThemeOverrides: Oe, isCustomized: Q, resolvedTheme: $ } = U;
	return /* @__PURE__ */ E(w, { children: [/* @__PURE__ */ T("button", {
		type: "button",
		...P,
		ref: V,
		onClick: (e) => {
			A?.(e), !e.defaultPrevented && q();
		},
		"aria-label": "Theme settings",
		"aria-haspopup": "dialog",
		"aria-expanded": F,
		title: "Theme",
		className: e("flex h-7 w-7 cursor-pointer items-center justify-center rounded transition-colors duration-[100ms]", F ? "text-accent-fg bg-accent-muted" : "text-text-tertiary hover:text-text-primary hover:bg-bg-hover", D),
		children: /* @__PURE__ */ T(k, { className: "h-4 w-4" })
	}), F && j(/* @__PURE__ */ T("div", {
		ref: H,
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
					children: M.map(({ value: t, label: n, Icon: r }) => /* @__PURE__ */ E("button", {
						type: "button",
						onClick: () => Y(t),
						className: e("font-navigation flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2 py-1 text-xs transition-colors duration-[100ms]", J === t ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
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
					children: a.map((e) => /* @__PURE__ */ T(g, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: X === e.value,
						onClick: () => W(e.value)
					}, e.value))
				})] }),
				/* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Light themes"
				}), /* @__PURE__ */ T("div", {
					className: "grid grid-cols-2 gap-2",
					children: s.map((e) => /* @__PURE__ */ T(g, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: Z === e.value,
						onClick: () => W(e.value)
					}, e.value))
				})] }),
				!re && !l($) && /* @__PURE__ */ E("div", { children: [/* @__PURE__ */ T(p, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Accent"
				}), /* @__PURE__ */ T("div", {
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ T(d, {})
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
							options: o,
							value: oe,
							onValueChange: (e) => se(e)
						}),
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "Headings",
							options: o,
							value: ce,
							onValueChange: (e) => le(e)
						}),
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "Prose",
							options: o,
							value: ue,
							onValueChange: (e) => de(e)
						}),
						/* @__PURE__ */ T(m, {
							kind: "field",
							name: "",
							label: "Code",
							options: o,
							value: fe,
							onValueChange: (e) => pe(e)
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
							value: ie,
							onValueChange: ae,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Corner radius",
							min: 0,
							max: 16,
							value: me,
							onValueChange: he,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Border width",
							min: 1,
							max: 3,
							value: ge,
							onValueChange: _e,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Letter spacing",
							min: 0,
							max: .3,
							step: .01,
							value: ve,
							onValueChange: ye,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Line height",
							min: 1.2,
							max: 2,
							step: .05,
							value: be,
							onValueChange: xe,
							showValue: !0
						}),
						/* @__PURE__ */ T(h, {
							label: "Density",
							min: .18,
							max: .32,
							step: .01,
							value: Se,
							onValueChange: Ce,
							showValue: !0
						})
					]
				}),
				/* @__PURE__ */ T(_, {
					label: "Reduced motion",
					checked: we,
					onCheckedChange: Te
				}),
				/* @__PURE__ */ E("div", {
					className: "border-border flex items-center gap-2 border-t pt-3",
					children: [/* @__PURE__ */ T(f, {
						variant: "primary",
						size: "sm",
						disabled: !Q,
						onClick: () => {
							Ee(), G({
								tone: "success",
								message: `Saved customization for ${c.find((e) => e.value === $)?.label ?? $}`
							});
						},
						children: "Save for theme"
					}), /* @__PURE__ */ T(f, {
						variant: "secondary",
						size: "sm",
						disabled: !Oe && !Q,
						onClick: () => {
							De(), G({
								tone: "info",
								message: "Reset to theme defaults"
							});
						},
						children: "Reset"
					})]
				})
			]
		})
	}), L ?? document.body)] });
}
//#endregion
export { N as ThemeMenu };
