import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { toneClasses as i } from "../../lib/tones.js";
import { Fragment as a, jsx as o, jsxs as s } from "react/jsx-runtime";
//#region src/components/ui/Badge.tsx
var c = "ui-badge font-label inline-flex items-center rounded-md font-medium", l = {
	xs: "text-2xs gap-1 px-1.5",
	sm: "text-2xs gap-1.5 px-2 py-0.5",
	md: "text-xs gap-1.5 px-2.5 py-1"
}, u = {
	xs: "h-1.5 w-1.5",
	sm: "h-1.5 w-1.5",
	md: "h-2 w-2"
};
function d(e) {
	return r("Badge", e.className), t("Badge", "tone", e.tone, "K3"), n(!("onClick" in e || "selected" in e || "disabled" in e), "Badge:interactive", "[ui/Badge] Keep badges static. Use a button for actions (K3). See RULEBOOK.md#k3."), /* @__PURE__ */ o(f, { ...e });
}
function f({ tone: t, count: n, variant: r = "soft", size: d = "sm", dot: f, className: p, children: m, ref: h, ...g }) {
	let _ = i(t ?? "default"), v = e(c, l[d], r === "outline" ? e("border", _.outline) : _.soft, p), y = /* @__PURE__ */ s(a, { children: [
		f && /* @__PURE__ */ o("span", { className: e(u[d], "rounded-full", _.dot) }),
		m,
		n != null && /* @__PURE__ */ o("span", { children: n })
	] });
	return /* @__PURE__ */ o("span", {
		...g,
		onClick: void 0,
		ref: h,
		className: v,
		children: y
	});
}
//#endregion
export { d as Badge, f as InternalBadge };
