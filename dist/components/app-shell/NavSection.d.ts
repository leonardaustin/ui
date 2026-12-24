import { type ReactNode } from "react";
import type { AppShellNavSection } from "./types";
export declare function NavSection({ section, currentPath, rail, mobile, onFollowLink, children, }: {
    section: AppShellNavSection;
    currentPath?: string;
    rail?: boolean;
    mobile?: boolean;
    /** Called when a link in the section's `content` opens in this tab. */
    onFollowLink?: () => void;
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element | null;
