import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { OverlayBodyContext as i, SurfaceContext as ee, useSurface as te } from "../../providers/SurfaceContext.js";
import { focusPanel as ne, useFocusTrap as re } from "../../hooks/useFocusTrap.js";
import { DialogBodyContext as ie } from "./ActionGroup.js";
import { OverlayContext as ae, useBodyScrollLock as oe, useOverlayEscape as se } from "../../hooks/useOverlayStack.js";
import { mergeRefs as ce } from "../../lib/mergeRefs.js";
import { PortalContainerContext as le, usePortalContainer as ue, usePortalContainerRef as de } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as fe } from "./ResizeHandle.js";
import { ToolbarContext as pe } from "../../providers/ToolbarContext.js";
import { ActionButtons as me } from "./ActionButton.js";
import { useContext as he, useEffect as a, useId as o, useLayoutEffect as s, useMemo as ge, useRef as c, useState as l } from "react";
import { Fragment as _e, jsx as u, jsxs as d } from "react/jsx-runtime";
import { PanelRightClose as ve, PanelRightOpen as ye, X as be } from "lucide-react";
//#region src/components/ui/DetailPanel.tsx
function f({ open: f, onOpenChange: xe, actions: Se, actionPlacement: p = "header", title: Ce, icon: m, children: we, className: h, sticky: g = !1, resizable: Te = !0, showResizeHandle: Ee, defaultWidth: _ = 360, minWidth: v = 260, maxWidth: De, fraction: y, defaultFraction: b, minFraction: x, maxFraction: S, onFractionChange: C, collapsed: w = !1, onCollapsedChange: T, railIndicator: Oe, overlay: E = !1, sheetWhenNarrow: ke = !1, onNarrowChange: D, autoFocus: O = !0, ref: k, id: Ae, ...je }) {
	let Me = he(i);
	r("DetailPanel", h), t("DetailPanel", "icon", m, "D14"), n(typeof xe == "function", "DetailPanel:onOpenChange", "[ui/DetailPanel] Supply onOpenChange (D1). See RULEBOOK.md#d1.");
	let A = () => xe(!1), j = c(null), M = te() === "table-page" || ke, [N, Ne] = l(), [P, Pe] = l({
		width: 0,
		max: 0,
		layout: 0
	});
	s(() => {
		if (!M && !E) return;
		let e = j.current?.parentElement;
		if (!e) return;
		let t = () => {
			let t = parseFloat(getComputedStyle(e.ownerDocument.documentElement).fontSize);
			Ne(e.clientWidth < 56 * t);
			let n = e.ownerDocument.defaultView.innerWidth;
			Pe({
				width: n,
				max: n - 2 * t,
				layout: e.clientWidth
			});
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), n.observe(e.ownerDocument.documentElement), () => n.disconnect();
	}, [M, E]), s(() => {
		M && N !== void 0 && D?.(N);
	}, [
		M,
		N,
		D
	]);
	let F = M && !!N && f && !w, Fe = ue(), [Ie, Le] = de(j), Re = ge(() => ce(k, Le), [k, Le]), I = c(null);
	re(j, F, { initialFocusRef: I }), oe(F, j);
	let L = c(null), R = c(null), z = c(null), B = c(!1), V = c(w), H = o(), U = o(), ze = o(), W = Ae ?? ze, [Be, Ve] = l(_), [He, Ue] = l(b ?? .5), [We, Ge] = l(!1), G = y !== void 0 || b !== void 0 || x !== void 0 || S !== void 0 || C !== void 0, K = M && !N ? P.layout : 0, q = K ? Math.min(K * .7, K - 320) : 700, Ke = E && P.width ? P.width : Infinity, J = G ? Math.max(0, Math.min(1, x ?? (K ? v / K : .3))) : Math.min(v, Ke), Y = G ? Math.max(J, Math.min(1, S ?? (K ? q / K : .7))) : Math.max(J, Math.min(Ke, De ?? q)), qe = (e) => Math.max(J, Math.min(Y, e)), X = qe(G ? y ?? He : Be), Je = G ? b ?? .5 : _, Ye = G ? `${X * 100}%` : X, Z = F && G ? P.width : 1, Q = F ? Math.min(Y * Z, P.max) : Y, Xe = se(f && !w, () => A(), j), Ze = c(!1);
	a(() => {
		let e = j.current;
		if (!e) return;
		let t = () => {
			B.current = e.contains(e.ownerDocument.activeElement);
		};
		return t(), e.ownerDocument.addEventListener("focusin", t), () => e.ownerDocument.removeEventListener("focusin", t);
	}, []), s(() => {
		f || (B.current = !1), f && V.current !== w && B.current && (w ? R : z).current?.focus(), V.current = w;
	}, [w, f]), a(() => {
		if (M && N === void 0) return;
		let e = j.current, t = e?.ownerDocument.activeElement;
		f && !Ze.current && O && !e?.contains(t ?? null) && !t?.closest("[role=\"dialog\"][aria-modal=\"true\"], dialog[open]") && ne(I.current), Ze.current = f;
	}, [
		f,
		O,
		M,
		N
	]), s(() => {
		if (!f || w || !G || F) return;
		let e = j.current?.parentElement, t = L.current;
		if (!e || !t) return;
		let n = (e) => {
			t.style.width = `${e * X}px`;
		};
		if (n(e.getBoundingClientRect().width), typeof ResizeObserver > "u") return;
		let r = new ResizeObserver(([e]) => {
			n(e.contentRect.width);
		});
		return r.observe(e), () => r.disconnect();
	}, [
		f,
		w,
		G,
		X,
		F
	]);
	function Qe(e) {
		let t = qe(e);
		G ? (y === void 0 && Ue(t), C?.(t)) : Ve(t);
	}
	let $ = Se?.length ? /* @__PURE__ */ u(ie, {
		value: !1,
		children: /* @__PURE__ */ u(me, { actions: Se.map((e) => ({
			...e,
			disabled: e.disabled || "href" in e && e.loading
		})) })
	}) : null, $e = /* @__PURE__ */ u("section", {
		...je,
		ref: Re,
		id: W,
		role: F ? "dialog" : "region",
		"data-detail-panel": f && !w ? "" : void 0,
		"aria-modal": F || void 0,
		"aria-labelledby": f ? U : void 0,
		"aria-hidden": !f || void 0,
		hidden: M && N && !f,
		className: e("border-border shrink-0 border-l", F ? "ui-glass ui-sheet-full-narrow bg-bg-secondary animate-slide-in-right fixed inset-y-0 right-0 z-50 shadow-lg" : E ? "ui-glass ui-glass-popover bg-bg-secondary" : "relative bg-bg-pinned", !F && !(We && f && !w) && "transition-[width] duration-[200ms] ease-out", h),
		style: F ? {
			width: Ye,
			maxWidth: "calc(100vw - 2rem)"
		} : {
			width: f ? w ? "3rem" : Ye : 0,
			position: E ? "absolute" : g ? "sticky" : void 0,
			top: E ? 0 : g ? "var(--detail-panel-top, 0px)" : void 0,
			right: E ? 0 : void 0,
			bottom: E ? 0 : void 0,
			height: g && !E ? "calc(100vh - var(--detail-panel-top, 0px))" : void 0,
			alignSelf: g && !E ? "flex-start" : void 0,
			zIndex: E ? 10 : void 0
		},
		children: f && /* @__PURE__ */ d(ae.Provider, {
			value: Xe,
			children: [Te && !w && (!F || P.width >= 640) && /* @__PURE__ */ u(fe, {
				controls: W,
				showGrip: Ee,
				value: Math.min(X * Z, Q),
				min: Math.min(J * Z, Q),
				max: Q,
				fraction: G && !F,
				onResize: (e) => Qe(e === null ? Je : Math.min(e, Q) / Z),
				onResizing: Ge
			}), /* @__PURE__ */ u("div", {
				className: "h-full overflow-hidden",
				children: /* @__PURE__ */ d("div", {
					ref: L,
					className: "animate-fade-in flex h-full flex-col",
					style: { width: F ? "100%" : w ? "3rem" : G ? void 0 : X },
					children: [/* @__PURE__ */ d("div", {
						className: e("border-border flex shrink-0 items-center justify-between border-b px-3", w ? "flex-col gap-2 py-3" : "h-10", F && "ui-sheet-header"),
						children: [/* @__PURE__ */ d("h3", {
							ref: I,
							id: U,
							tabIndex: -1,
							className: "text-text-primary flex min-w-0 items-center gap-2 text-xs font-semibold",
							style: w ? {
								writingMode: "vertical-rl",
								maxHeight: "12rem"
							} : void 0,
							children: [m && /* @__PURE__ */ u(m, {
								"aria-hidden": "true",
								className: "h-4 w-4 shrink-0"
							}), /* @__PURE__ */ u("span", {
								className: "truncate",
								children: Ce
							})]
						}), w ? /* @__PURE__ */ d(_e, { children: [Oe, T && /* @__PURE__ */ d("button", {
							type: "button",
							onClick: () => T(!1),
							ref: R,
							"aria-labelledby": `${H} ${U}`,
							className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded",
							children: [/* @__PURE__ */ u("span", {
								id: H,
								className: "sr-only",
								children: "Expand"
							}), /* @__PURE__ */ u(ye, { className: "h-3.5 w-3.5" })]
						})] }) : /* @__PURE__ */ d("div", {
							className: "flex shrink-0 items-center gap-1",
							children: [
								T && /* @__PURE__ */ d("button", {
									type: "button",
									onClick: () => T(!0),
									ref: z,
									"aria-labelledby": `${H} ${U}`,
									className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 items-center justify-center rounded",
									children: [/* @__PURE__ */ u("span", {
										id: H,
										className: "sr-only",
										children: "Collapse"
									}), /* @__PURE__ */ u(ve, { className: "h-3.5 w-3.5" })]
								}),
								p === "header" && $,
								/* @__PURE__ */ u("button", {
									type: "button",
									onClick: A,
									className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded",
									"data-variant": "icon",
									"aria-label": "Close panel",
									children: /* @__PURE__ */ u(be, { className: "h-3.5 w-3.5" })
								})
							]
						})]
					}), /* @__PURE__ */ d("div", {
						hidden: w,
						inert: w,
						className: "min-h-0 flex-1 overflow-y-auto p-3",
						children: [/* @__PURE__ */ u(ee, {
							value: "detail-panel",
							children: /* @__PURE__ */ u(i, {
								value: F || E || Me,
								children: /* @__PURE__ */ u(pe, {
									value: !1,
									children: we
								})
							})
						}), p === "footer" && $ && /* @__PURE__ */ u("div", {
							className: "border-border mt-4 flex flex-wrap gap-2 border-t pt-3",
							children: $
						})]
					})]
				})
			})]
		})
	});
	return /* @__PURE__ */ d(le, {
		value: F ? Ie : Fe,
		children: [F && /* @__PURE__ */ u("div", {
			className: "bg-bg-overlay animate-fade-in fixed inset-0 z-50",
			onClick: A
		}), $e]
	});
}
//#endregion
export { f as DetailPanel };
