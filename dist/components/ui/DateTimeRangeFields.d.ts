export interface DateTimeRangeFieldsProps {
    start: Date;
    end: Date;
    onChange: (start: Date, end: Date) => void;
    /** First and last hours offered in local time. */
    startHour?: number;
    endHour?: number;
    stepMinutes?: 5 | 10 | 15 | 30 | 60;
}
export declare function DateTimeRangeFields({ start, end, onChange, startHour, endHour, stepMinutes, }: DateTimeRangeFieldsProps): import("react/jsx-runtime").JSX.Element;
