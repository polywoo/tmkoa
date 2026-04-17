import { Type } from '../interfaces/Type';
import { ConnectionOptions } from 'typeorm';
import bodyParser from 'koa-bodyparser';

export interface AppOption {
    name?: string;
    env?: string;
    notListen?: boolean;
    viewDir?: string;
    staticDir?: string;
    port?: number;
    // When true, Koa trusts the X-Forwarded-* headers for ctx.ip / ctx.host /
    // ctx.protocol. Only enable this when the app sits behind a trusted
    // reverse proxy, otherwise clients can spoof their apparent IP and host.
    // Defaults to false (Koa's own default).
    proxy?: boolean;
    controllerDir?: string;
    middlewares?: Array<Type<any>>;
    catchException?: Type<any>;
    interceptor?: Type<any>;
    dbConfig?: ConnectionOptions;
    bodyParserOptions?: bodyParser.Options;
}
