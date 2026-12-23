import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Disclosure as n } from "./Disclosure.js";
import { useState as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/components/ui/Accordion.tsx
function a(a) {
	t("Accordion", a.className);
	let [o, s] = r(a.defaultValue ?? (a.type === "multiple" ? [] : "")), { ref: c, items: l, chevronPosition: u, className: d, ...f } = a;
	delete f.value, delete f.defaultValue, delete f.onValueChange, delete f.type;
	let p = a.value ?? o;
	function m(e, t) {
		if (a.type === "multiple") {
			let n = Array.isArray(p) ? p : [], r = t ? [...n, e] : n.filter((t) => t !== e);
			a.value === void 0 && s(r), a.onValueChange?.(r);
		} else {
			let n = t ? e : "";
			a.value === void 0 && s(n), a.onValueChange?.(n);
		}
	}
	return /* @__PURE__ */ i("div", {
		ref: c,
		...f,
		className: e("space-y-2", d),
		children: l.map((e) => /* @__PURE__ */ i(n, {
			title: e.title,
			chevronPosition: u,
			meta: e.meta,
			leading: e.leading,
			preview: e.preview,
			keepMounted: e.keepMounted,
			open: a.type === "multiple" ? Array.isArray(p) && p.includes(e.value) : p === e.value,
			onOpenChange: (t) => m(e.value, t),
			children: e.children
		}, e.value))
	});
}
//#endregion
export { a as Accordion };
