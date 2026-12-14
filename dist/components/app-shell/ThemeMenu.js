import { cn as e } from "../../lib/cn.js";
import { mergeRefs as t } from "../../lib/mergeRefs.js";
import { usePortalContainer as n } from "../../hooks/usePortalContainer.js";
import { accentItems as r, darkThemes as i, fontOptions as a, lightThemes as ee, themeItems as te } from "../../config/theme.js";
import { useAnchoredPopup as ne } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as o } from "../../hooks/useDismiss.js";
import { useSettings as s } from "../../hooks/useSettings.js";
import { usesThemeAccent as c } from "../../providers/accentColors.js";
import { useToast as l } from "../ui/Toast.js";
import { useApplyTheme as u } from "../../hooks/useApplyTheme.js";
import { Button as d } from "../ui/Button.js";
import { SectionHeader as f } from "../ui/SectionHeader.js";
import { SelectDropdown as p } from "../ui/SelectDropdown.js";
import { Slider as m } from "../ui/Slider.js";
import { ThemePreview as h } from "../ui/ThemePreview.js";
import { Toggle as g } from "../ui/Toggle.js";
import { THEME_MENU_EVENT as _ } from "./themeMenuEvents.js";
import { useCallback as v, useEffect as y, useMemo as b, useRef as x, useState as S } from "react";
import { Fragment as C, jsx as w, jsxs as T } from "react/jsx-runtime";
import { Monitor as E, Moon as D, Palette as re, Sun as O } from "lucide-react";
import { createPortal as k } from "react-dom";
//#region src/components/app-shell/ThemeMenu.tsx
var A = [
	{
		value: "dark",
		label: "Dark",
		Icon: D
	},
	{
		value: "light",
		label: "Light",
		Icon: O
	},
	{
		value: "system",
		label: "System",
		Icon: E
	}
];
function j({ className: E, respondToOpenEvent: D = !0, onClick: O, ref: j, ...M }) {
	let [N, P] = S(!1), F = n(), [I, L] = S(!1), R = x(null), z = b(() => t(R, j), [j]), B = x(null), V = s(), H = u(), { toast: U } = l(), W = v(() => {
		P(!1), L(!1);
	}, []);
	o(N, W, [B], [R], { outsideClick: !I }), ne(N, R, B, {
		side: "bottom",
		align: "end",
		gap: 6,
		onAnchorHidden: I ? void 0 : W
	});
	function G() {
		if (N) {
			W();
			return;
		}
		P(!0);
	}
	y(() => {
		if (!D) return;
		let e = () => {
			P(!0), L(!0);
		};
		return document.addEventListener(_, e), () => document.removeEventListener(_, e);
	}, [D]);
	let { colorMode: K, setColorMode: q, preferredDarkTheme: J, preferredLightTheme: Y, accentColor: X, setAccentColor: ie, fontSize: ae, setFontSize: oe, uiFont: se, setUiFont: ce, headingFont: le, setHeadingFont: ue, proseFont: de, setProseFont: fe, codeFont: pe, setCodeFont: me, borderRadius: he, setBorderRadius: ge, borderWidth: _e, setBorderWidth: ve, tracking: ye, setTracking: be, lineHeight: xe, setLineHeight: Se, density: Z, setDensity: Ce, reducedMotion: we, setReducedMotion: Te, saveThemeCustomization: Ee, resetThemeCustomization: De, hasThemeOverrides: Oe, isCustomized: Q, resolvedTheme: $ } = V, ke = c($);
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("button", {
		type: "button",
		...M,
		ref: z,
		onClick: (e) => {
			O?.(e), !e.defaultPrevented && G();
		},
		"aria-label": "Theme settings",
		"aria-haspopup": "dialog",
		"aria-expanded": N,
		title: "Theme",
		className: e("flex h-7 w-7 cursor-pointer items-center justify-center rounded transition-colors duration-[100ms]", N ? "text-accent-fg bg-accent-muted" : "text-text-tertiary hover:text-text-primary hover:bg-bg-hover", E),
		children: /* @__PURE__ */ w(re, { className: "h-4 w-4" })
	}), N && k(/* @__PURE__ */ w("div", {
		ref: B,
		role: "dialog",
		"aria-label": "Theme settings",
		className: "ui-theme-menu ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] flex w-80 flex-col overflow-y-auto rounded-md border p-3 shadow-lg",
		style: { maxHeight: "80vh" },
		children: /* @__PURE__ */ T("div", {
			className: "space-y-4",
			children: [
				/* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Mode"
				}), /* @__PURE__ */ w("div", {
					className: "bg-bg-secondary border-border flex gap-1 rounded-md border p-1.5",
					children: A.map(({ value: t, label: n, Icon: r }) => /* @__PURE__ */ T("button", {
						type: "button",
						onClick: () => q(t),
						className: e("font-navigation flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2 py-1 text-xs transition-colors duration-[100ms]", K === t ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
						children: [/* @__PURE__ */ w(r, { className: "h-3.5 w-3.5" }), n]
					}, t))
				})] }),
				/* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Dark themes"
				}), /* @__PURE__ */ w("div", {
					className: "grid grid-cols-2 gap-2",
					children: i.map((e) => /* @__PURE__ */ w(h, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: J === e.value,
						onClick: () => H(e.value)
					}, e.value))
				})] }),
				/* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Light themes"
				}), /* @__PURE__ */ w("div", {
					className: "grid grid-cols-2 gap-2",
					children: ee.map((e) => /* @__PURE__ */ w(h, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: Y === e.value,
						onClick: () => H(e.value)
					}, e.value))
				})] }),
				!ke && /* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Accent"
				}), /* @__PURE__ */ w("div", {
					className: "flex flex-wrap gap-1.5",
					children: r.map((t) => /* @__PURE__ */ w("button", {
						type: "button",
						onClick: () => ie(t.value),
						className: e("h-6 w-6 cursor-pointer rounded-full transition-transform duration-[100ms] hover:scale-110", X === t.value && "ring-offset-bg-tertiary scale-110 ring-2 ring-offset-1"),
						style: {
							backgroundColor: t.color,
							...X === t.value ? { "--utility-ring-color": t.color } : {}
						},
						title: t.value.charAt(0).toUpperCase() + t.value.slice(1),
						"aria-label": t.value
					}, t.value))
				})] }),
				/* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Fonts"
				}), /* @__PURE__ */ T("div", {
					className: "grid grid-cols-2 gap-2",
					children: [
						/* @__PURE__ */ w(p, {
							label: "UI / Body",
							size: "sm",
							options: a,
							value: se,
							onValueChange: (e) => ce(e)
						}),
						/* @__PURE__ */ w(p, {
							label: "Headings",
							size: "sm",
							options: a,
							value: le,
							onValueChange: (e) => ue(e)
						}),
						/* @__PURE__ */ w(p, {
							label: "Prose",
							size: "sm",
							options: a,
							value: de,
							onValueChange: (e) => fe(e)
						}),
						/* @__PURE__ */ w(p, {
							label: "Code",
							size: "sm",
							options: a,
							value: pe,
							onValueChange: (e) => me(e)
						})
					]
				})] }),
				/* @__PURE__ */ T("div", {
					className: "space-y-3",
					children: [
						/* @__PURE__ */ w(m, {
							label: "Font size",
							min: 11,
							max: 18,
							value: ae,
							onValueChange: oe,
							showValue: !0
						}),
						/* @__PURE__ */ w(m, {
							label: "Corner radius",
							min: 0,
							max: 16,
							value: he,
							onValueChange: ge,
							showValue: !0
						}),
						/* @__PURE__ */ w(m, {
							label: "Border width",
							min: 1,
							max: 3,
							value: _e,
							onValueChange: ve,
							showValue: !0
						}),
						/* @__PURE__ */ w(m, {
							label: "Letter spacing",
							min: 0,
							max: .3,
							step: .01,
							value: ye,
							onValueChange: be,
							showValue: !0
						}),
						/* @__PURE__ */ w(m, {
							label: "Line height",
							min: 1.2,
							max: 2,
							step: .05,
							value: xe,
							onValueChange: Se,
							showValue: !0
						}),
						/* @__PURE__ */ w(m, {
							label: "Density",
							min: .18,
							max: .32,
							step: .01,
							value: Z,
							onValueChange: Ce,
							showValue: !0
						})
					]
				}),
				/* @__PURE__ */ w(g, {
					label: "Reduced motion",
					checked: we,
					onCheckedChange: Te
				}),
				/* @__PURE__ */ T("div", {
					className: "border-border flex items-center gap-2 border-t pt-3",
					children: [/* @__PURE__ */ w(d, {
						variant: "primary",
						size: "sm",
						disabled: !Q,
						onClick: () => {
							Ee(), U("success", `Saved customization for ${te.find((e) => e.value === $)?.label ?? $}`);
						},
						children: "Save for theme"
					}), /* @__PURE__ */ w(d, {
						variant: "secondary",
						size: "sm",
						disabled: !Oe && !Q,
						onClick: () => {
							De(), U("info", "Reset to theme defaults");
						},
						children: "Reset"
					})]
				})
			]
		})
	}), F ?? document.body)] });
}
//#endregion
export { j as ThemeMenu };
