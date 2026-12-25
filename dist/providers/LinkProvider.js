import { handleAppShellNavigate as e, navigateToPath as t } from "../components/app-shell/navigation.js";
import { ActionLinkContext as n } from "../components/ui/ActionGroup.js";
import { NavigateContext as r } from "./NavigateContext.js";
import { hasNativeTarget as i, isLocalHref as a, useLocalRenderLink as o } from "./useLocalRenderLink.js";
import { createElement as s, useContext as c } from "react";
import { jsx as l } from "react/jsx-runtime";
//#region src/providers/LinkProvider.tsx
function u({ renderLink: c, navigate: u, resolveHref: d, children: f }) {
	let p = o(c);
	return /* @__PURE__ */ l(r, {
		value: u && {
			navigate: u,
			open: (e, n) => {
				u && a(e) && d?.(e) !== null ? u(e, n) : t(e);
			}
		},
		children: /* @__PURE__ */ l(n, {
			value: c ? p : (t) => {
				if (!a(t.href)) return s("a", t);
				let n = d ? d(t.href) : t.href;
				return n === null ? s("a", t) : i(t) ? s("a", {
					...t,
					href: n
				}) : s("a", {
					...t,
					href: n,
					onClick(n) {
						t.onClick?.(n), e(n, t.href, (e) => u(e, { replace: !1 }));
					}
				});
			},
			children: f
		})
	});
}
function d({ as: e = "a", renderLink: t, reloadDocument: r, ...i }) {
	let a = c(n), o = t ?? a;
	return o && !r && i.href !== void 0 ? o({
		...i,
		href: i.href
	}) : /* @__PURE__ */ l(e, { ...i });
}
//#endregion
export { d as Anchor, u as LinkProvider };
