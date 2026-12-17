import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Disclosure as n } from "./Disclosure.js";
import { useState as r } from "react";
import { jsx as i } from "react/jsx-runtime";
//#region src/components/ui/Accordion.tsx
function a(a) {
	t("Accordion", a.className);
	let [o, s] = r(a.defaultValue ?? (a.type === "multiple" ? [] : "")), { ref: c, items: l, className: u, ...d } = a;
	delete d.value, delete d.defaultValue, delete d.onValueChange, delete d.type;
	let f = a.value ?? o;
	function p(e, t) {
		if (a.type === "multiple") {
			let n = Array.isArray(f) ? f : [], r = t ? [...n, e] : n.filter((t) => t !== e);
			a.value === void 0 && s(r), a.onValueChange?.(r);
		} else {
			let n = t ? e : "";
			a.value === void 0 && s(n), a.onValueChange?.(n);
		}
	}
	return /* @__PURE__ */ i("div", {
		ref: c,
		...d,
		className: e("space-y-2", u),
		children: l.map((e) => /* @__PURE__ */ i(n, {
			title: e.title,
			meta: e.meta,
			keepMounted: e.keepMounted,
			open: a.type === "multiple" ? Array.isArray(f) && f.includes(e.value) : f === e.value,
			onOpenChange: (t) => p(e.value, t),
			children: e.children
		}, e.value))
	});
}
//#endregion
export { a as Accordion };
