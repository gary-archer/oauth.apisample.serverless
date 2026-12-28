/*
 * Injectable interfaces must use a symbol, due to JavaScript type erasure
 */
export const Interfaces = {
    LogEntry: Symbol.for('LogEntry'),
    OAuthConfiguration: Symbol.for('OAuthConfiguration'),
};
