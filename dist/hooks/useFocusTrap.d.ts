import { type RefObject } from "react";
import { type OverlayNode } from "../lib/overlayStack";
export declare const FOCUSABLE = "a[href], details > summary:first-of-type, button:not([disabled]), input:not([disabled]):not([type=\"hidden\"]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex=\"-1\"])";
/** Whether an enabled, rendered element can take sequential focus. */
export declare const canTakeFocus: (element: HTMLElement) => boolean;
export declare let autoFocusTarget: HTMLElement | null;
export declare function focusLeftPanel(panel: HTMLElement): boolean | undefined;
export declare function focusPanel(el: HTMLElement | null): void;
export interface FocusTrapOptions {
    initialFocusRef?: RefObject<HTMLElement | null>;
    returnFocusRef?: RefObject<HTMLElement | null>;
}
/**
 * Traps focus while active, restoring the explicit target or the opener.
 * Open a Dialog inside a custom trap after the trap has mounted. The hook
 * provides no overlay context, so opening both together gives Tab to the trap.
 */
export declare function useFocusTrap(containerRef: RefObject<HTMLElement | null>, active: boolean, options?: FocusTrapOptions): void;
/**
 * useFocusTrap for an overlay already on the stack: `node` comes from its
 * useOverlayEscape. Only the top-most trap handles Tab.
 */
export declare function useOverlayFocusTrap(node: OverlayNode, containerRef: RefObject<HTMLElement | null>, active: boolean, { initialFocusRef, returnFocusRef }?: FocusTrapOptions): void;
