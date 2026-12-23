import { createContext as e, useContext as t, useLayoutEffect as n, useMemo as r, useRef as i, useSyncExternalStore as a } from "react";
import { jsx as o } from "react/jsx-runtime";
//#region src/providers/UrlState.tsx
var s = e(null);
function c({ children: e, search: t, setSearch: a }) {
	let c = i(t);
	return n(() => {
		c.current = t;
	}, [t]), /* @__PURE__ */ o(s, {
		value: r(() => ({
			search: t,
			getSearch: () => c.current,
			setSearch(e, t) {
				c.current = e, a(e, t);
			}
		}), [t, a]),
		children: e
	});
}
function l(e) {
	return window.addEventListener("popstate", e), window.addEventListener("ui:urlstate", e), () => {
		window.removeEventListener("popstate", e), window.removeEventListener("ui:urlstate", e);
	};
}
var u = () => "", d = () => window.location.search, f = () => () => {}, p = (e, { replace: t }) => {
	let n = new URL(window.location.href);
	n.search = e, t ? history.replaceState(history.state, "", n) : history.pushState(history.state, "", n), window.dispatchEvent(new Event("ui:urlstate"));
};
function m() {
	let e = t(s), n = a(e ? f : l, e ? u : d, u);
	return e ?? {
		search: n,
		getSearch: d,
		setSearch: p
	};
}
//#endregion
export { c as UrlStateProvider, m as useUrlAdapter };
