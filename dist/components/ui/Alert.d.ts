import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
export interface AlertProps extends DomProps<"div"> {
    /** Bold heading shown above the content. */
    title?: string;
    children: React.ReactNode;
    tone: Tone;
    actions?: ActionSpec[];
    /** Called when the close button is pressed. The caller owns visibility when supplied. */
    onDismiss?: () => void;
    /** Apply the alert tone to the title and body. */
    toneBody?: boolean;
    /** Additional utility classes for the root element. */
    className?: string;
}
export declare function Alert({ tone, title, children, onDismiss, className, actions, toneBody, ref, ...rest }: AlertProps): import("react/jsx-runtime").JSX.Element;
