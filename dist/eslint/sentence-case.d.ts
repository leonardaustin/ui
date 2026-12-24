import type { Rule } from "eslint";
declare const _default: {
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
    create(context: Rule.RuleContext): {
        "JSXAttribute[name.name=/^(title|label)$/] > Literal, JSXAttribute[name.name=/^(title|label)$/] > JSXExpressionContainer > Literal"(node: Rule.Node): void;
        "JSXElement > JSXExpressionContainer > Literal, JSXText"(node: Rule.Node): void;
    };
};
export default _default;
