import type { Rule } from "eslint";
declare const _default: {
    create(context: Rule.RuleContext): {
        "JSXAttribute[name.name=\"title\"] :matches(Literal, TemplateElement, JSXText), JSXAttribute[name.name=\"title\"] :matches(TemplateLiteral, JSXExpressionContainer, BinaryExpression[operator=\"+\"]) > :matches(Identifier[name=/^(count|length|total)$/], MemberExpression[computed=false][property.name=\"length\"])"(node: Rule.Node): void;
    };
};
export default _default;
