import { useUrlAdapter as e } from "../providers/UrlState.js";
import { patchSearch as t } from "../lib/urlCodecs.js";
//#region src/hooks/useUrlTabs.ts
function n(n, r, i = []) {
	let { search: a } = e(), o = new URLSearchParams(a).get("tab"), s = r[0]?.key, c = r.find(({ key: e }) => e === o)?.key ?? s, l = Object.fromEntries(i.map((e) => [e, null]));
	return {
		activeKey: c,
		tabs: r.map((e) => ({
			...e,
			href: n + t(a, {
				...l,
				tab: e.key === s ? null : e.key
			}),
			"aria-current": e.key === c ? "page" : void 0
		}))
	};
}
//#endregion
export { n as useUrlTabs };
