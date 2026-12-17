import type { Rule } from "eslint";
export declare function component(context: Rule.RuleContext, node: Rule.Node, routers?: boolean): string | undefined;
type Value = {
    type: string;
    value?: unknown;
};
export type Opening = Rule.Node & {
    attributes: {
        type: string;
        name?: {
            name: string;
        };
        value?: Value & {
            expression?: Value;
        };
    }[];
};
export declare function prop(node: Opening, name: string): Value | undefined;
declare const rule: Rule.RuleModule;
export default rule;
