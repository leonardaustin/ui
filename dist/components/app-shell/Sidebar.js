import { cn as e } from "../../lib/cn.js";
import { useClassNameWarning as t } from "../../lib/dev.js";
import { clamp as n } from "../../lib/math.js";
import { handleAppShellNavigate as r, isAppShellPathActive as i, navigateToPath as a } from "./navigation.js";
import { NavigateContext as o } from "../../providers/NavigateContext.js";
import { Anchor as s } from "../../providers/LinkProvider.js";
import { usePortalContainer as c } from "../../hooks/usePortalContainer.js";
import { NavSection as l } from "./NavSection.js";
import { useAnchoredPopup as u } from "../../hooks/useAnchoredPopup.js";
import { useDismiss as d } from "../../hooks/useDismiss.js";
import { useSettings as f } from "../../hooks/useSettings.js";
import { usesThemeAccent as p } from "../../providers/accentColors.js";
import { Avatar as m } from "../ui/Avatar.js";
import { ResizeHandle as h } from "../ui/ResizeHandle.js";
import { useToast as g } from "../ui/Toast.js";
import { StudioAccentControls as _ } from "./StudioAccentControls.js";
import { use as v, useCallback as y, useId as b, useRef as x, useState as S } from "react";
import { Fragment as C, jsx as w, jsxs as T } from "react/jsx-runtime";
import { Accessibility as E, Check as D, ChevronsUpDown as O, LogOut as k, Monitor as A, Moon as j, Settings as M, Sun as N } from "lucide-react";
import { createPortal as P } from "react-dom";
//#region src/components/app-shell/Sidebar.tsx
var F = 48, I = {
	side: "right",
	align: "end",
	gap: 6
};
function L({ item: t, collapsed: n, currentPath: a, onNavigate: o }) {
	let c = i(t, a);
	return /* @__PURE__ */ T(s, {
		href: t.path,
		onClick: (e) => r(e, t.path, o),
		"aria-current": c ? "page" : void 0,
		className: e("ui-sidebar-link font-navigation relative flex items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", n ? "mx-auto w-[2em] justify-center" : "", c ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: n ? t.label : void 0,
		children: [
			c && /* @__PURE__ */ w("div", {
				className: "ui-sidebar-link-marker bg-accent absolute left-0 w-0.5 rounded-md",
				style: {
					top: "0.3em",
					bottom: "0.3em"
				}
			}),
			/* @__PURE__ */ w("span", {
				className: "shrink-0",
				children: /* @__PURE__ */ w(t.icon, { className: "h-3.5 w-3.5" })
			}),
			!n && /* @__PURE__ */ w("span", {
				className: "ui-sidebar-link-label min-w-0 flex-1 truncate text-xs",
				children: t.label
			}),
			!n && t.badge && /* @__PURE__ */ w("span", {
				className: "ml-auto shrink-0",
				children: t.badge
			})
		]
	});
}
function R({ brand: t, collapsed: n }) {
	let r = t.icon, i = t.name.trim().charAt(0).toUpperCase();
	return t.logo && !n ? /* @__PURE__ */ w("div", {
		className: "flex min-w-0 items-center gap-2 px-2",
		children: t.logo
	}) : /* @__PURE__ */ T("div", {
		className: e("flex min-w-0 items-center gap-2 px-2", n && "mx-auto justify-center px-0"),
		children: [r ? /* @__PURE__ */ w(r, { className: "text-accent h-3.5 w-3.5 shrink-0" }) : n && i && /* @__PURE__ */ w("span", {
			className: "text-accent-fg shrink-0 text-xs font-bold",
			children: i
		}), !n && /* @__PURE__ */ w("span", {
			className: "text-text-primary truncate text-xs font-semibold",
			children: t.name
		})]
	});
}
function z(e) {
	return e.role ?? e.email;
}
function B({ collapsed: t, accounts: n, initialAccountIndex: r = 0, onAccountChange: i, onSignOut: o, signOutPath: s, signOutLabel: l = "Sign out", onNavigate: f }) {
	let [p, h] = S(!1), g = c(), [_, v] = S(() => Math.min(r, Math.max(n.length - 1, 0))), b = x(null), E = x(null), A = y(() => h(!1), []);
	d(p, A, [E], [b]), u(p, b, E, {
		...I,
		onAnchorHidden: A
	});
	let j = n[_] ?? n[0], M = !!(o || s);
	function N() {
		h(!p);
	}
	function F(e, t) {
		v(t), i?.(e, t), h(!1);
	}
	function L() {
		h(!1), o ? o() : s && a(s, f);
	}
	return j ? /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ T("button", {
		type: "button",
		ref: b,
		onClick: N,
		className: e("font-navigation flex w-full cursor-pointer items-center gap-2 rounded px-2 transition-colors duration-[100ms]", "text-text-secondary hover:text-text-primary hover:bg-bg-hover", t && "justify-center px-0"),
		style: { height: "2.5em" },
		title: t ? j.name : void 0,
		children: [/* @__PURE__ */ w(m, {
			name: j.name,
			src: j.avatarSrc,
			size: "sm"
		}), !t && /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ T("div", {
			className: "min-w-0 flex-1 text-left",
			children: [/* @__PURE__ */ w("p", {
				className: "text-text-primary truncate text-xs leading-tight font-medium",
				children: j.name
			}), z(j) && /* @__PURE__ */ w("p", {
				className: "text-2xs text-text-tertiary truncate leading-tight",
				children: z(j)
			})]
		}), /* @__PURE__ */ w(O, { className: "text-text-tertiary h-3 w-3 shrink-0" })] })]
	}), p && P(/* @__PURE__ */ T("div", {
		ref: E,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-56 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ w("p", {
				className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
				children: "Accounts"
			}),
			n.map((e, t) => /* @__PURE__ */ T("button", {
				type: "button",
				onClick: () => F(e, t),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-8 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ w(m, {
						name: e.name,
						src: e.avatarSrc,
						size: "sm"
					}),
					/* @__PURE__ */ T("div", {
						className: "min-w-0 flex-1 text-left",
						children: [/* @__PURE__ */ w("p", {
							className: "text-text-primary truncate text-xs leading-tight",
							children: e.name
						}), e.email && /* @__PURE__ */ w("p", {
							className: "text-2xs text-text-tertiary truncate leading-tight",
							children: e.email
						})]
					}),
					t === _ && /* @__PURE__ */ w(D, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, `${e.name}-${e.email ?? t}`)),
			M && /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ T("button", {
				type: "button",
				onClick: L,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ w(k, { className: "h-3.5 w-3.5" }), /* @__PURE__ */ w("span", { children: l })]
			})] })
		]
	}), g ?? document.body)] }) : null;
}
function V({ collapsed: t, settingsPath: n, settingsLabel: r = "All Settings", onOpenSettings: i, onNavigate: o }) {
	let [s, l] = S(!1), m = c(), h = x(null), v = x(null), { resolvedTheme: b, fixedAccent: O, reducedMotion: k, setReducedMotion: F, colorMode: L, setColorMode: R } = f(), { toast: z } = g(), B = !!(n || i), V = y(() => l(!1), []);
	d(s, V, [v], [h]), u(s, h, v, {
		...I,
		onAnchorHidden: V
	});
	function H() {
		l(!s);
	}
	function U() {
		l(!1), i ? i() : n && a(n, o);
	}
	return /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ T("button", {
		type: "button",
		ref: h,
		onClick: H,
		className: e("font-navigation relative flex w-full items-center gap-2 rounded px-2", "cursor-pointer transition-colors duration-[100ms]", t ? "mx-auto w-[2em] justify-center" : "", s ? "bg-accent-muted text-accent-fg" : "text-text-secondary hover:text-text-primary hover:bg-bg-hover"),
		style: { height: "2em" },
		title: t ? "Settings" : void 0,
		children: [/* @__PURE__ */ w(M, { className: "h-3.5 w-3.5 shrink-0" }), !t && /* @__PURE__ */ w("span", {
			className: "truncate text-xs",
			children: "Settings"
		})]
	}), s && P(/* @__PURE__ */ T("div", {
		ref: v,
		className: "ui-glass ui-glass-popover bg-bg-tertiary border-border-strong animate-scale-in fixed top-0 left-0 z-[100] w-64 rounded-md border py-1 shadow-lg",
		children: [
			/* @__PURE__ */ w("p", {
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
			].map(({ value: e, label: t, Icon: n }) => /* @__PURE__ */ T("button", {
				type: "button",
				onClick: () => R(e),
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ w(n, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ w("span", {
						className: "flex-1 text-left",
						children: t
					}),
					L === e && /* @__PURE__ */ w(D, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}, e)),
			!O && !p(b) && /* @__PURE__ */ T(C, { children: [
				/* @__PURE__ */ w("div", { className: "border-border my-1 border-t" }),
				/* @__PURE__ */ w("p", {
					className: "text-2xs-f text-text-tertiary font-label px-3 py-1.5 font-semibold tracking-wider uppercase",
					children: "Accent"
				}),
				/* @__PURE__ */ w("div", {
					className: "flex flex-col gap-2 px-3 pb-2",
					children: /* @__PURE__ */ w(_, { compact: !0 })
				})
			] }),
			/* @__PURE__ */ w("div", { className: "border-border my-1 border-t" }),
			/* @__PURE__ */ T("button", {
				type: "button",
				onClick: () => {
					F(!k), z({
						tone: "info",
						message: k ? "Animations enabled" : "Animations disabled"
					});
				},
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [
					/* @__PURE__ */ w(E, { className: "h-3.5 w-3.5 shrink-0" }),
					/* @__PURE__ */ w("span", {
						className: "flex-1 text-left",
						children: "Reduced Motion"
					}),
					k && /* @__PURE__ */ w(D, { className: "text-accent h-3.5 w-3.5 shrink-0" })
				]
			}),
			B && /* @__PURE__ */ T(C, { children: [/* @__PURE__ */ w("div", { className: "border-border my-1 border-t" }), /* @__PURE__ */ T("button", {
				type: "button",
				onClick: U,
				className: "text-text-secondary hover:text-text-primary hover:bg-bg-hover font-navigation flex h-7 w-full cursor-pointer items-center gap-2.5 px-3 text-xs transition-colors duration-[100ms]",
				children: [/* @__PURE__ */ w(M, { className: "h-3.5 w-3.5 shrink-0" }), /* @__PURE__ */ w("span", {
					className: "flex-1 text-left",
					children: r
				})]
			})] })
		]
	}), m ?? document.body)] });
}
function H({ navSections: r, brand: i, accounts: a = [], initialAccountIndex: s, onAccountChange: c, onSignOut: u, signOutPath: d, signOutLabel: p, hideSettingsFooter: m, showResizeHandle: g, settingsPath: _, settingsLabel: y, onOpenSettings: x, currentPath: C, onNavigate: E, headerActions: D, className: O, ref: k, id: A, ...j }) {
	t("Sidebar", O);
	let M = E ?? v(o), { sidebarCollapsed: N, sidebarWidth: P, setSidebarWidth: I } = f(), z = b(), H = A ?? z, [U, W] = S(!1);
	return /* @__PURE__ */ T("aside", {
		...j,
		ref: k,
		id: H,
		className: e("ui-glass ui-glass-chrome bg-bg-secondary relative hidden shrink-0 flex-col border-r md:flex", !U && "transition-[width] duration-[200ms] ease-out", "border-border", O),
		style: { width: N ? F : P },
		children: [
			!N && /* @__PURE__ */ w(h, {
				controls: H,
				showGrip: g,
				label: "Resize sidebar",
				side: "left",
				value: P,
				min: 140,
				max: 400,
				onResize: (e) => I(n(e ?? 220, 140, 400)),
				onResizing: W
			}),
			/* @__PURE__ */ w("div", {
				className: "border-border flex shrink-0 items-center border-b px-2",
				style: { height: "var(--topbar-height)" },
				children: /* @__PURE__ */ w(R, {
					brand: i,
					collapsed: N
				})
			}),
			!N && D && /* @__PURE__ */ w("div", {
				className: "border-border shrink-0 border-b px-2 py-2",
				children: D
			}),
			/* @__PURE__ */ w("nav", {
				className: "flex-1 overflow-y-auto px-2 py-2",
				children: r.map((e, t) => /* @__PURE__ */ T(l, {
					section: e,
					currentPath: C,
					rail: N,
					children: [N && t > 0 && /* @__PURE__ */ w("hr", { className: "border-border mx-auto my-1.5 w-4/5" }), /* @__PURE__ */ w("ul", {
						className: "flex flex-col gap-1",
						children: e.items.map((e) => /* @__PURE__ */ w("li", { children: /* @__PURE__ */ w(L, {
							item: e,
							collapsed: N,
							currentPath: C,
							onNavigate: E
						}) }, e.path))
					})]
				}, e.title))
			}),
			(!m || a.length > 0) && /* @__PURE__ */ T("div", {
				className: "shrink-0 px-2 py-1.5",
				children: [!m && /* @__PURE__ */ w(V, {
					collapsed: N,
					settingsPath: _,
					settingsLabel: y,
					onOpenSettings: x,
					onNavigate: M
				}), a.length > 0 && /* @__PURE__ */ w("div", {
					className: e(!m && "border-border mt-2 border-t pt-2"),
					children: /* @__PURE__ */ w(B, {
						collapsed: N,
						accounts: a,
						initialAccountIndex: s,
						onAccountChange: c,
						onSignOut: u,
						signOutPath: d,
						signOutLabel: p,
						onNavigate: M
					})
				})]
			})
		]
	});
}
//#endregion
export { H as Sidebar };
