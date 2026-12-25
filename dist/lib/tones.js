//#region src/lib/tones.ts
function e(e) {
	return e;
}
var t = {
	success: "green",
	warning: "yellow",
	danger: "red",
	info: "blue",
	neutral: "gray"
}, n = {
	green: {
		soft: "bg-green-muted text-green-fg",
		outline: "border-green text-green-fg",
		fill: "bg-green-muted",
		dot: "bg-green",
		text: "text-green-fg",
		border: "border-green/30"
	},
	yellow: {
		soft: "bg-yellow-muted text-yellow-fg",
		outline: "border-yellow text-yellow-fg",
		fill: "bg-yellow-muted",
		dot: "bg-yellow",
		text: "text-yellow-fg",
		border: "border-yellow/30"
	},
	orange: {
		soft: "bg-orange-muted text-orange-fg",
		outline: "border-orange text-orange-fg",
		fill: "bg-orange-muted",
		dot: "bg-orange",
		text: "text-orange-fg",
		border: "border-orange/30"
	},
	red: {
		soft: "bg-red-muted text-red-fg",
		outline: "border-red text-red-fg",
		fill: "bg-red-muted",
		dot: "bg-red",
		text: "text-red-fg",
		border: "border-red/30"
	},
	blue: {
		soft: "bg-blue-muted text-blue-fg",
		outline: "border-blue text-blue-fg",
		fill: "bg-blue-muted",
		dot: "bg-blue",
		text: "text-blue-fg",
		border: "border-blue/30"
	},
	purple: {
		soft: "bg-purple-muted text-purple-fg",
		outline: "border-purple text-purple-fg",
		fill: "bg-purple-muted",
		dot: "bg-purple",
		text: "text-purple-fg",
		border: "border-purple/30"
	},
	teal: {
		soft: "bg-teal-muted text-teal-fg",
		outline: "border-teal text-teal-fg",
		fill: "bg-teal-muted",
		dot: "bg-teal",
		text: "text-teal-fg",
		border: "border-teal/30"
	},
	rose: {
		soft: "bg-rose-muted text-rose-fg",
		outline: "border-rose text-rose-fg",
		fill: "bg-rose-muted",
		dot: "bg-rose",
		text: "text-rose-fg",
		border: "border-rose/30"
	},
	gray: {
		soft: "bg-bg-hover text-text-secondary",
		outline: "border-border text-text-secondary",
		fill: "bg-bg-hover",
		dot: "bg-text-tertiary",
		text: "text-text-tertiary",
		border: "border-border"
	},
	accent: {
		soft: "bg-accent-muted text-accent-fg",
		outline: "border-accent text-accent-fg",
		fill: "bg-accent-muted",
		dot: "bg-accent",
		text: "text-accent-fg",
		border: "border-accent/30"
	}
}, r = (e) => ({
	soft: `bg-${e}-muted text-${e}-fg`,
	outline: `border-${e} text-${e}-fg`,
	fill: `bg-${e}-muted`,
	dot: `bg-${e}`,
	text: `text-${e}-fg`,
	border: `border-${e}/30`
}), i = {
	success: r("success"),
	warning: r("warning"),
	danger: r("danger"),
	info: r("info")
};
function a(e) {
	return typeof e == "string" && (Object.prototype.hasOwnProperty.call(n, e) || Object.prototype.hasOwnProperty.call(t, e));
}
function o(e) {
	return e === "default" ? "gray" : Object.prototype.hasOwnProperty.call(t, e) ? t[e] : e;
}
function s(e) {
	return Object.prototype.hasOwnProperty.call(i, e) ? i[e] : n[o(e)];
}
//#endregion
export { e as defineStatuses, a as isTone, t as semanticTones, s as toneClasses, o as toneColor };
