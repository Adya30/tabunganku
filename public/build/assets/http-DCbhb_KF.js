import { o as e } from './app-B9ayZU2v.js';
function t(e) {
    if (typeof e != `string`) return e;
    try {
        return JSON.parse(e);
    } catch {
        return null;
    }
}
function n(e) {
    if (!e || typeof e != `object`) return null;
    let t = e.errors;
    if (t) {
        let e = Object.values(t)[0]?.[0];
        if (e) return e;
    }
    let n = e.message;
    return typeof n == `string` && n !== `` ? n : null;
}
function r(e, r) {
    if (typeof e == `object` && e && `response` in e) {
        let r = e.response,
            i = n(t(r?.data));
        if (i) return i;
    }
    return e instanceof Error && e.message ? e.message : r;
}
async function i(n, r) {
    return t(
        (
            await e.getClient().request({
                method: `post`,
                url: n,
                data: JSON.stringify(r),
                headers: {
                    Accept: `application/json`,
                    'Content-Type': `application/json`,
                },
            })
        ).data,
    );
}
export { i as n, r as t };
