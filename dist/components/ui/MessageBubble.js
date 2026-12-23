import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { jsx as n, jsxs as r } from "react/jsx-runtime";
//#region src/components/ui/MessageBubble.tsx
function i({ direction: i, author: a, timestamp: o, status: s, actions: c, children: l, className: u, ...d }) {
	t("MessageBubble", u);
	let f = i === "outbound";
	return /* @__PURE__ */ n("div", {
		role: "group",
		"aria-label": `${f ? "Outbound" : "Inbound"} message`,
		...d,
		"data-direction": i,
		className: e("flex", f && "justify-end", u),
		children: /* @__PURE__ */ r("div", {
			className: e("min-w-0 rounded-md px-4 py-3", f ? "bg-accent text-text-on-accent" : "border-border bg-bg-secondary text-text-primary border"),
			style: { maxWidth: "min(36rem, 85%)" },
			children: [
				a != null && /* @__PURE__ */ n("div", {
					className: "mb-1 text-xs font-medium",
					children: a
				}),
				/* @__PURE__ */ n("div", {
					className: "text-xs whitespace-pre-wrap",
					style: { overflowWrap: "anywhere" },
					children: l
				}),
				(o != null || s != null || c != null) && /* @__PURE__ */ r("div", {
					className: "mt-2 flex flex-wrap items-center gap-2 text-2xs",
					children: [
						o != null && /* @__PURE__ */ n("span", { children: o }),
						s != null && /* @__PURE__ */ n("span", { children: s }),
						c != null && /* @__PURE__ */ n("span", {
							className: "inline-flex items-center gap-1",
							children: c
						})
					]
				})
			]
		})
	});
}
//#endregion
export { i as MessageBubble };
