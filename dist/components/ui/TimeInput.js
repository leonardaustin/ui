import { useClassNameWarning as e } from "../../lib/dev.js";
import { useControllableState as t } from "../../hooks/useControllableState.js";
import { TextInput as n } from "./TextInput.js";
import { jsx as r } from "react/jsx-runtime";
//#region src/components/ui/TimeInput.tsx
function i({ value: i, defaultValue: a = "", onValueChange: o, onChange: s, ref: c, ...l }) {
	e("TimeInput", l.className);
	let [u, d] = t({
		value: i,
		defaultValue: a,
		onChange: o
	});
	return /* @__PURE__ */ r(n, {
		...l,
		ref: c,
		type: "time",
		value: u,
		onChange: (e) => {
			s?.(e), d(e.currentTarget.value);
		}
	});
}
//#endregion
export { i as TimeInput };
