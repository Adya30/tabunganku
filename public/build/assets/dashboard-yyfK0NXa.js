import { g as e, h as t } from './theme-toggle-DiO32vsF.js';
import { n, t as r } from './app-BFN4gIYf.js';
import { d as i, n as a, t as o, w as s } from './app-layout-dO5LGf45.js';
import { t as c } from './summary-cards-QLKDjn1A.js';
import { t as l } from './transaction-list-8nwB7U8Z.js';
var u = e(),
    d = t();
function f(e) {
    let t = (0, u.c)(17),
        { summary: f, recentTransactions: m, savings: h } = e,
        g;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = (0, d.jsx)(r, { title: `Dashboard` })), (t[0] = g))
        : (g = t[0]);
    let _;
    t[1] === f
        ? (_ = t[2])
        : ((_ = (0, d.jsx)(c, { summary: f })), (t[1] = f), (t[2] = _));
    let v;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((v = (0, d.jsx)(`p`, {
              className: `text-sm font-medium text-slate-600`,
              children: `Total Tabungan`,
          })),
          (t[3] = v))
        : (v = t[3]);
    let y;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, d.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                  v,
                  (0, d.jsx)(`span`, {
                      className: `flex h-9 w-9 items-center justify-center rounded-xl bg-brand-50 text-sm text-brand-700`,
                      children: (0, d.jsx)(`i`, {
                          className: `fa-solid fa-piggy-bank`,
                          'aria-hidden': `true`,
                      }),
                  }),
              ],
          })),
          (t[4] = y))
        : (y = t[4]);
    let b;
    t[5] === h
        ? (b = t[6])
        : ((b = new Intl.NumberFormat(`id-ID`, {
              style: `currency`,
              currency: `IDR`,
              maximumFractionDigits: 0,
          }).format(h.reduce(p, 0))),
          (t[5] = h),
          (t[6] = b));
    let x;
    t[7] === b
        ? (x = t[8])
        : ((x = (0, d.jsxs)(s.section, {
              variants: a,
              initial: `hidden`,
              animate: `visible`,
              className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
              children: [
                  y,
                  (0, d.jsx)(`p`, {
                      className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
                      children: b,
                  }),
              ],
          })),
          (t[7] = b),
          (t[8] = x));
    let S;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, d.jsx)(`div`, {
              children: (0, d.jsx)(`h2`, {
                  className: `text-lg font-semibold text-navy-900`,
                  children: `Catatan terbaru`,
              }),
          })),
          (t[9] = S))
        : (S = t[9]);
    let C;
    t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, d.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: [
                  S,
                  (0, d.jsx)(n, {
                      href: i.url(),
                      className: `text-sm font-medium text-brand-700 hover:underline`,
                      children: `Lihat semua`,
                  }),
              ],
          })),
          (t[10] = C))
        : (C = t[10]);
    let w;
    t[11] === m
        ? (w = t[12])
        : ((w = (0, d.jsxs)(s.section, {
              variants: a,
              initial: `hidden`,
              animate: `visible`,
              children: [
                  C,
                  (0, d.jsx)(l, {
                      transactions: m,
                      emptyMessage: `Belum ada catatan. Mulai dari menu Pencatatan.`,
                  }),
              ],
          })),
          (t[11] = m),
          (t[12] = w));
    let T;
    return (
        t[13] !== _ || t[14] !== x || t[15] !== w
            ? ((T = (0, d.jsxs)(d.Fragment, {
                  children: [
                      g,
                      (0, d.jsxs)(o, {
                          title: `Ringkasan keuangan`,
                          children: [_, x, w],
                      }),
                  ],
              })),
              (t[13] = _),
              (t[14] = x),
              (t[15] = w),
              (t[16] = T))
            : (T = t[16]),
        T
    );
}
function p(e, t) {
    return e + t.amount;
}
export { f as default };
