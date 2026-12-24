import type { Rule } from "eslint";
import { prop } from "./card-title.ts";
export declare function staticText(context: Rule.RuleContext, value: ReturnType<typeof prop>): string | null | undefined;
declare const rule: Rule.RuleModule;
export default rule;
