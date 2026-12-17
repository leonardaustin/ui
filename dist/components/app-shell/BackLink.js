import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { handleAppShellNavigate as n } from "./navigation.js";
import { Anchor as r } from "../../providers/LinkProvider.js";
import { jsx as i, jsxs as a } from "react/jsx-runtime";
import { ArrowLeft as o } from "lucide-react";
//#region src/components/app-shell/BackLink.tsx
function s({ to: s, children: c, onNavigate: l, renderLink: u, className: d, onClick: f, ref: p, ...m }) {
	return t("BackLink", d), /* @__PURE__ */ a(r, {
		renderLink: u,
		ref: p,
		...m,
		href: s,
		onClick: (e) => {
			f?.(e), !e.defaultPrevented && n(e, s, l);
		},
		className: e("inline-flex items-center gap-1.5", "text-text-tertiary text-xs", "hover:text-text-primary transition-colors duration-[100ms]", d),
		children: [/* @__PURE__ */ i(o, { className: "h-3.5 w-3.5" }), c]
	});
}
//#endregion
export { s as BackLink };
