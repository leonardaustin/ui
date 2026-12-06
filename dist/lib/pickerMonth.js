import { calendarDateParts as e } from "./calendar.js";
//#region src/lib/pickerMonth.ts
function t(t, n) {
	let { year: r, month: i } = e(t, n);
	return r * 12 + i - 1;
}
//#endregion
export { t as pickerMonth };
