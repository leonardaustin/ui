export interface ColorModeSwitchProps {
    /** Show one button with the current mode's icon. A click moves to the next mode. Defaults to `false`. */
    compact?: boolean;
}
/** Light, dark or system. Needs a SettingsProvider. */
export declare function ColorModeSwitch({ compact }: ColorModeSwitchProps): import("react/jsx-runtime").JSX.Element;
