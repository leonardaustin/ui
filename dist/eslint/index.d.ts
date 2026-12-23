import type { Linter } from "eslint";
export declare const foundation: {
    "no-classname-on-library": import("eslint").Rule.RuleModule;
    "no-style-on-library": import("eslint").Rule.RuleModule;
    "no-raw-html": import("eslint").Rule.RuleModule;
    "no-styling-kit": import("eslint").Rule.RuleModule;
    "no-utility-classes": import("eslint").Rule.RuleModule;
};
declare const rules: {
    "page-root": import("eslint").Rule.RuleModule;
    "no-visible-page-title": import("eslint").Rule.RuleModule;
    "no-back-link": import("eslint").Rule.RuleModule;
    "no-raw-heading": import("eslint").Rule.RuleModule;
    "use-page-section": import("eslint").Rule.RuleModule;
    "no-navigate-onclick": import("eslint").Rule.RuleModule;
    "card-title": import("eslint").Rule.RuleModule;
    "title-icon": {
        create(context: import("eslint").Rule.RuleContext): {
            JSXOpeningElement(node: import("./card-title.ts").Opening): void;
        };
    };
    "no-nested-card": import("eslint").Rule.RuleModule;
    "no-card-in-link": import("eslint").Rule.RuleModule;
    "no-error-empty-state": import("eslint").Rule.RuleModule;
    "no-ternary-loading": import("eslint").Rule.RuleModule;
    "no-framed-table-in-card": import("eslint").Rule.RuleModule;
    "column-kind": import("eslint").Rule.RuleModule;
    "no-hand-pagination": import("eslint").Rule.RuleModule;
    "table-state-in-url": import("eslint").Rule.RuleModule;
    "filter-controls": import("eslint").Rule.RuleModule;
    "no-all-sentinel": import("eslint").Rule.RuleModule;
    "use-form": import("eslint").Rule.RuleModule;
    "control-name": import("eslint").Rule.RuleModule;
    "no-busy-label-ternary": import("eslint").Rule.RuleModule;
    "button-variant": import("eslint").Rule.RuleModule;
    "one-primary-action": import("eslint").Rule.RuleModule;
    "no-dialog-classname": import("eslint").Rule.RuleModule;
    "no-count-in-title": {
        create(context: import("eslint").Rule.RuleContext): {
            "JSXAttribute[name.name=\"title\"] :matches(Literal, TemplateElement, JSXText), JSXAttribute[name.name=\"title\"] :matches(TemplateLiteral, JSXExpressionContainer, BinaryExpression[operator=\"+\"]) > :matches(Identifier[name=/^(count|length|total)$/], MemberExpression[computed=false][property.name=\"length\"])"(node: import("eslint").Rule.Node): void;
        };
    };
    "no-locale-string-in-jsx": {
        create(context: import("eslint").Rule.RuleContext): {
            [x: string]: (node: import("eslint").Rule.Node) => void;
        };
    };
    "hand-built-badge": {
        create(context: import("eslint").Rule.RuleContext): {
            'JSXAttribute[name.name=/^(tone|color)$/] :matches(ConditionalExpression, MemberExpression[computed=true], CallExpression[callee.property.name="get"])'(node: import("eslint").Rule.Node): void;
            'JSXAttribute[name.name="className"]'(node: import("eslint").Rule.Node): void;
        };
    };
    "no-raw-colour": {
        create(context: import("eslint").Rule.RuleContext): {
            [x: string]: (node: import("eslint").Rule.Node) => void;
            "JSXAttribute[name.name=\"tone\"] > Literal, JSXAttribute[name.name=\"tone\"] > JSXExpressionContainer > Literal"(node: import("eslint").Rule.Node): void;
        };
    };
    "sentence-case": {
        meta: {
            schema: {
                type: "object";
                properties: {
                    allow: {
                        type: "array";
                        items: {
                            type: "string";
                        };
                    };
                };
                additionalProperties: false;
            }[];
        };
        create(context: import("eslint").Rule.RuleContext): {
            "JSXAttribute[name.name=/^(title|label)$/] > Literal, JSXAttribute[name.name=/^(title|label)$/] > JSXExpressionContainer > Literal"(node: import("eslint").Rule.Node): void;
            "JSXElement > JSXExpressionContainer > Literal, JSXText"(node: import("eslint").Rule.Node): void;
        };
    };
    "no-free-chart-colors": import("eslint").Rule.RuleModule;
    "no-chart-data-guard": import("eslint").Rule.RuleModule;
    "no-classname-on-library": import("eslint").Rule.RuleModule;
    "no-style-on-library": import("eslint").Rule.RuleModule;
    "no-raw-html": import("eslint").Rule.RuleModule;
    "no-styling-kit": import("eslint").Rule.RuleModule;
    "no-utility-classes": import("eslint").Rule.RuleModule;
};
declare const plugin: {
    rules: typeof rules;
    configs: {
        recommended: Linter.Config;
    };
};
export default plugin;
