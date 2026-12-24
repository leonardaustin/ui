import type { Navigate } from "../components/app-shell/navigation";
export declare const NavigateContext: import("react").Context<{
    /** LinkProvider's own navigate, for addresses known to be the app's. */
    navigate: Navigate;
    /** Opens any address by the rules LinkProvider uses for its links. */
    open: Navigate;
} | undefined>;
