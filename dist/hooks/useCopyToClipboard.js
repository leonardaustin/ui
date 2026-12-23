import { useToast as e } from "../components/ui/Toast.js";
//#region src/hooks/useCopyToClipboard.ts
async function t(e) {
	if (navigator.clipboard?.writeText) try {
		return await navigator.clipboard.writeText(e), !0;
	} catch {}
	let t = document.activeElement, n = document.createElement("textarea");
	n.value = e, n.setAttribute("readonly", ""), n.style.position = "fixed", n.style.opacity = "0", document.body.appendChild(n);
	try {
		return n.focus(), n.select(), document.execCommand("copy");
	} catch {
		return !1;
	} finally {
		n.remove(), t instanceof HTMLElement && t.focus();
	}
}
function n() {
	let { toast: n } = e();
	return async (e, r) => {
		n(await t(e) ? {
			tone: "success",
			message: r + " copied"
		} : {
			tone: "danger",
			message: "Could not copy " + r.toLowerCase()
		});
	};
}
//#endregion
export { t as copyText, n as useCopyToClipboard };
