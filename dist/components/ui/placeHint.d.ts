import { type ReactNode } from "react";
export interface HintPlacementProps {
    /** Show the hint above or below the control. */
    hintPlacement?: "above" | "below";
}
/**
 * The hint to render before the control, and the one to render after it. An
 * inline form always takes it before.
 */
export declare function usePlacedHint(hint: ReactNode, id: string | undefined, placement?: HintPlacementProps["hintPlacement"], tone?: string): [above: ReactNode, below: ReactNode];
