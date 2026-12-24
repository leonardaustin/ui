import { ControlSizeContext as e } from "./ControlSizeContext.js";
import { useBelowBreakpoint as t } from "../hooks/useBelowBreakpoint.js";
import { jsx as n } from "react/jsx-runtime";
//#region src/providers/ControlSizeProvider.tsx
function r({ size: r, mobileSize: i = r === void 0 ? "comfortable" : void 0, children: a }) {
	let o = t(i ? "sm" : void 0);
	return /* @__PURE__ */ n(e.Provider, {
		value: o && i ? i : r ?? "compact",
		children: a
	});
}
//#endregion
export { r as ControlSizeProvider };
