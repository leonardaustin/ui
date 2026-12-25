import { decode as e, encode as t, number as n, sort as r, string as i } from "../lib/urlCodecs.js";
import { useUrlPatch as a } from "./useUrlState.js";
//#region src/hooks/useUrlTableState.ts
function o(t, r) {
	let i = e(t, n, r);
	return Number.isSafeInteger(i) && i > 0 ? i : r;
}
function s({ prefix: s, pageSize: c, sortKeys: l, filters: u }) {
	let [d, f] = a(), p = (e) => s ? s + "." + e : e, m = (e) => d.get(p(e)), h = o(m("page"), 1), g = o(m("pageSize"), c), _ = m("q") ?? "", v = r(l), y = e(m("sort"), v, null);
	function b(e, t, n = "push") {
		f({
			[p(e)]: t,
			[p("page")]: null
		}, { history: n });
	}
	let x = u.map(({ key: t, codec: n = i, defaultValue: r }) => {
		let a = n.parse(r ?? "") ?? n.parse("") ?? "", o = e(m(t), n, a);
		return {
			name: t,
			value: o,
			control: Array.isArray(o) ? {
				multiple: !0,
				value: o,
				onValueChange: (e) => b(t, e.length ? n.format(e) : null)
			} : {
				defaultValue: r,
				value: o === "" ? "" : n.format(o),
				onValueChange: (e) => b(t, e === r ? null : e || null)
			}
		};
	});
	return {
		query: {
			search: _,
			filters: Object.fromEntries(x.map(({ name: e, value: t }) => [e, t])),
			sort: y,
			page: h,
			pageSize: g
		},
		toolbar: {
			search: {
				value: _,
				onValueChange: (e) => b("q", e || null, "typing")
			},
			filters: x.map(({ control: e }) => e)
		},
		table: {
			sort: y,
			onSortChange: (e) => b("sort", t(e, v, null)),
			pagination: {
				mode: "offset",
				page: h,
				pageSize: g,
				onPageChange: (e) => f({ [p("page")]: t(e, n, 1) }),
				onPageSizeChange: (e) => b("pageSize", t(e, n, c))
			}
		},
		filtered: !!_ || x.some(({ control: e }) => e.value.length > 0 && e.value !== e.defaultValue)
	};
}
//#endregion
export { s as useUrlTableState };
