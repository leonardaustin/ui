//#region src/components/tables/sortRows.ts
function e(e, n, r, i) {
	if (!r) return e;
	let a = n.find((e) => e.key === r);
	if (!a) return e;
	let o = a.value;
	if (!o) return e;
	let s = a.kind === "number" || a.kind === "currency", c = (e) => {
		if (s) {
			let n = (a.sortValue ?? a.value)(e);
			return n == null ? NaN : typeof n == "string" ? t(n) : n;
		}
		if (a.kind === "date") {
			let t = a.value(e);
			return t == null ? t : new Date(t).getTime();
		}
		return a.kind === "link" ? a.value(e)?.label : o(e);
	};
	return [...e].sort((e, t) => {
		let n = c(e), r = c(t);
		if (s && Number.isNaN(n)) return +!Number.isNaN(r);
		if (s && Number.isNaN(r)) return -1;
		let a = typeof n == "number" && typeof r == "number" ? n - r : String(n).localeCompare(String(r), void 0, { numeric: !0 });
		return i === "asc" ? a : -a;
	});
}
function t(e) {
	if (!/\d/.test(e)) return NaN;
	let t = /^\p{Sc}?\s*[-−]|^\(.*\)$|-$/u.test(e.trim()), n = Number(e.replace(/[^0-9.]/g, ""));
	return t ? -n : n;
}
//#endregion
export { e as sortRows };
