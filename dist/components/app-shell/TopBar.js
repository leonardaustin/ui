import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { drawerVisibilityClass as r, handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { DEFAULT_COMMAND_PALETTE_SHORTCUT as s, openCommandPalette as c } from "./commandPaletteEvents.js";
import { useSettings as l } from "../../hooks/useSettings.js";
import { ColorModeSwitch as u } from "./ColorModeSwitch.js";
import { Brand as d } from "./MobileDrawer.js";
import { ButtonBase as f } from "../ui/Button.js";
import { DropdownMenu as p } from "../ui/DropdownMenu.js";
import { useOverflowItems as m } from "../ui/useOverflowItems.js";
import { Breadcrumbs as h } from "./Breadcrumbs.js";
import { ThemeMenu as g } from "./ThemeMenu.js";
import { useRef as _ } from "react";
import { Fragment as v, jsx as y, jsxs as b } from "react/jsx-runtime";
import { Ellipsis as x, Menu as S, PanelLeft as C, PanelLeftDashed as w, Search as T } from "lucide-react";
//#region src/components/app-shell/TopBar.tsx
function E({ onMobileMenuToggle: i, brand: a, showSidebar: o = !0, breadcrumbs: f, navItems: p = [], navLabel: m = "Primary", showCommandTrigger: _ = !0, commandTriggerLabel: x = "Search", commandShortcut: E = s, currentPath: O, onNavigate: k, showThemeControls: A = !0, onCommandTrigger: j, actions: M, className: N, ref: P, ...F }) {
	n("TopBar", N), t(p.every((e) => !!e.icon), "TopBar:icon", "[ui/TopBar] Provide an icon for every link (N4). See RULEBOOK.md#n4.");
	let { sidebarCollapsed: I, setSidebarCollapsed: L, hideColorModeToggle: R, fixedThemePair: z } = l(), B = p.length > 0;
	return /* @__PURE__ */ b("header", {
		ref: P,
		...F,
		className: e("ui-top-bar ui-glass ui-glass-chrome border-border bg-bg-secondary font-navigation flex shrink-0 items-center justify-between border-b px-3", N),
		children: [/* @__PURE__ */ b("div", {
			className: e("flex min-w-0 items-center gap-2", B && "mr-2 flex-1"),
			children: [
				/* @__PURE__ */ y("button", {
					type: "button",
					onClick: i,
					className: e("ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded", r(B, o)),
					"aria-label": "Toggle menu",
					children: /* @__PURE__ */ y(S, { className: "h-4 w-4" })
				}),
				o && /* @__PURE__ */ y("button", {
					type: "button",
					onClick: () => L(!I),
					className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded md:flex",
					"aria-label": I ? "Expand sidebar" : "Collapse sidebar",
					children: y(I ? w : C, { className: "h-4 w-4" })
				}),
				a && !o && f === !1 && /* @__PURE__ */ y(d, {
					brand: a,
					onNavigate: k,
					topBar: !0
				}),
				f !== !1 && /* @__PURE__ */ b(v, { children: [/* @__PURE__ */ y("div", { className: "bg-border hidden h-4 w-px shrink-0 md:block" }), /* @__PURE__ */ y(h, {
					...f ?? { homeLabel: "Dashboard" },
					currentPath: O,
					onNavigate: k
				})] }),
				B && /* @__PURE__ */ y(D, {
					alignLeft: !o,
					items: p,
					label: m,
					currentPath: O,
					onNavigate: k
				})
			]
		}), /* @__PURE__ */ b("div", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				M,
				_ && /* @__PURE__ */ b("button", {
					type: "button",
					"aria-label": x,
					title: x,
					onClick: j ?? (() => c()),
					className: e("ui-command-trigger text-text-tertiary bg-bg-primary border-border hover:border-border-strong hover:text-text-secondary font-navigation h-6 cursor-pointer items-center gap-2 rounded-md border px-2 transition-colors duration-[100ms]", o ? "hidden sm:flex" : "ui-command-wide flex"),
					children: [
						/* @__PURE__ */ y(T, { className: "h-3 w-3" }),
						/* @__PURE__ */ y("span", {
							className: "text-2xs",
							children: x
						}),
						/* @__PURE__ */ y("kbd", {
							className: "text-2xs font-mono opacity-60",
							children: E.label
						})
					]
				}),
				A && !R && /* @__PURE__ */ y(u, { compact: !0 }),
				A && !z && /* @__PURE__ */ y(g, {})
			]
		})]
	});
}
function D({ alignLeft: t, items: n, label: r, currentPath: s, onNavigate: c }) {
	let l = _(null), u = (e) => `${e.label}-${e.path}`, d = (e) => a(e, s), { overflow: h, hidden: g, moreProps: v } = m(l, n, u, d), S = `More ${r} links`;
	function C(e) {
		return {
			href: e.href ?? e.path,
			target: e.target,
			rel: e.rel ?? (e.target === "_blank" ? "noreferrer" : void 0),
			"aria-current": d(e) ? "page" : void 0
		};
	}
	let w = h.map((e) => ({
		...C(e),
		label: e.label,
		icon: e.icon && /* @__PURE__ */ y(e.icon, { className: "h-3.5 w-3.5" }),
		badge: e.badge
	})), T = /* @__PURE__ */ y("div", {
		ref: l,
		className: "relative flex min-w-0 items-center gap-1",
		children: n.map((t, n) => {
			let r = t.icon, a = C(t);
			return /* @__PURE__ */ b(o, {
				...a,
				reloadDocument: t.reloadDocument,
				onClick: (e) => {
					t.reloadDocument || i(e, t.path, c);
				},
				className: e("ui-top-bar-link font-navigation flex h-6 w-max max-w-40 shrink-0 items-center gap-1 rounded px-2 text-xs transition-colors duration-[100ms]", g(t, n) && "invisible absolute left-0", a["aria-current"] ? "bg-accent-muted text-accent-fg" : "text-text-tertiary hover:bg-bg-hover hover:text-text-primary"),
				children: [
					r && /* @__PURE__ */ y(r, { className: "h-3 w-3 shrink-0" }),
					/* @__PURE__ */ y("span", {
						className: "truncate",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ y("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}, u(t));
		})
	});
	return /* @__PURE__ */ b("nav", {
		className: e("hidden w-10 shrink-0 grow items-center gap-1 overflow-hidden py-1 lg:flex", !t && "justify-end"),
		"aria-label": r,
		children: [T, h.length > 0 && /* @__PURE__ */ y(p, {
			trigger: /* @__PURE__ */ y(f, {
				...v,
				variant: "icon",
				size: "xs",
				hideLabel: !0,
				icon: x,
				"aria-label": S,
				title: S
			}),
			items: w,
			align: "left",
			renderLink: (e, t) => {
				let n = h[w.indexOf(t)];
				return /* @__PURE__ */ y(o, {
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
export { E as TopBar };
