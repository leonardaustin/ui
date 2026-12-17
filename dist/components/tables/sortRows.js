//#region src/components/tables/sortRows.ts
function e(e, t, n, r) {
	if (!n) return e;
	let i = t.find((e) => e.key === n);
	if (!i) return e;
	let a = i.value;
	if (!a) return e;
	let o = (e) => {
		if (i.kind === "date") {
			let t = i.value(e);
			return t == null ? t : new Date(t).getTime();
		}
		return i.kind === "link" ? i.value(e)?.label : a(e);
	};
	return [...e].sort((e, t) => {
		let n = o(e), i = o(t), a = typeof n == "number" && typeof i == "number" ? n - i : String(n).localeCompare(String(i), void 0, { numeric: !0 });
		return r === "asc" ? a : -a;
	});
}
//#endregion
export { e as sortRows };
