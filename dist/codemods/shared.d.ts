import ts from "typescript";
export type Tag = ts.JsxOpeningElement | ts.JsxSelfClosingElement;
type ObjectNode = ts.ObjectLiteralExpression;
export declare function attr(tag: Tag, name: string): ts.JsxAttribute | undefined;
export declare function value(a?: ts.JsxAttribute): ts.Expression | undefined;
export declare function literal(n?: ts.Node): string | undefined;
export declare function field(obj: ObjectNode, key: string): ts.PropertyAssignment | undefined;
export declare function bind(file: string, source: string): {
    root: ts.SourceFile;
    checker: ts.TypeChecker;
    imports: Map<ts.Node, string>;
    lists: ts.NamedImports[];
    declaration: (n: ts.Node) => ts.Declaration | undefined;
    component: (n: ts.Node) => string | undefined;
};
export declare function runCli(version: string, migrate: (file: string, source: string) => string): void;
export {};
