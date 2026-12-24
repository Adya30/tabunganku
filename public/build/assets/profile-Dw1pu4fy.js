import { a as e, i as t, l as n, r, s as i, t as a } from './app-BFN4gIYf.js';
import {
    _ as o,
    i as s,
    l as c,
    o as l,
    r as u,
    t as d,
    w as f,
} from './app-layout-dO5LGf45.js';
import {
    a as p,
    c as m,
    d as h,
    h as g,
    i as _,
    m as v,
    n as y,
    o as b,
    p as x,
    s as S,
    u as C,
} from './theme-toggle-DiO32vsF.js';
import { t as w } from './form-input-B92mXOGz.js';
import { n as T, t as E } from './http-BYOmIIAq.js';
import { a as D, i as O, n as k, t as A } from './webauthn-iErugm4K.js';
var j = n(e(), 1),
    M = (e) => ({ url: M.url(e), method: `post` });
((M.definition = { methods: [`post`], url: `/settings/fingerprint/options` }),
    (M.url = (e) => M.definition.url + v(e)),
    (M.post = (e) => ({ url: M.url(e), method: `post` })));
var N = (e) => ({ action: M.url(e), method: `post` });
((N.post = (e) => ({ action: M.url(e), method: `post` })), (M.form = N));
var P = (e) => ({ url: P.url(e), method: `post` });
((P.definition = { methods: [`post`], url: `/settings/fingerprint` }),
    (P.url = (e) => P.definition.url + v(e)),
    (P.post = (e) => ({ url: P.url(e), method: `post` })));
var F = (e) => ({ action: P.url(e), method: `post` });
((F.post = (e) => ({ action: P.url(e), method: `post` })), (P.form = F));
var I = (e, t) => ({ url: I.url(e, t), method: `delete` });
((I.definition = {
    methods: [`delete`],
    url: `/settings/fingerprint/{credential}`,
}),
    (I.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) &&
            (e = { credential: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { credential: e.id }),
            Array.isArray(e) && (e = { credential: e[0] }),
            (e = x(e)));
        let n = {
            credential:
                typeof e.credential == `object`
                    ? e.credential.id
                    : e.credential,
        };
        return (
            I.definition.url
                .replace(`{credential}`, n.credential.toString())
                .replace(/\/+$/, ``) + v(t)
        );
    }),
    (I.delete = (e, t) => ({ url: I.url(e, t), method: `delete` })));
var L = (e, t) => ({
    action: I.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((L.delete = (e, t) => ({
    action: I.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (I.form = L));
var R = g();
function z({ credentials: e }) {
    let { auth: n, flash: g } = t().props,
        [v, x] = (0, j.useState)(!1),
        [N, F] = (0, j.useState)(!1),
        L = r({
            email: n.user?.email ?? ``,
            password: ``,
            password_confirmation: ``,
        }),
        [z, B] = (0, j.useState)(null),
        [V, H] = (0, j.useState)(!1),
        [U, W] = (0, j.useState)(null),
        [G, K] = (0, j.useState)(null),
        [q, J] = (0, j.useState)(null),
        [Y, X] = (0, j.useState)(null);
    (0, j.useEffect)(() => {
        let e = !0;
        if (!D()) B(!1);
        else
            return (
                O().then((t) => {
                    e && B(t);
                }),
                () => {
                    e = !1;
                }
            );
    }, []);
    async function Z() {
        (J(null), X(null), H(!0));
        try {
            let e = await T(M.url(), {}),
                t = await A(e.publicKey),
                n = await T(P.url(), t);
            (X(n.message), i.reload({ only: [`credentials`] }));
        } catch (e) {
            let t = E(e, `Pendaftaran sidik jari gagal. Coba lagi.`);
            if (e instanceof DOMException) {
                let t = k(e);
                t && J(t);
            } else J(t);
        } finally {
            H(!1);
        }
    }
    function Q(e) {
        (e.preventDefault(),
            L.patch(o.url(), {
                preserveScroll: !0,
                onSuccess: () => {
                    (L.reset(`password`, `password_confirmation`),
                        F(!1),
                        x(!1));
                },
            }));
    }
    function $() {
        (L.clearErrors(),
            L.setData({
                email: n.user?.email ?? ``,
                password: ``,
                password_confirmation: ``,
            }),
            F(!1),
            x(!0));
    }
    function ee() {
        (L.clearErrors(),
            L.setData({
                email: n.user?.email ?? ``,
                password: ``,
                password_confirmation: ``,
            }),
            F(!1),
            x(!1));
    }
    function te(e) {
        K(e);
    }
    function ne() {
        if (!G) return;
        let e = G;
        (K(null),
            J(null),
            X(null),
            W(e.id),
            i.delete(I.url(e.id), {
                preserveScroll: !0,
                onFinish: () => W(null),
            }));
    }
    return (0, R.jsxs)(R.Fragment, {
        children: [
            (0, R.jsx)(a, { title: `Profil` }),
            (0, R.jsxs)(d, {
                title: `Profil`,
                children: [
                    g?.status
                        ? (0, R.jsxs)(`div`, {
                              className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                              role: `status`,
                              children: [
                                  (0, R.jsx)(y, {
                                      className: `mt-0.5 h-5 w-5 shrink-0`,
                                  }),
                                  (0, R.jsx)(`p`, { children: g.status }),
                              ],
                          })
                        : null,
                    (0, R.jsxs)(f.div, {
                        variants: u,
                        initial: `hidden`,
                        animate: `visible`,
                        className: `space-y-6`,
                        children: [
                            (0, R.jsx)(f.section, {
                                variants: s,
                                className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6`,
                                children: (0, R.jsxs)(`div`, {
                                    className: `flex items-center gap-4`,
                                    children: [
                                        (0, R.jsx)(`span`, {
                                            className: `flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-xl text-brand-700`,
                                            children: (0, R.jsx)(`i`, {
                                                className: `fa-solid fa-user`,
                                                'aria-hidden': `true`,
                                            }),
                                        }),
                                        (0, R.jsxs)(`div`, {
                                            className: `min-w-0`,
                                            children: [
                                                (0, R.jsx)(`h2`, {
                                                    className: `truncate text-lg font-semibold text-navy-900`,
                                                    children: n.user?.name,
                                                }),
                                                (0, R.jsx)(`p`, {
                                                    className: `truncate text-sm text-slate-600`,
                                                    children: n.user?.email,
                                                }),
                                            ],
                                        }),
                                    ],
                                }),
                            }),
                            (0, R.jsxs)(f.section, {
                                variants: s,
                                className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6`,
                                children: [
                                    (0, R.jsxs)(`div`, {
                                        className: `flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between`,
                                        children: [
                                            (0, R.jsxs)(`div`, {
                                                children: [
                                                    (0, R.jsx)(`h2`, {
                                                        className: `text-lg font-semibold text-navy-900`,
                                                        children: v
                                                            ? `Edit informasi akun`
                                                            : `Informasi akun`,
                                                    }),
                                                    (0, R.jsx)(`p`, {
                                                        className: `mt-1 text-sm text-slate-600`,
                                                        children: v
                                                            ? `Ganti email atau password tanpa memasukkan password lama. Kosongkan kolom password jika tidak ingin menggantinya.`
                                                            : `Email dan password yang dipakai untuk masuk ke akun.`,
                                                    }),
                                                ],
                                            }),
                                            v
                                                ? null
                                                : (0, R.jsxs)(`button`, {
                                                      type: `button`,
                                                      onClick: $,
                                                      className: `inline-flex h-10 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                                      children: [
                                                          (0, R.jsx)(`i`, {
                                                              className: `fa-solid fa-pen`,
                                                              'aria-hidden': `true`,
                                                          }),
                                                          `Edit`,
                                                      ],
                                                  }),
                                        ],
                                    }),
                                    v
                                        ? (0, R.jsxs)(`form`, {
                                              onSubmit: Q,
                                              className: `mt-5 max-w-xl space-y-4`,
                                              noValidate: !0,
                                              children: [
                                                  (0, R.jsx)(w, {
                                                      id: `profile-email`,
                                                      name: `email`,
                                                      type: `email`,
                                                      label: `Email`,
                                                      placeholder: `nama@email.com`,
                                                      autoComplete: `email`,
                                                      required: !0,
                                                      value: L.data.email,
                                                      onChange: (e) =>
                                                          L.setData(
                                                              `email`,
                                                              e.target.value,
                                                          ),
                                                      error: L.errors.email,
                                                      icon: (0, R.jsx)(C, {
                                                          className: `h-5 w-5`,
                                                      }),
                                                      hint: `Email ini dipakai untuk masuk ke akun.`,
                                                  }),
                                                  (0, R.jsx)(w, {
                                                      id: `profile-password`,
                                                      name: `password`,
                                                      type: N
                                                          ? `text`
                                                          : `password`,
                                                      label: `Password baru`,
                                                      placeholder: `Minimal 8 karakter`,
                                                      autoComplete: `new-password`,
                                                      value: L.data.password,
                                                      onChange: (e) =>
                                                          L.setData(
                                                              `password`,
                                                              e.target.value,
                                                          ),
                                                      error: L.errors.password,
                                                      icon: (0, R.jsx)(m, {
                                                          className: `h-5 w-5`,
                                                      }),
                                                      hint: `Kosongkan jika tidak ingin mengganti password.`,
                                                      trailing: (0, R.jsx)(
                                                          `button`,
                                                          {
                                                              type: `button`,
                                                              onClick: () =>
                                                                  F((e) => !e),
                                                              className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                                              'aria-label': N
                                                                  ? `Sembunyikan password`
                                                                  : `Tampilkan password`,
                                                              children: N
                                                                  ? (0, R.jsx)(
                                                                        b,
                                                                        {
                                                                            className: `h-5 w-5`,
                                                                        },
                                                                    )
                                                                  : (0, R.jsx)(
                                                                        p,
                                                                        {
                                                                            className: `h-5 w-5`,
                                                                        },
                                                                    ),
                                                          },
                                                      ),
                                                  }),
                                                  (0, R.jsx)(w, {
                                                      id: `profile-password-confirmation`,
                                                      name: `password_confirmation`,
                                                      type: N
                                                          ? `text`
                                                          : `password`,
                                                      label: `Konfirmasi password baru`,
                                                      placeholder: `Ulangi password baru`,
                                                      autoComplete: `new-password`,
                                                      value: L.data
                                                          .password_confirmation,
                                                      onChange: (e) =>
                                                          L.setData(
                                                              `password_confirmation`,
                                                              e.target.value,
                                                          ),
                                                      error: L.errors
                                                          .password_confirmation,
                                                      icon: (0, R.jsx)(m, {
                                                          className: `h-5 w-5`,
                                                      }),
                                                  }),
                                                  (0, R.jsxs)(`div`, {
                                                      className: `flex flex-wrap gap-2`,
                                                      children: [
                                                          (0, R.jsxs)(
                                                              `button`,
                                                              {
                                                                  type: `submit`,
                                                                  disabled:
                                                                      L.processing,
                                                                  className: `flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
                                                                  children: [
                                                                      L.processing
                                                                          ? (0,
                                                                            R.jsx)(
                                                                                `i`,
                                                                                {
                                                                                    className: `fa-solid fa-spinner fa-spin`,
                                                                                    'aria-hidden': `true`,
                                                                                },
                                                                            )
                                                                          : (0,
                                                                            R.jsx)(
                                                                                `i`,
                                                                                {
                                                                                    className: `fa-solid fa-check`,
                                                                                    'aria-hidden': `true`,
                                                                                },
                                                                            ),
                                                                      `Simpan perubahan`,
                                                                  ],
                                                              },
                                                          ),
                                                          (0, R.jsx)(`button`, {
                                                              type: `button`,
                                                              onClick: ee,
                                                              className: `flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50`,
                                                              children: `Batal`,
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          })
                                        : (0, R.jsxs)(`div`, {
                                              className: `mt-5 grid max-w-xl gap-3 sm:grid-cols-2`,
                                              children: [
                                                  (0, R.jsxs)(`div`, {
                                                      className: `rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3`,
                                                      children: [
                                                          (0, R.jsx)(`p`, {
                                                              className: `text-xs font-medium text-slate-500`,
                                                              children: `Email`,
                                                          }),
                                                          (0, R.jsx)(`p`, {
                                                              className: `mt-1 truncate text-sm font-semibold text-navy-900`,
                                                              children:
                                                                  n.user?.email,
                                                          }),
                                                      ],
                                                  }),
                                                  (0, R.jsxs)(`div`, {
                                                      className: `rounded-xl border border-slate-200 bg-slate-50/60 px-4 py-3`,
                                                      children: [
                                                          (0, R.jsx)(`p`, {
                                                              className: `text-xs font-medium text-slate-500`,
                                                              children: `Password`,
                                                          }),
                                                          (0, R.jsx)(`p`, {
                                                              className: `mt-1 text-sm font-semibold tracking-widest text-navy-900`,
                                                              children: `••••••••`,
                                                          }),
                                                      ],
                                                  }),
                                              ],
                                          }),
                                ],
                            }),
                            (0, R.jsxs)(f.section, {
                                variants: s,
                                className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6`,
                                children: [
                                    (0, R.jsx)(`div`, {
                                        className: `flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between`,
                                        children: (0, R.jsx)(`button`, {
                                            type: `button`,
                                            onClick: () => void Z(),
                                            disabled: z !== !0 || V,
                                            className: `inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
                                            children: V
                                                ? (0, R.jsxs)(R.Fragment, {
                                                      children: [
                                                          (0, R.jsx)(`i`, {
                                                              className: `fa-solid fa-spinner fa-spin`,
                                                              'aria-hidden': `true`,
                                                          }),
                                                          `Menunggu sidik jari...`,
                                                      ],
                                                  })
                                                : (0, R.jsxs)(R.Fragment, {
                                                      children: [
                                                          (0, R.jsx)(S, {}),
                                                          `Aktifkan di perangkat ini`,
                                                      ],
                                                  }),
                                        }),
                                    }),
                                    z === !1
                                        ? (0, R.jsx)(`p`, {
                                              className: `mt-4 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800`,
                                              children: `Perangkat atau browser ini belum mendukung sensor sidik jari. Coba di HP atau laptop yang punya sensor sidik jari, dan buka lewat HTTPS atau localhost.`,
                                          })
                                        : null,
                                    q
                                        ? (0, R.jsxs)(`div`, {
                                              className: `mt-4 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700`,
                                              role: `alert`,
                                              children: [
                                                  (0, R.jsx)(y, {
                                                      className: `mt-0.5 h-5 w-5 shrink-0`,
                                                  }),
                                                  (0, R.jsx)(`p`, {
                                                      children: q,
                                                  }),
                                              ],
                                          })
                                        : null,
                                    Y
                                        ? (0, R.jsxs)(`div`, {
                                              className: `mt-4 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                                              role: `status`,
                                              children: [
                                                  (0, R.jsx)(y, {
                                                      className: `mt-0.5 h-5 w-5 shrink-0`,
                                                  }),
                                                  (0, R.jsx)(`p`, {
                                                      children: Y,
                                                  }),
                                              ],
                                          })
                                        : null,
                                    (0, R.jsxs)(`div`, {
                                        className: `mt-6 border-t border-slate-100 pt-6`,
                                        children: [
                                            (0, R.jsx)(`h3`, {
                                                className: `text-sm font-semibold text-navy-900`,
                                                children: `Perangkat terdaftar`,
                                            }),
                                            e.length === 0
                                                ? (0, R.jsxs)(`div`, {
                                                      className: `mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center`,
                                                      children: [
                                                          (0, R.jsx)(_, {
                                                              className: `mx-auto h-6 w-6 text-slate-400`,
                                                          }),
                                                          (0, R.jsx)(`p`, {
                                                              className: `mt-2 text-sm text-slate-600`,
                                                              children: `Belum ada perangkat sidik jari yang terdaftar.`,
                                                          }),
                                                      ],
                                                  })
                                                : (0, R.jsx)(`ul`, {
                                                      className: `mt-3 divide-y divide-slate-100`,
                                                      children: e.map((e) =>
                                                          (0, R.jsxs)(
                                                              `li`,
                                                              {
                                                                  className: `flex items-center justify-between gap-4 py-3`,
                                                                  children: [
                                                                      (0,
                                                                      R.jsxs)(
                                                                          `div`,
                                                                          {
                                                                              className: `flex min-w-0 items-center gap-3`,
                                                                              children:
                                                                                  [
                                                                                      (0,
                                                                                      R.jsx)(
                                                                                          `span`,
                                                                                          {
                                                                                              className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600`,
                                                                                              children:
                                                                                                  (0,
                                                                                                  R.jsx)(
                                                                                                      _,
                                                                                                      {
                                                                                                          className: `h-5 w-5`,
                                                                                                      },
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                      (0,
                                                                                      R.jsxs)(
                                                                                          `div`,
                                                                                          {
                                                                                              className: `min-w-0`,
                                                                                              children:
                                                                                                  [
                                                                                                      (0,
                                                                                                      R.jsx)(
                                                                                                          `p`,
                                                                                                          {
                                                                                                              className: `truncate text-sm font-medium text-navy-900`,
                                                                                                              children:
                                                                                                                  e.name,
                                                                                                          },
                                                                                                      ),
                                                                                                      (0,
                                                                                                      R.jsxs)(
                                                                                                          `p`,
                                                                                                          {
                                                                                                              className: `mt-0.5 text-xs text-slate-500`,
                                                                                                              children:
                                                                                                                  [
                                                                                                                      `Terakhir dipakai:`,
                                                                                                                      ` `,
                                                                                                                      l(
                                                                                                                          e.last_used_at,
                                                                                                                      ),
                                                                                                                  ],
                                                                                                          },
                                                                                                      ),
                                                                                                  ],
                                                                                          },
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                      ),
                                                                      (0,
                                                                      R.jsx)(
                                                                          `button`,
                                                                          {
                                                                              type: `button`,
                                                                              onClick:
                                                                                  () =>
                                                                                      te(
                                                                                          e,
                                                                                      ),
                                                                              disabled:
                                                                                  U ===
                                                                                  e.id,
                                                                              className: `inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 disabled:cursor-not-allowed disabled:opacity-50`,
                                                                              'aria-label': `Hapus ${e.name}`,
                                                                              children:
                                                                                  (0,
                                                                                  R.jsx)(
                                                                                      h,
                                                                                      {
                                                                                          className: `h-5 w-5`,
                                                                                      },
                                                                                  ),
                                                                          },
                                                                      ),
                                                                  ],
                                                              },
                                                              e.id,
                                                          ),
                                                      ),
                                                  }),
                                        ],
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, R.jsx)(c, {
                        open: G !== null,
                        title: `Hapus perangkat sidik jari?`,
                        description: (0, R.jsxs)(R.Fragment, {
                            children: [
                                `Perangkat`,
                                ` `,
                                (0, R.jsxs)(`strong`, {
                                    className: `font-semibold text-navy-900`,
                                    children: [`“`, G?.name, `”`],
                                }),
                                ` `,
                                `tidak bisa dipakai lagi untuk masuk dengan sidik jari.`,
                            ],
                        }),
                        confirmLabel: `Ya, hapus`,
                        cancelLabel: `Batal`,
                        onConfirm: ne,
                        onCancel: () => K(null),
                    }),
                ],
            }),
        ],
    });
}
export { z as default };
