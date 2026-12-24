//#region src/lib/titleBarHeight.ts
function e(e) {
	let t = e.documentElement.style.getPropertyValue("--titlebar-height");
	return parseFloat(t) || 0;
}
//#endregion
export { e as titleBarHeight };
