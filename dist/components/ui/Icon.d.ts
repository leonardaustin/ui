import type { LucideIcon } from "lucide-react";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
export interface IconProps extends DomProps<"svg"> {
    icon: LucideIcon;
    tone?: Tone;
}
export declare function Icon({ icon: Glyph, tone, className, ...props }: IconProps): import("react/jsx-runtime").JSX.Element | null;
