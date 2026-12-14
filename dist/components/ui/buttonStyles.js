//#region src/components/ui/buttonStyles.ts
var e = [
	"inline-flex items-center justify-center rounded-md font-medium",
	"font-control",
	"transition-colors duration-[100ms] ease-out",
	"cursor-pointer",
	"disabled:cursor-not-allowed disabled:opacity-40",
	"focus-visible:outline-accent focus-visible:outline-2 focus-visible:outline-offset-2"
].join(" "), t = {
	primary: "bg-accent text-text-on-accent hover:bg-accent-hover active:bg-accent-active",
	secondary: "bg-bg-secondary text-text-primary border border-border hover:bg-bg-hover hover:border-border-strong",
	danger: "bg-danger-muted text-danger-fg border border-transparent hover:bg-danger/20",
	ghost: "text-text-secondary hover:text-text-primary hover:bg-bg-hover",
	icon: "text-text-tertiary hover:text-text-primary hover:bg-bg-hover",
	link: "text-accent-fg hover:underline underline-offset-2"
}, n = {
	xs: "h-6 px-2 text-2xs gap-1",
	sm: "h-7 px-2.5 text-xs gap-1.5",
	md: "h-8 px-3 text-xs gap-2",
	lg: "h-9 px-4 text-sm gap-2"
};
//#endregion
export { e as buttonBaseStyles, n as sizeStyles, t as variantStyles };
