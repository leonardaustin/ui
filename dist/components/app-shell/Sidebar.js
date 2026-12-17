import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { handleAppShellNavigate as r, isAppShellPathActive as i, navigateToPath as a } from "./navigation.js";
import { NavigateContext as o } from "../../providers/NavigateContext.js";
import { Anchor as s } from "../../providers/LinkProvider.js";
import { usePortalContainer as c } from "../../hooks/usePortalContainer.js";
import { useAnchoredPopup as l } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as u } from "../../hooks/useDismiss.js";
import { useSettings as d } from "../../hooks/useSettings.js";
import { usesThemeAccent as f } from "../../providers/accentColors.js";
import { Avatar as p } from "../ui/Avatar.js";
import { ResizeHandle as m } from "../ui/ResizeHandle.js";
import { useToast as h } from "../ui/Toast.js";
import { StudioAccentControls as g } from "./StudioAccentControls.js";
import { use as _, useCallback as v, useId as y, useRef as b, useState as x } from "react";
import { Fragment as S, jsx as C, jsxs as w } from "react/jsx-runtime";
import { Accessibility as T, Check as E, ChevronDown as D, ChevronsUpDown as O, LogOut as k, Monitor as A, Moon as j, Settings as M, Sun as N } from "lucide-react";
import { createPortal as P } from "react-dom";
//#region src/components/app-shell/Sidebar.tsx
var F = 48, I = {
	side: "right",
	align: "end",
	gap: 6
};
function L({ item: t, collapsed: n, currentPath: a, onNavigate: o }) {
	let c = i(t, a);
	return /* @__PURE__ */ w(s, {
		href: t.path,
		onClick: (e) => r(e, t.path, o),
		"aria-current": c ? "page" : void 0,
		className: e("font-navigation relative flex items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", n ? "mx-auto w-[2em] justify-center" : "", c ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: n ? t.label : void 0,
		children: [
			c && /* @__PURE__ */ C("div", {
				className: "bg-accent absolute left-0 w-0.5 rounded-md",
				style: {
					top: "0.3em",
					bottom: "0.3em"
				}
			}),
			/* @__PURE__ */ C("span", {
				className: "shrink-0",
				children: /* @__PURE__ */ C(t.icon, { className: "h-3.5 w-3.5" })
			}),
			!n && /* @__PURE__ */ C("span", {
				className: "min-w-0 flex-1 truncate text-xs",
				children: t.label
			}),
			!n && t.badge && /* @__PURE__ */ C("span", {
				className: "ml-auto shrink-0",
				children: t.badge
			})
		]
	});
}
function R({ brand: t, collapsed: n }) {
	let r = t.icon, i = t.name.trim().charAt(0).toUpperCase();
	return t.logo && !n ? /* @__PURE__ */ C("div", {
		className: "flex min-w-0 items-center gap-2 px-2",
		children: t.logo
	}) : /* @__PURE__ */ w("div", {
		className: e("flex min-w-0 items-center gap-2 px-2", n && "mx-auto justify-center px-0"),
		children: [r ? /* @__PURE__ */ C(r, { className: "text-accent h-3.5 w-3.5 shrink-0" }) : n && i && /* @__PURE__ */ C("span", {
			className: "text-accent-fg shrink-0 text-xs font-bold",
			children: i
		}), !n && /* @__PURE__ */ C("span", {
			className: "text-text-primary truncate text-xs font-semibold",
			children: t.name
		})]
	});
}
function z(e) {
	return e.role ?? e.email;
}
function B({ collapsed: t, accounts: n, initialAccountIndex: r = 0, onAccountChange: i, onSignOut: o, signOutPath: s, signOutLabel: d = "Sign out", onNavigate: f }) {
	let [m, h] = x(!1), g = c(), [_, y] = x(() => Math.min(r, Math.max(n.length - 1, 0))), T = b(null), D = b(null), A = v(() => h(!1), []);
	u(m, A, [D], [T]), l(m, T, D, {
		...I,
		onAnchorHidden: A
	});
	let j = n[_] ?? n[0], M = !!(o || s);
	function N() {
		h(!m);
	}
	function F(e, t) {
		y(t), i?.(e, t), h(!1);
	}
	function L() {
		h(!1), o ? o() : s && a(s, f);
	}
	return j ? /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w("button", {
		type: "button",
		ref: T,
		onClick: N,
		className: e("font-navigation flex w-full cursor-pointer items-center gap-2 rounded px-2 transition-colors duration-[100ms]", "text-text-secondary hover:text-text-primary hover:bg-bg-hover", t && "justify-center px-0"),
		style: { height: "2.5em" },
		title: t ? j.name : void 0,
		children: [/* @__PURE__ */ C(p, {
			name: j.name,
			src: j.avatarSrc,
			size: "sm"
		}), !t && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w("div", {
			className: "min-w-0 flex-1 text-left",
			children: [/* @__PURE__ */ C("p", {
				className: "text-text-primary truncate text-xs leading-tight font-medium",
				children: j.name
			}), z(j) && /* @__PURE__ */ C("p", {
				className: "text-2xs text-text-tertiary truncate leading-tight",
				children: z(j)
			})]
		}), /* @__PURE__ */ C(O, { className: "text-text-tertiary h-3 w-3 shrink-0" })] })]
	}), m && P(/* @__PURE__ */ w("div", {
		ref: D,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-56 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ C("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Accounts"
			}),
			n.map((e, t) => /* @__PURE__ */ w("button", {
				type: "button",
				onClick: () => F(e, t),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-8 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ C(p, {
						name: e.name,
						src: e.avatarSrc,
						size: "sm"
					}),
					/* @__PURE__ */ w("div", {
						className: "min-w-0 flex-1 text-left",
						children: [/* @__PURE__ */ C("p", {
							className: "text-text-primary truncate text-xs leading-tight",
							children: e.name
						}), e.email && /* @__PURE__ */ C("p", {
							className: "text-2xs text-text-tertiary truncate leading-tight",
							children: e.email
						})]
					}),
					t === _ && /* @__PURE__ */ C(E, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, `${e.name}-${e.email ?? t}`)),
			M && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ w("button", {
				type: "button",
				onClick: L,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ C(k, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ C("span", { children: d })]
			})] })
		]
	}), g ?? document.body)] }) : null;
}
function V({ collapsed: t, settingsPath: n, settingsLabel: r = "All Settings", onOpenSettings: i, onNavigate: o }) {
	let [s, p] = x(!1), m = c(), _ = b(null), y = b(null), { resolvedTheme: D, fixedAccent: O, reducedMotion: k, setReducedMotion: F, colorMode: L, setColorMode: R } = d(), { toast: z } = h(), B = !!(n || i), V = v(() => p(!1), []);
	u(s, V, [y], [_]), l(s, _, y, {
		...I,
		onAnchorHidden: V
	});
	function H() {
		p(!s);
	}
	function U() {
		p(!1), i ? i() : n && a(n, o);
	}
	return /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ w("button", {
		type: "button",
		ref: _,
		onClick: H,
		className: e("font-navigation relative flex w-full items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", t ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: t ? "Settings" : void 0,
		children: [/* @__PURE__ */ C(M, { className: "h-3.5 w-3.5 shrink-0" }), !t && /* @__PURE__ */ C("span", {
			className: "truncate text-xs",
			children: "Settings"
		})]
	}), s && P(/* @__PURE__ */ w("div", {
		ref: y,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-64 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ C("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Mode"
			}),
			[
				{
					value: "dark",
					label: "Dark",
					Icon: j
				},
				{
					value: "light",
					label: "Light",
					Icon: N
				},
				{
					value: "system",
					label: "System",
					Icon: A
				}
			].map(({ value: e, label: t, Icon: n }) => /* @__PURE__ */ w("button", {
				type: "button",
				onClick: () => R(e),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ C(n, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ C("span", {
						className: "flex-1 text-left",
						children: t
					}),
					L === e && /* @__PURE__ */ C(E, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, e)),
			!O && !f(D) && /* @__PURE__ */ w(S, { children: [
				/* @__PURE__ */ C("div", { className: "border-border my-1 border-t" }),
				/* @__PURE__ */ C("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accent"
				}),
				/* @__PURE__ */ C("div", {
					className: "flex flex-col gap-2 px-3 pb-2",
					children: /* @__PURE__ */ C(g, { compact: !0 })
				})
			] }),
			/* @__PURE__ */ C("div", { className: "border-border my-1 border-t" }),
			/* @__PURE__ */ w("button", {
				type: "button",
				onClick: () => {
					F(!k), z({
						tone: "info",
						message: k ? "Animations enabled" : "Animations disabled"
					});
				},
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ C(T, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ C("span", {
						className: "flex-1 text-left",
						children: "Reduced Motion"
					}),
					k && /* @__PURE__ */ C(E, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}),
			B && /* @__PURE__ */ w(S, { children: [/* @__PURE__ */ C("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ w("button", {
				type: "button",
				onClick: U,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ C(M, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ C("span", {
					className: "flex-1 text-left",
					children: r
				})]
			})] })
		]
	}), m ?? document.body)] });
}
function H({ navSections: r, brand: i, accounts: a = [], initialAccountIndex: s, onAccountChange: c, onSignOut: l, signOutPath: u, signOutLabel: f, hideSettingsFooter: p, showResizeHandle: h, settingsPath: g, settingsLabel: v, onOpenSettings: b, currentPath: S, onNavigate: T, headerActions: E, className: O, ref: k, id: A, ...j }) {
	t("Sidebar", O);
	let M = T ?? _(o), { sidebarCollapsed: N, sidebarWidth: P, setSidebarWidth: I } = d(), [z, H] = x(/* @__PURE__ */ new Set()), U = y(), W = A ?? U, [G, K] = x(!1);
	function q(e) {
		H((t) => {
			let n = new Set(t);
			return n.has(e) ? n.delete(e) : n.add(e), n;
		});
	}
	return /* @__PURE__ */ w("aside", {
		...j,
		ref: k,
		id: W,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary relative hidden shrink-0 flex-col border-r md:flex", !G && "transition-[width] duration-[200ms] ease-out", "border-border", O),
		style: { width: N ? F : P },
		children: [
			!N && /* @__PURE__ */ C(m, {
				controls: W,
				showGrip: h,
				label: "Resize sidebar",
				side: "left",
				value: P,
				min: 140,
				max: 400,
				onResize: (e) => I(n(e ?? 220, 140, 400)),
				onResizing: K
			}),
			/* @__PURE__ */ C("div", {
				className: "border-border flex shrink-0 items-center border-b px-2",
				style: { height: "var(--topbar-height)" },
				children: /* @__PURE__ */ C(R, {
					brand: i,
					collapsed: N
				})
			}),
			!N && E && /* @__PURE__ */ C("div", {
				className: "border-border shrink-0 border-b px-2 py-2",
				children: E
			}),
			/* @__PURE__ */ C("nav", {
				className: "flex-1 overflow-y-auto px-2 py-2",
				children: r.map((t, n) => {
					let r = z.has(t.title);
					return /* @__PURE__ */ w("div", {
						className: "mb-4",
						children: [N ? n > 0 && /* @__PURE__ */ C("hr", { className: "border-border mx-auto my-1.5 w-4/5" }) : /* @__PURE__ */ w("button", {
							type: "button",
							onClick: () => q(t.title),
							className: "text-2xs-f text-text-tertiary hover:text-text-secondary font-label flex w-full cursor-pointer items-center gap-1 px-2 text-left font-semibold tracking-wider uppercase",
							style: {
								paddingTop: "0.35em",
								paddingBottom: "0.35em"
							},
							children: [/* @__PURE__ */ C("span", {
								className: "min-w-0 flex-1",
								children: t.title
							}), /* @__PURE__ */ C(D, { className: e("h-3 w-3 shrink-0 transition-transform", r && "-rotate-90") })]
						}), (!r || N) && /* @__PURE__ */ C("ul", {
							className: "flex flex-col gap-1",
							children: t.items.map((e) => /* @__PURE__ */ C("li", { children: /* @__PURE__ */ C(L, {
								item: e,
								collapsed: N,
								currentPath: S,
								onNavigate: T
							}) }, e.path))
						})]
					}, t.title);
				})
			}),
			(!p || a.length > 0) && /* @__PURE__ */ w("div", {
				className: "shrink-0 px-2 py-1.5",
				children: [!p && /* @__PURE__ */ C(V, {
					collapsed: N,
					settingsPath: g,
					settingsLabel: v,
					onOpenSettings: b,
					onNavigate: M
				}), a.length > 0 && /* @__PURE__ */ C("div", {
					className: e(!p && "border-border mt-2 border-t pt-2"),
					children: /* @__PURE__ */ C(B, {
						collapsed: N,
						accounts: a,
						initialAccountIndex: s,
						onAccountChange: c,
						onSignOut: l,
						signOutPath: u,
						signOutLabel: f,
						onNavigate: M
					})
				})]
			})
		]
	});
}
//#endregion
export { H as Sidebar };
