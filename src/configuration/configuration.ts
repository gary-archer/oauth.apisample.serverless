import type {LoggingConfiguration} from './loggingConfiguration';
import type {OAuthConfiguration} from './oauthConfiguration';

/*
 * A holder for configuration settings
 */
export interface Configuration {
    logging: LoggingConfiguration;
    oauth: OAuthConfiguration;
}
