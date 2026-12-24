import { Layers3 as e, Monitor as t, Palette as n, Zap as r } from "lucide-react";
//#region src/config/theme.ts
var i = [
	{
		value: "monokai",
		label: "Monokai",
		icon: n,
		preview: {
			bg: "#272822",
			fg: "#3E3D32"
		}
	},
	{
		value: "cyberBrutalDark",
		label: "Cyber Brutal Dark",
		icon: r,
		preview: {
			bg: "#050505",
			fg: "#18181b"
		}
	},
	{
		value: "cyberBrutalLight",
		label: "Cyber Brutal Light",
		icon: r,
		preview: {
			bg: "#e4e4e7",
			fg: "#d4d4d8"
		}
	},
	{
		value: "glassDark",
		label: "Glass Dark",
		icon: e,
		preview: {
			bg: "#1e2035",
			fg: "#272d40"
		}
	},
	{
		value: "studioLight",
		label: "Studio Light",
		icon: t,
		preview: {
			bg: "#f6f8fa",
			fg: "#d0d7de"
		}
	},
	{
		value: "studioDark",
		label: "Studio Dark",
		icon: t,
		preview: {
			bg: "#0d1117",
			fg: "#30363d"
		}
	},
	{
		value: "publicServiceLight",
		label: "Public Service Light",
		icon: t,
		preview: {
			bg: "#ffffff",
			fg: "#005eb8"
		}
	},
	{
		value: "publicServiceDark",
		label: "Public Service Dark",
		icon: t,
		preview: {
			bg: "#0b1a26",
			fg: "#005eb8"
		}
	},
	{
		value: "glassLight",
		label: "Glass Light",
		icon: e,
		preview: {
			bg: "#ecebf4",
			fg: "#f7f8fc"
		}
	}
], a = new Set([
	"cyberBrutalLight",
	"glassLight",
	"studioLight",
	"publicServiceLight"
]);
function o(e) {
	return a.has(e);
}
var s = i.filter((e) => o(e.value)), c = i.filter((e) => !o(e.value)), l = {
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
}, u = {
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
}, d = {
	...l,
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
}, f = {
	...l,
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
}, p = {
	...l,
	borderRadius: 12
}, m = {
	monokai: l,
	cyberBrutalDark: u,
	cyberBrutalLight: u,
	studioDark: d,
	publicServiceDark: f,
	glassDark: p,
	studioLight: d,
	publicServiceLight: f,
	glassLight: p
}, h = [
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
], g = [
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
export { g as accentItems, c as darkThemes, h as fontOptions, o as isLightTheme, s as lightThemes, m as themeDefaults, i as themeItems };
