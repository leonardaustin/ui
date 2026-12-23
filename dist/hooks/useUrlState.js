import { useUrlAdapter as e } from "../providers/UrlState.js";
import { decode as t, encode as n, patchSearch as r, string as i } from "../lib/urlCodecs.js";
import { useRef as a } from "react";
//#region src/hooks/useUrlState.ts
function o() {
	let { search: t, getSearch: n, setSearch: i } = e(), o = a(null);
	function s(e, { history: t = "push" } = {}) {
		let a = n(), s = r(a, e), c = Date.now(), l = t === "replace" || t === "typing" && o.current?.search === a && c - o.current.time < 1e3;
		o.current = t === "typing" ? {
			search: s,
			time: c
		} : null, i(s, { replace: l });
	}
	return [new URLSearchParams(t), s];
}
function s() {
	let [e, t] = o();
	return [e, t];
}
function c(e, { defaultValue: r, codec: a = i, history: s }) {
	let [c, l] = o();
	return [t(c.get(e), a, r), (t) => l({ [e]: n(t, a, r) }, { history: s })];
}
//#endregion
export { s as useUrlParams, o as useUrlPatch, c as useUrlState };
