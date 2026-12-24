//#region src/components/app-shell/navContent.ts
function e(e) {
	return !e.items.length && !!e.content;
}
function t(e, t) {
	let n = t.getAttribute("target");
	return e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && (!n || n === "_self");
}
//#endregion
export { e as isContentOnly, t as opensInPlace };
