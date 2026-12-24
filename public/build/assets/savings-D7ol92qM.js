import { g as e, h as t, n as ee } from './theme-toggle-DiO32vsF.js';
import {
    a as n,
    i as te,
    l as r,
    r as ne,
    s as re,
    t as ie,
} from './app-BFN4gIYf.js';
import {
    g as ae,
    h as oe,
    i as se,
    l as ce,
    m as le,
    r as ue,
    t as de,
    w as i,
} from './app-layout-dO5LGf45.js';
import { t as fe } from './form-input-B92mXOGz.js';
var pe = e(),
    a = r(n(), 1),
    o = t();
function s(e) {
    let t = (0, pe.c)(81),
        { savings: n } = e,
        { flash: r } = te().props,
        [s, me] = (0, a.useState)(null),
        [c, l] = (0, a.useState)(!1),
        [u, d] = (0, a.useState)(null),
        he = (0, a.useRef)(null),
        f;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = { name: ``, amount: `` }), (t[0] = f))
        : (f = t[0]);
    let p = ne(f),
        m;
    t[1] === p
        ? (m = t[2])
        : ((m = function () {
              (p.reset(), me(null), p.clearErrors());
          }),
          (t[1] = p),
          (t[2] = m));
    let h = m,
        g;
    t[3] === h
        ? (g = t[4])
        : ((g = function () {
              (h(), l(!0));
          }),
          (t[3] = h),
          (t[4] = g));
    let _ = g,
        v;
    t[5] === h
        ? (v = t[6])
        : ((v = function () {
              (l(!1), h());
          }),
          (t[5] = h),
          (t[6] = v));
    let y = v,
        b;
    t[7] === p
        ? (b = t[8])
        : ((b = function (e) {
              (p.clearErrors(),
                  me(e),
                  l(!0),
                  p.setData({ name: e.name, amount: String(e.amount) }));
          }),
          (t[7] = p),
          (t[8] = b));
    let x = b,
        S;
    t[9] !== y || t[10] !== s || t[11] !== p
        ? ((S = function (e) {
              e.preventDefault();
              let t = { preserveScroll: !0, onSuccess: () => y() };
              s ? p.put(ae.url(s.id), t) : p.post(oe.url(), t);
          }),
          (t[9] = y),
          (t[10] = s),
          (t[11] = p),
          (t[12] = S))
        : (S = t[12]);
    let C = S,
        w;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = function (e) {
              d(e);
          }),
          (t[13] = w))
        : (w = t[13]);
    let ge = w,
        T;
    t[14] === u
        ? (T = t[15])
        : ((T = function () {
              if (!u) return;
              let e = u;
              (d(null), re.delete(le.url(e.id), { preserveScroll: !0 }));
          }),
          (t[14] = u),
          (t[15] = T));
    let E = T,
        D;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, o.jsx)(ie, { title: `Tabungan` })), (t[16] = D))
        : (D = t[16]);
    let O;
    t[17] === r
        ? (O = t[18])
        : ((O = r?.status
              ? (0, o.jsxs)(`div`, {
                    className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, o.jsx)(ee, {
                            className: `mt-0.5 h-5 w-5 shrink-0`,
                        }),
                        (0, o.jsx)(`p`, { children: r.status }),
                    ],
                })
              : null),
          (t[17] = r),
          (t[18] = O));
    let k;
    t[19] !== y || t[20] !== c
        ? ((k = c
              ? (0, o.jsx)(`div`, {
                    className: `fixed inset-0 z-50 bg-navy-900/40 backdrop-blur-sm lg:hidden`,
                    'aria-hidden': `true`,
                    onClick: y,
                })
              : null),
          (t[19] = y),
          (t[20] = c),
          (t[21] = k))
        : (k = t[21]);
    let A = `scroll-mt-4 space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6 ${c ? `fixed inset-x-3 top-4 bottom-4 z-[60] overflow-y-auto` : `hidden`} lg:static lg:z-auto lg:block lg:overflow-visible`,
        j;
    t[22] === p
        ? (j = t[23])
        : ((j = (e) => p.setData(`name`, e.target.value)),
          (t[22] = p),
          (t[23] = j));
    let M;
    t[24] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, o.jsx)(`i`, {
              className: `fa-solid fa-piggy-bank`,
              'aria-hidden': `true`,
          })),
          (t[24] = M))
        : (M = t[24]);
    let N;
    t[25] !== p.data.name || t[26] !== p.errors.name || t[27] !== j
        ? ((N = (0, o.jsx)(fe, {
              id: `name`,
              name: `name`,
              label: `Nama`,
              placeholder: `Contoh: Dana darurat`,
              value: p.data.name,
              onChange: j,
              error: p.errors.name,
              required: !0,
              icon: M,
          })),
          (t[25] = p.data.name),
          (t[26] = p.errors.name),
          (t[27] = j),
          (t[28] = N))
        : (N = t[28]);
    let P;
    t[29] === p
        ? (P = t[30])
        : ((P = (e) => p.setData(`amount`, e.target.value)),
          (t[29] = p),
          (t[30] = P));
    let F;
    t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, o.jsx)(`i`, {
              className: `fa-solid fa-money-bill-wave`,
              'aria-hidden': `true`,
          })),
          (t[31] = F))
        : (F = t[31]);
    let I;
    t[32] !== p.data.amount || t[33] !== p.errors.amount || t[34] !== P
        ? ((I = (0, o.jsx)(fe, {
              id: `amount`,
              name: `amount`,
              type: `number`,
              min: 1,
              inputMode: `numeric`,
              label: `Nominal (Rp)`,
              placeholder: `50000`,
              value: p.data.amount,
              onChange: P,
              error: p.errors.amount,
              required: !0,
              icon: F,
          })),
          (t[32] = p.data.amount),
          (t[33] = p.errors.amount),
          (t[34] = P),
          (t[35] = I))
        : (I = t[35]);
    let L;
    t[36] !== s || t[37] !== p.processing
        ? ((L = p.processing
              ? (0, o.jsx)(`i`, {
                    className: `fa-solid fa-spinner fa-spin`,
                    'aria-hidden': `true`,
                })
              : (0, o.jsx)(`i`, {
                    className: s ? `fa-solid fa-check` : `fa-solid fa-plus`,
                    'aria-hidden': `true`,
                })),
          (t[36] = s),
          (t[37] = p.processing),
          (t[38] = L))
        : (L = t[38]);
    let R = s ? `Simpan perubahan` : `Simpan tabungan`,
        z;
    t[39] !== p.processing || t[40] !== L || t[41] !== R
        ? ((z = (0, o.jsxs)(`button`, {
              type: `submit`,
              disabled: p.processing,
              className: `flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
              children: [L, R],
          })),
          (t[39] = p.processing),
          (t[40] = L),
          (t[41] = R),
          (t[42] = z))
        : (z = t[42]);
    let B;
    t[43] !== s || t[44] !== h
        ? ((B = s
              ? (0, o.jsx)(`button`, {
                    type: `button`,
                    onClick: h,
                    className: `flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50`,
                    children: `Batal`,
                })
              : null),
          (t[43] = s),
          (t[44] = h),
          (t[45] = B))
        : (B = t[45]);
    let V;
    t[46] !== z || t[47] !== B
        ? ((V = (0, o.jsxs)(`div`, {
              className: `flex gap-2`,
              children: [z, B],
          })),
          (t[46] = z),
          (t[47] = B),
          (t[48] = V))
        : (V = t[48]);
    let H;
    t[49] !== C || t[50] !== A || t[51] !== N || t[52] !== I || t[53] !== V
        ? ((H = (0, o.jsxs)(i.form, {
              ref: he,
              variants: se,
              onSubmit: C,
              className: A,
              noValidate: !0,
              children: [N, I, V],
          })),
          (t[49] = C),
          (t[50] = A),
          (t[51] = N),
          (t[52] = I),
          (t[53] = V),
          (t[54] = H))
        : (H = t[54]);
    let U;
    t[55] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = (0, o.jsx)(`i`, {
              className: `fa-solid fa-plus`,
              'aria-hidden': `true`,
          })),
          (t[55] = U))
        : (U = t[55]);
    let W;
    t[56] === _
        ? (W = t[57])
        : ((W = (0, o.jsx)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: (0, o.jsxs)(`button`, {
                  type: `button`,
                  onClick: _,
                  className: `flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] lg:hidden`,
                  children: [U, `Tambah`],
              }),
          })),
          (t[56] = _),
          (t[57] = W));
    let G;
    t[58] !== n || t[59] !== x
        ? ((G =
              n.length === 0
                  ? (0, o.jsx)(`div`, {
                        className: `rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-center text-sm text-slate-500`,
                        children: `Belum ada tabungan.`,
                    })
                  : n.map((e) =>
                        (0, o.jsxs)(
                            `div`,
                            {
                                className: `flex items-center justify-between gap-3 rounded-2xl border border-brand-100 bg-white p-4`,
                                children: [
                                    (0, o.jsxs)(`div`, {
                                        children: [
                                            (0, o.jsx)(`p`, {
                                                className: `font-semibold text-navy-900`,
                                                children: e.name,
                                            }),
                                            (0, o.jsxs)(`p`, {
                                                className: `text-sm text-slate-500`,
                                                children: [
                                                    `Rp`,
                                                    ` `,
                                                    e.amount.toLocaleString(
                                                        `id-ID`,
                                                    ),
                                                ],
                                            }),
                                        ],
                                    }),
                                    (0, o.jsxs)(`div`, {
                                        className: `flex gap-2`,
                                        children: [
                                            (0, o.jsx)(`button`, {
                                                type: `button`,
                                                onClick: () => x(e),
                                                className: `rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-600 hover:bg-slate-50`,
                                                children: `Edit`,
                                            }),
                                            (0, o.jsx)(`button`, {
                                                type: `button`,
                                                onClick: () => ge(e),
                                                className: `rounded-lg border border-red-200 px-3 py-1.5 text-sm text-red-600 hover:bg-red-50`,
                                                children: `Hapus`,
                                            }),
                                        ],
                                    }),
                                ],
                            },
                            e.id,
                        ),
                    )),
          (t[58] = n),
          (t[59] = x),
          (t[60] = G))
        : (G = t[60]);
    let K;
    t[61] === G
        ? (K = t[62])
        : ((K = (0, o.jsx)(`div`, {
              className: `mt-4 space-y-3`,
              children: G,
          })),
          (t[61] = G),
          (t[62] = K));
    let q;
    t[63] !== W || t[64] !== K
        ? ((q = (0, o.jsxs)(i.div, { variants: se, children: [W, K] })),
          (t[63] = W),
          (t[64] = K),
          (t[65] = q))
        : (q = t[65]);
    let J;
    t[66] !== k || t[67] !== H || t[68] !== q
        ? ((J = (0, o.jsxs)(i.section, {
              variants: ue,
              initial: `hidden`,
              animate: `visible`,
              className: `grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start`,
              children: [k, H, q],
          })),
          (t[66] = k),
          (t[67] = H),
          (t[68] = q),
          (t[69] = J))
        : (J = t[69]);
    let Y = u !== null,
        _e = u?.name,
        X;
    t[70] === _e
        ? (X = t[71])
        : ((X = (0, o.jsxs)(o.Fragment, {
              children: [
                  `Tabungan`,
                  ` `,
                  (0, o.jsxs)(`strong`, {
                      className: `font-semibold text-navy-900`,
                      children: [`“`, _e, `”`],
                  }),
                  ` `,
                  `akan dihapus.`,
              ],
          })),
          (t[70] = _e),
          (t[71] = X));
    let Z;
    t[72] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Z = () => d(null)), (t[72] = Z))
        : (Z = t[72]);
    let Q;
    t[73] !== E || t[74] !== Y || t[75] !== X
        ? ((Q = (0, o.jsx)(ce, {
              open: Y,
              title: `Hapus tabungan?`,
              description: X,
              confirmLabel: `Ya, hapus`,
              cancelLabel: `Batal`,
              onConfirm: E,
              onCancel: Z,
          })),
          (t[73] = E),
          (t[74] = Y),
          (t[75] = X),
          (t[76] = Q))
        : (Q = t[76]);
    let $;
    return (
        t[77] !== O || t[78] !== J || t[79] !== Q
            ? (($ = (0, o.jsxs)(o.Fragment, {
                  children: [
                      D,
                      (0, o.jsxs)(de, {
                          title: `Tabungan`,
                          children: [O, J, Q],
                      }),
                  ],
              })),
              (t[77] = O),
              (t[78] = J),
              (t[79] = Q),
              (t[80] = $))
            : ($ = t[80]),
        $
    );
}
export { s as default };
