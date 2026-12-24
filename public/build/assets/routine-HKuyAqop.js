import { g as e, h as t } from './theme-toggle-DiO32vsF.js';
import { t as n } from './app-BFN4gIYf.js';
import {
    i as r,
    n as i,
    r as a,
    s as o,
    t as s,
    w as c,
} from './app-layout-dO5LGf45.js';
import { t as l } from './transaction-list-8nwB7U8Z.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(40),
        { transactions: f, totalRoutine: h, totalRoutineIncome: g } = e,
        _;
    t[0] === f ? (_ = t[1]) : ((_ = f.filter(m)), (t[0] = f), (t[1] = _));
    let v = _,
        y;
    t[2] === f ? (y = t[3]) : ((y = f.filter(p)), (t[2] = f), (t[3] = y));
    let b = y,
        x;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, d.jsx)(n, { title: `Transaksi Rutin` })), (t[4] = x))
        : (x = t[4]);
    let S;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, d.jsx)(`p`, {
              className: `text-sm font-medium text-slate-600`,
              children: `Total Pengeluaran Rutin`,
          })),
          (t[5] = S))
        : (S = t[5]);
    let C;
    t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, d.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                  S,
                  (0, d.jsx)(`span`, {
                      className: `flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-sm text-amber-700`,
                      children: (0, d.jsx)(`i`, {
                          className: `fa-solid fa-repeat`,
                          'aria-hidden': `true`,
                      }),
                  }),
              ],
          })),
          (t[6] = C))
        : (C = t[6]);
    let w;
    t[7] === h ? (w = t[8]) : ((w = o(h)), (t[7] = h), (t[8] = w));
    let T;
    t[9] === w
        ? (T = t[10])
        : ((T = (0, d.jsx)(`p`, {
              className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
              children: w,
          })),
          (t[9] = w),
          (t[10] = T));
    let E;
    t[11] === v.length
        ? (E = t[12])
        : ((E = (0, d.jsxs)(`p`, {
              className: `mt-1 text-xs text-slate-500`,
              children: [v.length, ` pengeluaran rutin tercatat.`],
          })),
          (t[11] = v.length),
          (t[12] = E));
    let D;
    t[13] !== T || t[14] !== E
        ? ((D = (0, d.jsxs)(c.div, {
              variants: r,
              className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
              children: [C, T, E],
          })),
          (t[13] = T),
          (t[14] = E),
          (t[15] = D))
        : (D = t[15]);
    let O;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, d.jsx)(`p`, {
              className: `text-sm font-medium text-slate-600`,
              children: `Total Pemasukan Rutin`,
          })),
          (t[16] = O))
        : (O = t[16]);
    let k;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, d.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                  O,
                  (0, d.jsx)(`span`, {
                      className: `flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-sm text-emerald-700`,
                      children: (0, d.jsx)(`i`, {
                          className: `fa-solid fa-repeat`,
                          'aria-hidden': `true`,
                      }),
                  }),
              ],
          })),
          (t[17] = k))
        : (k = t[17]);
    let A;
    t[18] === g ? (A = t[19]) : ((A = o(g)), (t[18] = g), (t[19] = A));
    let j;
    t[20] === A
        ? (j = t[21])
        : ((j = (0, d.jsx)(`p`, {
              className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
              children: A,
          })),
          (t[20] = A),
          (t[21] = j));
    let M;
    t[22] === b.length
        ? (M = t[23])
        : ((M = (0, d.jsxs)(`p`, {
              className: `mt-1 text-xs text-slate-500`,
              children: [b.length, ` pemasukan rutin tercatat.`],
          })),
          (t[22] = b.length),
          (t[23] = M));
    let N;
    t[24] !== j || t[25] !== M
        ? ((N = (0, d.jsxs)(c.div, {
              variants: r,
              className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
              children: [k, j, M],
          })),
          (t[24] = j),
          (t[25] = M),
          (t[26] = N))
        : (N = t[26]);
    let P;
    t[27] !== N || t[28] !== D
        ? ((P = (0, d.jsxs)(c.section, {
              variants: a,
              initial: `hidden`,
              animate: `visible`,
              className: `grid gap-4 sm:grid-cols-2`,
              children: [D, N],
          })),
          (t[27] = N),
          (t[28] = D),
          (t[29] = P))
        : (P = t[29]);
    let F;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = (0, d.jsx)(`h2`, {
              className: `text-lg font-semibold text-navy-900`,
              children: `Daftar pengeluaran rutin`,
          })),
          (t[30] = F))
        : (F = t[30]);
    let I;
    t[31] === v
        ? (I = t[32])
        : ((I = (0, d.jsxs)(c.section, {
              variants: i,
              initial: `hidden`,
              animate: `visible`,
              children: [
                  F,
                  (0, d.jsx)(l, {
                      transactions: v,
                      emptyMessage: `Belum ada pengeluaran rutin. Tandai pengeluaran sebagai rutin di menu Pencatatan.`,
                  }),
              ],
          })),
          (t[31] = v),
          (t[32] = I));
    let L;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = (0, d.jsx)(`h2`, {
              className: `text-lg font-semibold text-navy-900`,
              children: `Daftar pemasukan rutin`,
          })),
          (t[33] = L))
        : (L = t[33]);
    let R;
    t[34] === b
        ? (R = t[35])
        : ((R = (0, d.jsxs)(c.section, {
              variants: i,
              initial: `hidden`,
              animate: `visible`,
              children: [
                  L,
                  (0, d.jsx)(l, {
                      transactions: b,
                      emptyMessage: `Belum ada pemasukan rutin. Tandai pemasukan sebagai rutin di menu Pencatatan.`,
                  }),
              ],
          })),
          (t[34] = b),
          (t[35] = R));
    let z;
    return (
        t[36] !== P || t[37] !== I || t[38] !== R
            ? ((z = (0, d.jsxs)(d.Fragment, {
                  children: [
                      x,
                      (0, d.jsxs)(s, {
                          title: `Transaksi rutin`,
                          children: [P, I, R],
                      }),
                  ],
              })),
              (t[36] = P),
              (t[37] = I),
              (t[38] = R),
              (t[39] = z))
            : (z = t[39]),
        z
    );
}
function p(e) {
    return e.type === `income`;
}
function m(e) {
    return e.type === `expense`;
}
export { f as default };
