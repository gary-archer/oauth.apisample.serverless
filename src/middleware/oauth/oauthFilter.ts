import {inject, injectable} from 'inversify';
import {createHash} from 'crypto';
import type {APIGatewayProxyExtendedEvent} from '../../utilities/apiGatewayExtendedProxyEvent';
import {AuthorizationCache} from '../claims/authorizationCache';
import {ClaimsPrincipal} from '../claims/claimsPrincipal';
import {ExtraAuthorizationDataProvider} from '../claims/extraAuthorizationDataProvider';
import {AccessTokenValidator} from './accessTokenValidator';
import {BearerToken} from './bearerToken';

/*
 * A generic algorithm to process access tokens and customize the claims principal
 */
@injectable()
export class OAuthFilter {

    private readonly cache: AuthorizationCache;
    private readonly accessTokenValidator: AccessTokenValidator;
    private readonly authorizationDataProvider: ExtraAuthorizationDataProvider;

    public constructor(
        @inject(AuthorizationCache) cache: AuthorizationCache,
        @inject(AccessTokenValidator) accessTokenValidator: AccessTokenValidator,
        @inject(ExtraAuthorizationDataProvider) authorizationDataProvider: ExtraAuthorizationDataProvider) {

        this.cache = cache;
        this.accessTokenValidator = accessTokenValidator;
        this.authorizationDataProvider = authorizationDataProvider;
    }

    /*
     * Do the token validation and look up extra authorization values
     */
    public async execute(event: APIGatewayProxyExtendedEvent): Promise<ClaimsPrincipal> {

        // First get the access token from the incoming request
        const accessToken = BearerToken.read(event);

        // On every lambda HTTP request we validate the JWT, in a zero trust manner
        const jwtClaims = await this.accessTokenValidator.execute(accessToken);

        // Look up cached authorization values
        const accessTokenHash = createHash('sha256').update(accessToken).digest('hex');
        let extraData = this.cache.getUserAttributes(accessTokenHash);
        if (extraData) {
            return new ClaimsPrincipal(jwtClaims, extraData);
        }

        // On the first request with a particular access token, look up extra authorization values
        extraData = await this.authorizationDataProvider.get(jwtClaims, event);
        this.cache.setUserAttributes(accessTokenHash, extraData, jwtClaims.exp || 0);

        // Return a useful claims principal for the API's authorization logic
        return new ClaimsPrincipal(jwtClaims, extraData);
    }
}
