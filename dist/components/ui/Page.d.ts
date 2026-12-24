import type { ReactNode, Ref } from "react";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
import { type ActionButtonSpec } from "./ActionButton";
import type { ActionLinkProps } from "./ActionLink";
import { type AlertProps } from "./Alert";
import { type DataStateProps } from "./DataState";
import { type DropdownItem } from "./DropdownMenu";
import { type NavTabItem } from "./NavTabs";
export type AlertSpec = Pick<Extract<AlertProps, {
    tone: Tone;
}>, "tone" | "title" | "children" | "actions" | "onDismiss">;
export interface PageCrumb {
    label: string;
    href: string;
}
declare const pageWidths: {
    narrow: string;
    default: string;
    medium: string;
    wide: string;
    "extra-wide": string;
    "ultra-wide": string;
    full: string;
};
export interface PageProps<T = unknown> extends DomProps<"div"> {
    title: string;
    titleRef?: Ref<HTMLHeadingElement>;
    /**
     * Narrow (36rem) for short forms and default (42rem) for ordinary content.
     * Medium (64rem) for docs and card walls with three columns.
     * Wide (80rem) for dashboards and settings.
     * Extra-wide (96rem) for card grids and wide tables.
     * Ultra-wide (120rem) for very dense data on large monitors.
     * Full only when the content must use every pixel.
     */
    width: keyof typeof pageWidths;
    /** Centre a constrained page within the available space. */
    centered?: boolean;
    /** One line under a visible title, or above the page bar when the title is only in the breadcrumb. Use `hero.lede` with `hero`. */
    description?: string;
    /** Links between home and this page. Defaults to the parent path segments. */
    crumbs?: PageCrumb[];
    /** Display the h1 in the page content as well as naming the current breadcrumb. */
    showTitle?: boolean;
    /** Present the page title as a centred headline with an introduction and optional actions. */
    hero?: {
        announcement?: {
            label: string;
            href: string;
        };
        lede: string;
        actions?: ActionButtonSpec[];
        /** Extra controls under the actions, such as a `ThemePicker`. */
        footer?: ReactNode;
    };
    primaryAction?: ActionButtonSpec;
    secondaryActions?: ActionButtonSpec[];
    /** Collapse icon-labelled actions to icons below 40rem. */
    collapseActionLabels?: boolean;
    menu?: DropdownItem[];
    status?: {
        label: string;
        tone: Tone;
    };
    /** Pass meta from the first render when the title is visible, so the actions keep their place. */
    meta?: {
        label: string;
        value: string;
    }[];
    /** Pass tabs from the first render when the title is visible, so the actions keep their place. */
    tabs?: NavTabItem[];
    alert?: AlertSpec;
    state?: DataStateProps<T>;
    renderLink?: ActionLinkProps["renderLink"];
    children?: ReactNode;
}
export declare function Page<T = unknown>({ title, titleRef, width, centered, description, crumbs, showTitle, hero, primaryAction, secondaryActions, collapseActionLabels, menu, status, meta, tabs, alert, state, renderLink: renderer, children, className, ...rest }: PageProps<T>): import("react/jsx-runtime").JSX.Element;
export {};
