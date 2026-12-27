import {injectable} from 'inversify';
import NodeCache from 'node-cache';
import {ExtraAuthorizationData} from './extraAuthorizationData';

/*
 * An in memory cache for extra authorization values, e.g. from secondary user records
 */
@injectable()
export class AuthorizationCache {

    private readonly cache: NodeCache;
    private readonly defaultTimeToLiveSeconds: number;

    /*
     * Create the cache at application startup and give items a default time to live of 15 minutes
     */
    public constructor() {

        this.defaultTimeToLiveSeconds = 15 * 60;
        this.cache = new NodeCache({
            stdTTL: this.defaultTimeToLiveSeconds,
        });
    }

    /*
     * Add an item to the cache and do not exceed the token's expiry or the configured time to live
     */
    public setUserAttributes(accessTokenHash: string, data: ExtraAuthorizationData, exp: number): void {

        const epochSeconds = Math.floor((new Date().getTime()) / 1000);
        let secondsToCache = exp - epochSeconds;
        if (secondsToCache > 0) {

            if (secondsToCache > this.defaultTimeToLiveSeconds) {
                secondsToCache = this.defaultTimeToLiveSeconds;
            }

            this.cache.set(accessTokenHash, data, secondsToCache);
        }
    }

    /*
     * Get an item from the cache for this token's hash, or return null if not found
     */
    public getUserAttributes(accessTokenHash: string): ExtraAuthorizationData | null  {

        const data = this.cache.get<ExtraAuthorizationData>(accessTokenHash);
        if (!data) {

            return null;
        }

        return data;
    }
}
