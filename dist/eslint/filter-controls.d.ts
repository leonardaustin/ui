import type { Rule } from "eslint";
import { type Opening } from "./card-title.ts";
type NodeValue = {
    type: string;
    value?: unknown;
} | null | undefined;
export declare function literal(context: Rule.RuleContext, value: NodeValue): Rule.Node | undefined;
export declare function field(value: NodeValue, key: string): Rule.Node | undefined;
export declare function filterItems(context: Rule.RuleContext, node: Opening, name?: string): NodeValue[];
declare const rule: Rule.RuleModule;
export default rule;
