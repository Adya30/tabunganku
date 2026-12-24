import { g as e, h as t } from './theme-toggle-DiO32vsF.js';
import { t as n } from './app-BFN4gIYf.js';
import { n as r, t as i, w as a } from './app-layout-dO5LGf45.js';
import { t as o } from './summary-cards-QLKDjn1A.js';
import { t as s } from './transaction-list-8nwB7U8Z.js';
var c = e(),
    l = t();
function u(e) {
    let t = (0, c.c)(14),
        { transactions: u, summary: d } = e,
        f;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, l.jsx)(n, { title: `Bulanan` })), (t[0] = f))
        : (f = t[0]);
    let p;
    t[1] === d
        ? (p = t[2])
        : ((p = (0, l.jsx)(o, { summary: d })), (t[1] = d), (t[2] = p));
    let m;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((m = (0, l.jsx)(`h2`, {
              className: `text-lg font-semibold text-navy-900`,
              children: `Transaksi bulan ini`,
          })),
          (t[3] = m))
        : (m = t[3]);
    let h;
    t[4] === u.length
        ? (h = t[5])
        : ((h = (0, l.jsxs)(`p`, {
              className: `mt-1 text-sm text-slate-600`,
              children: [u.length, ` catatan tercatat bulan ini.`],
          })),
          (t[4] = u.length),
          (t[5] = h));
    let g;
    t[6] === u
        ? (g = t[7])
        : ((g = (0, l.jsx)(s, {
              transactions: u,
              emptyMessage: `Belum ada transaksi bulan ini.`,
          })),
          (t[6] = u),
          (t[7] = g));
    let _;
    t[8] !== h || t[9] !== g
        ? ((_ = (0, l.jsxs)(a.section, {
              variants: r,
              initial: `hidden`,
              animate: `visible`,
              children: [m, h, g],
          })),
          (t[8] = h),
          (t[9] = g),
          (t[10] = _))
        : (_ = t[10]);
    let v;
    return (
        t[11] !== p || t[12] !== _
            ? ((v = (0, l.jsxs)(l.Fragment, {
                  children: [
                      f,
                      (0, l.jsxs)(i, {
                          title: `Dashboard bulanan`,
                          children: [p, _],
                      }),
                  ],
              })),
              (t[11] = p),
              (t[12] = _),
              (t[13] = v))
            : (v = t[13]),
        v
    );
}
export { u as default };
