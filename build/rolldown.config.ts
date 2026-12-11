import fs from 'fs';
import {builtinModules} from 'module';
import type {RolldownOptions} from 'rolldown';

// Set base values and use the watch flag to distinguish between development v production builds
const isDevelopment = process.env.ROLLDOWN_WATCH === 'true';
const outputFolder = 'dist';

// Export a rolldown configuration for each lambda file
const lambdaFilenames = fs.readdirSync('./src/lambda');

// dprint-ignore
export default lambdaFilenames.map((filename: string) => {

    const options: RolldownOptions = {

        platform: 'node',

        transform: {
            target: 'es2025',
            define: {
                IS_DEBUG: JSON.stringify(isDevelopment),
            },
        },
        
        input: `./src/lambda/${filename}`,
        output: {

            // Output ECMAScript modules
            dir: outputFolder,
            format: 'esm',
            minify: !isDevelopment,

            // Set the chunk name for this lambda
            entryFileNames: `${filename.replace('.ts', '')}.js`,

            // Enable source maps for debugging and decompiling exception stack traces
            sourcemap: true,
        },

        // Avoid packaging built in modules
        external: [
            ...builtinModules,
            ...builtinModules.map((m: string) => `node:${m}`),
            'aws-sdk',
        ],

        watch: {
            clearScreen: false,
        },
    };

    return options;
});
