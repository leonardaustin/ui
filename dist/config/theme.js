import { BookOpen as e, Layers3 as t, Monitor as n, Moon as r, Palette as i, Sun as a, Zap as o } from "lucide-react";
//#region src/config/theme.ts
var s = [
	{
		value: "dark",
		label: "Dark",
		icon: r,
		preview: {
			bg: "#0d0f12",
			fg: "#2a2e38"
		}
	},
	{
		value: "light",
		label: "Light",
		icon: a,
		preview: {
			bg: "#f5f5f5",
			fg: "#d4d4d8"
		}
	},
	{
		value: "lightInverted",
		label: "Light Inverted",
		icon: a,
		preview: {
			bg: "#f1f2f4",
			fg: "#ffffff"
		}
	},
	{
		value: "monokai",
		label: "Monokai",
		icon: i,
		preview: {
			bg: "#272822",
			fg: "#3E3D32"
		}
	},
	{
		value: "solarized",
		label: "Solarized",
		icon: n,
		preview: {
			bg: "#002B36",
			fg: "#0A3F4C"
		}
	},
	{
		value: "cyberBrutalDark",
		label: "Cyber Brutal Dark",
		icon: o,
		preview: {
			bg: "#050505",
			fg: "#18181b"
		}
	},
	{
		value: "cyberBrutalLight",
		label: "Cyber Brutal Light",
		icon: o,
		preview: {
			bg: "#e4e4e7",
			fg: "#d4d4d8"
		}
	},
	{
		value: "hashiTheme",
		label: "HashiTheme",
		icon: e,
		preview: {
			bg: "#ffffff",
			fg: "#364153"
		}
	},
	{
		value: "glassDark",
		label: "Glass Dark",
		icon: t,
		preview: {
			bg: "#1e2035",
			fg: "#272d40"
		}
	},
	{
		value: "studioLight",
		label: "Studio Light",
		icon: n,
		preview: {
			bg: "#f6f8fa",
			fg: "#d0d7de"
		}
	},
	{
		value: "studioDark",
		label: "Studio Dark",
		icon: n,
		preview: {
			bg: "#0d1117",
			fg: "#30363d"
		}
	},
	{
		value: "publicServiceLight",
		label: "Public Service Light",
		icon: n,
		preview: {
			bg: "#ffffff",
			fg: "#005eb8"
		}
	},
	{
		value: "publicServiceDark",
		label: "Public Service Dark",
		icon: n,
		preview: {
			bg: "#0b1a26",
			fg: "#005eb8"
		}
	},
	{
		value: "glassLight",
		label: "Glass Light",
		icon: t,
		preview: {
			bg: "#ecebf4",
			fg: "#f7f8fc"
		}
	}
], c = new Set([
	"light",
	"lightInverted",
	"cyberBrutalLight",
	"hashiTheme",
	"glassLight",
	"studioLight",
	"publicServiceLight"
]);
function l(e) {
	return c.has(e);
}
var u = s.filter((e) => l(e.value)), d = s.filter((e) => !l(e.value)), f = {
	uiFont: "inter",
	headingFont: "inter",
	proseFont: "inter",
	controlFont: "inter",
	labelFont: "inter",
	navigationFont: "inter",
	dataFont: "inter",
	codeFont: "jetbrains-mono",
	fontSize: 15,
	borderRadius: 6,
	borderWidth: 1,
	tracking: .05,
	lineHeight: 1.45,
	density: .25
}, p = {
	uiFont: "jetbrains-mono",
	headingFont: "jetbrains-mono",
	proseFont: "jetbrains-mono",
	controlFont: "jetbrains-mono",
	labelFont: "jetbrains-mono",
	navigationFont: "jetbrains-mono",
	dataFont: "jetbrains-mono",
	codeFont: "jetbrains-mono",
	fontSize: 15,
	borderRadius: 0,
	borderWidth: 1,
	tracking: .2,
	lineHeight: 1.4,
	density: .22
}, m = {
	uiFont: "inter",
	headingFont: "archivo-expanded",
	proseFont: "pt-serif",
	controlFont: "inter",
	labelFont: "inter",
	navigationFont: "inter",
	dataFont: "inter",
	codeFont: "jetbrains-mono",
	fontSize: 14,
	borderRadius: 6,
	borderWidth: 1,
	tracking: 0,
	lineHeight: 1.45,
	density: .25
}, h = {
	...f,
	uiFont: "native",
	headingFont: "native",
	proseFont: "native",
	controlFont: "native",
	labelFont: "native",
	navigationFont: "native",
	dataFont: "native",
	codeFont: "system-mono",
	fontSize: 13,
	tracking: 0,
	borderRadius: 8
}, g = {
	...f,
	fontSize: 17,
	uiFont: "arial",
	headingFont: "arial",
	proseFont: "arial",
	controlFont: "arial",
	labelFont: "arial",
	navigationFont: "arial",
	dataFont: "arial",
	codeFont: "system-mono",
	tracking: 0,
	borderRadius: 4
}, _ = {
	...f,
	borderRadius: 12
}, v = {
	dark: f,
	light: f,
	lightInverted: f,
	monokai: f,
	solarized: f,
	cyberBrutalDark: p,
	cyberBrutalLight: p,
	hashiTheme: m,
	studioDark: h,
	publicServiceDark: g,
	glassDark: _,
	studioLight: h,
	publicServiceLight: g,
	glassLight: _
}, y = [
	{
		value: "archivo-expanded",
		label: "Archivo Expanded"
	},
	{
		value: "inter",
		label: "Inter"
	},
	{
		value: "jetbrains-mono",
		label: "JetBrains Mono"
	},
	{
		value: "pt-serif",
		label: "PT Serif"
	},
	{
		value: "arial",
		label: "Arial"
	},
	{
		value: "native",
		label: "Native UI"
	},
	{
		value: "system-mono",
		label: "System Mono"
	},
	{
		value: "system",
		label: "System"
	}
], b = [
	{
		value: "purple",
		color: "#7a59fc"
	},
	{
		value: "blue",
		color: "#3B82F6"
	},
	{
		value: "green",
		color: "#15803D"
	},
	{
		value: "teal",
		color: "#0F766E"
	},
	{
		value: "orange",
		color: "#C2410C"
	},
	{
		value: "red",
		color: "#EF4444"
	},
	{
		value: "pink",
		color: "#EC4899"
	},
	{
		value: "indigo",
		color: "#6265f1"
	}
];
//#endregion
export { b as accentItems, d as darkThemes, y as fontOptions, l as isLightTheme, u as lightThemes, v as themeDefaults, s as themeItems };
