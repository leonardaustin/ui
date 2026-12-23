import { type ReactNode } from "react";
import type { AppShellNavSection } from "./types";
export declare function NavSection({ section, currentPath, rail, mobile, children, }: {
    section: AppShellNavSection;
    currentPath?: string;
    rail?: boolean;
    mobile?: boolean;
    children: ReactNode;
}): import("react/jsx-runtime").JSX.Element;
