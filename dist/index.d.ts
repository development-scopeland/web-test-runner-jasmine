export interface JasmineConfig extends jasmine.Configuration {
    defaultTimeoutInterval?: number;
    styles?: string[];
}
export declare const jasmineTestRunnerConfig: () => {
    reporters: import("@web/test-runner").Reporter[];
    testRunnerHtml: (_path: any, config: {
        testFramework: {
            config?: JasmineConfig;
        };
    }) => string;
};
