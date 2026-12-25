import type { Rule } from "eslint";
declare const _default: {
    create(context: Rule.RuleContext): {
        [x: string]: (node: Rule.Node) => void;
        "JSXAttribute[name.name=\"tone\"] > Literal, JSXAttribute[name.name=\"tone\"] > JSXExpressionContainer > Literal"(node: Rule.Node): void;
    };
};
export default _default;
