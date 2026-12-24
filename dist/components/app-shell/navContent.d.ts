import type { MouseEvent } from "react";
import type { AppShellNavSection } from "./types";
/** The sidebar's rail has nothing to show for these sections. */
export declare function isContentOnly(section: AppShellNavSection): boolean;
/** A plain left click on a link that opens in this tab. */
export declare function opensInPlace(event: MouseEvent, link: Element): boolean;
