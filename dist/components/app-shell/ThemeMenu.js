import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { mergeRefs as n } from "../../lib/mergeRefs.js";
import { usePortalContainer as r } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as i } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as ee } from "../../hooks/useDismiss.js";
import { darkThemes as te, fontOptions as a, lightThemes as o, themeItems as s } from "../../config/theme.js";
import { useSettings as c } from "../../hooks/useSettings.js";
import { usesThemeAccent as l } from "../../providers/accentColors.js";
import { useToast as u } from "../ui/Toast.js";
import { StudioAccentControls as ne } from "./StudioAccentControls.js";
import { useApplyTheme as re } from "../../hooks/useApplyTheme.js";
import { InternalButton as d } from "../ui/InternalButton.js";
import { SectionHeader as f } from "../ui/SectionHeader.js";
import p from "../ui/SelectListbox.js";
import { Slider as m } from "../ui/Slider.js";
import { ThemePreview as h } from "../ui/ThemePreview.js";
import { Toggle as g } from "../ui/Toggle.js";
import { THEME_MENU_EVENT as _ } from "./themeMenuEvents.js";
import { useCallback as v, useEffect as y, useMemo as b, useRef as x, useState as S } from "react";
import { Fragment as C, jsx as w, jsxs as T } from "react/jsx-runtime";
import { Monitor as E, Moon as D, Palette as O, Sun as k } from "lucide-react";
import { createPortal as A } from "react-dom";
//#region src/components/app-shell/ThemeMenu.tsx
var j = [
	{
		value: "dark",
		label: "Dark",
		Icon: D
	},
	{
		value: "light",
		label: "Light",
		Icon: k
	},
	{
		value: "system",
		label: "System",
		Icon: E
	}
];
function M({ className: E, respondToOpenEvent: D = !0, onClick: k, ref: M, ...N }) {
	t("ThemeMenu", E);
	let [P, F] = S(!1), I = r(), [L, R] = S(!1), z = x(null), B = b(() => n(z, M), [M]), V = x(null), H = c(), U = re(), { toast: W } = u(), G = v(() => {
		F(!1), R(!1);
	}, []);
	ee(P, G, [V], [z], { outsideClick: !L }), i(P, z, V, {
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
	y(() => {
		if (!D) return;
		let e = () => {
			F(!0), R(!0);
		};
		return document.addEventListener(_, e), () => document.removeEventListener(_, e);
	}, [D]);
	let { colorMode: q, setColorMode: J, preferredDarkTheme: Y, preferredLightTheme: X, fixedAccent: ie, fontSize: ae, setFontSize: oe, uiFont: se, setUiFont: ce, headingFont: le, setHeadingFont: ue, proseFont: de, setProseFont: fe, codeFont: pe, setCodeFont: me, borderRadius: he, setBorderRadius: ge, borderWidth: _e, setBorderWidth: ve, tracking: ye, setTracking: be, lineHeight: xe, setLineHeight: Se, density: Z, setDensity: Ce, reducedMotion: we, setReducedMotion: Te, saveThemeCustomization: Ee, resetThemeCustomization: De, hasThemeOverrides: Oe, isCustomized: Q, resolvedTheme: $ } = H;
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("button", {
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
		className: e("flex h-7 w-7 cursor-pointer items-center justify-center rounded transition-colors duration-[100ms]", P ? "text-accent-fg bg-accent-muted" : "text-text-tertiary hover:text-text-primary hover:bg-bg-hover", E),
		children: /* @__PURE__ */ w(O, { className: "h-4 w-4" })
	}), P && A(/* @__PURE__ */ w("div", {
		ref: V,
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
					children: j.map(({ value: t, label: n, Icon: r }) => /* @__PURE__ */ T("button", {
						type: "button",
						onClick: () => J(t),
						className: e("font-navigation flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded px-2 py-1 text-xs transition-colors duration-[100ms]", q === t ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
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
					children: te.map((e) => /* @__PURE__ */ w(h, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: Y === e.value,
						onClick: () => U(e.value)
					}, e.value))
				})] }),
				/* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Light themes"
				}), /* @__PURE__ */ w("div", {
					className: "grid grid-cols-2 gap-2",
					children: o.map((e) => /* @__PURE__ */ w(h, {
						label: e.label,
						icon: e.icon,
						preview: e.preview,
						active: X === e.value,
						onClick: () => U(e.value)
					}, e.value))
				})] }),
				!ie && !l($) && /* @__PURE__ */ T("div", { children: [/* @__PURE__ */ w(f, {
					as: "h3",
					border: !1,
					className: "mb-2",
					children: "Accent"
				}), /* @__PURE__ */ w("div", {
					className: "flex flex-col gap-2",
					children: /* @__PURE__ */ w(ne, {})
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
							kind: "field",
							name: "",
							label: "UI / Body",
							options: a,
							value: se,
							onValueChange: (e) => ce(e)
						}),
						/* @__PURE__ */ w(p, {
							kind: "field",
							name: "",
							label: "Headings",
							options: a,
							value: le,
							onValueChange: (e) => ue(e)
						}),
						/* @__PURE__ */ w(p, {
							kind: "field",
							name: "",
							label: "Prose",
							options: a,
							value: de,
							onValueChange: (e) => fe(e)
						}),
						/* @__PURE__ */ w(p, {
							kind: "field",
							name: "",
							label: "Code",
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
							Ee(), W({
								tone: "success",
								message: `Saved customization for ${s.find((e) => e.value === $)?.label ?? $}`
							});
						},
						children: "Save for theme"
					}), /* @__PURE__ */ w(d, {
						variant: "secondary",
						size: "sm",
						disabled: !Oe && !Q,
						onClick: () => {
							De(), W({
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
