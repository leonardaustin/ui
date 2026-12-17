import { ActionLinkContext as e } from "../components/ui/ActionGroup.js";
import { useLocalRenderLink as t } from "./useLocalRenderLink.js";
import { useContext as n } from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/providers/LinkProvider.tsx
function i({ renderLink: n, children: i }) {
	return /* @__PURE__ */ r(e, {
		value: t(n),
		children: i
	});
}
function a({ as: t = "a", renderLink: i, reloadDocument: a, ...o }) {
	let s = n(e), c = i ?? s;
	return c && !a && o.href !== void 0 ? c({
		...o,
		href: o.href
	}) : /* @__PURE__ */ r(t, { ...o });
}
//#endregion
export { a as Anchor, i as LinkProvider };
