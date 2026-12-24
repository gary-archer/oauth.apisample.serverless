import type {JWTPayload} from 'jose';
import {ErrorUtils} from '../errors/errorUtils';

/*
 * A utility to read claims defensively
 */
export class ClaimsReader {

    /*
     * Get a mandatory string claim from the claims payload
     */
    public static getStringClaim(data: JWTPayload, name: string, required = true): string {

        const value = data[name];
        if (!value) {
            if (required) {
                throw ErrorUtils.fromMissingClaim(name);
            } else {
                return '';
            }
        }

        return value as string;
    }

    /*
     * All API requests after a user authenticates use written to API logs with the same session ID
     */
    public static getSessionId(data: JWTPayload): string {

        const claimNames = ['delegation_id', 'delegationId', 'sid'];
        for (const claimName of claimNames) {

            const result = ClaimsReader.getStringClaim(data, claimName, false);
            if (result) {
                return result;
            }
        }

        return '';
    }
}
