import type { ReactNode } from "react";
import { type ControlSize } from "./ControlSizeContext";
export interface ControlSizeProviderProps {
    /** Comfortable controls use a minimum 44px hit area and larger text. */
    size?: ControlSize;
    /** Override the control size below the sm breakpoint. */
    mobileSize?: ControlSize;
    children: ReactNode;
}
export declare function ControlSizeProvider({ size, mobileSize, children, }: ControlSizeProviderProps): import("react/jsx-runtime").JSX.Element;
