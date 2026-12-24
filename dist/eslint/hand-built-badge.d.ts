import type { Rule } from "eslint";
declare const _default: {
    create(context: Rule.RuleContext): {
        'JSXAttribute[name.name=/^(tone|color)$/] :matches(ConditionalExpression, MemberExpression[computed=true], CallExpression[callee.property.name="get"])'(node: Rule.Node): void;
        'JSXAttribute[name.name="className"]'(node: Rule.Node): void;
    };
};
export default _default;
