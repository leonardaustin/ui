import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { formatMediaTime as r } from "../../lib/formatMediaTime.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
//#region src/components/ui/TranscriptLine.tsx
function o({ speaker: o, role: s, time: c, onSeek: l, highlighted: u = !1, children: d, className: f, ref: p, ...m }) {
	n("TranscriptLine", f), t("TranscriptLine", "role", s, "A1"), t("TranscriptLine", "name", m["aria-labelledby"] ?? m["aria-label"], "A1");
	let h = c != null && Number.isFinite(c) && c >= 0 ? c : null, g = h == null ? null : r(h);
	return /* @__PURE__ */ a("div", {
		...m,
		role: m["aria-label"] || m["aria-labelledby"] ? "group" : void 0,
		ref: p,
		"data-role": s,
		"data-highlighted": u || void 0,
		className: e("flex gap-3 rounded-md p-2 text-xs", u && "bg-accent-subtle", s === "system" ? "text-text-tertiary italic" : "text-text-secondary", s === "agent" && "border-l-2 border-accent", s === "staff" && "border-l-2 border-border-strong", f),
		children: [g != null && /* @__PURE__ */ i("div", {
			className: "font-mono text-2xs shrink-0 pt-1",
			children: l ? /* @__PURE__ */ i("button", {
				type: "button",
				onClick: () => l(h),
				"aria-label": `Seek to ${g}`,
				className: "cursor-pointer rounded-md text-accent-fg hover:underline focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
				children: g
			}) : /* @__PURE__ */ i("span", { children: g })
		}), /* @__PURE__ */ a("div", {
			className: "min-w-0 flex-1",
			style: { overflowWrap: "anywhere" },
			children: [
				/* @__PURE__ */ i("span", {
					className: "text-text-primary font-medium",
					children: o
				}),
				": ",
				/* @__PURE__ */ i("span", {
					className: "whitespace-pre-wrap",
					children: d
				})
			]
		})]
	});
}
//#endregion
export { o as TranscriptLine };
