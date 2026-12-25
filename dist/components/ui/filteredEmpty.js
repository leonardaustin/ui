import { Search as e } from "lucide-react";
//#region src/components/ui/filteredEmpty.ts
function t(e) {
	return e.value === e.defaultValue ? [] : e.multiple ? e.value ?? [] : e.value ? [e.value] : [];
}
function n(n) {
	if (!n) return;
	let { search: r, filters: i, moreFiltersActiveCount: a, onClearMoreFilters: o } = n;
	if (!(!r?.value && !i?.some((e) => t(e).length) && !a)) return {
		icon: e,
		title: "No matching results",
		action: {
			label: "Clear filters",
			onClick: () => {
				r?.value && r.onValueChange?.("");
				for (let e of i ?? []) t(e).length && (e.multiple ? e.onValueChange([]) : e.onValueChange(e.defaultValue ?? ""));
				o?.();
			}
		}
	};
}
//#endregion
export { t as activeValues, n as filteredEmpty };
