import { type Tone } from "./tones.ts";
declare const palette: {
    readonly "series-1": "blue";
    readonly "series-2": "green";
    readonly "series-3": "purple";
    readonly "series-4": "yellow";
    readonly "series-5": "red";
    readonly "series-6": "teal";
    readonly "series-7": "orange";
    readonly "series-8": "rose";
};
export type SeriesColor = keyof typeof palette;
export type ChartTone = SeriesColor | Tone;
export declare function isSeriesColor(value: unknown): value is SeriesColor;
export declare function chartTone(tone: ChartTone): Tone;
interface ColorSpec {
    tone?: ChartTone;
}
export declare function resolveChartColor({ tone }: ColorSpec, index?: number): string;
export declare function withSeriesColor<T extends ColorSpec>(item: T, index: number): T & {
    color: string;
};
export {};
