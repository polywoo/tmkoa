import Toa from '../index';
import Koa from 'koa';
import { HttpException } from './exceptions/HttpException';
import { HttpStatus } from './exceptions/HttpStatus';
import { collectCatchExceptionFilter } from './container';

export function initHttpExceptionHanlder(toa: Toa) {
    let exceptionHandler = collectCatchExceptionFilter(toa);
    toa.use((ctx: Koa.Context, next: () => Promise<void>) => {
        return next().catch((e: Error) => {
            if (e instanceof HttpException) {
                exceptionHandler =
                    exceptionHandler || defaultHttpExceptionHander;
                return exceptionHandler(e, ctx);
            } else {
                // Emit the error so Koa's `error` listener can log it, but do
                // not leak the error message or stack to the client — that can
                // reveal internal paths, SQL fragments, or secrets embedded in
                // error messages. Always respond with a generic payload and a
                // 500 status so callers do not mistake the response for a
                // success.
                ctx.app.emit('error', e, ctx);
                ctx.status = HttpStatus.INTERNAL_SERVER_ERROR;
                ctx.body = {
                    code: HttpStatus.INTERNAL_SERVER_ERROR,
                    msg: 'Internal server error',
                };
            }
        });
    });
}

function defaultHttpExceptionHander(
    exception: HttpException,
    ctx: Koa.Context,
) {
    ctx.body = {
        code: exception.code,
        msg: exception.msg,
    };
}
