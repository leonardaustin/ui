import { cn as e } from "../../lib/cn.js";
import { checkRequired as t } from "../../lib/dev.js";
import { toneClasses as n } from "../../lib/tones.js";
import { createContext as r, useCallback as i, useContext as a, useEffect as o, useRef as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import { AlertTriangle as d, CheckCircle2 as f, Info as p, X as m, XCircle as h } from "lucide-react";
//#region src/components/ui/Toast.tsx
var g = r({ toast: () => {} });
function _() {
	return a(g);
}
function v({ children: e }) {
	let [n, r] = c([]), a = s(0), o = i(({ duration: e = 4e3, ...n }) => {
		t("Toast", "tone", n.tone, "K2");
		let i = a.current++;
		r((t) => [...t, {
			...n,
			duration: e,
			id: i
		}]);
	}, []), d = i((e) => {
		r((t) => t.filter((t) => t.id !== e));
	}, []);
	return /* @__PURE__ */ u(g.Provider, {
		value: { toast: o },
		children: [e, /* @__PURE__ */ l("div", {
			className: "ui-toast-stack pointer-events-none fixed top-3 right-3 z-[100] mt-[var(--titlebar-height,0px)] flex flex-col gap-2",
			"aria-live": "polite",
			children: n.map((e) => /* @__PURE__ */ l(b, {
				toast: e,
				onDismiss: () => d(e.id)
			}, e.id))
		})]
	});
}
var y = {
	success: f,
	danger: h,
	warning: d,
	info: p
};
function b({ toast: t, onDismiss: r }) {
	let [i, a] = c(100), d = t.tone ?? "neutral", f = y[d] ?? p, h = n(d), g = d === "danger" || d === "warning", _ = s(r);
	o(() => {
		_.current = r;
	}, [r]);
	let v = s(!1), b = s(!1);
	return o(() => {
		if (!Number.isFinite(t.duration) || t.duration <= 0) return;
		let e = t.duration, n = Date.now(), r = setInterval(() => {
			let i = Date.now();
			!v.current && !b.current && (e -= i - n), n = i;
			let o = Math.max(0, e / t.duration * 100);
			a(o), o <= 0 && (_.current(), clearInterval(r));
		}, 50);
		return () => clearInterval(r);
	}, [t.duration]), /* @__PURE__ */ u("div", {
		role: g ? "alert" : "status",
		"aria-live": g ? "assertive" : "polite",
		onMouseEnter: () => {
			v.current = !0;
		},
		onMouseLeave: () => {
			v.current = !1;
		},
		onFocus: () => {
			b.current = !0;
		},
		onBlur: (e) => {
			e.currentTarget.contains(e.relatedTarget) || (b.current = !1);
		},
		className: "ui-glass ui-glass-popover bg-bg-secondary border-border animate-slide-down pointer-events-auto relative w-80 overflow-hidden rounded-lg border shadow-lg",
		children: [
			/* @__PURE__ */ l("div", { className: e("absolute top-1.5 bottom-1.5 left-0 w-[3px] rounded-md", h.dot) }),
			/* @__PURE__ */ u("div", {
				className: "flex items-center gap-2.5 p-3 pl-3.5",
				children: [
					/* @__PURE__ */ l(f, { className: e("h-4 w-4 shrink-0", h.text) }),
					t.title ? /* @__PURE__ */ u("div", {
						className: "text-text-primary flex-1 text-xs",
						children: [/* @__PURE__ */ l("strong", {
							className: "block font-semibold",
							children: t.title
						}), /* @__PURE__ */ l("p", { children: t.message })]
					}) : /* @__PURE__ */ l("p", {
						className: "text-text-primary flex-1 text-xs",
						children: t.message
					}),
					/* @__PURE__ */ l("button", {
						type: "button",
						onClick: r,
						"aria-label": "Dismiss notification",
						className: "text-text-tertiary hover:text-text-primary flex h-5 w-5 cursor-pointer items-center justify-center rounded",
						children: /* @__PURE__ */ l(m, {
							className: "h-3 w-3",
							"aria-hidden": "true"
						})
					})
				]
			}),
			/* @__PURE__ */ l("div", {
				className: "bg-bg-tertiary mx-3 mb-1 h-0.5 overflow-hidden rounded-md",
				children: /* @__PURE__ */ l("div", {
					className: "bg-border h-full rounded-md transition-all duration-[100ms]",
					style: { width: `${i}%` }
				})
			})
		]
	});
}
//#endregion
export { v as ToastProvider, _ as useToast };
