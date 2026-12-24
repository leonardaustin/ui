import { Button as e } from "./Button.js";
import { useEffect as t, useState as n } from "react";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/ResendButton.tsx
function i({ label: i, cooldownSeconds: a, onResend: o }) {
	let [s, c] = n(a);
	return t(() => {
		if (s <= 0) return;
		let e = setTimeout(() => c((e) => e - 1), 1e3);
		return () => clearTimeout(e);
	}, [s]), /* @__PURE__ */ r(e, {
		variant: "link",
		type: "button",
		disabled: s > 0,
		onClick: () => {
			c(a), o?.();
		},
		children: s > 0 ? `Resend in ${s}s` : i
	});
}
//#endregion
export { i as ResendButton };
