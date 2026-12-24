import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { describeField as n } from "./FieldContext.js";
import { useControllableState as r } from "../../hooks/useControllableState.js";
import { applyBackspace as i, applyInput as a, applyText as o, toSlots as s } from "../../lib/codeInput.js";
import { useId as c, useRef as l, useState as u } from "react";
import { jsx as d, jsxs as f } from "react/jsx-runtime";
//#region src/components/ui/CodeInput.tsx
function p({ value: p, defaultValue: m = "", onValueChange: h, onComplete: g, length: _ = 6, error: v, invalid: y, disabled: b, autoFocus: x, name: S, "aria-label": C = "Verification code", "aria-describedby": w, className: T, ref: E, ...D }) {
	t("CodeInput", T);
	let [O, k] = r({
		value: p,
		defaultValue: m,
		onChange: h
	}), A = l([]), j = c(), M = y || !!v, [N, P] = u(() => {
		let e = s(O, _);
		return {
			proposed: e,
			shown: e
		};
	}), F = (e) => e.length === _ && e.join("") === O, [I, L] = u({
		value: O,
		length: _
	});
	if ((I.value !== O || I.length !== _) && (L({
		value: O,
		length: _
	}), !F(N.proposed) && !F(N.shown))) {
		let e = s(O, _);
		P({
			proposed: e,
			shown: e
		});
	}
	let R = F(N.proposed) ? N.proposed : F(N.shown) ? N.shown : s(O, _);
	function z(e) {
		let t = A.current[Math.max(0, Math.min(e, _ - 1))];
		t?.focus(), t?.select();
	}
	function B(e) {
		if (!e) return;
		P({
			proposed: e.slots,
			shown: R
		});
		let t = e.slots.join("");
		k(t), e.slots.every(Boolean) && g?.(t), z(e.focus);
	}
	function V(e, t) {
		t.key === "Backspace" ? (t.preventDefault(), B(i(R, e))) : t.key === "ArrowLeft" ? (t.preventDefault(), z(e - 1)) : t.key === "ArrowRight" && (t.preventDefault(), z(e + 1));
	}
	return /* @__PURE__ */ f("div", {
		ref: E,
		...D,
		className: e("flex flex-col gap-1.5", T),
		children: [
			/* @__PURE__ */ d("div", {
				role: "group",
				"aria-label": C,
				className: "flex justify-between gap-1",
				children: R.map((t, r) => /* @__PURE__ */ d("input", {
					ref: (e) => {
						A.current[r] = e;
					},
					type: "text",
					inputMode: "numeric",
					autoComplete: r === 0 ? "one-time-code" : "off",
					autoFocus: x && r === 0,
					disabled: b,
					"aria-label": `Digit ${r + 1} of ${_}`,
					"aria-invalid": M || void 0,
					"aria-describedby": n(w, v ? j : void 0),
					value: t,
					onFocus: (e) => e.target.select(),
					onChange: (e) => B(a(R, r, e.target.value, e.target.selectionStart)),
					onKeyDown: (e) => V(r, e),
					onPaste: (e) => {
						e.preventDefault(), B(o(R, r, e.clipboardData.getData("text")));
					},
					className: e("bg-bg-secondary text-text-primary aspect-square h-11 min-w-0 shrink rounded-md border text-center font-mono text-sm", "transition-colors duration-[100ms]", "focus:border-accent focus:outline-none", "disabled:cursor-not-allowed disabled:opacity-40", M ? "border-danger" : "border-border-strong")
				}, r))
			}),
			S && /* @__PURE__ */ d("input", {
				type: "hidden",
				name: S,
				value: O,
				disabled: b
			}),
			v && /* @__PURE__ */ d("p", {
				id: j,
				role: "alert",
				className: "text-2xs text-danger-fg",
				children: v
			})
		]
	});
}
//#endregion
export { p as CodeInput };
