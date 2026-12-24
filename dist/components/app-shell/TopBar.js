import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { drawerVisibilityClass as r, handleAppShellNavigate as i, isAppShellPathActive as a } from "./navigation.js";
import { Anchor as o } from "../../providers/LinkProvider.js";
import { DEFAULT_COMMAND_PALETTE_SHORTCUT as s, openCommandPalette as c } from "./commandPaletteEvents.js";
import { useSettings as l } from "../../hooks/useSettings.js";
import { ButtonBase as u } from "../ui/Button.js";
import { DropdownMenu as d } from "../ui/DropdownMenu.js";
import { useOverflowItems as f } from "../ui/useOverflowItems.js";
import { Breadcrumbs as p } from "./Breadcrumbs.js";
import { ThemeMenu as m } from "./ThemeMenu.js";
import { useRef as h } from "react";
import { Fragment as g, jsx as _, jsxs as v } from "react/jsx-runtime";
import { Ellipsis as y, Menu as b, Monitor as x, Moon as S, PanelLeft as C, PanelLeftDashed as w, Search as T, Sun as E } from "lucide-react";
//#region src/components/app-shell/TopBar.tsx
var D = [
	"dark",
	"light",
	"system"
], O = {
	dark: S,
	light: E,
	system: x
}, k = {
	dark: "Dark",
	light: "Light",
	system: "System"
};
function A({ onMobileMenuToggle: i, showSidebar: a = !0, breadcrumbs: o, navItems: u = [], navLabel: d = "Primary", showCommandTrigger: f = !0, commandTriggerLabel: h = "Search", commandShortcut: y = s, currentPath: x, onNavigate: S, onCommandTrigger: E, actions: A, className: M, ref: N, ...P }) {
	n("TopBar", M), t(u.every((e) => !!e.icon), "TopBar:icon", "[ui/TopBar] Provide an icon for every link (N4). See RULEBOOK.md#n4.");
	let { sidebarCollapsed: F, setSidebarCollapsed: I, colorMode: L, hideColorModeToggle: R, setColorMode: z, fixedThemePair: B } = l();
	function V() {
		z(D[(D.indexOf(L) + 1) % D.length]);
	}
	let H = O[L], U = u.length > 0;
	return /* @__PURE__ */ v("header", {
		ref: N,
		...P,
		className: e("ui-top-bar ui-glass ui-glass-chrome border-border bg-bg-secondary font-navigation flex shrink-0 items-center justify-between border-b px-3", M),
		children: [/* @__PURE__ */ v("div", {
			className: e("flex min-w-0 items-center gap-2", U && "mr-2 flex-1"),
			children: [
				/* @__PURE__ */ _("button", {
					type: "button",
					onClick: i,
					className: e("ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded", r(U, a)),
					"aria-label": "Toggle menu",
					children: /* @__PURE__ */ _(b, { className: "h-4 w-4" })
				}),
				a && /* @__PURE__ */ _("button", {
					type: "button",
					onClick: () => I(!F),
					className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded md:flex",
					"aria-label": F ? "Expand sidebar" : "Collapse sidebar",
					children: _(F ? w : C, { className: "h-4 w-4" })
				}),
				o !== !1 && /* @__PURE__ */ v(g, { children: [/* @__PURE__ */ _("div", { className: "bg-border hidden h-4 w-px shrink-0 md:block" }), /* @__PURE__ */ _(p, {
					...o ?? { homeLabel: "Dashboard" },
					currentPath: x,
					onNavigate: S
				})] }),
				U && /* @__PURE__ */ _(j, {
					alignLeft: !a,
					items: u,
					label: d,
					currentPath: x,
					onNavigate: S
				})
			]
		}), /* @__PURE__ */ v("div", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				A,
				f && /* @__PURE__ */ v("button", {
					type: "button",
					"aria-label": h,
					title: h,
					onClick: E ?? (() => c()),
					className: e("ui-command-trigger text-text-tertiary bg-bg-primary border-border hover:border-border-strong hover:text-text-secondary font-navigation h-6 cursor-pointer items-center gap-2 rounded-md border px-2 transition-colors duration-[100ms]", a ? "hidden sm:flex" : "ui-command-wide flex"),
					children: [
						/* @__PURE__ */ _(T, { className: "h-3 w-3" }),
						/* @__PURE__ */ _("span", {
							className: "text-2xs",
							children: h
						}),
						/* @__PURE__ */ _("kbd", {
							className: "text-2xs font-mono opacity-60",
							children: y.label
						})
					]
				}),
				!R && /* @__PURE__ */ _("button", {
					type: "button",
					onClick: V,
					className: "ui-top-bar-icon-button text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded",
					"aria-label": `Color mode: ${k[L]}. Click to cycle.`,
					title: k[L],
					children: /* @__PURE__ */ _(H, { className: "h-4 w-4" })
				}),
				!B && /* @__PURE__ */ _(m, {})
			]
		})]
	});
}
function j({ alignLeft: t, items: n, label: r, currentPath: s, onNavigate: c }) {
	let l = h(null), p = (e) => `${e.label}-${e.path}`, m = (e) => a(e, s), { overflow: g, hidden: b, moreProps: x } = f(l, n, p, m), S = `More ${r} links`;
	function C(e) {
		return {
			href: e.href ?? e.path,
			target: e.target,
			rel: e.rel ?? (e.target === "_blank" ? "noreferrer" : void 0),
			"aria-current": m(e) ? "page" : void 0
		};
	}
	let w = g.map((e) => ({
		...C(e),
		label: e.label,
		icon: e.icon && /* @__PURE__ */ _(e.icon, { className: "h-3.5 w-3.5" }),
		badge: e.badge
	})), T = /* @__PURE__ */ _("div", {
		ref: l,
		className: "relative flex min-w-0 items-center gap-1",
		children: n.map((t, n) => {
			let r = t.icon, a = C(t);
			return /* @__PURE__ */ v(o, {
				...a,
				reloadDocument: t.reloadDocument,
				onClick: (e) => {
					t.reloadDocument || i(e, t.path, c);
				},
				className: e("ui-top-bar-link font-navigation flex h-6 w-max max-w-40 shrink-0 items-center gap-1 rounded px-2 text-xs transition-colors duration-[100ms]", b(t, n) && "invisible absolute left-0", a["aria-current"] ? "bg-accent-muted text-accent-fg" : "text-text-tertiary hover:bg-bg-hover hover:text-text-primary"),
				children: [
					r && /* @__PURE__ */ _(r, { className: "h-3 w-3 shrink-0" }),
					/* @__PURE__ */ _("span", {
						className: "truncate",
						children: t.label
					}),
					t.badge && /* @__PURE__ */ _("span", {
						className: "shrink-0",
						children: t.badge
					})
				]
			}, p(t));
		})
	});
	return /* @__PURE__ */ v("nav", {
		className: e("hidden w-10 shrink-0 grow items-center gap-1 overflow-hidden py-1 lg:flex", !t && "justify-end"),
		"aria-label": r,
		children: [T, g.length > 0 && /* @__PURE__ */ _(d, {
			trigger: /* @__PURE__ */ _(u, {
				...x,
				variant: "icon",
				size: "xs",
				hideLabel: !0,
				icon: y,
				"aria-label": S,
				title: S
			}),
			items: w,
			align: "left",
			renderLink: (e, t) => {
				let n = g[w.indexOf(t)];
				return /* @__PURE__ */ _(o, {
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
export { A as TopBar };
