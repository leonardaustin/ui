import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { drawerVisibilityClass as r, handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { DEFAULT_COMMAND_PALETTE_SHORTCUT as s, openCommandPalette as c } from "./commandPaletteEvents.js";
import { Brand as l } from "./MobileDrawer.js";
import { useSettings as u } from "../../hooks/useSettings.js";
import { ButtonBase as d } from "../ui/Button.js";
import { DropdownMenu as f } from "../ui/DropdownMenu.js";
import { useOverflowItems as p } from "../ui/useOverflowItems.js";
import { Breadcrumbs as m } from "./Breadcrumbs.js";
import { ThemeMenu as h } from "./ThemeMenu.js";
import { useRef as g } from "react";
import { Fragment as _, jsx as v, jsxs as y } from "react/jsx-runtime";
import { Ellipsis as b, Menu as x, Monitor as S, Moon as C, PanelLeft as w, PanelLeftDashed as T, Search as E, Sun as D } from "lucide-react";
//#region src/components/app-shell/TopBar.tsx
var O = [
	"dark",
	"light",
	"system"
], k = {
	dark: C,
	light: D,
	system: S
}, A = {
	dark: "Dark",
	light: "Light",
	system: "System"
};
function j({ onMobileMenuToggle: a, brand: d, showSidebar: f = !0, breadcrumbs: p, navItems: g = [], navLabel: b = "Primary", showCommandTrigger: S = !0, commandTriggerLabel: C = "Search", commandShortcut: D = s, currentPath: j, onNavigate: N, onCommandTrigger: P, actions: F, className: I, ref: L, ...R }) {
	n("TopBar", I), t(g.every((e) => !!e.icon), "TopBar:icon", "[ui/TopBar] Provide an icon for every link (N4). See RULEBOOK.md#n4.");
	let { sidebarCollapsed: z, setSidebarCollapsed: B, colorMode: V, hideColorModeToggle: H, setColorMode: U, fixedThemePair: W } = u();
	function G() {
		U(O[(O.indexOf(V) + 1) % O.length]);
	}
	let K = k[V], q = g.length > 0;
	return /* @__PURE__ */ y("header", {
		ref: L,
		...R,
		className: e("ui-top-bar ui-glass ui-glass-chrome border-border bg-bg-secondary font-navigation flex shrink-0 items-center justify-between border-b px-3", I),
		children: [/* @__PURE__ */ y("div", {
			className: e("flex min-w-0 items-center gap-2", q && "mr-2 flex-1"),
			children: [
				/* @__PURE__ */ v("button", {
					type: "button",
					onClick: a,
					className: e("ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded", r(q, f)),
					"aria-label": "Toggle menu",
					children: /* @__PURE__ */ v(x, { className: "h-4 w-4" })
				}),
				f && /* @__PURE__ */ v("button", {
					type: "button",
					onClick: () => B(!z),
					className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded md:flex",
					"aria-label": z ? "Expand sidebar" : "Collapse sidebar",
					children: v(z ? T : w, { className: "h-4 w-4" })
				}),
				d && !f && p === !1 && (d.logo ? /* @__PURE__ */ v(l, { brand: d }) : /* @__PURE__ */ v(o, {
					href: "/",
					onClick: (e) => i(e, "/", N),
					className: "min-w-0 max-w-48",
					children: /* @__PURE__ */ v(l, { brand: d })
				})),
				p !== !1 && /* @__PURE__ */ y(_, { children: [/* @__PURE__ */ v("div", { className: "bg-border hidden h-4 w-px shrink-0 md:block" }), /* @__PURE__ */ v(m, {
					...p ?? { homeLabel: "Dashboard" },
					currentPath: j,
					onNavigate: N
				})] }),
				q && /* @__PURE__ */ v(M, {
					alignLeft: !f,
					items: g,
					label: b,
					currentPath: j,
					onNavigate: N
				})
			]
		}), /* @__PURE__ */ y("div", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				F,
				S && /* @__PURE__ */ y("button", {
					type: "button",
					"aria-label": C,
					title: C,
					onClick: P ?? (() => c()),
					className: e("ui-command-trigger text-text-tertiary bg-bg-primary border-border hover:border-border-strong hover:text-text-secondary font-navigation h-6 cursor-pointer items-center gap-2 rounded-md border px-2 transition-colors duration-[100ms]", f ? "hidden sm:flex" : "ui-command-wide flex"),
					children: [
						/* @__PURE__ */ v(E, { className: "h-3 w-3" }),
						/* @__PURE__ */ v("span", {
							className: "text-2xs",
							children: C
						}),
						/* @__PURE__ */ v("kbd", {
							className: "text-2xs font-mono opacity-60",
							children: D.label
						})
					]
				}),
				!H && /* @__PURE__ */ v("button", {
					type: "button",
					onClick: G,
					className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded",
					"aria-label": `Color mode: ${A[V]}. Click to cycle.`,
					title: A[V],
					children: /* @__PURE__ */ v(K, { className: "h-4 w-4" })
				}),
				!W && /* @__PURE__ */ v(h, {})
			]
		})]
	});
}
function M({ alignLeft: t, items: n, label: r, currentPath: s, onNavigate: c }) {
	let l = g(null), u = (e) => `${e.label}-${e.path}`, m = (e) => a(e, s), { overflow: h, hidden: _, moreProps: x } = p(l, n, u, m), S = `More ${r} links`;
	function C(e) {
		return {
			href: e.href ?? e.path,
			target: e.target,
			rel: e.rel ?? (e.target === "_blank" ? "noreferrer" : void 0),
			"aria-current": m(e) ? "page" : void 0
		};
	}
	let w = h.map((e) => ({
		...C(e),
		label: e.label,
		icon: e.icon && /* @__PURE__ */ v(e.icon, { className: "h-3.5 w-3.5" }),
		badge: e.badge
	})), T = /* @__PURE__ */ v("div", {
		ref: l,
		className: "relative flex min-w-0 items-center gap-1",
		children: n.map((t, n) => {
			let r = t.icon, a = C(t);
			return /* @__PURE__ */ y(o, {
				...a,
				reloadDocument: t.reloadDocument,
				onClick: (e) => {
					t.reloadDocument || i(e, t.path, c);
				},
				className: e("ui-top-bar-link font-navigation flex h-6 w-max max-w-40 shrink-0 items-center gap-1 rounded px-2 text-xs transition-colors duration-[100ms]", _(t, n) && "invisible absolute left-0", a["aria-current"] ? "bg-accent-muted text-accent-fg" : "text-text-tertiary hover:bg-bg-hover hover:text-text-primary"),
				children: [
					r && /* @__PURE__ */ v(r, { className: "h-3 w-3 shrink-0" }),
					/* @__PURE__ */ v("span", {
						className: "truncate",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ v("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}, u(t));
		})
	});
	return /* @__PURE__ */ y("nav", {
		className: e("hidden w-10 shrink-0 grow items-center gap-1 overflow-hidden py-1 lg:flex", !t && "justify-end"),
		"aria-label": r,
		children: [T, h.length > 0 && /* @__PURE__ */ v(f, {
			trigger: /* @__PURE__ */ v(d, {
				...x,
				variant: "icon",
				size: "xs",
				hideLabel: !0,
				icon: b,
				"aria-label": S,
				title: S
			}),
			items: w,
			align: "left",
			renderLink: (e, t) => {
				let n = h[w.indexOf(t)];
				return /* @__PURE__ */ v(o, {
					...e,
					reloadDocument: n.reloadDocument,
					onClick: (t) => {
						e.onClick?.(t), n.reloadDocument || i(t, n.path, c);
					}
				});
			}
		})]
	});
}
//#endregion
export { j as TopBar };
