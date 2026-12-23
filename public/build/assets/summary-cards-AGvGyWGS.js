import { g as e, p as t } from './icons-corhGKMR.js';
import { a as n, b as r, i, r as a, s as o } from './app-layout-CVJU2m8t.js';
var s = e(),
    c = t();
function l(e) {
    let t = (0, s.c)(18),
        { summary: i } = e,
        l;
    t[0] === i.total.income
        ? (l = t[1])
        : ((l = o(i.total.income)), (t[0] = i.total.income), (t[1] = l));
    let f;
    t[2] === l
        ? (f = t[3])
        : ((f = {
              label: `Total Pemasukan`,
              value: l,
              icon: `fa-arrow-trend-up`,
              tone: `bg-emerald-50 text-emerald-700`,
              hint: `Dari seluruh catatan`,
          }),
          (t[2] = l),
          (t[3] = f));
    let p;
    t[4] === i.total.expense
        ? (p = t[5])
        : ((p = o(i.total.expense)), (t[4] = i.total.expense), (t[5] = p));
    let m;
    t[6] === p
        ? (m = t[7])
        : ((m = {
              label: `Total Pengeluaran`,
              value: p,
              icon: `fa-arrow-trend-down`,
              tone: `bg-red-50 text-red-600`,
              hint: `Dari seluruh catatan`,
          }),
          (t[6] = p),
          (t[7] = m));
    let h;
    t[8] !== f || t[9] !== m
        ? ((h = [f, m]), (t[8] = f), (t[9] = m), (t[10] = h))
        : (h = t[10]);
    let g = h,
        _;
    if (
        t[11] !== i.month ||
        t[12] !== i.today ||
        t[13] !== i.todayDate ||
        t[14] !== g
    ) {
        let e = [
                { label: `Hari Ini`, period: i.today, note: n(i.todayDate) },
                { label: `Bulan Ini`, period: i.month, note: null },
            ],
            o;
        (t[16] === g ? (o = t[17]) : ((o = g.map(d)), (t[16] = g), (t[17] = o)),
            (_ = (0, c.jsxs)(r.section, {
                variants: a,
                initial: `hidden`,
                animate: `visible`,
                className: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4`,
                children: [o, e.map(u)],
            })),
            (t[11] = i.month),
            (t[12] = i.today),
            (t[13] = i.todayDate),
            (t[14] = g),
            (t[15] = _));
    } else _ = t[15];
    return _;
}
function u(e) {
    let t = e.period.income - e.period.expense;
    return (0, c.jsxs)(
        r.div,
        {
            variants: i,
            className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
            children: [
                (0, c.jsxs)(`p`, {
                    className: `text-sm font-medium text-slate-600`,
                    children: [
                        e.label,
                        e.note
                            ? (0, c.jsx)(`span`, {
                                  className: `ml-1 text-xs font-normal text-slate-400`,
                                  children: e.note,
                              })
                            : null,
                    ],
                }),
                (0, c.jsxs)(`dl`, {
                    className: `mt-3 space-y-1.5 text-sm`,
                    children: [
                        (0, c.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2`,
                            children: [
                                (0, c.jsx)(`dt`, {
                                    className: `text-slate-500`,
                                    children: `Pemasukan`,
                                }),
                                (0, c.jsx)(`dd`, {
                                    className: `font-semibold text-emerald-700`,
                                    children: o(e.period.income),
                                }),
                            ],
                        }),
                        (0, c.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2`,
                            children: [
                                (0, c.jsx)(`dt`, {
                                    className: `text-slate-500`,
                                    children: `Pengeluaran`,
                                }),
                                (0, c.jsx)(`dd`, {
                                    className: `font-semibold text-red-600`,
                                    children: o(e.period.expense),
                                }),
                            ],
                        }),
                        (0, c.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5`,
                            children: [
                                (0, c.jsx)(`dt`, {
                                    className: `text-slate-500`,
                                    children: `Selisih`,
                                }),
                                (0, c.jsx)(`dd`, {
                                    className:
                                        t >= 0
                                            ? `font-semibold text-navy-900`
                                            : `font-semibold text-red-600`,
                                    children: o(t),
                                }),
                            ],
                        }),
                    ],
                }),
            ],
        },
        e.label,
    );
}
function d(e) {
    return (0, c.jsxs)(
        r.div,
        {
            variants: i,
            className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
            children: [
                (0, c.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-3`,
                    children: [
                        (0, c.jsx)(`p`, {
                            className: `text-sm font-medium text-slate-600`,
                            children: e.label,
                        }),
                        (0, c.jsx)(`span`, {
                            className: `flex h-9 w-9 items-center justify-center rounded-xl text-sm ${e.tone}`,
                            children: (0, c.jsx)(`i`, {
                                className: `fa-solid ${e.icon}`,
                                'aria-hidden': `true`,
                            }),
                        }),
                    ],
                }),
                (0, c.jsx)(`p`, {
                    className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
                    children: e.value,
                }),
                (0, c.jsx)(`p`, {
                    className: `mt-1 text-xs text-slate-500`,
                    children: e.hint,
                }),
            ],
        },
        e.label,
    );
}
export { l as t };
