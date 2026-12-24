import { EmptyState as e } from "../components/ui/EmptyState.js";
import { DetailPanel as t } from "../components/ui/DetailPanel.js";
import { useUrlParams as n } from "./useUrlState.js";
import { Fragment as r, useState as i } from "react";
import { jsx as a } from "react/jsx-runtime";
import { PanelRight as o } from "lucide-react";
//#region src/hooks/useMasterDetail.tsx
function s({ items: s, param: c, viewParam: l = "view", title: u, empty: d = {
	icon: o,
	title: "Select an item to see its details."
} }) {
	let [f, p] = n(), [m, h] = i(), g = f.get(l) !== "list", _ = f.get(c), v = g && m === !1 && _ === null, [y, b] = i();
	!v && y !== void 0 && b(void 0), v && y === void 0 && s.length && b(s[0].id);
	let x = _ ?? (v ? y : null), S = g ? s.find((e) => e.id === x) : void 0, C = { [c]: g && !m ? "" : null }, w = () => p(C), T = () => p({
		[l]: g ? "list" : null,
		[c]: g ? null : ""
	}), E = (e) => p({
		[l]: null,
		[c]: e.id
	}), D = "ui:master-detail:" + c, [O, k] = i(() => {
		try {
			return Number(localStorage.getItem(D)) || .5;
		} catch {
			return .5;
		}
	});
	function A(e) {
		k(e);
		try {
			localStorage.setItem(D, String(e));
		} catch {}
	}
	return {
		current: S,
		enabled: g,
		open: E,
		clear: w,
		reset: C,
		panel: (n) => /* @__PURE__ */ a(t, {
			sheetWhenNarrow: !0,
			onNarrowChange: h,
			autoFocus: !1,
			open: g && (m === !1 || !!S),
			fraction: m ? void 0 : O,
			onFractionChange: m ? void 0 : A,
			defaultWidth: 480,
			title: S ? u(S) : "Reading pane",
			icon: o,
			onOpenChange: m ? w : T,
			children: S ? /* @__PURE__ */ a(r, { children: n(S) }, S.id) : /* @__PURE__ */ a(e, { ...d })
		}),
		actions: m ? [] : [{
			icon: o,
			label: g ? "Hide reading pane" : "Show reading pane",
			onClick: T
		}]
	};
}
//#endregion
export { s as useMasterDetail };
