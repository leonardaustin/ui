//#region src/lib/cover.ts
var e = {
	ocean: ["blue", "green"],
	violet: ["purple", "blue"],
	teal: ["teal", "blue"],
	crimson: ["rose", "red"],
	amber: ["yellow", "green"],
	indigo: ["blue", "purple"],
	slate: ["purple", "teal"],
	ember: ["red", "yellow"]
};
function t(t) {
	let [n, r] = e[t], i = "light-dark(var(--bg-media-badge), rgb(from var(--bg-media-badge) r g b / 52%))";
	return `linear-gradient(${i}, ${i}), linear-gradient(135deg, var(--${n}), var(--${r}))`;
}
//#endregion
export { t as coverBackground, e as presets };
