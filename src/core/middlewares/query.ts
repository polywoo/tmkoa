import Toa from '../../index';
import Koa from 'koa';

// Keys that must never be copied from the request body onto another object,
// because assigning them triggers prototype-pollution semantics on most
// JavaScript engines.
const FORBIDDEN_KEYS = ['__proto__', 'constructor', 'prototype'];

function assignSafe(target: any, source: any) {
    if (!source || typeof source !== 'object') {
        return target;
    }
    for (const key of Object.keys(source)) {
        if (FORBIDDEN_KEYS.indexOf(key) !== -1) {
            continue;
        }
        target[key] = (source as any)[key];
    }
    return target;
}

export function unifyQuery(toa: Toa) {
    toa.use(async (ctx: Koa.Context, next: Function) => {
        assignSafe(ctx.query, ctx.request.body);
        return next();
    });
}
