import { cn as e } from "../../lib/cn.js";
import { devCheck as t, useClassNameWarning as n } from "../../lib/dev.js";
import { handleAppShellNavigate as r, isAppShellPathActive as i } from "./navigation.js";
import { Anchor as a } from "../../providers/LinkProvider.js";
import { DEFAULT_COMMAND_PALETTE_SHORTCUT as o, openCommandPalette as s } from "./commandPaletteEvents.js";
import { useSettings as c } from "../../hooks/useSettings.js";
import { ButtonBase as l } from "../ui/Button.js";
import { DropdownMenu as u } from "../ui/DropdownMenu.js";
import { useOverflowItems as d } from "../ui/useOverflowItems.js";
import { Breadcrumbs as f } from "./Breadcrumbs.js";
import { ThemeMenu as p } from "./ThemeMenu.js";
import { useRef as m } from "react";
import { Fragment as h, jsx as g, jsxs as _ } from "react/jsx-runtime";
import { Ellipsis as v, Menu as y, Monitor as b, Moon as x, PanelLeft as S, PanelLeftDashed as C, Search as w, Sun as T } from "lucide-react";
//#region src/components/app-shell/TopBar.tsx
var E = [
	"dark",
	"light",
	"system"
], D = {
	dark: x,
	light: T,
	system: b
}, O = {
	dark: "Dark",
	light: "Light",
	system: "System"
};
function k({ onMobileMenuToggle: r, breadcrumbs: i, navItems: a = [], navLabel: l = "Primary", showCommandTrigger: u = !0, commandTriggerLabel: d = "Search", commandShortcut: m = o, currentPath: v, onNavigate: b, onCommandTrigger: x, actions: T, className: k, ref: j, ...M }) {
	n("TopBar", k), t(a.every((e) => !!e.icon), "TopBar:icon", "[ui/TopBar] Provide an icon for every link (N4). See RULEBOOK.md#n4.");
	let { sidebarCollapsed: N, setSidebarCollapsed: P, colorMode: F, setColorMode: I, fixedThemePair: L } = c();
	function R() {
		I(E[(E.indexOf(F) + 1) % E.length]);
	}
	let z = D[F], B = a.length > 0, V = B || i !== !1;
	return /* @__PURE__ */ _("header", {
		ref: j,
		...M,
		className: e("ui-glass ui-glass-chrome border-border bg-bg-secondary font-navigation flex h-9 shrink-0 items-center justify-between border-b px-3", k),
		style: { height: "var(--topbar-height)" },
		children: [/* @__PURE__ */ _("div", {
			className: e("flex min-w-0 items-center gap-2", B && "mr-2 flex-1"),
			children: [
				/* @__PURE__ */ g("button", {
					type: "button",
					onClick: r,
					className: e("text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded", B ? "lg:hidden" : "md:hidden"),
					"aria-label": "Toggle menu",
					children: /* @__PURE__ */ g(y, { className: "h-4 w-4" })
				}),
				/* @__PURE__ */ g("button", {
					type: "button",
					onClick: () => P(!N),
					className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded md:flex",
					"aria-label": N ? "Expand sidebar" : "Collapse sidebar",
					children: g(N ? C : S, { className: "h-4 w-4" })
				}),
				V && /* @__PURE__ */ _(h, { children: [/* @__PURE__ */ g("div", { className: e("bg-border hidden h-4 w-px shrink-0", B ? "lg:flex" : "md:block") }), B ? /* @__PURE__ */ g(A, {
					items: a,
					label: l,
					currentPath: v,
					onNavigate: b
				}) : i === !1 ? null : /* @__PURE__ */ g(f, {
					...i ?? { homeLabel: "Dashboard" },
					currentPath: v,
					onNavigate: b
				})] })
			]
		}), /* @__PURE__ */ _("div", {
			className: "flex shrink-0 items-center gap-1",
			children: [
				T,
				u && /* @__PURE__ */ _("button", {
					type: "button",
					onClick: x ?? (() => s()),
					className: "text-text-tertiary bg-bg-primary border-border hover:border-border-strong hover:text-text-secondary font-navigation hidden h-6 cursor-pointer items-center gap-2 rounded-md border px-2 transition-colors duration-[100ms] sm:flex",
					children: [
						/* @__PURE__ */ g(w, { className: "h-3 w-3" }),
						/* @__PURE__ */ g("span", {
							className: "text-2xs",
							children: d
						}),
						/* @__PURE__ */ g("kbd", {
							className: "text-2xs font-mono opacity-60",
							children: m.label
						})
					]
				}),
				/* @__PURE__ */ g("button", {
					type: "button",
					onClick: R,
					className: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover flex h-7 w-7 cursor-pointer items-center justify-center rounded",
					"aria-label": `Color mode: ${O[F]}. Click to cycle.`,
					title: O[F],
					children: /* @__PURE__ */ g(z, { className: "h-4 w-4" })
				}),
				!L && /* @__PURE__ */ g(p, {})
			]
		})]
	});
}
function A({ items: t, label: n, currentPath: o, onNavigate: s }) {
	let c = m(null), f = (e) => `${e.label}-${e.path}`, p = (e) => i(e, o), { overflow: h, hidden: y, moreProps: b } = d(c, t, f, p), x = `More ${n} links`;
	function S(e) {
		return {
			href: e.href ?? e.path,
			target: e.target,
			rel: e.rel ?? (e.target === "_blank" ? "noreferrer" : void 0),
			"aria-current": p(e) ? "page" : void 0
		};
	}
	let C = h.map((e) => ({
		...S(e),
		label: e.label,
		icon: e.icon && /* @__PURE__ */ g(e.icon, { className: "h-3.5 w-3.5" }),
		badge: e.badge
	}));
	return /* @__PURE__ */ _("nav", {
		className: "hidden min-w-0 flex-1 items-center gap-1 overflow-hidden py-1 lg:flex",
		"aria-label": n,
		children: [/* @__PURE__ */ g("div", {
			ref: c,
			className: "relative flex min-w-0 items-center gap-1",
			children: t.map((t, n) => {
				let i = t.icon, o = S(t);
				return /* @__PURE__ */ _(a, {
					...o,
					reloadDocument: t.reloadDocument,
					onClick: (e) => {
						t.reloadDocument || r(e, t.path, s);
					},
					className: e("font-navigation flex h-6 w-max max-w-40 shrink-0 items-center gap-1 rounded px-2 text-xs transition-colors duration-[100ms]", y(t, n) && "invisible absolute left-0", o["aria-current"] ? "bg-accent-muted text-accent-fg" : "text-text-tertiary hover:bg-bg-hover hover:text-text-primary"),
					children: [
						i && /* @__PURE__ */ g(i, { className: "h-3 w-3 shrink-0" }),
						/* @__PURE__ */ g("span", {
							className: "truncate",
							children: t.label
						}),
						t.badge && /* @__PURE__ */ g("span", {
							className: "shrink-0",
							children: t.badge
						})
					]
				}, f(t));
			})
		}), h.length > 0 && /* @__PURE__ */ g(u, {
			trigger: /* @__PURE__ */ g(l, {
				...b,
				variant: "icon",
				size: "xs",
				hideLabel: !0,
				icon: v,
				"aria-label": x,
				title: x
			}),
			items: C,
			align: "left",
			renderLink: (e, t) => {
				let n = h[C.indexOf(t)];
				return /* @__PURE__ */ g(a, {
					...e,
					reloadDocument: n.reloadDocument,
					onClick: (t) => {
						e.onClick?.(t), n.reloadDocument || r(t, n.path, s);
					}
				});
			}
		})]
	});
}
//#endregion
export { k as TopBar };
