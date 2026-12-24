import { handleAppShellNavigate as e } from "../components/app-shell/navigation.js";
import { ActionLinkContext as t } from "../components/ui/ActionGroup.js";
import { NavigateContext as n } from "./NavigateContext.js";
import { hasNativeTarget as r, isLocalHref as i, useLocalRenderLink as a } from "./useLocalRenderLink.js";
import { createElement as o, useContext as s } from "react";
import { jsx as c } from "react/jsx-runtime";
//#region src/providers/LinkProvider.tsx
function l({ renderLink: s, navigate: l, resolveHref: u, children: d }) {
	let f = a(s);
	return /* @__PURE__ */ c(n, {
		value: l,
		children: /* @__PURE__ */ c(t, {
			value: s ? f : (t) => {
				if (!i(t.href)) return o("a", t);
				let n = u ? u(t.href) : t.href;
				return n === null ? o("a", t) : r(t) ? o("a", {
					...t,
					href: n
				}) : o("a", {
					...t,
					href: n,
					onClick(n) {
						t.onClick?.(n), e(n, t.href, (e) => l(e, { replace: !1 }));
					}
				});
			},
			children: d
		})
	});
}
function u({ as: e = "a", renderLink: n, reloadDocument: r, ...i }) {
	let a = s(t), o = n ?? a;
	return o && !r && i.href !== void 0 ? o({
		...i,
		href: i.href
	}) : /* @__PURE__ */ c(e, { ...i });
}
//#endregion
export { u as Anchor, l as LinkProvider };
