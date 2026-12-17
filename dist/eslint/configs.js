//#region src/eslint/configs.ts
function e(e) {
	return {
		plugins: { ui: { rules: e } },
		rules: Object.fromEntries(Object.keys(e).map((e) => [`ui/${e}`, e === "no-classname-on-library" ? "warn" : "error"]))
	};
}
//#endregion
export { e as recommended };
