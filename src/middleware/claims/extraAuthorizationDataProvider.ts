import {inject, injectable} from 'inversify';
import type {JWTPayload} from 'jose';
import {UserRepository} from '../../logic/repositories/userRepository';
import type {APIGatewayProxyExtendedEvent} from '../../utilities/apiGatewayExtendedProxyEvent';
import {ClaimsReader} from './claimsReader';
import {CustomClaimNames} from './customClaimNames';
import {ExtraAuthorizationData} from './extraAuthorizationData';

/*
 * Add extra claims that you cannot, or do not want to, manage in the authorization server
 */
@injectable()
export class ExtraAuthorizationDataProvider {

    private readonly userRepository: UserRepository;

    public constructor(@inject(UserRepository) userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    /*
     * Get extra values from the API's own data
     */
    public async get(jwtClaims: JWTPayload, _event: APIGatewayProxyExtendedEvent): Promise<ExtraAuthorizationData> {

        const managerId = ClaimsReader.getStringClaim(jwtClaims, CustomClaimNames.managerId);
        return this.userRepository.getUserInfoForManagerId(managerId);
    }
}
