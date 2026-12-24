import { cn as e } from "../../lib/cn.js";
import { panelResizeKey as t } from "../../lib/panelResize.js";
import { useEffect as n, useRef as r } from "react";
import { jsx as i } from "react/jsx-runtime";
import { GripVertical as a } from "lucide-react";
//#region src/components/ui/ResizeHandle.tsx
function o({ controls: o, showGrip: s = !0, label: c = "Resize panel", side: l = "right", value: u, min: d, max: f, fraction: p = !1, onResize: m, onResizing: h }) {
	let g = r(null);
	function _() {
		g.current?.restore(), g.current = null;
	}
	n(() => (window.addEventListener("resize", _), () => {
		window.removeEventListener("resize", _), _();
	}), []);
	function v(e, t) {
		if (e.button !== 0 || g.current) return;
		let n = e.currentTarget, r = n.parentElement, i = p ? r.parentElement.getBoundingClientRect().width : 1;
		if (!i) return;
		e.preventDefault(), n.focus();
		let a = n.ownerDocument, { style: o } = a.body, { userSelect: s, cursor: c } = o;
		o.userSelect = "none", o.cursor = "col-resize", h?.(!0);
		let d = e.clientX;
		function f({ clientX: e }) {
			let t = (e - d) / i;
			m(u + (l === "right" ? -t : t));
		}
		if (t !== void 0) n.setPointerCapture(t);
		else {
			let e = r.getBoundingClientRect();
			d = l === "right" ? e.left : e.right, a.addEventListener("mousemove", f), a.addEventListener("mouseup", _);
		}
		g.current = {
			pointerId: t,
			move: f,
			restore() {
				a.removeEventListener("mousemove", f), a.removeEventListener("mouseup", _), o.userSelect = s, o.cursor = c, h?.(!1);
			}
		};
	}
	function y(e) {
		g.current?.pointerId === e.pointerId && _();
	}
	let b = (e) => Math.round(e * (p ? 100 : 1));
	return /* @__PURE__ */ i("div", {
		role: "separator",
		tabIndex: 0,
		"aria-orientation": "vertical",
		"aria-label": c,
		"aria-controls": o,
		"aria-valuenow": b(u),
		"aria-valuemin": b(d),
		"aria-valuemax": b(f),
		"aria-valuetext": `${b(u)}${p ? "%" : "px"}`,
		className: e("text-text-tertiary hover:text-text-secondary hover:bg-accent/30 active:bg-accent/40 focus-visible:outline-accent absolute inset-y-0 z-10 w-1 cursor-col-resize select-none focus-visible:outline-2 focus-visible:outline-offset-0", l === "right" ? "left-0" : "right-0"),
		style: { touchAction: "none" },
		onPointerDown: (e) => {
			e.isPrimary && v(e, e.pointerId);
		},
		onMouseDown: (e) => v(e),
		onPointerMove: (e) => {
			g.current?.pointerId === e.pointerId && g.current.move(e);
		},
		onPointerUp: y,
		onPointerCancel: y,
		onLostPointerCapture: y,
		onDoubleClick: () => m(null),
		onKeyDown: (e) => {
			let n = t(e.key, u, p ? .02 : 16, l);
			n !== void 0 && (e.preventDefault(), m(n));
		},
		children: s && /* @__PURE__ */ i("span", {
			"aria-hidden": "true",
			className: "bg-bg-pinned border-border absolute flex h-8 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-md border transition-colors duration-[100ms]",
			style: {
				top: "calc(100% / 3)",
				left: l === "right" ? 0 : "100%"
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
