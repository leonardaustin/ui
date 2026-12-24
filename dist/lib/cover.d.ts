export declare const presets: {
    ocean: string[];
    violet: string[];
    teal: string[];
    crimson: string[];
    amber: string[];
    indigo: string[];
    slate: string[];
    ember: string[];
};
export type CoverPreset = keyof typeof presets;
export declare function coverBackground(preset: CoverPreset): string;
