import { g as e, p as t } from './icons-CSxZgtbr.js';
import { n, t as r } from './app-nW-eaq-N.js';
import {
    b as i,
    d as a,
    f as o,
    i as s,
    l as c,
    n as l,
    p as u,
    r as d,
    t as f,
} from './app-layout-DejoUae0.js';
import { t as p } from './summary-cards-Cmlxt3R9.js';
import { t as m } from './transaction-list-BlqPpr4D.js';
var h = e(),
    g = t();
function _(e) {
    let t = (0, h.c)(15),
        { summary: s, recentTransactions: _ } = e,
        y;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = {
              title: `Pencatatan`,
              description: `Tambah, edit, dan hapus catatan keuangan.`,
              href: a.url(),
              icon: `fa-pen-to-square`,
          }),
          (t[0] = y))
        : (y = t[0]);
    let b;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = {
              title: `Harian`,
              description: `Lihat pemasukan dan pengeluaran hari ini.`,
              href: c.url(),
              icon: `fa-calendar-day`,
          }),
          (t[1] = b))
        : (b = t[1]);
    let x;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((x = {
              title: `Bulanan`,
              description: `Lihat rekap keuangan bulan ini.`,
              href: o.url(),
              icon: `fa-calendar-days`,
          }),
          (t[2] = x))
        : (x = t[2]);
    let S;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = [
              y,
              b,
              x,
              {
                  title: `Pengeluaran Rutin`,
                  description: `Daftar pengeluaran rutin yang berulang.`,
                  href: u.url(),
                  icon: `fa-repeat`,
              },
          ]),
          (t[3] = S))
        : (S = t[3]);
    let C = S,
        w;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = (0, g.jsx)(r, { title: `Dashboard` })), (t[4] = w))
        : (w = t[4]);
    let T;
    t[5] === s
        ? (T = t[6])
        : ((T = (0, g.jsx)(p, { summary: s })), (t[5] = s), (t[6] = T));
    let E;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, g.jsx)(i.section, {
              variants: d,
              initial: `hidden`,
              animate: `visible`,
              className: `hidden gap-4 sm:grid sm:grid-cols-2 xl:grid-cols-4`,
              children: C.map(v),
          })),
          (t[7] = E))
        : (E = t[7]);
    let D;
    t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, g.jsx)(`div`, {
              children: (0, g.jsx)(`h2`, {
                  className: `text-lg font-semibold text-navy-900`,
                  children: `Catatan terbaru`,
              }),
          })),
          (t[8] = D))
        : (D = t[8]);
    let O;
    t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, g.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: [
                  D,
                  (0, g.jsx)(n, {
                      href: a.url(),
                      className: `text-sm font-medium text-brand-700 hover:underline`,
                      children: `Lihat semua`,
                  }),
              ],
          })),
          (t[9] = O))
        : (O = t[9]);
    let k;
    t[10] === _
        ? (k = t[11])
        : ((k = (0, g.jsxs)(i.section, {
              variants: l,
              initial: `hidden`,
              animate: `visible`,
              children: [
                  O,
                  (0, g.jsx)(m, {
                      transactions: _,
                      emptyMessage: `Belum ada catatan. Mulai dari menu Pencatatan.`,
                  }),
              ],
          })),
          (t[10] = _),
          (t[11] = k));
    let A;
    return (
        t[12] !== k || t[13] !== T
            ? ((A = (0, g.jsxs)(g.Fragment, {
                  children: [
                      w,
                      (0, g.jsxs)(f, {
                          title: `Ringkasan keuangan`,
                          children: [T, E, k],
                      }),
                  ],
              })),
              (t[12] = k),
              (t[13] = T),
              (t[14] = A))
            : (A = t[14]),
        A
    );
}
function v(e) {
    return (0, g.jsx)(
        i.div,
        {
            variants: s,
            children: (0, g.jsxs)(n, {
                href: e.href,
                className: `group flex h-full flex-col rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] transition hover:-translate-y-0.5 hover:border-brand-300`,
                children: [
                    (0, g.jsx)(`span`, {
                        className: `flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-700`,
                        children: (0, g.jsx)(`i`, {
                            className: `fa-solid ${e.icon}`,
                            'aria-hidden': `true`,
                        }),
                    }),
                    (0, g.jsxs)(`p`, {
                        className: `mt-3 flex items-center gap-2 text-sm font-semibold text-navy-900`,
                        children: [
                            e.title,
                            (0, g.jsx)(`i`, {
                                className: `fa-solid fa-arrow-right text-[10px] text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-600`,
                                'aria-hidden': `true`,
                            }),
                        ],
                    }),
                    (0, g.jsx)(`p`, {
                        className: `mt-1 text-xs leading-relaxed text-slate-500`,
                        children: e.description,
                    }),
                ],
            }),
        },
        e.href,
    );
}
export { _ as default };
