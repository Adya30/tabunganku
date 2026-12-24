import { d as e, g as t, h as n } from './theme-toggle-DiO32vsF.js';
import { a as r, i, r as a, s as o, w as s } from './app-layout-dO5LGf45.js';
import { a as c, l } from './app-BFN4gIYf.js';
var u = t(),
    d = l(c(), 1),
    f = n(),
    p = 5;
function m(e) {
    let t = (0, u.c)(3),
        { type: n } = e,
        r = n === `income`,
        i = `inline-flex items-center rounded-full px-2 py-0.5 text-[11px] font-medium ${r ? `bg-emerald-50 text-emerald-700` : `bg-red-50 text-red-600`}`,
        a = r ? `Pemasukan` : `Pengeluaran`,
        o;
    return (
        t[0] !== i || t[1] !== a
            ? ((o = (0, f.jsx)(`span`, { className: i, children: a })),
              (t[0] = i),
              (t[1] = a),
              (t[2] = o))
            : (o = t[2]),
        o
    );
}
function h(e) {
    let t = (0, u.c)(11),
        { transaction: n } = e,
        r;
    t[0] === n.type
        ? (r = t[1])
        : ((r = (0, f.jsx)(m, { type: n.type })), (t[0] = n.type), (t[1] = r));
    let i;
    t[2] !== n.expense_type || t[3] !== n.type
        ? ((i =
              n.type === `expense` && n.expense_type
                  ? (0, f.jsx)(`span`, {
                        className: `inline-flex items-center rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700 capitalize`,
                        children: n.expense_type,
                    })
                  : null),
          (t[2] = n.expense_type),
          (t[3] = n.type),
          (t[4] = i))
        : (i = t[4]);
    let a;
    t[5] === n.is_routine
        ? (a = t[6])
        : ((a = n.is_routine
              ? (0, f.jsx)(`span`, {
                    className: `inline-flex items-center rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700`,
                    children: `Rutin`,
                })
              : null),
          (t[5] = n.is_routine),
          (t[6] = a));
    let o;
    return (
        t[7] !== r || t[8] !== i || t[9] !== a
            ? ((o = (0, f.jsxs)(f.Fragment, { children: [r, i, a] })),
              (t[7] = r),
              (t[8] = i),
              (t[9] = a),
              (t[10] = o))
            : (o = t[10]),
        o
    );
}
function g(e) {
    let t = (0, u.c)(5),
        { type: n } = e,
        r = n === `income`,
        i = `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm ${r ? `bg-emerald-50 text-emerald-700` : `bg-red-50 text-red-600`}`,
        a = `fa-solid ${r ? `fa-arrow-down` : `fa-arrow-up`}`,
        o;
    t[0] === a
        ? (o = t[1])
        : ((o = (0, f.jsx)(`i`, { className: a })), (t[0] = a), (t[1] = o));
    let s;
    return (
        t[2] !== i || t[3] !== o
            ? ((s = (0, f.jsx)(`span`, {
                  className: i,
                  'aria-hidden': `true`,
                  children: o,
              })),
              (t[2] = i),
              (t[3] = o),
              (t[4] = s))
            : (s = t[4]),
        s
    );
}
function _(e) {
    let t = (0, u.c)(6),
        { transaction: n, className: r } = e,
        i = r === void 0 ? `` : r,
        a = n.type === `income`,
        s = `font-semibold whitespace-nowrap tabular-nums ${a ? `text-emerald-700` : `text-red-600`} ${i}`,
        c = a ? `+` : `-`,
        l;
    t[0] === n.amount
        ? (l = t[1])
        : ((l = o(n.amount)), (t[0] = n.amount), (t[1] = l));
    let d;
    return (
        t[2] !== s || t[3] !== c || t[4] !== l
            ? ((d = (0, f.jsxs)(`p`, { className: s, children: [c, ` `, l] })),
              (t[2] = s),
              (t[3] = c),
              (t[4] = l),
              (t[5] = d))
            : (d = t[5]),
        d
    );
}
function v(t) {
    let n = (0, u.c)(9),
        { transaction: r, onEdit: i, onDelete: a } = t;
    if (!i && !a) return null;
    let o;
    n[0] !== i || n[1] !== r
        ? ((o = i
              ? (0, f.jsx)(`button`, {
                    type: `button`,
                    onClick: () => i(r),
                    className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-brand-50 hover:text-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                    'aria-label': `Edit ${r.name}`,
                    title: `Edit`,
                    children: (0, f.jsx)(`i`, {
                        className: `fa-solid fa-pen`,
                        'aria-hidden': `true`,
                    }),
                })
              : null),
          (n[0] = i),
          (n[1] = r),
          (n[2] = o))
        : (o = n[2]);
    let s;
    n[3] !== a || n[4] !== r
        ? ((s = a
              ? (0, f.jsx)(`button`, {
                    type: `button`,
                    onClick: () => a(r),
                    className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600`,
                    'aria-label': `Hapus ${r.name}`,
                    title: `Hapus`,
                    children: (0, f.jsx)(e, {}),
                })
              : null),
          (n[3] = a),
          (n[4] = r),
          (n[5] = s))
        : (s = n[5]);
    let c;
    return (
        n[6] !== o || n[7] !== s
            ? ((c = (0, f.jsxs)(`div`, {
                  className: `flex items-center gap-1`,
                  children: [o, s],
              })),
              (n[6] = o),
              (n[7] = s),
              (n[8] = c))
            : (c = n[8]),
        c
    );
}
function y(e) {
    let t = (0, u.c)(46),
        { transactions: n, emptyMessage: o, onEdit: c, onDelete: l } = e,
        m = o === void 0 ? `Belum ada catatan.` : o,
        [y, b] = (0, d.useState)(0),
        x = Math.max(1, Math.ceil(n.length / p)),
        S = Math.min(y, x - 1),
        C = n.slice(S * p, S * p + p),
        w;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = () => {
              b(0);
          }),
          (t[0] = w))
        : (w = t[0]);
    let T;
    if (
        (t[1] === n ? (T = t[2]) : ((T = [n]), (t[1] = n), (t[2] = T)),
        (0, d.useEffect)(w, T),
        n.length === 0)
    ) {
        let e, n, r;
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = { opacity: 0, y: 10 }),
              (n = { opacity: 1, y: 0 }),
              (r = { duration: 0.25, ease: `easeOut` }),
              (t[3] = e),
              (t[4] = n),
              (t[5] = r))
            : ((e = t[3]), (n = t[4]), (r = t[5]));
        let i;
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((i = (0, f.jsx)(`i`, {
                  className: `fa-solid fa-receipt text-2xl text-slate-400`,
                  'aria-hidden': `true`,
              })),
              (t[6] = i))
            : (i = t[6]);
        let a;
        return (
            t[7] === m
                ? (a = t[8])
                : ((a = (0, f.jsxs)(s.div, {
                      initial: e,
                      animate: n,
                      transition: r,
                      className: `mt-4 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-10 text-center`,
                      children: [
                          i,
                          (0, f.jsx)(`p`, {
                              className: `mt-3 text-sm text-slate-600`,
                              children: m,
                          }),
                      ],
                  })),
                  (t[7] = m),
                  (t[8] = a)),
            a
        );
    }
    let E = !!(c || l),
        D = s,
        O = a,
        k;
    t[9] !== E || t[10] !== l || t[11] !== c
        ? ((k = (e) =>
              (0, f.jsx)(
                  s.li,
                  {
                      variants: i,
                      className: `rounded-xl border border-slate-200 bg-white p-3 shadow-[0_1px_2px_rgba(15,23,42,0.06)]`,
                      children: (0, f.jsxs)(`div`, {
                          className: `flex items-start gap-3`,
                          children: [
                              (0, f.jsx)(g, { type: e.type }),
                              (0, f.jsxs)(`div`, {
                                  className: `min-w-0 flex-1`,
                                  children: [
                                      (0, f.jsxs)(`div`, {
                                          className: `flex items-start justify-between gap-3`,
                                          children: [
                                              (0, f.jsx)(`p`, {
                                                  className: `min-w-0 text-sm font-semibold break-words text-navy-900`,
                                                  children: e.name,
                                              }),
                                              (0, f.jsx)(_, {
                                                  transaction: e,
                                                  className: `text-sm`,
                                              }),
                                          ],
                                      }),
                                      (0, f.jsxs)(`div`, {
                                          className: `mt-1.5 flex flex-wrap items-center gap-1.5 text-xs text-slate-500`,
                                          children: [
                                              (0, f.jsx)(`span`, {
                                                  className: `whitespace-nowrap`,
                                                  children: r(e.date),
                                              }),
                                              (0, f.jsx)(h, { transaction: e }),
                                          ],
                                      }),
                                      E
                                          ? (0, f.jsx)(`div`, {
                                                className: `mt-2 flex items-center justify-end border-t border-slate-200 pt-2`,
                                                children: (0, f.jsx)(v, {
                                                    transaction: e,
                                                    onEdit: c,
                                                    onDelete: l,
                                                }),
                                            })
                                          : null,
                                  ],
                              }),
                          ],
                      }),
                  },
                  e.id,
              )),
          (t[9] = E),
          (t[10] = l),
          (t[11] = c),
          (t[12] = k))
        : (k = t[12]);
    let A = C.map(k),
        j;
    t[13] !== S || t[14] !== A || t[15] !== D.ul || t[16] !== O
        ? ((j = (0, f.jsx)(
              D.ul,
              {
                  variants: O,
                  initial: `hidden`,
                  animate: `visible`,
                  className: `space-y-2.5 sm:hidden`,
                  children: A,
              },
              S,
          )),
          (t[13] = S),
          (t[14] = A),
          (t[15] = D.ul),
          (t[16] = O),
          (t[17] = j))
        : (j = t[17]);
    let M;
    t[18] !== S || t[19] !== x
        ? ((M =
              x > 1
                  ? (0, f.jsxs)(`div`, {
                        className: `mt-3 flex items-center justify-between gap-2 sm:hidden`,
                        children: [
                            (0, f.jsxs)(`button`, {
                                type: `button`,
                                onClick: () =>
                                    b((e) =>
                                        Math.max(0, Math.min(e, x - 1) - 1),
                                    ),
                                disabled: S === 0,
                                className: `flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40`,
                                children: [
                                    (0, f.jsx)(`i`, {
                                        className: `fa-solid fa-chevron-left text-[10px]`,
                                        'aria-hidden': `true`,
                                    }),
                                    `Sebelumnya`,
                                ],
                            }),
                            (0, f.jsx)(`div`, {
                                className: `flex flex-wrap items-center justify-center gap-1`,
                                children: Array.from({ length: x }, (e, t) =>
                                    (0, f.jsx)(
                                        `button`,
                                        {
                                            type: `button`,
                                            onClick: () => b(t),
                                            'aria-label': `Halaman ${t + 1}`,
                                            'aria-current':
                                                S === t ? `page` : void 0,
                                            className: `flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-xs font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${S === t ? `bg-brand-600 text-white` : `text-slate-600 hover:bg-slate-100`}`,
                                            children: t + 1,
                                        },
                                        t,
                                    ),
                                ),
                            }),
                            (0, f.jsxs)(`button`, {
                                type: `button`,
                                onClick: () => b((e) => Math.min(x - 1, e + 1)),
                                disabled: S >= x - 1,
                                className: `flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40`,
                                children: [
                                    `Berikutnya`,
                                    (0, f.jsx)(`i`, {
                                        className: `fa-solid fa-chevron-right text-[10px]`,
                                        'aria-hidden': `true`,
                                    }),
                                ],
                            }),
                        ],
                    })
                  : null),
          (t[18] = S),
          (t[19] = x),
          (t[20] = M))
        : (M = t[20]);
    let N, P, F;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((N = (0, f.jsx)(`th`, {
              className: `border-r border-slate-100 px-4 py-3 font-semibold last:border-r-0`,
              children: `Keterangan`,
          })),
          (P = (0, f.jsx)(`th`, {
              className: `border-r border-slate-100 px-4 py-3 font-semibold last:border-r-0`,
              children: `Tanggal`,
          })),
          (F = (0, f.jsx)(`th`, {
              className: `border-r border-slate-100 px-4 py-3 text-right font-semibold last:border-r-0`,
              children: `Jumlah`,
          })),
          (t[21] = N),
          (t[22] = P),
          (t[23] = F))
        : ((N = t[21]), (P = t[22]), (F = t[23]));
    let I;
    t[24] === E
        ? (I = t[25])
        : ((I = E
              ? (0, f.jsx)(`th`, {
                    className: `border-r border-slate-100 px-4 py-3 text-right font-semibold last:border-r-0`,
                    children: `Aksi`,
                })
              : null),
          (t[24] = E),
          (t[25] = I));
    let L;
    t[26] === I
        ? (L = t[27])
        : ((L = (0, f.jsx)(`thead`, {
              children: (0, f.jsxs)(`tr`, {
                  className: `border-b border-slate-300 bg-slate-100 text-[11px] tracking-wide text-slate-600 uppercase`,
                  children: [N, P, F, I],
              }),
          })),
          (t[26] = I),
          (t[27] = L));
    let R;
    if (t[28] !== E || t[29] !== l || t[30] !== c || t[31] !== n) {
        let e;
        (t[33] !== E || t[34] !== l || t[35] !== c
            ? ((e = (e) =>
                  (0, f.jsxs)(
                      s.tr,
                      {
                          variants: i,
                          className: `border-b border-slate-200 transition last:border-b-0 hover:bg-slate-50`,
                          children: [
                              (0, f.jsx)(`td`, {
                                  className: `border-r border-slate-100 px-4 py-3 last:border-r-0`,
                                  children: (0, f.jsxs)(`div`, {
                                      className: `flex items-center gap-3`,
                                      children: [
                                          (0, f.jsx)(g, { type: e.type }),
                                          (0, f.jsxs)(`div`, {
                                              className: `min-w-0`,
                                              children: [
                                                  (0, f.jsx)(`p`, {
                                                      className: `text-sm font-semibold break-words text-navy-900`,
                                                      children: e.name,
                                                  }),
                                                  (0, f.jsx)(`div`, {
                                                      className: `mt-1 flex flex-wrap items-center gap-1.5`,
                                                      children: (0, f.jsx)(h, {
                                                          transaction: e,
                                                      }),
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                              }),
                              (0, f.jsx)(`td`, {
                                  className: `border-r border-slate-100 px-4 py-3 text-xs whitespace-nowrap text-slate-500 last:border-r-0`,
                                  children: r(e.date),
                              }),
                              (0, f.jsx)(`td`, {
                                  className: `border-r border-slate-100 px-4 py-3 text-right last:border-r-0`,
                                  children: (0, f.jsx)(_, {
                                      transaction: e,
                                      className: `text-sm`,
                                  }),
                              }),
                              E
                                  ? (0, f.jsx)(`td`, {
                                        className: `border-r border-slate-100 px-4 py-3 last:border-r-0`,
                                        children: (0, f.jsx)(`div`, {
                                            className: `flex justify-end`,
                                            children: (0, f.jsx)(v, {
                                                transaction: e,
                                                onEdit: c,
                                                onDelete: l,
                                            }),
                                        }),
                                    })
                                  : null,
                          ],
                      },
                      e.id,
                  )),
              (t[33] = E),
              (t[34] = l),
              (t[35] = c),
              (t[36] = e))
            : (e = t[36]),
            (R = n.map(e)),
            (t[28] = E),
            (t[29] = l),
            (t[30] = c),
            (t[31] = n),
            (t[32] = R));
    } else R = t[32];
    let z;
    t[37] === R
        ? (z = t[38])
        : ((z = (0, f.jsx)(s.tbody, {
              variants: a,
              initial: `hidden`,
              animate: `visible`,
              className: `divide-y divide-slate-200`,
              children: R,
          })),
          (t[37] = R),
          (t[38] = z));
    let B;
    t[39] !== L || t[40] !== z
        ? ((B = (0, f.jsx)(`div`, {
              className: `hidden overflow-x-auto rounded-2xl border border-brand-100 bg-white shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:block`,
              children: (0, f.jsxs)(`table`, {
                  className: `w-full min-w-[560px] border-collapse text-left text-sm`,
                  children: [L, z],
              }),
          })),
          (t[39] = L),
          (t[40] = z),
          (t[41] = B))
        : (B = t[41]);
    let V;
    return (
        t[42] !== j || t[43] !== M || t[44] !== B
            ? ((V = (0, f.jsxs)(`div`, {
                  className: `mt-4`,
                  children: [j, M, B],
              })),
              (t[42] = j),
              (t[43] = M),
              (t[44] = B),
              (t[45] = V))
            : (V = t[45]),
        V
    );
}
export { y as t };
