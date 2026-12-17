import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { Anchor as n } from "../../providers/LinkProvider.js";
import { InternalButton as r } from "./InternalButton.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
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
function c({ name: c, bytes: l, status: u = "ready", statusLabel: d, error: f, onRetry: p, onRemove: m, onDownload: h, downloadHref: g, actionsDisabled: _, className: v, ref: y, ...b }) {
	return t("AttachmentItem", v), /* @__PURE__ */ a("li", {
		ref: y,
		...b,
		className: e("ui-attachment-item border-border flex items-center justify-between gap-3 rounded-md border p-3", v),
		children: [/* @__PURE__ */ a("div", {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ i("p", {
					className: "text-text-primary text-xs",
					children: c
				}),
				l !== void 0 && /* @__PURE__ */ i("p", {
					className: "text-text-tertiary text-2xs",
					children: s(l)
				}),
				/* @__PURE__ */ a("div", {
					role: "status",
					"aria-atomic": "true",
					className: e("text-2xs", u === "error" ? "text-danger-fg" : "text-text-secondary"),
					children: [
						c,
						": ",
						f ?? d ?? o[u]
					]
				})
			]
		}), /* @__PURE__ */ a("div", {
			className: "flex items-center gap-1.5",
			children: [
				p && /* @__PURE__ */ i(r, {
					type: "button",
					size: "sm",
					disabled: _,
					onClick: p,
					"aria-label": `Retry ${c}`,
					children: "Retry"
				}),
				g && !_ && /* @__PURE__ */ i(n, {
					href: g,
					download: !0,
					"aria-label": `Download ${c}`,
					className: "text-accent-fg text-xs",
					children: "Download"
				}),
				h && /* @__PURE__ */ i(r, {
					type: "button",
					size: "sm",
					disabled: _,
					onClick: h,
					"aria-label": `Download ${c}`,
					children: "Download"
				}),
				m && /* @__PURE__ */ i(r, {
					type: "button",
					size: "sm",
					disabled: _,
					onClick: m,
					"aria-label": `Remove ${c}`,
					children: "Remove"
				})
			]
		})]
	});
}
function l({ children: n, className: r, ref: a, "aria-label": o = "Attachments", ...s }) {
	return t("AttachmentList", r), /* @__PURE__ */ i("ul", {
		ref: a,
		...s,
		"aria-label": o,
		className: e("space-y-2", r),
		children: n
	});
}
//#endregion
export { c as AttachmentItem, l as AttachmentList };
