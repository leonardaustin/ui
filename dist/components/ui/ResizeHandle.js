import { cn as e } from "../../lib/cn.js";
import { panelResizeKey as t } from "../../lib/panelResize.js";
import { useEffect as n, useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
import { GripVertical as a } from "lucide-react";
//#region src/components/ui/ResizeHandle.tsx
function o({ controls: o, label: s = "Resize panel", side: c = "right", value: l, min: u, max: d, fraction: f = !1, onResize: p, onResizing: m }) {
	let h = r(null);
	function g() {
		h.current?.restore(), h.current = null;
	}
	n(() => (window.addEventListener("resize", g), () => {
		window.removeEventListener("resize", g), g();
	}), []);
	function _(e, t) {
		if (e.button !== 0 || h.current) return;
		let n = e.currentTarget, r = n.parentElement, i = f ? r.parentElement.getBoundingClientRect().width : 1;
		if (!i) return;
		e.preventDefault(), n.focus();
		let a = n.ownerDocument, { style: o } = a.body, { userSelect: s, cursor: u } = o;
		o.userSelect = "none", o.cursor = "col-resize", m?.(!0);
		let d = e.clientX;
		function _({ clientX: e }) {
			let t = (e - d) / i;
			p(l + (c === "right" ? -t : t));
		}
		if (t !== void 0) n.setPointerCapture(t);
		else {
			let e = r.getBoundingClientRect();
			d = c === "right" ? e.left : e.right, a.addEventListener("mousemove", _), a.addEventListener("mouseup", g);
		}
		h.current = {
			pointerId: t,
			move: _,
			restore() {
				a.removeEventListener("mousemove", _), a.removeEventListener("mouseup", g), o.userSelect = s, o.cursor = u, m?.(!1);
			}
		};
	}
	function v(e) {
		h.current?.pointerId === e.pointerId && g();
	}
	let y = (e) => Math.round(e * (f ? 100 : 1));
	return /* @__PURE__ */ i("div", {
		role: "separator",
		tabIndex: 0,
		"aria-orientation": "vertical",
		"aria-label": s,
		"aria-controls": o,
		"aria-valuenow": y(l),
		"aria-valuemin": y(u),
		"aria-valuemax": y(d),
		"aria-valuetext": `${y(l)}${f ? "%" : "px"}`,
		className: e("text-text-tertiary hover:text-text-secondary hover:bg-accent/30 active:bg-accent/40 focus-visible:outline-accent absolute inset-y-0 z-10 w-1 cursor-col-resize select-none focus-visible:outline-2 focus-visible:outline-offset-0", c === "right" ? "left-0" : "right-0"),
		style: { touchAction: "none" },
		onPointerDown: (e) => {
			e.isPrimary && _(e, e.pointerId);
		},
		onMouseDown: (e) => _(e),
		onPointerMove: (e) => {
			h.current?.pointerId === e.pointerId && h.current.move(e);
		},
		onPointerUp: v,
		onPointerCancel: v,
		onLostPointerCapture: v,
		onDoubleClick: () => p(null),
		onKeyDown: (e) => {
			let n = t(e.key, l, f ? .02 : 16, c);
			n !== void 0 && (e.preventDefault(), p(n));
		},
		children: /* @__PURE__ */ i("span", {
			"aria-hidden": "true",
			className: "bg-bg-pinned border-border absolute flex h-8 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border transition-colors duration-[100ms]",
			style: {
				top: "calc(100% / 3)",
				left: c === "right" ? 0 : "100%"
			},
			children: /* @__PURE__ */ i(a, {
				"aria-hidden": "true",
				className: "h-3.5 w-3.5"
			})
		})
	});
}
//#endregion
export { o as ResizeHandle };
