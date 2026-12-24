import { type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
export interface PreviewCardProps {
    /** Name of the previewed content. */
    title: string;
    /** Page about the previewed content, linked from the title. */
    href: string;
    icon: LucideIcon;
    /** Working content. Links stay on this page unless its own router handles them. URL state stays inside the card. */
    children: ReactNode;
}
/** A card around a working example, with a way past its controls for keyboard users. */
export declare function PreviewCard({ title, href, icon, children }: PreviewCardProps): import("react/jsx-runtime").JSX.Element;
