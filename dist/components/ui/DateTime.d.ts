import type { DomProps } from "../../lib/domProps";
export interface DateTimeProps extends DomProps<"time"> {
    value: string | number | Date | null | undefined;
    locale?: string;
    timeZone?: string;
    showTime?: boolean;
    /** Time today, day and month this year, otherwise include the year. */
    compact?: boolean;
    now?: Date;
}
export declare function DateTime(props: DateTimeProps): import("react/jsx-runtime").JSX.Element | "—";
