import express, {type Application, type Request, type Response} from 'express';
import {randomUUID} from 'node:crypto';
import http from 'node:http';
import {generateKeyPair, exportJWK, SignJWT, type GenerateKeyPairResult, type JWTPayload} from 'jose';
import {MockTokenOptions} from './mockTokenOptions.js';

/*
 * A mock authorization server implemented with an HTTP server and a JOSE library
 */
export class MockAuthorizationServer {

    private application: Application;
    private httpServer: http.Server | null;
    private readonly algorithm: string;
    private keypair!: GenerateKeyPairResult;
    private keyId: string;
    private keysJson: string;

    public constructor() {

        this.application = express();
        this.httpServer = null;
        this.algorithm = 'ES384';
        this.keyId = randomUUID();
        this.keysJson = '';
        this.getJwks = this.getJwks.bind(this);
    }

    /*
     * Create resources at the start of the test run
     */
    public async start(): Promise<void> {

        // Generate a JSON Web Key for our token issuing
        this.keypair = await generateKeyPair(this.algorithm);

        // Get the JSON Web Key Set containing the public key
        const jwk = await exportJWK(this.keypair.publicKey);
        jwk.kid = this.keyId;
        jwk.alg = this.algorithm;
        const keys = {
            keys: [
                jwk,
            ],
        };
        this.keysJson = JSON.stringify(keys);

        // Start listening on port 8001, which the API gateway exposes at https://login.authsamples-dev.com:444
        this.application.get('/.well-known/jwks.json', this.getJwks);
        this.httpServer = http.createServer(this.application);
        this.httpServer.listen(8001);
    }

    /*
     * Free resources at the end of the test run
     */
    public stop(): void {
        this.httpServer?.close();
    }

    /*
     * Issue an access token with the supplied user and other test options
     */
    public async issueAccessToken(
        options: MockTokenOptions,
        keypair: GenerateKeyPairResult | null = null): Promise<string> {

        const keypairToUse = keypair || this.keypair;

        const payload: JWTPayload = {
            iss: options.issuer,
            aud: options.audience,
            scope: options.scope,
            delegation_id: options.sessionId,
            client_id: 'TestClient',
            sub: options.subject,
            manager_id: options.managerId,
            role: options.role,
        };

        return await new SignJWT(payload)
            .setProtectedHeader( { kid: this.keyId, alg: this.algorithm } )
            .setExpirationTime(options.expiryTime)
            .sign(keypairToUse.privateKey);
    }

    /*
     * Serve the JSON web keyset with public keys
     */
    private getJwks(request: Request, response: Response): void {

        response.setHeader('content-type', 'application/json');
        response.status(200).send(this.keysJson);
    }
}
