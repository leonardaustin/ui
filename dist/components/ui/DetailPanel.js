import { cn as e } from "../../lib/cn.js";
import { checkRequired as t, devCheck as n, useClassNameWarning as r } from "../../lib/dev.js";
import { OverlayBodyContext as i, SurfaceContext as ee, useSurface as te } from "../../providers/SurfaceContext.js";
import { OverlayContext as ne, useBodyScrollLock as re, useOverlayEscape as ie } from "../../hooks/useOverlayStack.js";
import { focusPanel as ae, useOverlayFocusTrap as oe } from "../../hooks/useFocusTrap.js";
import { PageRegistration as se } from "../../providers/PageRegistration.js";
import { DialogBodyContext as ce } from "./ActionGroup.js";
import { mergeRefs as le } from "../../lib/mergeRefs.js";
import { PortalContainerContext as ue, usePortalContainer as de, usePortalContainerRef as fe } from "../../hooks/usePortalContainer.js";
import { ResizeHandle as pe } from "./ResizeHandle.js";
import { ToolbarContext as me } from "../../providers/ToolbarContext.js";
import { ActionButtons as he } from "./ActionButton.js";
import { useContext as a, useEffect as o, useId as s, useLayoutEffect as c, useMemo as ge, useRef as l, useState as u } from "react";
import { Fragment as _e, jsx as d, jsxs as f } from "react/jsx-runtime";
import { PanelRightClose as ve, PanelRightOpen as ye, X as be } from "lucide-react";
//#region src/components/ui/DetailPanel.tsx
function p({ open: p, onOpenChange: xe, actions: m, actionPlacement: Se = "header", title: Ce, icon: h, children: we, className: g, sticky: _ = !1, resizable: Te = !0, showResizeHandle: Ee, defaultWidth: v = 360, minWidth: y = 260, maxWidth: De, fraction: b, defaultFraction: x, minFraction: S, maxFraction: C, onFractionChange: w, collapsed: T = !1, onCollapsedChange: E, railIndicator: Oe, overlay: D = !1, sheetWhenNarrow: ke = !1, onNarrowChange: O, autoFocus: k = !0, ref: A, id: Ae, ...je }) {
	let Me = a(i), Ne = a(se);
	r("DetailPanel", g), t("DetailPanel", "icon", h, "D14"), n(typeof xe == "function", "DetailPanel:onOpenChange", "[ui/DetailPanel] Supply onOpenChange (D1). See RULEBOOK.md#d1.");
	let j = () => xe(!1), M = l(null), N = te() === "table-page" || ke, [P, Pe] = u(), [F, Fe] = u({
		width: 0,
		max: 0,
		layout: 0
	});
	c(() => {
		if (!N && !D) return;
		let e = M.current?.parentElement;
		if (!e) return;
		let t = () => {
			let t = parseFloat(getComputedStyle(e.ownerDocument.documentElement).fontSize);
			Pe(e.clientWidth < 56 * t);
			let n = e.ownerDocument.defaultView.innerWidth;
			Fe({
				width: n,
				max: n - 2 * t,
				layout: e.clientWidth
			});
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), n.observe(e.ownerDocument.documentElement), () => n.disconnect();
	}, [N, D]), c(() => {
		N && P !== void 0 && O?.(P);
	}, [
		N,
		P,
		O
	]);
	let I = N && !!P && p && !T, Ie = de(), [Le, L] = fe(M), Re = ge(() => le(A, L), [A, L]), R = l(null), z = ie(p && !T, () => j(), M);
	oe(z, M, I, { initialFocusRef: R }), re(I, M);
	let B = l(null), V = l(null), H = l(null), U = l(!1), ze = l(T), W = s(), G = s(), Be = s(), Ve = Ae ?? Be, [He, Ue] = u(v), [We, Ge] = u(x ?? .5), [Ke, qe] = u(!1), K = b !== void 0 || x !== void 0 || S !== void 0 || C !== void 0 || w !== void 0, q = N && !P ? F.layout : 0, Je = q ? Math.min(q * .7, q - 320) : 700, Ye = D && F.width ? F.width : Infinity, J = K ? Math.max(0, Math.min(1, S ?? (q ? y / q : .3))) : Math.min(y, Ye), Y = K ? Math.max(J, Math.min(1, C ?? (q ? Je / q : .7))) : Math.max(J, Math.min(Ye, De ?? Je)), Xe = (e) => Math.max(J, Math.min(Y, e)), X = Xe(K ? b ?? We : He), Ze = K ? x ?? .5 : v, Qe = K ? `${X * 100}%` : X, Z = I && K ? F.width : 1, Q = I ? Math.min(Y * Z, F.max) : Y, $e = l(!1);
	o(() => {
		let e = M.current;
		if (!e) return;
		let t = () => {
			U.current = e.contains(e.ownerDocument.activeElement);
		};
		return t(), e.ownerDocument.addEventListener("focusin", t), () => e.ownerDocument.removeEventListener("focusin", t);
	}, []), c(() => {
		p || (U.current = !1), p && ze.current !== T && U.current && (T ? V : H).current?.focus(), ze.current = T;
	}, [T, p]), o(() => {
		if (N && P === void 0) return;
		let e = M.current, t = e?.ownerDocument.activeElement;
		p && !$e.current && k && !e?.contains(t ?? null) && !t?.closest("[role=\"dialog\"][aria-modal=\"true\"], dialog[open]") && ae(R.current), $e.current = p;
	}, [
		p,
		k,
		N,
		P
	]), c(() => {
		if (!p || T || !K || I) return;
		let e = M.current?.parentElement, t = B.current;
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
		p,
		T,
		K,
		X,
		I
	]);
	function et(e) {
		let t = Xe(e);
		K ? (b === void 0 && Ge(t), w?.(t)) : Ue(t);
	}
	let $ = m?.length ? /* @__PURE__ */ d(ce, {
		value: !1,
		children: /* @__PURE__ */ d(he, { actions: m.map((e) => ({
			...e,
			disabled: e.disabled || "href" in e && e.loading
		})) })
	}) : null, tt = /* @__PURE__ */ d("section", {
		...je,
		ref: Re,
		id: Ve,
		role: I ? "dialog" : "region",
		"data-detail-panel": p && !T ? "" : void 0,
		"aria-modal": I || void 0,
		"aria-labelledby": p ? G : void 0,
		"aria-hidden": !p || void 0,
		hidden: N && P && !p,
		className: e("border-border shrink-0 border-l", I ? "ui-glass ui-sheet-full-narrow bg-bg-secondary animate-slide-in-right fixed inset-y-0 right-0 z-50 mt-[var(--titlebar-height,0px)] shadow-lg" : D ? "ui-glass ui-glass-popover bg-bg-secondary" : "relative bg-bg-pinned", !I && !(Ke && p && !T) && "transition-[width] duration-[200ms] ease-out", g),
		style: I ? {
			width: Qe,
			maxWidth: "calc(100vw - 2rem)"
		} : {
			width: p ? T ? "3rem" : Qe : 0,
			position: D ? "absolute" : _ ? "sticky" : void 0,
			top: D ? 0 : _ ? Ne ? "var(--detail-panel-top, 0px)" : "calc(var(--detail-panel-top, 0px) + var(--titlebar-height, 0px))" : void 0,
			right: D ? 0 : void 0,
			bottom: D ? 0 : void 0,
			height: _ && !D ? "calc(100vh - var(--detail-panel-top, 0px) - var(--titlebar-height, 0px))" : void 0,
			alignSelf: _ && !D ? "flex-start" : void 0,
			zIndex: D ? 10 : void 0
		},
		children: p && /* @__PURE__ */ f(ne.Provider, {
			value: z,
			children: [Te && !T && (!I || F.width >= 640) && /* @__PURE__ */ d(pe, {
				controls: Ve,
				showGrip: Ee,
				value: Math.min(X * Z, Q),
				min: Math.min(J * Z, Q),
				max: Q,
				fraction: K && !I,
				onResize: (e) => et(e === null ? Ze : Math.min(e, Q) / Z),
				onResizing: qe
			}), /* @__PURE__ */ d("div", {
				className: "h-full overflow-hidden",
				children: /* @__PURE__ */ f("div", {
					ref: B,
					className: "animate-fade-in flex h-full flex-col",
					style: { width: I ? "100%" : T ? "3rem" : K ? void 0 : X },
					children: [/* @__PURE__ */ f("div", {
						className: e("border-border flex shrink-0 items-center justify-between border-b px-3", T ? "flex-col gap-2 py-3" : "h-10", I && "ui-sheet-header"),
						children: [/* @__PURE__ */ f("h3", {
							ref: R,
							id: G,
							tabIndex: -1,
							className: "text-text-primary flex min-w-0 items-center gap-2 text-xs font-semibold",
							style: T ? {
								writingMode: "vertical-rl",
								maxHeight: "12rem"
							} : void 0,
							children: [h && /* @__PURE__ */ d(h, {
								"aria-hidden": "true",
								className: "h-4 w-4 shrink-0"
							}), /* @__PURE__ */ d("span", {
								className: "truncate",
								children: Ce
							})]
						}), T ? /* @__PURE__ */ f(_e, { children: [Oe, E && /* @__PURE__ */ f("button", {
							type: "button",
							onClick: () => E(!1),
							ref: V,
							"aria-labelledby": `${W} ${G}`,
							className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 shrink-0 items-center justify-center rounded",
							children: [/* @__PURE__ */ d("span", {
								id: W,
								className: "sr-only",
								children: "Expand"
							}), /* @__PURE__ */ d(ye, { className: "h-3.5 w-3.5" })]
						})] }) : /* @__PURE__ */ f("div", {
							className: "flex shrink-0 items-center gap-1",
							children: [
								E && /* @__PURE__ */ f("button", {
									type: "button",
									onClick: () => E(!0),
									ref: H,
									"aria-labelledby": `${W} ${G}`,
									className: "text-text-tertiary hover:text-text-primary flex h-6 w-6 items-center justify-center rounded",
									children: [/* @__PURE__ */ d("span", {
										id: W,
										className: "sr-only",
										children: "Collapse"
									}), /* @__PURE__ */ d(ve, { className: "h-3.5 w-3.5" })]
								}),
								Se === "header" && $,
								/* @__PURE__ */ d("button", {
									type: "button",
									onClick: j,
									className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-6 w-6 cursor-pointer items-center justify-center rounded",
									"data-variant": "icon",
									"aria-label": "Close panel",
									children: /* @__PURE__ */ d(be, { className: "h-3.5 w-3.5" })
								})
							]
						})]
					}), /* @__PURE__ */ f("div", {
						hidden: T,
						inert: T,
						className: "min-h-0 flex-1 overflow-y-auto p-3",
						children: [/* @__PURE__ */ d(ee, {
							value: "detail-panel",
							children: /* @__PURE__ */ d(i, {
								value: I || D || Me,
								children: /* @__PURE__ */ d(me, {
									value: !1,
									children: we
								})
							})
						}), Se === "footer" && $ && /* @__PURE__ */ d("div", {
							className: "border-border mt-4 flex flex-wrap gap-2 border-t pt-3",
							children: $
						})]
					})]
				})
			})]
		})
	});
	return /* @__PURE__ */ f(ue, {
		value: I ? Le : Ie,
		children: [I && /* @__PURE__ */ d("div", {
			className: "bg-bg-overlay animate-fade-in fixed inset-0 z-50",
			onClick: j
		}), tt]
	});
}
//#endregion
export { p as DetailPanel };
