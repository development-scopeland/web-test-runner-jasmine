import { defaultReporter } from '@web/test-runner';
import fs from 'fs';
import path from 'path';
export const jasmineTestRunnerConfig = () => {
    return {
        reporters: [
            defaultReporter({ reportTestResults: true, reportTestProgress: true })
        ],
        testRunnerHtml: (_path, config) => {
            var _a;
            const testFramework = {
                config: {
                    defaultTimeoutInterval: 5000,
                    styles: [],
                    ...(_a = config.testFramework) === null || _a === void 0 ? void 0 : _a.config
                }
            };
            return /* html */ `
        <!DOCTYPE html>
        <html>
          <head>
            ${testFramework.config.styles.map(style => `<style>${fs.readFileSync(style, 'utf8')}</style>`).join('\n')}
            <script>window.process = { env: { NODE_ENV: "development" } }</script>
            <script type="module">
              globalThis.testFramework = {...${JSON.stringify(testFramework)}};
            </script>
            <script type="module">
              ${fs.readFileSync(path.join(import.meta.dirname, 'jasmine/index.js'), 'utf8')}
            </script>
          </head>
          <body></body>
        </html>
      `;
        }
    };
};
//# sourceMappingURL=index.js.map