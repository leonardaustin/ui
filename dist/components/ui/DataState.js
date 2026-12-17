import { devCheck as e } from "../../lib/dev.js";
import { EmptyState as t } from "./EmptyState.js";
import { Skeleton as n } from "./Skeleton.js";
import { LoadingSpinner as r } from "./LoadingSpinner.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { CircleAlert as o } from "lucide-react";
//#region src/components/ui/DataState.tsx
function s(s) {
	let c = typeof s.children == "function" && (s.status === "loading" || s.status === "error" || s.status === "ready" && "data" in s);
	return e(c, "DataState:status", "[ui/DataState] Supply status, a render function and data when ready (S1). See RULEBOOK.md#s1."), c ? s.status === "ready" ? s.children(s.data) : s.status === "error" ? /* @__PURE__ */ i(t, {
		icon: o,
		variant: "error",
		title: "Could not load data",
		description: s.error instanceof Error ? s.error.message : s.error ?? void 0,
		onRetry: s.onRetry
	}) : s.loading === "inline" ? /* @__PURE__ */ i(r, {
		size: "inline",
		label: "Loading…"
	}) : /* @__PURE__ */ a("div", {
		role: "status",
		"aria-busy": "true",
		className: "space-y-2",
		children: [
			/* @__PURE__ */ i("span", {
				className: "sr-only",
				children: "Loading…"
			}),
			/* @__PURE__ */ i(n, { width: "60%" }),
			/* @__PURE__ */ i(n, {})
		]
	}) : null;
}
//#endregion
export { s as DataState };
