import type { Rule, Scope } from "eslint";
export declare const library = "@leonardaustin/ui";
export declare function definition(context: Rule.RuleContext, node: Rule.Node, name: string): Scope.Definition | undefined;
export declare function libraryImport(context: Rule.RuleContext, node: Rule.Node, name: string): "ImportNamespaceSpecifier" | "ImportSpecifier" | "ImportDefaultSpecifier" | undefined;
export declare function chartName(context: Rule.RuleContext, opening: Rule.Node): string | undefined;
export type ChartAttribute = {
    value?: {
        expression?: Rule.Node;
    };
};
export declare function libraryProp(prop: string, message: string): Rule.RuleModule;
export declare function libraryComponent(context: Rule.RuleContext, opening: Rule.Node): string | undefined;
export declare function jsxOwner(context: Rule.RuleContext, node: Rule.Node): string | undefined;
