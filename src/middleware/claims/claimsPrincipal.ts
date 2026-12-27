import {injectable} from 'inversify';
import type {JWTPayload} from 'jose';
import {ExtraAuthorizationData} from './extraAuthorizationData';

/*
 * Contains JWT claims from the access token and extra values from a secondary user record
 * Provides a convenient object to inject into business logic, to make all user attributes available
 */
@injectable()
export class ClaimsPrincipal {

    private jwtClaims: JWTPayload;
    private extraData: ExtraAuthorizationData;

    public constructor(jwtClaims: JWTPayload, extraData: ExtraAuthorizationData) {
        this.jwtClaims = jwtClaims;
        this.extraData = extraData;
    }

    public getJwt(): JWTPayload {
        return this.jwtClaims;
    }

    public getExtraData(): ExtraAuthorizationData {
        return this.extraData;
    }
}
