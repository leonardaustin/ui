import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, useClassNameWarning as n } from "../../lib/dev.js";
import { useControlSize as r } from "../../providers/ControlSizeContext.js";
import { formatMediaTime as i } from "../../lib/formatMediaTime.js";
import { jsx as a, jsxs as o } from "react/jsx-runtime";
//#region src/components/ui/TranscriptLine.tsx
function s({ speaker: s, role: c, time: l, onSeek: u, highlighted: d = !1, children: f, className: p, ref: m, ...h }) {
	n("TranscriptLine", p), t("TranscriptLine", "role", c, "A1"), t("TranscriptLine", "name", h["aria-labelledby"] ?? h["aria-label"], "A1");
	let g = l != null && Number.isFinite(l) && l >= 0 ? l : null, _ = g == null ? null : i(g), v = r();
	return /* @__PURE__ */ o("div", {
		...h,
		role: h["aria-label"] || h["aria-labelledby"] ? "group" : void 0,
		ref: m,
		"data-role": c,
		"data-highlighted": d || void 0,
		className: e("flex gap-3 rounded-md p-2 text-xs", d && "bg-accent-subtle", c === "system" ? "text-text-tertiary italic" : "text-text-secondary", c === "agent" && "border-l-2 border-accent", c === "staff" && "border-l-2 border-border-strong", p),
		children: [_ != null && /* @__PURE__ */ a("div", {
			className: e("font-mono text-2xs shrink-0", v === "comfortable" && u ? "ui-transcript-seek" : "pt-1"),
			children: u ? /* @__PURE__ */ a("button", {
				type: "button",
				onClick: () => u(g),
				"aria-label": `Seek to ${_}`,
				className: "cursor-pointer rounded-md text-accent-fg hover:underline focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2",
				children: _
			}) : /* @__PURE__ */ a("span", { children: _ })
		}), /* @__PURE__ */ o("div", {
			className: "min-w-0 flex-1",
			style: { overflowWrap: "anywhere" },
			children: [
				/* @__PURE__ */ a("span", {
					className: "text-text-primary font-medium",
					children: s
				}),
				": ",
				/* @__PURE__ */ a("span", {
					className: "whitespace-pre-wrap",
					children: f
				})
			]
		})]
	});
}
//#endregion
export { s as TranscriptLine };
