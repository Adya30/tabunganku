import { m as e } from './theme-toggle-DiO32vsF.js';
var t = (e) => ({ url: t.url(e), method: `get` });
((t.definition = { methods: [`get`, `head`], url: `/` }),
    (t.url = (n) => t.definition.url + e(n)),
    (t.get = (e) => ({ url: t.url(e), method: `get` })),
    (t.head = (e) => ({ url: t.url(e), method: `head` })));
var n = (e) => ({ action: t.url(e), method: `get` });
((n.get = (e) => ({ action: t.url(e), method: `get` })),
    (n.head = (e) => ({
        action: t.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (t.form = n));
var r = (e) => ({ url: r.url(e), method: `get` });
((r.definition = { methods: [`get`, `head`], url: `/login` }),
    (r.url = (t) => r.definition.url + e(t)),
    (r.get = (e) => ({ url: r.url(e), method: `get` })),
    (r.head = (e) => ({ url: r.url(e), method: `head` })));
var i = (e) => ({ action: r.url(e), method: `get` });
((i.get = (e) => ({ action: r.url(e), method: `get` })),
    (i.head = (e) => ({
        action: r.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (r.form = i));
var a = (e) => ({ url: a.url(e), method: `get` });
((a.definition = { methods: [`get`, `head`], url: `/dashboard` }),
    (a.url = (t) => a.definition.url + e(t)),
    (a.get = (e) => ({ url: a.url(e), method: `get` })),
    (a.head = (e) => ({ url: a.url(e), method: `head` })));
var o = (e) => ({ action: a.url(e), method: `get` });
((o.get = (e) => ({ action: a.url(e), method: `get` })),
    (o.head = (e) => ({
        action: a.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (a.form = o));
var s = (e) => ({ url: s.url(e), method: `post` });
((s.definition = { methods: [`post`], url: `/logout` }),
    (s.url = (t) => s.definition.url + e(t)),
    (s.post = (e) => ({ url: s.url(e), method: `post` })));
var c = (e) => ({ action: s.url(e), method: `post` });
((c.post = (e) => ({ action: s.url(e), method: `post` })), (s.form = c));
var l = (e) => ({ url: l.url(e), method: `get` });
((l.definition = { methods: [`get`, `head`], url: `/profile` }),
    (l.url = (t) => l.definition.url + e(t)),
    (l.get = (e) => ({ url: l.url(e), method: `get` })),
    (l.head = (e) => ({ url: l.url(e), method: `head` })));
var u = (e) => ({ action: l.url(e), method: `get` });
((u.get = (e) => ({ action: l.url(e), method: `get` })),
    (u.head = (e) => ({
        action: l.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (l.form = u));
var d = (e) => ({ url: d.url(e), method: `post` });
((d.definition = { methods: [`post`], url: `/ai-chat` }),
    (d.url = (t) => d.definition.url + e(t)),
    (d.post = (e) => ({ url: d.url(e), method: `post` })));
var f = (e) => ({ action: d.url(e), method: `post` });
((f.post = (e) => ({ action: d.url(e), method: `post` })), (d.form = f));
export { a as n, r, d as t };
