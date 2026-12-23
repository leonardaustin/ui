declare const _default: {
    rules: {
        "selector-disallowed-list": string[];
        "declaration-property-value-disallowed-list": {
            "/.*/": string[];
        };
        "property-disallowed-list": string[];
    };
    overrides: {
        files: string[];
        rules: {
            "property-disallowed-list": null;
            "declaration-property-value-disallowed-list": null;
            "property-allowed-list": string[];
            "selector-disallowed-list": string[];
        };
    }[];
};
export default _default;
