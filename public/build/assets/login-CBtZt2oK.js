import {
    a as e,
    i as t,
    l as n,
    n as r,
    r as i,
    s as a,
    t as o,
} from './app-BFN4gIYf.js';
import {
    a as s,
    c,
    h as l,
    m as u,
    n as d,
    o as f,
    p,
    s as m,
    u as h,
} from './theme-toggle-DiO32vsF.js';
import { t as g } from './auth-layout-CqppGCX8.js';
import { t as _ } from './form-input-B92mXOGz.js';
import { t as v } from './use-cooldown-Cv5CtuNg.js';
import { n as y, t as b } from './http-BYOmIIAq.js';
import { a as x, i as S, n as C, r as w } from './webauthn-iErugm4K.js';
var T = n(e(), 1),
    E = (e) => ({ url: E.url(e), method: `post` });
((E.definition = { methods: [`post`], url: `/login/fingerprint/options` }),
    (E.url = (e) => E.definition.url + u(e)),
    (E.post = (e) => ({ url: E.url(e), method: `post` })));
var D = (e) => ({ action: E.url(e), method: `post` });
((D.post = (e) => ({ action: E.url(e), method: `post` })), (E.form = D));
var O = (e) => ({ url: O.url(e), method: `post` });
((O.definition = { methods: [`post`], url: `/login/fingerprint` }),
    (O.url = (e) => O.definition.url + u(e)),
    (O.post = (e) => ({ url: O.url(e), method: `post` })));
var k = (e) => ({ action: O.url(e), method: `post` });
((k.post = (e) => ({ action: O.url(e), method: `post` })), (O.form = k));
var A = (e) => ({ url: A.url(e), method: `get` });
((A.definition = { methods: [`get`, `head`], url: `/login` }),
    (A.url = (e) => A.definition.url + u(e)),
    (A.get = (e) => ({ url: A.url(e), method: `get` })),
    (A.head = (e) => ({ url: A.url(e), method: `head` })));
var j = (e) => ({ action: A.url(e), method: `get` });
((j.get = (e) => ({ action: A.url(e), method: `get` })),
    (j.head = (e) => ({
        action: A.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (A.form = j));
var M = (e) => ({ url: M.url(e), method: `post` });
((M.definition = { methods: [`post`], url: `/login` }),
    (M.url = (e) => M.definition.url + u(e)),
    (M.post = (e) => ({ url: M.url(e), method: `post` })));
var N = (e) => ({ action: M.url(e), method: `post` });
((N.post = (e) => ({ action: M.url(e), method: `post` })), (M.form = N));
var P = (e) => ({ url: P.url(e), method: `get` });
((P.definition = { methods: [`get`, `head`], url: `/forgot-password` }),
    (P.url = (e) => P.definition.url + u(e)),
    (P.get = (e) => ({ url: P.url(e), method: `get` })),
    (P.head = (e) => ({ url: P.url(e), method: `head` })));
var F = (e) => ({ action: P.url(e), method: `get` });
((F.get = (e) => ({ action: P.url(e), method: `get` })),
    (F.head = (e) => ({
        action: P.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (P.form = F));
var I = (e) => ({ url: I.url(e), method: `post` });
((I.definition = { methods: [`post`], url: `/forgot-password` }),
    (I.url = (e) => I.definition.url + u(e)),
    (I.post = (e) => ({ url: I.url(e), method: `post` })));
var L = (e) => ({ action: I.url(e), method: `post` });
((L.post = (e) => ({ action: I.url(e), method: `post` })), (I.form = L));
var R = (e, t) => ({ url: R.url(e, t), method: `get` });
((R.definition = { methods: [`get`, `head`], url: `/reset-password/{token}` }),
    (R.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { token: e }),
            Array.isArray(e) && (e = { token: e[0] }),
            (e = p(e)));
        let n = { token: e.token };
        return (
            R.definition.url
                .replace(`{token}`, n.token.toString())
                .replace(/\/+$/, ``) + u(t)
        );
    }),
    (R.get = (e, t) => ({ url: R.url(e, t), method: `get` })),
    (R.head = (e, t) => ({ url: R.url(e, t), method: `head` })));
var z = (e, t) => ({ action: R.url(e, t), method: `get` });
((z.get = (e, t) => ({ action: R.url(e, t), method: `get` })),
    (z.head = (e, t) => ({
        action: R.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (R.form = z));
var B = (e) => ({ url: B.url(e), method: `post` });
((B.definition = { methods: [`post`], url: `/reset-password` }),
    (B.url = (e) => B.definition.url + u(e)),
    (B.post = (e) => ({ url: B.url(e), method: `post` })));
var V = (e) => ({ action: B.url(e), method: `post` });
((V.post = (e) => ({ action: B.url(e), method: `post` })),
    (B.form = V),
    Object.assign(P, P),
    Object.assign(I, I),
    Object.assign(R, R),
    Object.assign(B, B));
var H = l();
function U() {
    let { flash: e } = t().props,
        {
            data: n,
            setData: l,
            post: u,
            processing: p,
            errors: D,
            reset: k,
        } = i({ email: ``, password: ``, remember: !1 }),
        [A, j] = (0, T.useState)(!1),
        [N, F] = (0, T.useState)(null),
        [I, L] = (0, T.useState)(!1),
        [R, z] = (0, T.useState)(null),
        [B, V] = (0, T.useState)(() => {
            try {
                return localStorage.getItem(`tabunganku:cookie-consent`);
            } catch {
                return null;
            }
        }),
        U = v(),
        W = D.email?.toLowerCase().includes(`terlalu banyak`);
    (0, T.useEffect)(() => {
        let e = !0;
        if (!x()) F(!1);
        else
            return (
                S().then((t) => {
                    e && F(t);
                }),
                () => {
                    e = !1;
                }
            );
    }, []);
    function G(e) {
        (e.preventDefault(),
            u(M.url(), {
                onError: (e) => {
                    e.email?.toLowerCase().includes(`terlalu banyak`) &&
                        U.start(30);
                },
                onFinish: () => k(`password`),
            }));
    }
    async function K() {
        (z(null), L(!0));
        try {
            let e = await y(E.url(), { email: n.email }),
                t = await w(e.publicKey),
                r = await y(O.url(), t);
            a.visit(r.redirect);
        } catch (e) {
            if (e instanceof DOMException) {
                let t = C(e);
                t && z(t);
                return;
            }
            let t = b(e, `Verifikasi sidik jari gagal. Coba lagi.`);
            if (t.toLowerCase().includes(`terlalu banyak`)) {
                U.start(30);
                return;
            }
            z(C(Error(t)) ?? t);
        } finally {
            L(!1);
        }
    }
    return (0, H.jsxs)(H.Fragment, {
        children: [
            (0, H.jsx)(o, { title: `Masuk` }),
            (0, H.jsxs)(g, {
                title: `Selamat datang`,
                subtitle: `Masuk ke akun Tabunganku Invest untuk melanjutkan.`,
                children: [
                    e?.status
                        ? (0, H.jsxs)(`div`, {
                              className: `mb-4 flex items-start gap-3 rounded-xl border border-brand-200 bg-brand-50 px-4 py-2.5 text-sm text-brand-800`,
                              role: `status`,
                              children: [
                                  (0, H.jsx)(d, {
                                      className: `mt-0.5 h-5 w-5 shrink-0`,
                                  }),
                                  (0, H.jsx)(`p`, { children: e.status }),
                              ],
                          })
                        : null,
                    (0, H.jsxs)(`form`, {
                        onSubmit: G,
                        className: `space-y-4`,
                        noValidate: !0,
                        children: [
                            (0, H.jsx)(_, {
                                id: `email`,
                                name: `email`,
                                type: `email`,
                                label: `Email`,
                                placeholder: `nama@email.com`,
                                autoComplete: `email`,
                                autoFocus: !0,
                                required: !0,
                                value: n.email,
                                onChange: (e) => l(`email`, e.target.value),
                                error: W ? void 0 : D.email,
                                icon: (0, H.jsx)(h, { className: `h-5 w-5` }),
                            }),
                            (0, H.jsx)(_, {
                                id: `password`,
                                name: `password`,
                                type: A ? `text` : `password`,
                                label: `Password`,
                                placeholder: `Masukkan password`,
                                autoComplete: `current-password`,
                                required: !0,
                                value: n.password,
                                onChange: (e) => l(`password`, e.target.value),
                                error: D.password,
                                icon: (0, H.jsx)(c, { className: `h-5 w-5` }),
                                trailing: (0, H.jsx)(`button`, {
                                    type: `button`,
                                    onClick: () => j((e) => !e),
                                    className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                    'aria-label': A
                                        ? `Sembunyikan password`
                                        : `Tampilkan password`,
                                    children: A
                                        ? (0, H.jsx)(f, {
                                              className: `h-5 w-5`,
                                          })
                                        : (0, H.jsx)(s, {
                                              className: `h-5 w-5`,
                                          }),
                                }),
                            }),
                            (0, H.jsxs)(`div`, {
                                className: `flex items-center justify-between gap-4`,
                                children: [
                                    (0, H.jsxs)(`label`, {
                                        htmlFor: `remember`,
                                        className: `flex cursor-pointer items-center gap-2 text-sm text-slate-600`,
                                        children: [
                                            (0, H.jsx)(`input`, {
                                                id: `remember`,
                                                name: `remember`,
                                                type: `checkbox`,
                                                checked: n.remember,
                                                onChange: (e) =>
                                                    l(
                                                        `remember`,
                                                        e.target.checked,
                                                    ),
                                                className: `h-4 w-4 cursor-pointer rounded border-slate-300 accent-brand-600`,
                                            }),
                                            `Ingat saya`,
                                        ],
                                    }),
                                    (0, H.jsx)(r, {
                                        href: P.url(),
                                        className: `text-sm font-medium text-brand-700 underline-offset-4 transition hover:text-brand-800 hover:underline`,
                                        children: `Lupa password?`,
                                    }),
                                ],
                            }),
                            (0, H.jsx)(`button`, {
                                type: `submit`,
                                disabled: p || U.active,
                                className: `flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
                                children: U.active
                                    ? `Coba lagi dalam ${U.seconds} detik`
                                    : p
                                      ? (0, H.jsxs)(H.Fragment, {
                                            children: [
                                                (0, H.jsx)(`i`, {
                                                    className: `fa-solid fa-spinner fa-spin`,
                                                    'aria-hidden': `true`,
                                                }),
                                                `Memeriksa akun...`,
                                            ],
                                        })
                                      : `Masuk`,
                            }),
                        ],
                    }),
                    (0, H.jsxs)(`div`, {
                        className: `my-4 flex items-center gap-3 text-[11px] font-medium tracking-wide text-slate-400 uppercase`,
                        children: [
                            (0, H.jsx)(`span`, {
                                className: `h-px flex-1 bg-slate-200`,
                            }),
                            `atau`,
                            (0, H.jsx)(`span`, {
                                className: `h-px flex-1 bg-slate-200`,
                            }),
                        ],
                    }),
                    R
                        ? (0, H.jsxs)(`div`, {
                              className: `mb-3 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm text-red-700`,
                              role: `alert`,
                              children: [
                                  (0, H.jsx)(d, {
                                      className: `mt-0.5 h-5 w-5 shrink-0`,
                                  }),
                                  (0, H.jsx)(`p`, { children: R }),
                              ],
                          })
                        : null,
                    (0, H.jsx)(`button`, {
                        type: `button`,
                        onClick: () => void K(),
                        disabled: N !== !0 || I || U.active,
                        className: `flex h-11 w-full cursor-pointer items-center justify-center gap-2.5 rounded-xl border border-brand-200 bg-brand-50 px-4 text-sm font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-50 disabled:text-slate-400`,
                        children: I
                            ? (0, H.jsxs)(H.Fragment, {
                                  children: [
                                      (0, H.jsx)(`i`, {
                                          className: `fa-solid fa-spinner fa-spin`,
                                          'aria-hidden': `true`,
                                      }),
                                      `Menunggu sidik jari...`,
                                  ],
                              })
                            : (0, H.jsxs)(H.Fragment, {
                                  children: [
                                      (0, H.jsx)(m, { className: `h-5 w-5` }),
                                      `Masuk dengan sidik jari`,
                                  ],
                              }),
                    }),
                ],
            }),
            B === null
                ? (0, H.jsx)(`div`, {
                      className: `fixed inset-x-0 bottom-0 z-50 border-t border-slate-200 bg-white/95 px-4 py-3 shadow-lg backdrop-blur sm:px-6`,
                      children: (0, H.jsxs)(`div`, {
                          className: `mx-auto flex max-w-3xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between`,
                          children: [
                              (0, H.jsx)(`p`, {
                                  className: `text-sm text-slate-600`,
                                  children: `Situs ini menggunakan cookies untuk menjaga sesi dan preferensi Anda. Apakah Anda setuju?`,
                              }),
                              (0, H.jsxs)(`div`, {
                                  className: `flex gap-2`,
                                  children: [
                                      (0, H.jsx)(`button`, {
                                          type: `button`,
                                          onClick: () => {
                                              try {
                                                  localStorage.setItem(
                                                      `tabunganku:cookie-consent`,
                                                      `accepted`,
                                                  );
                                              } catch {}
                                              V(`accepted`);
                                          },
                                          className: `flex h-9 cursor-pointer items-center justify-center rounded-lg bg-brand-600 px-4 text-sm font-semibold text-white transition hover:bg-brand-700`,
                                          children: `Terima`,
                                      }),
                                      (0, H.jsx)(`button`, {
                                          type: `button`,
                                          onClick: () => {
                                              try {
                                                  localStorage.setItem(
                                                      `tabunganku:cookie-consent`,
                                                      `declined`,
                                                  );
                                              } catch {}
                                              V(`declined`);
                                          },
                                          className: `flex h-9 cursor-pointer items-center justify-center rounded-lg border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50`,
                                          children: `Tolak`,
                                      }),
                                  ],
                              }),
                          ],
                      }),
                  })
                : null,
        ],
    });
}
export { U as default };
