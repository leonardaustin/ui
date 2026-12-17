import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { OverlayBodyContext as r, SurfaceContext as ee, useSurface as te } from "../../providers/SurfaceContext.js";
import { DialogBodyContext as ne } from "./ActionGroup.js";
import { useFocusTrap as re } from "../../hooks/useFocusTrap.js";
import { OverlayContext as ie, useBodyScrollLock as ae, useOverlayEscape as oe } from "../../hooks/useOverlayStack.js";
import { mergeRefs as se } from "../../lib/mergeRefs.js";
import { PortalContainerContext as ce, usePortalContainer as le, usePortalContainerRef as ue } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as de } from "./ResizeHandle.js";
import { ToolbarContext as fe } from "../../providers/ToolbarContext.js";
import { ActionButtons as pe } from "./ActionButton.js";
import { useContext as me, useEffect as i, useId as a, useLayoutEffect as o, useMemo as he, useRef as s, useState as c } from "react";
import { Fragment as ge, jsx as l, jsxs as u } from "react/jsx-runtime";
import { PanelRightClose as _e, PanelRightOpen as ve, X as ye } from "lucide-react";
//#region src/components/ui/DetailPanel.tsx
function d({ open: d, onOpenChange: f, actions: p, title: be, children: xe, className: m, sticky: h = !1, resizable: Se = !0, showResizeHandle: Ce, defaultWidth: g = 360, minWidth: we = 260, maxWidth: Te = 700, fraction: _, defaultFraction: v, minFraction: y, maxFraction: b, onFractionChange: x, collapsed: S = !1, onCollapsedChange: C, railIndicator: Ee, overlay: w = !1, autoFocus: T = !0, ref: E, id: De, ...Oe }) {
	let ke = me(r);
	n("DetailPanel", m), t(typeof f == "function", "DetailPanel:onOpenChange", "[ui/DetailPanel] Supply onOpenChange (D1). See RULEBOOK.md#d1.");
	let D = () => f(!1), O = s(null), k = te() === "table-page", [A, Ae] = c(), [j, M] = c({
		width: 0,
		max: 0
	});
	o(() => {
		if (!k) return;
		let e = O.current?.parentElement;
		if (!e) return;
		let t = () => {
			let t = parseFloat(getComputedStyle(e.ownerDocument.documentElement).fontSize);
			Ae(e.clientWidth < 56 * t);
			let n = e.ownerDocument.defaultView.innerWidth;
			M({
				width: n,
				max: n - 2 * t
			});
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), n.observe(e.ownerDocument.documentElement), () => n.disconnect();
	}, [k]);
	let N = k && !!A && d && !S, je = le(), [Me, P] = ue(O), Ne = he(() => se(E, P), [E, P]), F = s(null);
	re(O, N, { initialFocusRef: F }), ae(N, O);
	let I = s(null), L = s(null), R = s(null), z = s(!1), B = s(S), V = a(), H = a(), Pe = a(), U = De ?? Pe, [W, Fe] = c(g), [Ie, Le] = c(v ?? .5), [Re, ze] = c(!1), G = _ !== void 0 || v !== void 0 || y !== void 0 || b !== void 0 || x !== void 0, K = G ? Math.max(0, Math.min(1, y ?? .3)) : we, q = G ? Math.max(K, Math.min(1, b ?? .7)) : Math.max(K, Te), J = (e) => Math.max(K, Math.min(q, e)), Y = G ? J(_ ?? Ie) : W, Be = G ? v ?? .5 : g, X = G ? `${Y * 100}%` : W, Z = N && G ? j.width : 1, Q = N ? Math.min(q * Z, j.max) : q, Ve = oe(d && !S, () => D(), O), $ = s(!1);
	i(() => {
		let e = O.current;
		if (!e) return;
		let t = () => {
			z.current = e.contains(e.ownerDocument.activeElement);
		};
		return t(), e.ownerDocument.addEventListener("focusin", t), () => e.ownerDocument.removeEventListener("focusin", t);
	}, []), o(() => {
		d || (z.current = !1), d && B.current !== S && z.current && (S ? L : R).current?.focus(), B.current = S;
	}, [S, d]), i(() => {
		if (k && A === void 0) return;
		let e = O.current, t = e?.ownerDocument.activeElement;
		d && !$.current && T && !e?.contains(t ?? null) && !t?.closest("[role=\"dialog\"][aria-modal=\"true\"], dialog[open]") && F.current?.focus(), $.current = d;
	}, [
		d,
		T,
		k,
		A
	]), o(() => {
		if (!d || S || !G || N) return;
		let e = O.current?.parentElement, t = I.current;
		if (!e || !t) return;
		let n = (e) => {
			t.style.width = `${e * Y}px`;
		};
		if (n(e.getBoundingClientRect().width), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(([e]) => {
			n(e.contentRect.width);
		});
		return r.observe(e), () => r.disconnect();
	}, [
		d,
		S,
		G,
		Y,
		N
	]);
	function He(e) {
		let t = J(e);
		G ? (_ === void 0 && Le(t), x?.(t)) : Fe(t);
	}
	let Ue = /* @__PURE__ */ l("section", {
		...Oe,
		ref: Ne,
		id: U,
		role: N ? "dialog" : "region",
		"aria-modal": N || void 0,
		"aria-labelledby": d ? H : void 0,
		"aria-hidden": !d || void 0,
		hidden: k && A && !d,
		className: e("border-border shrink-0 border-l", N ? "ui-glass ui-sheet-full-narrow bg-bg-secondary animate-slide-in-right fixed inset-y-0 right-0 z-50 shadow-lg" : w ? "ui-glass ui-glass-popover bg-bg-secondary" : "relative bg-bg-pinned", !N && !(Re && d && !S) && "transition-[width] duration-[200ms] ease-out", m),
		style: N ? {
			width: X,
			maxWidth: "calc(100vw - 2rem)"
		} : {
			width: d ? S ? "3rem" : X : 0,
			position: w ? "absolute" : h ? "sticky" : void 0,
			top: w ? 0 : h ? "var(--detail-panel-top, 0px)" : void 0,
			right: w ? 0 : void 0,
			bottom: w ? 0 : void 0,
			height: h && !w ? "calc(100vh - var(--detail-panel-top, 0px))" : void 0,
			alignSelf: h && !w ? "flex-start" : void 0,
			zIndex: w ? 10 : void 0
		},
		children: d && /* @__PURE__ */ u(ie.Provider, {
			value: Ve,
			children: [Se && !S && (!N || j.width >= 640) && /* @__PURE__ */ l(de, {
				controls: U,
				showGrip: Ce,
				value: Math.min(Y * Z, Q),
				min: Math.min(K * Z, Q),
				max: Q,
				fraction: G && !N,
				onResize: (e) => He(e === null ? Be : Math.min(e, Q) / Z),
				onResizing: ze
			}), /* @__PURE__ */ l("div", {
				className: "h-full overflow-hidden",
				children: /* @__PURE__ */ u("div", {
					ref: I,
					className: "animate-fade-in flex h-full flex-col",
					style: { width: N ? "100%" : S ? "3rem" : G ? void 0 : W },
					children: [/* @__PURE__ */ u("div", {
						className: e("border-border flex shrink-0 items-center justify-between border-b px-3", S ? "flex-col gap-2 py-3" : "h-10"),
						children: [/* @__PURE__ */ l("h3", {
							ref: F,
							id: H,
							tabIndex: -1,
							className: "text-text-primary truncate text-xs font-semibold",
							style: S ? {
								writingMode: "vertical-rl",
								maxHeight: "12rem"
							} : void 0,
							children: be
						}), S ? /* @__PURE__ */ u(ge, { children: [Ee, C && /* @__PURE__ */ u("button", {
							type: "button",
							onClick: () => C(!1),
							ref: L,
							"aria-labelledby": `${V} ${H}`,
							className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded",
							children: [/* @__PURE__ */ l("span", {
								id: V,
								className: "sr-only",
								children: "Expand"
							}), /* @__PURE__ */ l(ve, { className: "h-3.5 w-3.5" })]
						})] }) : /* @__PURE__ */ u("div", {
							className: "flex shrink-0 items-center gap-1",
							children: [
								C && /* @__PURE__ */ u("button", {
									type: "button",
									onClick: () => C(!0),
									ref: R,
									"aria-labelledby": `${V} ${H}`,
									className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 items-center justify-center rounded",
									children: [/* @__PURE__ */ l("span", {
										id: V,
										className: "sr-only",
										children: "Collapse"
									}), /* @__PURE__ */ l(_e, { className: "h-3.5 w-3.5" })]
								}),
								p && /* @__PURE__ */ l(ne, {
									value: !1,
									children: /* @__PURE__ */ l(pe, { actions: p.map((e) => ({
										...e,
										disabled: e.disabled || e.loading
									})) })
								}),
								/* @__PURE__ */ l("button", {
									type: "button",
									onClick: D,
									className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded",
									"aria-label": "Close panel",
									children: /* @__PURE__ */ l(ye, { className: "h-3.5 w-3.5" })
								})
							]
						})]
					}), /* @__PURE__ */ l("div", {
						hidden: S,
						inert: S,
						className: "min-h-0 flex-1 overflow-y-auto p-3",
						children: /* @__PURE__ */ l(ee, {
							value: "detail-panel",
							children: /* @__PURE__ */ l(r, {
								value: N || w || ke,
								children: /* @__PURE__ */ l(fe, {
									value: !1,
									children: xe
								})
							})
						})
					})]
				})
			})]
		})
	});
	return /* @__PURE__ */ u(ce, {
		value: N ? Me : je,
		children: [N && /* @__PURE__ */ l("div", {
			className: "bg-bg-overlay animate-fade-in fixed inset-0 z-50",
			onClick: D
		}), Ue]
	});
}
//#endregion
export { d as DetailPanel };
