import { type ActionSpec } from "../../lib/actions";
import { type DropdownItem } from "./DropdownMenu";
export declare function ActionMenu({ actions, name, items, triggerLabel: customLabel, }: {
    actions: ActionSpec[];
    name?: string | number;
    items?: DropdownItem[];
    triggerLabel?: string;
}): import("react/jsx-runtime").JSX.Element;
