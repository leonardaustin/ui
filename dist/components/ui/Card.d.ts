import type { ReactNode, Ref } from "react";
import type { LucideIcon } from "lucide-react";
import type { ActionSpec, ActionsSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
import { type RadioPillProps } from "./RadioPill";
export type RadioPillSpec = Pick<RadioPillProps<string>, "options" | "value" | "onValueChange" | "aria-label">;
export type LegendItem = {
    label: string;
    tone: Tone;
};
export interface CardProps extends DomProps<"div"> {
    title: string;
    titleRef?: Ref<HTMLHeadingElement>;
    /** Link the whole header except its controls. The title names the link. */
    titleHref?: string;
    description?: string;
    count?: number;
    /** A badge beside the title. */
    status?: {
        label: string;
        tone: Tone;
    };
    icon: LucideIcon;
    /** Centre a prominent icon, heading, description and body for a short introduction. */
    centered?: boolean;
    /** Centre body content horizontally while keeping the standard header. */
    centerBody?: boolean;
    actions?: ActionSpec[];
    view?: RadioPillSpec;
    legend?: LegendItem[];
    footer?: ActionsSpec;
    pattern?: "none" | "dots";
    translucent?: boolean;
    loading?: boolean;
    children: ReactNode;
}
export declare function Card(props: CardProps): import("react/jsx-runtime").JSX.Element;
