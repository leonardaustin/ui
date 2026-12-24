import type { Rule, Scope } from "eslint";
export declare function binding(context: Rule.RuleContext, node: Rule.Node, name: string): Scope.Definition | undefined;
export declare function tableTag(context: Rule.RuleContext, node: Rule.Node): any;
declare const rule: Rule.RuleModule;
export default rule;
