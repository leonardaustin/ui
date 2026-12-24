import { devCheck as e, useClassNameWarning as t } from "../../lib/dev.js";
import { DialogBodyContext as n } from "./ActionGroup.js";
import { ButtonBase as r } from "./Button.js";
import { copyText as i } from "../../hooks/useCopyToClipboard.js";
import { useEffect as a, useRef as o, useState as s } from "react";
import { jsx as c, jsxs as l } from "react/jsx-runtime";
import { Check as u, Copy as d } from "lucide-react";
//#region src/components/ui/CopyButton.tsx
function f({ value: f, label: p, copiedLabel: m = "Copied", iconOnly: h = !1, onCopy: g, variant: _, ref: v, ...y }) {
	t("CopyButton", y.className), e(!h || !!p?.trim(), "CopyButton:label", "[ui/CopyButton] Supply a label in icon-only mode (A1). See RULEBOOK.md#a1.");
	let b = p ?? "Copy", [x, S] = s(null), [C, w] = s(""), T = o(null), E = o(null);
	a(() => () => {
		E.current !== null && clearTimeout(E.current), T.current !== null && clearTimeout(T.current);
	}, []);
	async function D() {
		let e = !1;
		try {
			e = await i(typeof f == "function" ? f() : f);
		} catch {}
		E.current !== null && clearTimeout(E.current), S(e ? "copied" : "failed"), w(""), T.current !== null && clearTimeout(T.current), T.current = setTimeout(() => {
			w(e ? m : "Copy failed"), T.current = null;
		}, 50), E.current = setTimeout(() => {
			S(null), w(""), E.current = null;
		}, 2e3), g?.(e);
	}
	let O = x === "copied" ? m : x === "failed" ? "Copy failed" : b;
	return /* @__PURE__ */ l(n, {
		value: !1,
		children: [/* @__PURE__ */ c(r, {
			...y,
			ref: v,
			variant: _ ?? (h ? "icon" : "secondary"),
			icon: x === "copied" ? u : d,
			"aria-label": h ? O : y["aria-label"],
			title: h ? O : void 0,
			onClick: D,
			children: h ? void 0 : O
		}), /* @__PURE__ */ c("span", {
			className: "sr-only fixed",
			role: "status",
			"aria-live": "polite",
			children: C
		})]
	});
}
//#endregion
export { f as CopyButton };
