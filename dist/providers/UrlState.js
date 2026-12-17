import { createContext as e, useContext as t, useLayoutEffect as n, useRef as r, useSyncExternalStore as i } from "react";
import { jsx as a } from "react/jsx-runtime";
//#region src/providers/UrlState.tsx
var o = e(null);
function s({ children: e, search: t, setSearch: i }) {
	let s = r(t);
	return n(() => {
		s.current = t;
	}, [t]), /* @__PURE__ */ a(o, {
		value: {
			search: t,
			getSearch: () => s.current,
			setSearch(e, t) {
				s.current = e, i(e, t);
			}
		},
		children: e
	});
}
function c(e) {
	return window.addEventListener("popstate", e), window.addEventListener("ui:urlstate", e), () => {
		window.removeEventListener("popstate", e), window.removeEventListener("ui:urlstate", e);
	};
}
var l = () => "", u = () => window.location.search, d = () => () => {}, f = (e, { replace: t }) => {
	let n = new URL(window.location.href);
	n.search = e, t ? history.replaceState(history.state, "", n) : history.pushState(history.state, "", n), window.dispatchEvent(new Event("ui:urlstate"));
};
function p() {
	let e = t(o), n = i(e ? d : c, e ? l : u, l);
	return e ?? {
		search: n,
		getSearch: u,
		setSearch: f
	};
}
//#endregion
export { s as UrlStateProvider, p as useUrlAdapter };
