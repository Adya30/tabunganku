import { g as e, p as t } from './icons-CSxZgtbr.js';
import { t as n } from './app-nW-eaq-N.js';
import { b as r, i, n as a, r as o, s, t as c } from './app-layout-DejoUae0.js';
import { t as l } from './transaction-list-BlqPpr4D.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(26),
        { transactions: f, totalRoutine: p } = e,
        m;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, d.jsx)(n, { title: `Pengeluaran Rutin` })), (t[0] = m))
        : (m = t[0]);
    let h;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((h = (0, d.jsx)(`p`, {
              className: `text-sm font-medium text-slate-600`,
              children: `Total Pengeluaran Rutin`,
          })),
          (t[1] = h))
        : (h = t[1]);
    let g;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, d.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                  h,
                  (0, d.jsx)(`span`, {
                      className: `flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-sm text-amber-700`,
                      children: (0, d.jsx)(`i`, {
                          className: `fa-solid fa-repeat`,
                          'aria-hidden': `true`,
                      }),
                  }),
              ],
          })),
          (t[2] = g))
        : (g = t[2]);
    let _;
    t[3] === p ? (_ = t[4]) : ((_ = s(p)), (t[3] = p), (t[4] = _));
    let v;
    t[5] === _
        ? (v = t[6])
        : ((v = (0, d.jsx)(`p`, {
              className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
              children: _,
          })),
          (t[5] = _),
          (t[6] = v));
    let y;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, d.jsx)(`p`, {
              className: `mt-1 text-xs text-slate-500`,
              children: `Akumulasi semua pengeluaran rutin.`,
          })),
          (t[7] = y))
        : (y = t[7]);
    let b;
    t[8] === v
        ? (b = t[9])
        : ((b = (0, d.jsxs)(r.div, {
              variants: i,
              className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
              children: [g, v, y],
          })),
          (t[8] = v),
          (t[9] = b));
    let x;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = (0, d.jsx)(`p`, {
              className: `text-sm font-medium text-slate-600`,
              children: `Jumlah Catatan Rutin`,
          })),
          (t[10] = x))
        : (x = t[10]);
    let S;
    t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, d.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                  x,
                  (0, d.jsx)(`span`, {
                      className: `flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-sm text-brand-700`,
                      children: (0, d.jsx)(`i`, {
                          className: `fa-solid fa-list-check`,
                          'aria-hidden': `true`,
                      }),
                  }),
              ],
          })),
          (t[11] = S))
        : (S = t[11]);
    let C;
    t[12] === f.length
        ? (C = t[13])
        : ((C = (0, d.jsx)(`p`, {
              className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
              children: f.length,
          })),
          (t[12] = f.length),
          (t[13] = C));
    let w;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, d.jsx)(`p`, {
              className: `mt-1 text-xs text-slate-500`,
              children: `Pengeluaran rutin yang tercatat.`,
          })),
          (t[14] = w))
        : (w = t[14]);
    let T;
    t[15] === C
        ? (T = t[16])
        : ((T = (0, d.jsxs)(r.div, {
              variants: i,
              className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
              children: [S, C, w],
          })),
          (t[15] = C),
          (t[16] = T));
    let E;
    t[17] !== T || t[18] !== b
        ? ((E = (0, d.jsxs)(r.section, {
              variants: o,
              initial: `hidden`,
              animate: `visible`,
              className: `grid gap-4 sm:grid-cols-2`,
              children: [b, T],
          })),
          (t[17] = T),
          (t[18] = b),
          (t[19] = E))
        : (E = t[19]);
    let D;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, d.jsx)(`h2`, {
              className: `text-lg font-semibold text-navy-900`,
              children: `Daftar pengeluaran rutin`,
          })),
          (t[20] = D))
        : (D = t[20]);
    let O;
    t[21] === f
        ? (O = t[22])
        : ((O = (0, d.jsxs)(r.section, {
              variants: a,
              initial: `hidden`,
              animate: `visible`,
              children: [
                  D,
                  (0, d.jsx)(l, {
                      transactions: f,
                      emptyMessage: `Belum ada pengeluaran rutin. Tandai pengeluaran sebagai rutin di menu Pencatatan.`,
                  }),
              ],
          })),
          (t[21] = f),
          (t[22] = O));
    let k;
    return (
        t[23] !== E || t[24] !== O
            ? ((k = (0, d.jsxs)(d.Fragment, {
                  children: [
                      m,
                      (0, d.jsxs)(c, {
                          title: `Pengeluaran rutin`,
                          children: [E, O],
                      }),
                  ],
              })),
              (t[23] = E),
              (t[24] = O),
              (t[25] = k))
            : (k = t[25]),
        k
    );
}
export { f as default };
