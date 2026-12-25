import { Text as e } from "./Text.js";
import { darkThemes as t, fontOptions as n, lightThemes as r, themeItems as i } from "../../config/theme.js";
import { useSettings as a } from "../../hooks/useSettings.js";
import { useToast as o } from "./Toast.js";
import { AccentPicker as s } from "../app-shell/StudioAccentControls.js";
import { useApplyTheme as c } from "../../hooks/useApplyTheme.js";
import l from "./SelectListbox.js";
import { Slider as u } from "./Slider.js";
import { ThemePreview as d } from "./ThemePreview.js";
import { Disclosure as f } from "./Disclosure.js";
import { Grid as p } from "./Grid.js";
import { Stack as m } from "./Stack.js";
import { PreviewFrame as h } from "./PreviewFrame.js";
import { Form as g, SettingsSection as _ } from "./Form.js";
import { jsx as v, jsxs as y } from "react/jsx-runtime";
//#region src/components/ui/AppearanceSettings.tsx
function b(e, t) {
	return Number(t.value.startsWith("studio")) - Number(e.value.startsWith("studio"));
}
function x({ phonePreview: x }) {
	let S = a(), C = c(), { toast: w } = o(), T = [{
		label: "Dark themes",
		options: t.toSorted(b),
		preferred: S.preferredDarkTheme
	}, {
		label: "Light themes",
		options: r.toSorted(b),
		preferred: S.preferredLightTheme
	}], E = [
		[
			"uiFont",
			"UI and body",
			S.setUiFont
		],
		[
			"headingFont",
			"Headings",
			S.setHeadingFont
		],
		[
			"proseFont",
			"Prose",
			S.setProseFont
		],
		[
			"controlFont",
			"Controls",
			S.setControlFont
		],
		[
			"labelFont",
			"Labels and metadata",
			S.setLabelFont
		],
		[
			"navigationFont",
			"Navigation",
			S.setNavigationFont
		],
		[
			"dataFont",
			"Data and metrics",
			S.setDataFont
		],
		[
			"codeFont",
			"Code and shortcuts",
			S.setCodeFont
		]
	], D = [
		[
			"borderRadius",
			"Corner radius",
			S.setBorderRadius,
			0,
			16
		],
		[
			"borderWidth",
			"Border width",
			S.setBorderWidth,
			1,
			3
		],
		[
			"tracking",
			"Letter spacing",
			S.setTracking,
			0,
			.3,
			.01
		],
		[
			"lineHeight",
			"Line height",
			S.setLineHeight,
			1.2,
			2,
			.05
		],
		[
			"density",
			"Density",
			S.setDensity,
			.18,
			.32,
			.01
		]
	], O = {
		type: "submit",
		label: "Save for theme",
		disabled: !S.isCustomized
	};
	function k() {
		S.saveThemeCustomization();
		let e = i.find(({ value: e }) => e === S.resolvedTheme)?.label;
		w({
			tone: "success",
			message: `Saved customization for ${e ?? S.resolvedTheme}`
		});
	}
	return /* @__PURE__ */ y(g, {
		onSubmit: (e) => {
			e.preventDefault(), S.isCustomized && k();
		},
		actions: {
			secondary: [{
				label: "Reset to default",
				disabled: !S.hasThemeOverrides && !S.isCustomized,
				onClick() {
					S.resetThemeCustomization(), w({
						tone: "info",
						message: "Reset to theme defaults"
					});
				}
			}],
			confirm: O
		},
		children: [
			T.map(({ label: e, options: t, preferred: n }) => /* @__PURE__ */ v(_, {
				title: e,
				children: /* @__PURE__ */ v(p, {
					columns: {
						base: 2,
						sm: 4
					},
					gap: 2,
					children: t.map(({ value: e, label: t, icon: r, preview: i }) => /* @__PURE__ */ v(d, {
						label: t,
						size: "lg",
						icon: r,
						preview: i,
						active: n === e,
						onClick: () => C(e)
					}, e))
				})
			}, e)),
			/* @__PURE__ */ v(_, {
				title: "Accent colour",
				children: /* @__PURE__ */ v(s, {})
			}),
			/* @__PURE__ */ v(_, {
				title: "Fonts",
				children: /* @__PURE__ */ v(p, {
					columns: {
						base: 1,
						sm: 2,
						lg: 4
					},
					gap: 3,
					children: E.map(([e, t, r]) => /* @__PURE__ */ v(l, {
						kind: "field",
						label: t,
						name: e,
						options: n,
						value: S[e],
						onValueChange: (e) => r(e)
					}, e))
				})
			}),
			/* @__PURE__ */ v(_, {
				title: "Font size",
				children: /* @__PURE__ */ v(m, {
					gap: 0,
					maxWidth: "23rem",
					children: /* @__PURE__ */ v(u, {
						"aria-label": "Font size",
						min: 11,
						max: 18,
						value: S.fontSize,
						onValueChange: S.setFontSize,
						preview: "fontSize",
						showValue: !0
					})
				})
			}),
			D.map(([t, n, r, i, a, o]) => /* @__PURE__ */ v(_, {
				title: n,
				children: /* @__PURE__ */ y(m, {
					gap: 2,
					maxWidth: "23rem",
					children: [/* @__PURE__ */ v(u, {
						"aria-label": n,
						value: S[t],
						onValueChange: r,
						min: i,
						max: a,
						step: o,
						preview: t === "borderRadius" ? t : void 0,
						showValue: !0
					}), t === "density" && /* @__PURE__ */ v(e, {
						tone: "muted",
						children: "Controls spacing, padding and gaps globally"
					})]
				})
			}, n)),
			x && /* @__PURE__ */ v(f, {
				title: "Phone preview",
				variant: "plain",
				keepMounted: !1,
				children: /* @__PURE__ */ v(h, {
					title: "Mobile settings",
					width: 360,
					height: 280,
					children: x
				})
			}),
			(S.isCustomized || S.hasThemeOverrides) && /* @__PURE__ */ v(e, {
				as: "p",
				tone: "secondary",
				children: S.isCustomized ? "Unsaved changes" : "Custom settings saved"
			})
		]
	});
}
//#endregion
export { x as AppearanceSettings };
