import { g as e, p as t } from './icons-CSxZgtbr.js';
import { b as n, i as r, r as i, s as a } from './app-layout-DejoUae0.js';
var o = e(),
    s = t();
function c(e) {
    let t = (0, o.c)(17),
        { summary: r } = e,
        c;
    t[0] === r.total.income
        ? (c = t[1])
        : ((c = a(r.total.income)), (t[0] = r.total.income), (t[1] = c));
    let d;
    t[2] === c
        ? (d = t[3])
        : ((d = {
              label: `Total Pemasukan`,
              value: c,
              icon: `fa-arrow-trend-up`,
              tone: `bg-emerald-50 text-emerald-700`,
              hint: `Dari seluruh catatan`,
          }),
          (t[2] = c),
          (t[3] = d));
    let f;
    t[4] === r.total.expense
        ? (f = t[5])
        : ((f = a(r.total.expense)), (t[4] = r.total.expense), (t[5] = f));
    let p;
    t[6] === f
        ? (p = t[7])
        : ((p = {
              label: `Total Pengeluaran`,
              value: f,
              icon: `fa-arrow-trend-down`,
              tone: `bg-red-50 text-red-600`,
              hint: `Dari seluruh catatan`,
          }),
          (t[6] = f),
          (t[7] = p));
    let m;
    t[8] !== d || t[9] !== p
        ? ((m = [d, p]), (t[8] = d), (t[9] = p), (t[10] = m))
        : (m = t[10]);
    let h = m,
        g;
    if (t[11] !== r.month || t[12] !== r.today || t[13] !== h) {
        let e = [
                { label: `Hari Ini`, period: r.today },
                { label: `Bulan Ini`, period: r.month },
            ],
            a;
        (t[15] === h ? (a = t[16]) : ((a = h.map(u)), (t[15] = h), (t[16] = a)),
            (g = (0, s.jsxs)(n.section, {
                variants: i,
                initial: `hidden`,
                animate: `visible`,
                className: `grid gap-4 sm:grid-cols-2 xl:grid-cols-4`,
                children: [a, e.map(l)],
            })),
            (t[11] = r.month),
            (t[12] = r.today),
            (t[13] = h),
            (t[14] = g));
    } else g = t[14];
    return g;
}
function l(e) {
    let t = e.period.income - e.period.expense;
    return (0, s.jsxs)(
        n.div,
        {
            variants: r,
            className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
            children: [
                (0, s.jsx)(`p`, {
                    className: `text-sm font-medium text-slate-600`,
                    children: e.label,
                }),
                (0, s.jsxs)(`dl`, {
                    className: `mt-3 space-y-1.5 text-sm`,
                    children: [
                        (0, s.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2`,
                            children: [
                                (0, s.jsx)(`dt`, {
                                    className: `text-slate-500`,
                                    children: `Pemasukan`,
                                }),
                                (0, s.jsx)(`dd`, {
                                    className: `font-semibold text-emerald-700`,
                                    children: a(e.period.income),
                                }),
                            ],
                        }),
                        (0, s.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2`,
                            children: [
                                (0, s.jsx)(`dt`, {
                                    className: `text-slate-500`,
                                    children: `Pengeluaran`,
                                }),
                                (0, s.jsx)(`dd`, {
                                    className: `font-semibold text-red-600`,
                                    children: a(e.period.expense),
                                }),
                            ],
                        }),
                        (0, s.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-2 border-t border-slate-100 pt-1.5`,
                            children: [
                                (0, s.jsx)(`dt`, {
                                    className: `text-slate-500`,
                                    children: `Selisih`,
                                }),
                                (0, s.jsx)(`dd`, {
                                    className:
                                        t >= 0
                                            ? `font-semibold text-navy-900`
                                            : `font-semibold text-red-600`,
                                    children: a(t),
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
function u(e) {
    return (0, s.jsxs)(
        n.div,
        {
            variants: r,
            className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
            children: [
                (0, s.jsxs)(`div`, {
                    className: `flex items-center justify-between gap-3`,
                    children: [
                        (0, s.jsx)(`p`, {
                            className: `text-sm font-medium text-slate-600`,
                            children: e.label,
                        }),
                        (0, s.jsx)(`span`, {
                            className: `flex h-9 w-9 items-center justify-center rounded-xl text-sm ${e.tone}`,
                            children: (0, s.jsx)(`i`, {
                                className: `fa-solid ${e.icon}`,
                                'aria-hidden': `true`,
                            }),
                        }),
                    ],
                }),
                (0, s.jsx)(`p`, {
                    className: `mt-3 text-2xl font-semibold tracking-tight text-navy-900`,
                    children: e.value,
                }),
                (0, s.jsx)(`p`, {
                    className: `mt-1 text-xs text-slate-500`,
                    children: e.hint,
                }),
            ],
        },
        e.label,
    );
}
export { c as t };
