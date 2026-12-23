//#region src/providers/themeCustomization.ts
var e = {
	"archivo-expanded": "\"Archivo\", \"Arial Black\", \"Avenir Next Condensed\", \"HelveticaNeue-CondensedBold\", system-ui, sans-serif",
	inter: "\"Inter\", system-ui, -apple-system, BlinkMacSystemFont, sans-serif",
	"jetbrains-mono": "\"JetBrains Mono\", Menlo, Monaco, Consolas, monospace",
	"pt-serif": "\"PT Serif\", Georgia, ui-serif, Cambria, \"Times New Roman\", Times, serif",
	arial: "Arial, \"Helvetica Neue\", Helvetica, sans-serif",
	native: "-apple-system, BlinkMacSystemFont, \"SF Pro Text\", system-ui, sans-serif",
	"system-mono": "\"SF Mono\", ui-monospace, Menlo, monospace",
	system: "system-ui, -apple-system, BlinkMacSystemFont, sans-serif"
};
function t(t) {
	let n = t.borderRadius;
	return [
		["font-size", `${t.fontSize / 13 * 100}%`],
		["--font-ui", e[t.uiFont]],
		["--font-heading", e[t.headingFont]],
		["--font-prose", e[t.proseFont]],
		["--font-control", e[t.controlFont]],
		["--font-label", e[t.labelFont]],
		["--font-navigation", e[t.navigationFont]],
		["--font-data", e[t.dataFont]],
		["--font-code", e[t.codeFont]],
		["--ui-radius", n === 0 ? "0" : `${Math.round(n * 2 / 3)}px`],
		["--ui-radius-md", n === 0 ? "0" : `${n}px`],
		["--ui-radius-lg", n === 0 ? "0" : `${Math.round(n * 4 / 3)}px`],
		["--ui-radius-xl", n === 0 ? "0" : `${n * 2}px`],
		["--ui-border-width", `${t.borderWidth}px`],
		["--ui-tracking", `${t.tracking}em`],
		["--ui-line-height", String(t.lineHeight)],
		["--ui-density", `${t.density}rem`]
	];
}
//#endregion
export { e as FONT_STACKS, t as customizationProperties };
