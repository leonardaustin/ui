import type { DomProps } from "../../lib/domProps";
export interface DateTimeProps extends DomProps<"time"> {
    value: string | number | Date | null | undefined;
    locale?: string;
    timeZone?: string;
    showTime?: boolean;
}
export declare function DateTime(props: DateTimeProps): import("react/jsx-runtime").JSX.Element | "—";
