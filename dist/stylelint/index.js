//#region src/stylelint/index.ts
var e = String.raw`(?::root|(?:\.theme-[\w-]+)+)`, t = {
	rules: {
		"selector-disallowed-list": ["/\\.ui-/"],
		"declaration-property-value-disallowed-list": { "/.*/": ["/var\\(\\s*--ui-/"] },
		"property-disallowed-list": ["/^--(ui|utility|container|leading|ease|animate|aspect|default|color|bg|text|border|accent|action|control|font|glass|radius|shadow|spacing|tracking|transition|bottomnav|cal|focus|heatmap|on|pane|progress|qr|service|sidebar|tab|term|topbar|window|danger|warning|success|info|red|orange|yellow|green|teal|blue|purple|rose)(-|$)/"]
	},
	overrides: [{
		files: ["**/*.theme.css"],
		rules: {
			"property-disallowed-list": null,
			"declaration-property-value-disallowed-list": null,
			"property-allowed-list": [
				"/^--/",
				"color-scheme",
				"font-size"
			],
			"selector-disallowed-list": [String.raw`/^(?!\s*${e}(?:\s*,\s*${e})*\s*$)/`]
		}
	}]
};
//#endregion
export { t as default };
