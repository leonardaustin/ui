import { devCheck as e, useClassNameWarning as t } from "../../lib/dev.js";
import { DialogBodyContext as n } from "./ActionGroup.js";
import { ButtonBase as r } from "./Button.js";
import { useEffect as i, useRef as a, useState as o } from "react";
import { jsx as s, jsxs as c } from "react/jsx-runtime";
import { Check as l, Copy as u } from "lucide-react";
//#region src/components/ui/CopyButton.tsx
function d(e) {
	let t = document.activeElement, n = document.createElement("textarea");
	n.value = e, n.setAttribute("readonly", ""), n.style.position = "fixed", n.style.opacity = "0", document.body.appendChild(n);
	try {
		return n.focus(), n.select(), document.execCommand("copy");
	} catch {
		return !1;
	} finally {
		n.remove(), t instanceof HTMLElement && t.focus();
	}
}
async function f(e) {
	if (navigator.clipboard?.writeText) try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {}
	return d(e);
}
function p({ value: d, label: p, copiedLabel: m = "Copied", iconOnly: h = !1, onCopy: g, variant: _, ref: v, ...y }) {
	t("CopyButton", y.className), e(!h || !!p?.trim(), "CopyButton:label", "[ui/CopyButton] Supply a label in icon-only mode (A1). See RULEBOOK.md#a1.");
	let b = p ?? "Copy", [x, S] = o(null), [C, w] = o(""), T = a(null), E = a(null);
	i(() => () => {
		E.current !== null && clearTimeout(E.current), T.current !== null && clearTimeout(T.current);
	}, []);
	async function D() {
		let e = !1;
		try {
			e = await f(typeof d == "function" ? d() : d);
		} catch {}
		E.current !== null && clearTimeout(E.current), S(e ? "copied" : "failed"), w(""), T.current !== null && clearTimeout(T.current), T.current = setTimeout(() => {
			w(e ? m : "Copy failed"), T.current = null;
		}, 50), E.current = setTimeout(() => {
			S(null), w(""), E.current = null;
		}, 2e3), g?.(e);
	}
	let O = x === "copied" ? m : x === "failed" ? "Copy failed" : b;
	return /* @__PURE__ */ c(n, {
		value: !1,
		children: [/* @__PURE__ */ s(r, {
			...y,
			ref: v,
			variant: _ ?? (h ? "icon" : "secondary"),
			icon: x === "copied" ? l : u,
			"aria-label": h ? O : y["aria-label"],
			title: h ? O : void 0,
			onClick: D,
			children: h ? void 0 : O
		}), /* @__PURE__ */ s("span", {
			className: "sr-only",
			role: "status",
			"aria-live": "polite",
			children: C
		})]
	});
}
//#endregion
export { p as CopyButton };
