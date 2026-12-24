import { g as e, h as t, n } from './theme-toggle-DiO32vsF.js';
import { a as r, i, l as a, r as o, s, t as c } from './app-BFN4gIYf.js';
import {
    i as l,
    l as u,
    r as d,
    t as f,
    v as p,
    w as m,
    y as h,
} from './app-layout-dO5LGf45.js';
import { t as g } from './form-input-B92mXOGz.js';
var _ = e(),
    v = a(r(), 1),
    y = t();
function b(e) {
    let t = (0, _.c)(62),
        { users: r } = e,
        { flash: a } = i().props,
        [b, x] = (0, v.useState)(null),
        S;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = {
              name: ``,
              email: ``,
              password: ``,
              password_confirmation: ``,
          }),
          (t[0] = S))
        : (S = t[0]);
    let C = o(S),
        w;
    t[1] === C
        ? (w = t[2])
        : ((w = function (e) {
              (e.preventDefault(),
                  C.post(h.url(), { onSuccess: () => C.reset() }));
          }),
          (t[1] = C),
          (t[2] = w));
    let T = w,
        E;
    t[3] === b
        ? (E = t[4])
        : ((E = function () {
              if (!b) return;
              let e = b;
              (x(null), s.delete(p.url(e.id), { preserveScroll: !0 }));
          }),
          (t[3] = b),
          (t[4] = E));
    let D = E,
        O;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, y.jsx)(c, { title: `Kelola User` })), (t[5] = O))
        : (O = t[5]);
    let k;
    t[6] === a
        ? (k = t[7])
        : ((k = a?.status
              ? (0, y.jsxs)(`div`, {
                    className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, y.jsx)(n, { className: `mt-0.5 h-5 w-5 shrink-0` }),
                        (0, y.jsx)(`p`, { children: a.status }),
                    ],
                })
              : null),
          (t[6] = a),
          (t[7] = k));
    let A;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, y.jsx)(`h2`, {
              className: `text-base font-semibold text-navy-900`,
              children: `Tambah user baru`,
          })),
          (t[8] = A))
        : (A = t[8]);
    let j;
    t[9] === C
        ? (j = t[10])
        : ((j = (e) => C.setData(`name`, e.target.value)),
          (t[9] = C),
          (t[10] = j));
    let M;
    t[11] !== C.data.name || t[12] !== C.errors.name || t[13] !== j
        ? ((M = (0, y.jsx)(g, {
              id: `name`,
              name: `name`,
              label: `Nama`,
              value: C.data.name,
              onChange: j,
              error: C.errors.name,
              required: !0,
          })),
          (t[11] = C.data.name),
          (t[12] = C.errors.name),
          (t[13] = j),
          (t[14] = M))
        : (M = t[14]);
    let N;
    t[15] === C
        ? (N = t[16])
        : ((N = (e) => C.setData(`email`, e.target.value)),
          (t[15] = C),
          (t[16] = N));
    let P;
    t[17] !== C.data.email || t[18] !== C.errors.email || t[19] !== N
        ? ((P = (0, y.jsx)(g, {
              id: `email`,
              name: `email`,
              type: `email`,
              label: `Email`,
              value: C.data.email,
              onChange: N,
              error: C.errors.email,
              required: !0,
          })),
          (t[17] = C.data.email),
          (t[18] = C.errors.email),
          (t[19] = N),
          (t[20] = P))
        : (P = t[20]);
    let F;
    t[21] === C
        ? (F = t[22])
        : ((F = (e) => C.setData(`password`, e.target.value)),
          (t[21] = C),
          (t[22] = F));
    let I;
    t[23] !== C.data.password || t[24] !== C.errors.password || t[25] !== F
        ? ((I = (0, y.jsx)(g, {
              id: `password`,
              name: `password`,
              type: `password`,
              label: `Password`,
              value: C.data.password,
              onChange: F,
              error: C.errors.password,
              required: !0,
          })),
          (t[23] = C.data.password),
          (t[24] = C.errors.password),
          (t[25] = F),
          (t[26] = I))
        : (I = t[26]);
    let L;
    t[27] === C
        ? (L = t[28])
        : ((L = (e) => C.setData(`password_confirmation`, e.target.value)),
          (t[27] = C),
          (t[28] = L));
    let R;
    t[29] !== C.data.password_confirmation ||
    t[30] !== C.errors.password_confirmation ||
    t[31] !== L
        ? ((R = (0, y.jsx)(g, {
              id: `password_confirmation`,
              name: `password_confirmation`,
              type: `password`,
              label: `Konfirmasi password`,
              value: C.data.password_confirmation,
              onChange: L,
              error: C.errors.password_confirmation,
              required: !0,
          })),
          (t[29] = C.data.password_confirmation),
          (t[30] = C.errors.password_confirmation),
          (t[31] = L),
          (t[32] = R))
        : (R = t[32]);
    let z = C.processing ? `Menyimpan...` : `Tambah user`,
        B;
    t[33] !== C.processing || t[34] !== z
        ? ((B = (0, y.jsx)(`button`, {
              type: `submit`,
              disabled: C.processing,
              className: `flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60`,
              children: z,
          })),
          (t[33] = C.processing),
          (t[34] = z),
          (t[35] = B))
        : (B = t[35]);
    let V;
    t[36] !== T ||
    t[37] !== P ||
    t[38] !== I ||
    t[39] !== R ||
    t[40] !== B ||
    t[41] !== M
        ? ((V = (0, y.jsxs)(m.form, {
              variants: l,
              onSubmit: T,
              className: `space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6`,
              noValidate: !0,
              children: [A, M, P, I, R, B],
          })),
          (t[36] = T),
          (t[37] = P),
          (t[38] = I),
          (t[39] = R),
          (t[40] = B),
          (t[41] = M),
          (t[42] = V))
        : (V = t[42]);
    let H;
    if (t[43] !== r) {
        let e;
        (t[45] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (e) =>
                  (0, y.jsxs)(
                      `div`,
                      {
                          className: `flex items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-white p-4`,
                          children: [
                              (0, y.jsxs)(`div`, {
                                  children: [
                                      (0, y.jsxs)(`p`, {
                                          className: `font-semibold text-navy-900`,
                                          children: [
                                              e.name,
                                              ` `,
                                              e.is_admin
                                                  ? (0, y.jsx)(`span`, {
                                                        className: `ml-2 rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700`,
                                                        children: `Admin`,
                                                    })
                                                  : null,
                                          ],
                                      }),
                                      (0, y.jsx)(`p`, {
                                          className: `text-sm text-slate-500`,
                                          children: e.email,
                                      }),
                                  ],
                              }),
                              (0, y.jsx)(`div`, {
                                  className: `flex gap-2`,
                                  children: e.is_admin
                                      ? null
                                      : (0, y.jsx)(`button`, {
                                            type: `button`,
                                            onClick: () => x(e),
                                            className: `rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50`,
                                            children: `Hapus`,
                                        }),
                              }),
                          ],
                      },
                      e.id,
                  )),
              (t[45] = e))
            : (e = t[45]),
            (H = r.map(e)),
            (t[43] = r),
            (t[44] = H));
    } else H = t[44];
    let U;
    t[46] === H
        ? (U = t[47])
        : ((U = (0, y.jsx)(m.div, {
              variants: l,
              children: (0, y.jsx)(`div`, {
                  className: `space-y-3`,
                  children: H,
              }),
          })),
          (t[46] = H),
          (t[47] = U));
    let W;
    t[48] !== V || t[49] !== U
        ? ((W = (0, y.jsxs)(m.section, {
              variants: d,
              initial: `hidden`,
              animate: `visible`,
              className: `grid gap-6 lg:grid-cols-[400px_1fr] lg:items-start`,
              children: [V, U],
          })),
          (t[48] = V),
          (t[49] = U),
          (t[50] = W))
        : (W = t[50]);
    let G = b !== null,
        K = b?.name,
        q;
    t[51] === K
        ? (q = t[52])
        : ((q = (0, y.jsxs)(y.Fragment, {
              children: [
                  `User`,
                  ` `,
                  (0, y.jsxs)(`strong`, {
                      className: `font-semibold text-navy-900`,
                      children: [`“`, K, `”`],
                  }),
                  ` `,
                  `akan dihapus.`,
              ],
          })),
          (t[51] = K),
          (t[52] = q));
    let J;
    t[53] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((J = () => x(null)), (t[53] = J))
        : (J = t[53]);
    let Y;
    t[54] !== D || t[55] !== G || t[56] !== q
        ? ((Y = (0, y.jsx)(u, {
              open: G,
              title: `Hapus user?`,
              description: q,
              confirmLabel: `Ya, hapus`,
              cancelLabel: `Batal`,
              onConfirm: D,
              onCancel: J,
          })),
          (t[54] = D),
          (t[55] = G),
          (t[56] = q),
          (t[57] = Y))
        : (Y = t[57]);
    let X;
    return (
        t[58] !== W || t[59] !== Y || t[60] !== k
            ? ((X = (0, y.jsxs)(y.Fragment, {
                  children: [
                      O,
                      (0, y.jsxs)(f, {
                          title: `Kelola user`,
                          children: [k, W, Y],
                      }),
                  ],
              })),
              (t[58] = W),
              (t[59] = Y),
              (t[60] = k),
              (t[61] = X))
            : (X = t[61]),
        X
    );
}
export { b as default };
