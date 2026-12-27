import {inject, injectable} from 'inversify';
import {ClaimsPrincipal} from '../../middleware/claims/claimsPrincipal';
import {ClaimsReader} from '../../middleware/claims/claimsReader';
import {CustomClaimNames} from '../../middleware/claims/customClaimNames';
import {ClientError} from '../../middleware/errors/clientError';
import {ErrorCodes} from '../../middleware/errors/errorCodes';
import {ErrorFactory} from '../../middleware/errors/errorFactory';
import type {Company} from '../entities/company';
import {CompanyRepository} from '../repositories/companyRepository';
import type {CompanyTransactions} from '../entities/companyTransactions';

/*
 * The service class applies business authorization
 */
@injectable()
export class CompanyService {

    private readonly repository: CompanyRepository;
    private readonly claims: ClaimsPrincipal;

    public constructor(
        @inject(CompanyRepository) repository: CompanyRepository,
        @inject(ClaimsPrincipal) claims: ClaimsPrincipal) {

        this.repository = repository;
        this.claims = claims;
    }

    /*
     * Forward to the repository to get the company list
     */
    public async getCompanyList(): Promise<Company[]> {

        // Use a micro services approach of getting all data
        const companies = await this.repository.getCompanyList();

        // We will then filter on only authorized companies
        return companies.filter((c) => this.isUserAuthorizedForCompany(c));
    }

    /*
     * Forward to the repository to get the company transactions
     */
    public async getCompanyTransactions(companyId: number): Promise<CompanyTransactions> {

        // Use a micro services approach of getting all data
        const data = await this.repository.getCompanyTransactions(companyId);

        // If the user is unauthorized or data was not found then return 404
        if (!data || !this.isUserAuthorizedForCompany(data.company)) {
            throw this.unauthorizedError(companyId);
        }

        return data;
    }

    /*
     * A simple example of applying token attributes and extra authorization values together
     */
    private isUserAuthorizedForCompany(company: Company): boolean {

        // The admin role is granted access to all resources
        const role = ClaimsReader.getStringClaim(this.claims.getJwt(), CustomClaimNames.role).toLowerCase();
        if (role === 'admin') {
            return true;
        }

        // Unknown roles are granted no access to resources
        if (role !== 'user') {
            return false;
        }

        // Apply a business rule that links the user's regions to the region of a company resource
        const found = this.claims.getExtraData().regions.find((c) => c === company.region);
        return !!found;
    }

    /*
     * Return 404 for both not found items and also those that are not authorized
     */
    private unauthorizedError(companyId: number): ClientError {

        throw ErrorFactory.createClientError(
            404,
            ErrorCodes.companyNotFound,
            `Company ${companyId} was not found for this user`);
    }
}
