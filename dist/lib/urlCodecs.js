import { fromDateKey as e, toDateKey as t } from "./calendar.js";
//#region src/lib/urlCodecs.ts
var n = {
	parse: (e) => e,
	format: (e) => e
}, r = {
	parse(e) {
		let t = Number(e);
		return e.trim() && Number.isFinite(t) ? t : void 0;
	},
	format: String
}, i = {
	parse: (e) => e === "true" ? !0 : e === "false" ? !1 : void 0,
	format: String
};
function a(e) {
	return {
		parse: (t) => e.find((e) => e === t),
		format: (e) => e
	};
}
var o = {
	parse(e) {
		if (!e) return [];
		let t = e.split(",");
		if (!t.includes("")) return t.map((e) => e.replaceAll("%2C", ",").replaceAll("%25", "%"));
	},
	format: (e) => e.map((e) => e.replaceAll("%", "%25").replaceAll(",", "%2C")).join(",")
}, s = {
	parse(t) {
		try {
			return e(t);
		} catch {
			return;
		}
	},
	format: t
};
function c(e) {
	return {
		parse(t) {
			let n = t.startsWith("-"), r = n ? t.slice(1) : t;
			return e.includes(r) ? {
				key: r,
				dir: n ? "desc" : "asc"
			} : void 0;
		},
		format: (t) => t && e.includes(t.key) ? (t.dir === "desc" ? "-" : "") + t.key : ""
	};
}
var l = {
	string: n,
	number: r,
	boolean: i,
	oneOf: a,
	list: o,
	date: s,
	sort: c
};
function u(e, t, n) {
	return e === null ? n : t.parse(e) ?? n;
}
function d(e, t, n) {
	let r = t.format(e);
	return r === t.format(n) ? null : r;
}
function f(e, t) {
	let n = new URLSearchParams(e);
	for (let [e, r] of Object.entries(t)) r === null ? n.delete(e) : n.set(e, r);
	return n.size ? "?" + n.toString() : "";
}
//#endregion
export { u as decode, d as encode, r as number, f as patchSearch, c as sort, n as string, l as urlCodecs };
