import type { Rule } from "eslint";
import { type Opening } from "./card-title.ts";
declare const _default: {
    create(context: Rule.RuleContext): {
        JSXOpeningElement(node: Opening): void;
    };
};
export default _default;
