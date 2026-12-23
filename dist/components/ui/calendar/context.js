import { toneColor as e } from "../../../lib/tones.js";
import { createContext as t, useContext as n } from "react";
//#region src/components/ui/calendar/context.ts
function r(t, n, r) {
	let i = e(n);
	return i === "gray" || n === i && ![
		"rose",
		"orange",
		"teal"
	].includes(i) ? {
		className: t + " ui-cal-c-" + i,
		style: r
	} : {
		className: t,
		style: {
			...r,
			"--cal-c": "var(--" + n + ")",
			"--cal-m": "var(--" + n + "-muted)"
		}
	};
}
var i = t(null);
function a() {
	let e = n(i);
	if (!e) throw Error("Calendar views must render inside <Calendar>");
	return e;
}
//#endregion
export { i as CalendarContext, r as calendarPaint, a as useCalendarContext };
