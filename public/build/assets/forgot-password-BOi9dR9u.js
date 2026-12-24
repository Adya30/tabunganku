import {
    g as e,
    h as t,
    m as n,
    n as r,
    r as i,
    u as a,
} from './theme-toggle-DiO32vsF.js';
import { i as o, n as s, r as c, t as l } from './app-BFN4gIYf.js';
import { t as u } from './auth-layout-CqppGCX8.js';
import { t as d } from './form-input-B92mXOGz.js';
import { t as f } from './use-cooldown-Cv5CtuNg.js';
import { r as p } from './routes-DFz1Lnoc.js';
var m = e(),
    h = (e) => ({ url: h.url(e), method: `get` });
((h.definition = { methods: [`get`, `head`], url: `/forgot-password` }),
    (h.url = (e) => h.definition.url + n(e)),
    (h.get = (e) => ({ url: h.url(e), method: `get` })),
    (h.head = (e) => ({ url: h.url(e), method: `head` })));
var g = (e) => ({ action: h.url(e), method: `get` });
((g.get = (e) => ({ action: h.url(e), method: `get` })),
    (g.head = (e) => ({
        action: h.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (h.form = g));
var _ = (e) => ({ url: _.url(e), method: `post` });
((_.definition = { methods: [`post`], url: `/forgot-password` }),
    (_.url = (e) => _.definition.url + n(e)),
    (_.post = (e) => ({ url: _.url(e), method: `post` })));
var v = (e) => ({ action: _.url(e), method: `post` });
((v.post = (e) => ({ action: _.url(e), method: `post` })), (_.form = v));
var y = t();
function b() {
    let e = (0, m.c)(30),
        { flash: t } = o().props,
        n;
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = { email: `` }), (e[0] = n))
        : (n = e[0]);
    let { data: h, setData: g, post: v, processing: b, errors: x } = c(n),
        S = f(),
        C;
    e[1] !== S || e[2] !== v
        ? ((C = function (e) {
              (e.preventDefault(),
                  v(_.url(), {
                      onError: (e) => {
                          e.email?.toLowerCase().includes(`terlalu banyak`) &&
                              S.start(60);
                      },
                  }));
          }),
          (e[1] = S),
          (e[2] = v),
          (e[3] = C))
        : (C = e[3]);
    let w = C,
        T;
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, y.jsx)(l, { title: `Lupa Password` })), (e[4] = T))
        : (T = e[4]);
    let E;
    e[5] === t
        ? (E = e[6])
        : ((E = t?.status
              ? (0, y.jsxs)(`div`, {
                    className: `mb-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, y.jsx)(r, { className: `mt-0.5 h-5 w-5 shrink-0` }),
                        (0, y.jsx)(`p`, { children: t.status }),
                    ],
                })
              : null),
          (e[5] = t),
          (e[6] = E));
    let D;
    e[7] === g
        ? (D = e[8])
        : ((D = (e) => g(`email`, e.target.value)), (e[7] = g), (e[8] = D));
    let O;
    e[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, y.jsx)(a, { className: `h-5 w-5` })), (e[9] = O))
        : (O = e[9]);
    let k;
    e[10] !== h.email || e[11] !== x.email || e[12] !== D
        ? ((k = (0, y.jsx)(d, {
              id: `email`,
              name: `email`,
              type: `email`,
              label: `Email`,
              placeholder: `nama@email.com`,
              autoComplete: `email`,
              autoFocus: !0,
              required: !0,
              value: h.email,
              onChange: D,
              error: x.email,
              icon: O,
          })),
          (e[10] = h.email),
          (e[11] = x.email),
          (e[12] = D),
          (e[13] = k))
        : (k = e[13]);
    let A = b || S.active,
        j;
    e[14] !== S.active || e[15] !== S.seconds || e[16] !== b
        ? ((j = S.active
              ? `Coba lagi dalam ${S.seconds} detik`
              : b
                ? (0, y.jsxs)(y.Fragment, {
                      children: [
                          (0, y.jsx)(`i`, {
                              className: `fa-solid fa-spinner fa-spin`,
                              'aria-hidden': `true`,
                          }),
                          `Mengirim link...`,
                      ],
                  })
                : `Kirim link reset`),
          (e[14] = S.active),
          (e[15] = S.seconds),
          (e[16] = b),
          (e[17] = j))
        : (j = e[17]);
    let M;
    e[18] !== A || e[19] !== j
        ? ((M = (0, y.jsx)(`button`, {
              type: `submit`,
              disabled: A,
              className: `flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
              children: j,
          })),
          (e[18] = A),
          (e[19] = j),
          (e[20] = M))
        : (M = e[20]);
    let N;
    e[21] !== w || e[22] !== k || e[23] !== M
        ? ((N = (0, y.jsxs)(`form`, {
              onSubmit: w,
              className: `space-y-4`,
              noValidate: !0,
              children: [k, M],
          })),
          (e[21] = w),
          (e[22] = k),
          (e[23] = M),
          (e[24] = N))
        : (N = e[24]);
    let P;
    e[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = p.url()), (e[25] = P))
        : (P = e[25]);
    let F;
    e[26] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, y.jsxs)(s, {
              href: P,
              className: `mt-4 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-brand-200 bg-white px-4 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98]`,
              children: [
                  (0, y.jsx)(i, { className: `h-4 w-4` }),
                  `Kembali ke halaman masuk`,
              ],
          })),
          (e[26] = F))
        : (F = e[26]);
    let I;
    return (
        e[27] !== N || e[28] !== E
            ? ((I = (0, y.jsxs)(y.Fragment, {
                  children: [
                      T,
                      (0, y.jsxs)(u, {
                          title: `Lupa password?`,
                          subtitle: `Masukkan email akun Anda. Kami akan mengirim link untuk membuat password baru.`,
                          children: [E, N, F],
                      }),
                  ],
              })),
              (e[27] = N),
              (e[28] = E),
              (e[29] = I))
            : (I = e[29]),
        I
    );
}
export { b as default };
