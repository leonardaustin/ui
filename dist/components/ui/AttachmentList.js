import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { InternalButton as n } from "./InternalButton.js";
import { jsx as r, jsxs as i } from "react/jsx-runtime";
import { Download as a } from "lucide-react";
//#region src/components/ui/AttachmentList.tsx
var o = {
	pending: "Pending",
	uploading: "Uploading",
	processing: "Processing",
	ready: "Ready",
	error: "Upload failed"
};
function s(e) {
	return e < 1024 ? `${e} B` : e < 1024 * 1024 ? `${(e / 1024).toFixed(1)} KB` : `${(e / (1024 * 1024)).toFixed(1)} MB`;
}
function c({ name: a, bytes: c, status: l = "ready", statusLabel: u, error: d, onRetry: f, onRemove: p, onDownload: m, downloadHref: h, actionsDisabled: g, className: _, ref: v, ...y }) {
	return t("AttachmentItem", _), /* @__PURE__ */ i("li", {
		ref: v,
		...y,
		className: e("ui-attachment-item border-border flex items-center justify-between gap-3 rounded-md border p-3", _),
		children: [/* @__PURE__ */ i("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ r("p", {
					className: "text-text-primary text-xs",
					children: a
				}),
				c !== void 0 && /* @__PURE__ */ r("p", {
					className: "text-text-tertiary text-2xs",
					children: s(c)
				}),
				/* @__PURE__ */ i("div", {
					role: "status",
					"aria-atomic": "true",
					className: e("text-2xs", l === "error" ? "text-danger-fg" : "text-text-secondary"),
					children: [
						a,
						": ",
						d ?? u ?? o[l]
					]
				})
			]
		}), /* @__PURE__ */ i("div", {
			className: "flex items-center gap-1.5",
			children: [
				f && /* @__PURE__ */ r(n, {
					type: "button",
					size: "sm",
					disabled: g,
					onClick: f,
					"aria-label": `Retry ${a}`,
					children: "Retry"
				}),
				h && !g && /* @__PURE__ */ r(n, {
					size: "sm",
					href: h,
					download: a,
					"aria-label": `Download ${a}`,
					children: "Download"
				}),
				m && /* @__PURE__ */ r(n, {
					type: "button",
					size: "sm",
					disabled: g,
					onClick: m,
					"aria-label": `Download ${a}`,
					children: "Download"
				}),
				p && /* @__PURE__ */ r(n, {
					type: "button",
					size: "sm",
					disabled: g,
					onClick: p,
					"aria-label": `Remove ${a}`,
					children: "Remove"
				})
			]
		})]
	});
}
function l({ children: i, items: o, inline: l, className: u, ref: d, "aria-label": f = "Attachments", ...p }) {
	return t("AttachmentList", u), /* @__PURE__ */ r("ul", {
		ref: d,
		...p,
		"aria-label": f,
		className: e(l ? "flex flex-wrap gap-2" : "space-y-2", u),
		children: l ? o.map(({ name: e, bytes: t, downloadHref: i, actionsDisabled: o }) => /* @__PURE__ */ r("li", { children: /* @__PURE__ */ r(n, {
			size: "sm",
			variant: "secondary",
			icon: a,
			href: i,
			disabled: o,
			download: e,
			"aria-label": `Download ${e}`,
			children: t === void 0 ? e : e + " · " + s(t)
		}) }, e)) : o?.map((e) => /* @__PURE__ */ r(c, { ...e }, e.name)) ?? i
	});
}
//#endregion
export { c as AttachmentItem, l as AttachmentList };
