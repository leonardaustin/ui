import { cn as e } from "../../lib/cn.js";
import { jsx as t } from "react/jsx-runtime";
//#region src/components/ui/ActionLink.tsx
function n({ appearance: n = "inline", renderLink: r, className: i, ...a }) {
	let o = {
		...a,
		className: e("focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2", n === "secondary" ? "bg-bg-secondary text-text-primary border-border hover:bg-bg-hover inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors duration-[100ms]" : "text-accent-fg underline underline-offset-2", i)
	};
	return r ? r(o) : /* @__PURE__ */ t("a", { ...o });
}
//#endregion
export { n as ActionLink };
