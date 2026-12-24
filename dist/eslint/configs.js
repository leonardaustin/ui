//#region src/eslint/configs.ts
var e = new Set([
	"no-classname-on-library",
	"no-visible-page-title",
	"no-back-link",
	"table-state-in-url"
]);
function t(t) {
	return {
		plugins: { ui: { rules: t } },
		rules: Object.fromEntries(Object.keys(t).map((t) => [`ui/${t}`, e.has(t) ? "warn" : "error"]))
	};
}
//#endregion
export { t as recommended };
