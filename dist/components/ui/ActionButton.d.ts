import type { ActionSpec } from "../../lib/actions";
import { type ActionLinkProps } from "./ActionLink";
import { type ButtonSize, type ButtonVariant } from "./Button";
/**
 * Internal: renders one ActionSpec as a Button (onClick) or a button-styled
 * link (href). Explicit variants win. Otherwise danger actions default to
 * danger and other actions inherit the surrounding group or use secondary.
 * Button handles confirmation and undo for danger actions.
 */
export declare function ActionButton({ action, busy, variant, size, hideLabel, accessibleName, renderLink, }: {
    action: ActionSpec;
    busy?: boolean;
    renderLink?: ActionLinkProps["renderLink"];
    variant?: ButtonVariant;
    size?: ButtonSize;
    hideLabel?: boolean;
    /** Overrides the accessible name, e.g. "Edit for Invoice 12". */
    accessibleName?: string;
}): import("react/jsx-runtime").JSX.Element;
/** Internal: a row of ActionSpecs; the first renders `firstVariant`. */
export declare function ActionButtons({ actions, firstVariant, size, }: {
    actions: ActionSpec[];
    firstVariant?: ButtonVariant;
    size?: ButtonSize;
}): import("react/jsx-runtime").JSX.Element[];
