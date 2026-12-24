import type { DomProps } from "../../lib/domProps";
export interface TitleBarSpaceProps extends Pick<DomProps<"div">, "id" | "ref" | `data-${string}`> {
    /** Height of the window's title bar in pixels. */
    height: number;
    /**
     * The style your desktop host reads to find its drag region, such as
     * `{ WebkitAppRegion: "drag" }` or a custom property. For a host that looks
     * for an attribute, pass that `data-` attribute instead.
     */
    dragStyle?: {
        [property: `--${string}`]: string;
        WebkitAppRegion?: "drag";
    };
}
/**
 * Keeps the top of a desktop app's window clear for its title bar, and gives
 * people somewhere to drag the window. Render it once, near the app's root and
 * beside the rest of the app. While mounted it sets `--titlebar-height` on the
 * document root, and the shell, sign-in pages and overlays start below it.
 */
export declare function TitleBarSpace({ height, dragStyle, ref, ...rest }: TitleBarSpaceProps): import("react/jsx-runtime").JSX.Element;
