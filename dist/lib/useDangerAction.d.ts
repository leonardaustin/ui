import { type ReactNode } from "react";
import type { ActionLinkProps } from "../components/ui/ActionLink";
import type { ActionTone, ConfirmSpec } from "./actions";
export interface PendingAction {
    confirm: ConfirmSpec;
    /** True when the approval handler prevented the default action. */
    run: () => boolean | void;
    link?: Pick<ActionLinkProps, "href" | "target" | "rel" | "download" | "renderLink">;
}
export declare function useDangerAction(component: string): {
    activate: ({ confirm, undo }: ActionTone, run: (deferred: boolean) => boolean | void, link?: PendingAction["link"], label?: string) => boolean | void;
    dialog: ReactNode;
};
