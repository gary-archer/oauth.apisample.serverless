import {spawn} from 'child_process';

/*
 * Start serverless offline to handle HTTP requests
 */
console.log('Starting serverless offline ...');
const server = spawn(
    'sls',
    [
        'offline',
        '--config',
        'serverless.yml',
        '--noPrependStageInUrl',
        '--noSponsor',
        '--prefix',
        'investments',
        '--reloadHandler',
        '--host',
        '0.0.0.0',
        '--httpPort',
        '446',
        '--httpsProtocol',
        'certs',
    ],
    {
        stdio: ['ignore', 'pipe', 'pipe'],
        shell: process.platform === 'win32',
    },
);

/*
 * Avoid serverless output of no interest to my API
 */
server.stdout.on('data', (data: any) => {

    const output = data.toString();
    if (!output.includes('(λ:')) {
        process.stdout.write(output);
    }
});

server.stderr.on('data', (data: any) => {

    const output = data.toString();
    if (!output.includes('(λ:')) {
        process.stdout.write(output);
    }
});

/*
 * Run the rolldown bundler in watch mode
 */
console.log('Starting rolldown build ...');
const rolldown = spawn(
    'rolldown',
    ['--config', 'build/rolldown.config.ts', '--watch'],
    {
        stdio: 'inherit',
        shell: process.platform === 'win32',
    },
);

/*
 * Handle shutdown
 */
function shutdown() {
    rolldown.kill();
    server.kill();
    process.exit();
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
