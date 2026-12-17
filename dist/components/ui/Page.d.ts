import type { ReactNode, Ref } from "react";
import type { ActionSpec } from "../../lib/actions";
import type { DomProps } from "../../lib/domProps";
import { type Tone } from "../../lib/tones";
import { type BackLinkProps } from "../app-shell/BackLink";
import { type AlertProps } from "./Alert";
import { type DataStateProps } from "./DataState";
import { type DropdownItem } from "./DropdownMenu";
import { type NavTabItem } from "./NavTabs";
export type AlertSpec = Pick<Extract<AlertProps, {
    tone: Tone;
}>, "tone" | "title" | "children" | "actions" | "onDismiss">;
export interface PageProps<T = unknown> extends DomProps<"div"> {
    title: string;
    titleRef?: Ref<HTMLHeadingElement>;
    width: "narrow" | "default" | "full";
    description?: string;
    primaryAction?: ActionSpec;
    secondaryActions?: ActionSpec[];
    menu?: DropdownItem[];
    status?: {
        label: string;
        tone: Tone;
    };
    meta?: {
        label: string;
        value: string;
    }[];
    back?: {
        label: string;
        href: string;
    };
    tabs?: NavTabItem[];
    alert?: AlertSpec;
    state?: DataStateProps<T>;
    renderLink?: BackLinkProps["renderLink"];
    children?: ReactNode;
}
export declare function Page<T = unknown>({ title, titleRef, width, description, primaryAction, secondaryActions, menu, status, meta, back, tabs, alert, state, renderLink: renderer, children, className, ...rest }: PageProps<T>): import("react/jsx-runtime").JSX.Element;
