import { Disclosure as e } from "./Disclosure.js";
import { ControlSizeProvider as t } from "../../providers/ControlSizeProvider.js";
import { LinkTree as n } from "./LinkTree.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/ProseOutline.tsx
function i({ headings: i, title: a = "On this page" }) {
	if (i.length < 3) return null;
	let o = [];
	for (let e of i) {
		let t = {
			title: e.text,
			href: `#${e.id}`
		}, n = o.at(-1);
		e.nested && n ? n.children.push(t) : o.push({
			...t,
			children: []
		});
	}
	return /* @__PURE__ */ r(t, { children: /* @__PURE__ */ r(e, {
		title: a,
		chevronPosition: "start",
		children: /* @__PURE__ */ r(n, {
			"aria-label": a,
			items: o
		})
	}) });
}
//#endregion
export { i as ProseOutline };
