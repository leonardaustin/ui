import { type KeyboardEventHandler, type RefObject } from "react";
import type { TabItem } from "./Tabs";
export declare function useOverflowItems<T>(ref: RefObject<HTMLElement | null>, items: T[], keyOf: (item: T) => string, isActive: (item: T) => boolean, pinActive?: boolean): {
    overflow: T[];
    hidden: (_item: T, index: number) => boolean;
    moreProps: {
        ref: RefObject<HTMLButtonElement | null>;
        className: string;
        "aria-current": "page" | undefined;
    };
};
export declare function useTabOverflow<T extends {
    key: string;
}>(ref: RefObject<HTMLElement | null>, items: T[], active: string | undefined, segmented: boolean, onKeyDown?: KeyboardEventHandler<HTMLButtonElement>): {
    rowClass: string;
    overflow: T[];
    hidden: (_item: T, index: number) => boolean;
    trigger: false | import("react/jsx-runtime").JSX.Element;
    more: RefObject<HTMLButtonElement | null>;
};
export declare function menuTab({ label, icon: Icon, count, countLabel }: TabItem): {
    label: string;
    icon: import("react/jsx-runtime").JSX.Element;
    badge: import("react/jsx-runtime").JSX.Element | undefined;
};
