import { g as e, p as t, t as n } from './icons-corhGKMR.js';
import { a as r, i, l as a, r as o, s as ee, t as te } from './app-B9ayZU2v.js';
import {
    _ as s,
    b as c,
    c as ne,
    d as l,
    h as re,
    i as u,
    m as ie,
    r as ae,
    t as oe,
    u as se,
} from './app-layout-CVJU2m8t.js';
import { t as ce } from './form-input-DrFAlr7x.js';
import { t as le } from './transaction-list-B9NuGvCx.js';
var ue = e(),
    d = a(r(), 1),
    f = t(),
    p = {
        terbaru: `Terbaru`,
        terlama: `Terlama`,
        nominal_terbesar: `Nominal terbesar`,
        nominal_terkecil: `Nominal terkecil`,
    },
    m = `h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 transition focus-visible:border-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`;
function de({ filters: e, resultCount: t }) {
    let [n, r] = (0, d.useState)(e.q),
        [i, a] = (0, d.useState)(!1),
        o = (0, d.useRef)(!0),
        te = e.type ?? ``,
        s = e.from ?? ``,
        c = e.to ?? ``,
        ne = e.sort,
        re = e.q !== `` || te !== `` || s !== `` || c !== ``;
    function u(e) {
        let t = {
                q: e.q ?? n,
                type: e.type ?? te,
                from: e.from ?? s,
                to: e.to ?? c,
                sort: e.sort ?? ne,
            },
            r = {},
            i = t.q.trim();
        (i !== `` && (r.q = i),
            t.type !== `` && (r.type = t.type),
            t.from !== `` && (r.from = t.from),
            t.to !== `` && (r.to = t.to),
            t.sort !== `terbaru` && (r.sort = t.sort),
            ee.get(l.url(), r, {
                preserveState: !0,
                preserveScroll: !0,
                replace: !0,
            }));
    }
    (0, d.useEffect)(() => {
        if (o.current) {
            o.current = !1;
            return;
        }
        let e = setTimeout(() => u({ q: n }), 350);
        return () => clearTimeout(e);
    }, [n]);
    function ie() {
        (r(``),
            (o.current = !0),
            ee.get(
                l.url(),
                {},
                { preserveState: !0, preserveScroll: !0, replace: !0 },
            ));
    }
    return (0, f.jsxs)(`section`, {
        className: `mt-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
        'aria-label': `Cari dan saring catatan`,
        children: [
            (0, f.jsxs)(`button`, {
                type: `button`,
                onClick: () => a((e) => !e),
                'aria-expanded': i,
                'aria-controls': `transaction-filter-panel`,
                className: `flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy-900 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:hidden`,
                children: [
                    (0, f.jsxs)(`span`, {
                        className: `flex items-center gap-2`,
                        children: [
                            (0, f.jsx)(`i`, {
                                className: `fa-solid fa-magnifying-glass text-brand-700`,
                                'aria-hidden': `true`,
                            }),
                            `Cari & filter`,
                            re
                                ? (0, f.jsx)(`span`, {
                                      className: `h-2 w-2 rounded-full bg-brand-600`,
                                      'aria-label': `Filter aktif`,
                                  })
                                : null,
                        ],
                    }),
                    (0, f.jsx)(`i`, {
                        className: `fa-solid text-xs text-slate-400 ${i ? `fa-chevron-up` : `fa-chevron-down`}`,
                        'aria-hidden': `true`,
                    }),
                ],
            }),
            (0, f.jsxs)(`div`, {
                id: `transaction-filter-panel`,
                className: `space-y-3 ${i ? `mt-3 block` : `hidden`} sm:mt-0 sm:block`,
                children: [
                    (0, f.jsxs)(`div`, {
                        className: `relative`,
                        children: [
                            (0, f.jsx)(`i`, {
                                className: `fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-slate-400`,
                                'aria-hidden': `true`,
                            }),
                            (0, f.jsx)(`input`, {
                                type: `search`,
                                value: n,
                                onChange: (e) => r(e.target.value),
                                placeholder: `Cari nama catatan, contoh: makan`,
                                'aria-label': `Cari nama catatan`,
                                className: `h-11 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-10 text-sm text-navy-900 transition placeholder:text-slate-400 focus-visible:border-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                            }),
                        ],
                    }),
                    (0, f.jsxs)(`div`, {
                        className: `grid gap-2 sm:grid-cols-2 lg:grid-cols-4`,
                        children: [
                            (0, f.jsxs)(`label`, {
                                className: `space-y-1`,
                                children: [
                                    (0, f.jsx)(`span`, {
                                        className: `block text-xs font-medium text-slate-600`,
                                        children: `Jenis`,
                                    }),
                                    (0, f.jsxs)(`select`, {
                                        value: te,
                                        onChange: (e) =>
                                            u({ type: e.target.value }),
                                        className: m,
                                        children: [
                                            (0, f.jsx)(`option`, {
                                                value: ``,
                                                children: `Semua jenis`,
                                            }),
                                            (0, f.jsx)(`option`, {
                                                value: `income`,
                                                children: `Pemasukan`,
                                            }),
                                            (0, f.jsx)(`option`, {
                                                value: `expense`,
                                                children: `Pengeluaran`,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, f.jsxs)(`label`, {
                                className: `space-y-1`,
                                children: [
                                    (0, f.jsx)(`span`, {
                                        className: `block text-xs font-medium text-slate-600`,
                                        children: `Dari tanggal`,
                                    }),
                                    (0, f.jsx)(`input`, {
                                        type: `date`,
                                        value: s,
                                        onChange: (e) =>
                                            u({ from: e.target.value }),
                                        className: m,
                                    }),
                                ],
                            }),
                            (0, f.jsxs)(`label`, {
                                className: `space-y-1`,
                                children: [
                                    (0, f.jsx)(`span`, {
                                        className: `block text-xs font-medium text-slate-600`,
                                        children: `Sampai tanggal`,
                                    }),
                                    (0, f.jsx)(`input`, {
                                        type: `date`,
                                        value: c,
                                        onChange: (e) =>
                                            u({ to: e.target.value }),
                                        className: m,
                                    }),
                                ],
                            }),
                            (0, f.jsxs)(`label`, {
                                className: `space-y-1`,
                                children: [
                                    (0, f.jsx)(`span`, {
                                        className: `block text-xs font-medium text-slate-600`,
                                        children: `Urutkan`,
                                    }),
                                    (0, f.jsx)(`select`, {
                                        value: ne,
                                        onChange: (e) =>
                                            u({ sort: e.target.value }),
                                        className: m,
                                        children: Object.keys(p).map((e) =>
                                            (0, f.jsx)(
                                                `option`,
                                                { value: e, children: p[e] },
                                                e,
                                            ),
                                        ),
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, f.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500`,
                        children: [
                            (0, f.jsx)(`p`, {
                                children: re
                                    ? `${t} catatan cocok dengan filter.`
                                    : `${t} catatan tersimpan.`,
                            }),
                            re
                                ? (0, f.jsxs)(`button`, {
                                      type: `button`,
                                      onClick: ie,
                                      className: `flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                      children: [
                                          (0, f.jsx)(`i`, {
                                              className: `fa-solid fa-rotate-left text-[10px]`,
                                              'aria-hidden': `true`,
                                          }),
                                          `Hapus filter`,
                                      ],
                                  })
                                : null,
                        ],
                    }),
                ],
            }),
        ],
    });
}
function h(e) {
    let t = (0, ue.c)(124),
        { transactions: r, filters: a } = e,
        { flash: l } = i().props,
        [p, m] = (0, d.useState)(null),
        [h, fe] = (0, d.useState)(!1),
        [g, pe] = (0, d.useState)(null),
        me = (0, d.useRef)(null),
        he;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((he = ne()), (t[0] = he))
        : (he = t[0]);
    let ge;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ge = {
              name: ``,
              amount: ``,
              date: he,
              type: `expense`,
              expense_type: `harian`,
              is_routine: !1,
          }),
          (t[1] = ge))
        : (ge = t[1]);
    let _ = o(ge),
        _e;
    t[2] === _
        ? (_e = t[3])
        : ((_e = function () {
              (_.reset(), m(null), _.clearErrors());
          }),
          (t[2] = _),
          (t[3] = _e));
    let v = _e,
        ve;
    t[4] === v
        ? (ve = t[5])
        : ((ve = function () {
              (v(), fe(!0));
          }),
          (t[4] = v),
          (t[5] = ve));
    let ye = ve,
        be;
    t[6] === v
        ? (be = t[7])
        : ((be = function () {
              (fe(!1), v());
          }),
          (t[6] = v),
          (t[7] = be));
    let y = be,
        xe;
    t[8] === _
        ? (xe = t[9])
        : ((xe = function (e) {
              (_.clearErrors(),
                  m(e),
                  fe(!0),
                  _.setData({
                      name: e.name,
                      amount: String(e.amount),
                      date: e.date,
                      type: e.type,
                      expense_type: e.expense_type ?? `harian`,
                      is_routine: e.is_routine,
                  }),
                  window.matchMedia(`(min-width: 1024px)`).matches &&
                      me.current?.scrollIntoView({
                          behavior: `smooth`,
                          block: `start`,
                      }));
          }),
          (t[8] = _),
          (t[9] = xe));
    let Se = xe,
        Ce;
    t[10] !== y || t[11] !== p || t[12] !== _
        ? ((Ce = function (e) {
              e.preventDefault();
              let t = { preserveScroll: !0, onSuccess: () => y() };
              p ? _.put(re.url(p.id), t) : _.post(ie.url(), t);
          }),
          (t[10] = y),
          (t[11] = p),
          (t[12] = _),
          (t[13] = Ce))
        : (Ce = t[13]);
    let we = Ce,
        Te;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Te = function (e) {
              pe(e);
          }),
          (t[14] = Te))
        : (Te = t[14]);
    let Ee = Te,
        De;
    t[15] !== g || t[16] !== p?.id || t[17] !== v
        ? ((De = function () {
              if (!g) return;
              p?.id === g.id && v();
              let e = g;
              (pe(null), ee.delete(se.url(e.id), { preserveScroll: !0 }));
          }),
          (t[15] = g),
          (t[16] = p?.id),
          (t[17] = v),
          (t[18] = De))
        : (De = t[18]);
    let Oe = De,
        b;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = (0, f.jsx)(te, { title: `Pencatatan` })), (t[19] = b))
        : (b = t[19]);
    let x;
    t[20] === l
        ? (x = t[21])
        : ((x = l?.status
              ? (0, f.jsxs)(`div`, {
                    className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, f.jsx)(n, { className: `mt-0.5 h-5 w-5 shrink-0` }),
                        (0, f.jsx)(`p`, { children: l.status }),
                    ],
                })
              : null),
          (t[20] = l),
          (t[21] = x));
    let S;
    t[22] !== y || t[23] !== h
        ? ((S = h
              ? (0, f.jsx)(`div`, {
                    className: `fixed inset-0 z-50 bg-navy-900/40 backdrop-blur-sm lg:hidden`,
                    'aria-hidden': `true`,
                    onClick: y,
                })
              : null),
          (t[22] = y),
          (t[23] = h),
          (t[24] = S))
        : (S = t[24]);
    let ke = `scroll-mt-4 space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6 ${h ? `fixed inset-x-3 top-4 bottom-4 z-[60] overflow-y-auto` : `hidden`} lg:static lg:z-auto lg:block lg:overflow-visible`,
        C;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((C = (0, f.jsx)(`i`, {
              className: `fa-solid fa-xmark`,
              'aria-hidden': `true`,
          })),
          (t[25] = C))
        : (C = t[25]);
    let w;
    t[26] === y
        ? (w = t[27])
        : ((w = (0, f.jsx)(`div`, {
              className: `flex items-start justify-between gap-3`,
              children: (0, f.jsx)(`button`, {
                  type: `button`,
                  onClick: y,
                  'aria-label': `Tutup formulir`,
                  className: `flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:hidden`,
                  children: C,
              }),
          })),
          (t[26] = y),
          (t[27] = w));
    let T;
    t[28] === _
        ? (T = t[29])
        : ((T = (e) => _.setData(`name`, e.target.value)),
          (t[28] = _),
          (t[29] = T));
    let E;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, f.jsx)(`i`, {
              className: `fa-solid fa-pen-to-square`,
              'aria-hidden': `true`,
          })),
          (t[30] = E))
        : (E = t[30]);
    let D;
    t[31] !== _.data.name || t[32] !== _.errors.name || t[33] !== T
        ? ((D = (0, f.jsx)(ce, {
              id: `name`,
              name: `name`,
              label: `Nama`,
              placeholder: `Contoh: Gaji, makan siang`,
              value: _.data.name,
              onChange: T,
              error: _.errors.name,
              required: !0,
              icon: E,
          })),
          (t[31] = _.data.name),
          (t[32] = _.errors.name),
          (t[33] = T),
          (t[34] = D))
        : (D = t[34]);
    let O;
    t[35] === _
        ? (O = t[36])
        : ((O = (e) => _.setData(`amount`, e.target.value)),
          (t[35] = _),
          (t[36] = O));
    let k;
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, f.jsx)(`i`, {
              className: `fa-solid fa-money-bill-wave`,
              'aria-hidden': `true`,
          })),
          (t[37] = k))
        : (k = t[37]);
    let A;
    t[38] !== _.data.amount || t[39] !== _.errors.amount || t[40] !== O
        ? ((A = (0, f.jsx)(ce, {
              id: `amount`,
              name: `amount`,
              type: `number`,
              min: 1,
              inputMode: `numeric`,
              label: `Nominal (Rp)`,
              placeholder: `50000`,
              value: _.data.amount,
              onChange: O,
              error: _.errors.amount,
              required: !0,
              icon: k,
          })),
          (t[38] = _.data.amount),
          (t[39] = _.errors.amount),
          (t[40] = O),
          (t[41] = A))
        : (A = t[41]);
    let j;
    t[42] === _
        ? (j = t[43])
        : ((j = (e) => _.setData(`date`, e.target.value)),
          (t[42] = _),
          (t[43] = j));
    let Ae;
    t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ae = (0, f.jsx)(`i`, {
              className: `fa-solid fa-calendar-days`,
              'aria-hidden': `true`,
          })),
          (t[44] = Ae))
        : (Ae = t[44]);
    let M;
    t[45] !== _.data.date || t[46] !== _.errors.date || t[47] !== j
        ? ((M = (0, f.jsx)(ce, {
              id: `date`,
              name: `date`,
              type: `date`,
              label: `Tanggal`,
              value: _.data.date,
              onChange: j,
              error: _.errors.date,
              required: !0,
              icon: Ae,
          })),
          (t[45] = _.data.date),
          (t[46] = _.errors.date),
          (t[47] = j),
          (t[48] = M))
        : (M = t[48]);
    let je;
    t[49] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((je = (0, f.jsx)(`span`, {
              className: `block text-sm font-medium text-navy-900`,
              children: `Jenis`,
          })),
          (t[49] = je))
        : (je = t[49]);
    let N;
    t[50] === _
        ? (N = t[51])
        : ((N = () => _.setData(`type`, `income`)), (t[50] = _), (t[51] = N));
    let Me = `flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${_.data.type === `income` ? `border-emerald-500 bg-emerald-50 text-emerald-700` : `border-slate-200 text-slate-600 hover:bg-slate-50`}`,
        Ne;
    t[52] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ne = (0, f.jsx)(`i`, {
              className: `fa-solid fa-arrow-trend-up`,
              'aria-hidden': `true`,
          })),
          (t[52] = Ne))
        : (Ne = t[52]);
    let P;
    t[53] !== N || t[54] !== Me
        ? ((P = (0, f.jsxs)(`button`, {
              type: `button`,
              onClick: N,
              className: Me,
              children: [Ne, `Pemasukan`],
          })),
          (t[53] = N),
          (t[54] = Me),
          (t[55] = P))
        : (P = t[55]);
    let F;
    t[56] === _
        ? (F = t[57])
        : ((F = () => _.setData(`type`, `expense`)), (t[56] = _), (t[57] = F));
    let Pe = `flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${_.data.type === `expense` ? `border-red-500 bg-red-50 text-red-700` : `border-slate-200 text-slate-600 hover:bg-slate-50`}`,
        Fe;
    t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Fe = (0, f.jsx)(`i`, {
              className: `fa-solid fa-arrow-trend-down`,
              'aria-hidden': `true`,
          })),
          (t[58] = Fe))
        : (Fe = t[58]);
    let I;
    t[59] !== F || t[60] !== Pe
        ? ((I = (0, f.jsxs)(`button`, {
              type: `button`,
              onClick: F,
              className: Pe,
              children: [Fe, `Pengeluaran`],
          })),
          (t[59] = F),
          (t[60] = Pe),
          (t[61] = I))
        : (I = t[61]);
    let L;
    t[62] !== P || t[63] !== I
        ? ((L = (0, f.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-2`,
              children: [P, I],
          })),
          (t[62] = P),
          (t[63] = I),
          (t[64] = L))
        : (L = t[64]);
    let R;
    t[65] === _.errors.type
        ? (R = t[66])
        : ((R = _.errors.type
              ? (0, f.jsx)(`p`, {
                    className: `text-xs text-red-600`,
                    children: _.errors.type,
                })
              : null),
          (t[65] = _.errors.type),
          (t[66] = R));
    let z;
    t[67] !== L || t[68] !== R
        ? ((z = (0, f.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [je, L, R],
          })),
          (t[67] = L),
          (t[68] = R),
          (t[69] = z))
        : (z = t[69]);
    let B;
    t[70] === _
        ? (B = t[71])
        : ((B =
              _.data.type === `expense`
                  ? (0, f.jsxs)(`div`, {
                        className: `space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5`,
                        children: [
                            (0, f.jsxs)(`div`, {
                                className: `space-y-1.5`,
                                children: [
                                    (0, f.jsx)(`span`, {
                                        className: `block text-sm font-medium text-navy-900`,
                                        children: `Jenis pengeluaran`,
                                    }),
                                    (0, f.jsx)(`div`, {
                                        className: `grid grid-cols-2 gap-2`,
                                        children: [`harian`, `bulanan`].map(
                                            (e) =>
                                                (0, f.jsx)(
                                                    `button`,
                                                    {
                                                        type: `button`,
                                                        onClick: () =>
                                                            _.setData(
                                                                `expense_type`,
                                                                e,
                                                            ),
                                                        className: `h-10 cursor-pointer rounded-lg border text-sm font-medium capitalize transition ${_.data.expense_type === e ? `border-brand-500 bg-white text-brand-700` : `border-slate-200 bg-white/60 text-slate-600 hover:bg-white`}`,
                                                        children: e,
                                                    },
                                                    e,
                                                ),
                                        ),
                                    }),
                                    _.errors.expense_type
                                        ? (0, f.jsx)(`p`, {
                                              className: `text-xs text-red-600`,
                                              children: _.errors.expense_type,
                                          })
                                        : null,
                                ],
                            }),
                            (0, f.jsxs)(`label`, {
                                className: `flex cursor-pointer items-center gap-2 text-sm text-slate-700`,
                                children: [
                                    (0, f.jsx)(`input`, {
                                        type: `checkbox`,
                                        checked: _.data.is_routine,
                                        onChange: (e) =>
                                            _.setData(
                                                `is_routine`,
                                                e.target.checked,
                                            ),
                                        className: `h-4 w-4 cursor-pointer rounded border-slate-300 accent-brand-600`,
                                    }),
                                    `Pengeluaran rutin`,
                                ],
                            }),
                        ],
                    })
                  : null),
          (t[70] = _),
          (t[71] = B));
    let V;
    t[72] !== p || t[73] !== _.processing
        ? ((V = _.processing
              ? (0, f.jsx)(`i`, {
                    className: `fa-solid fa-spinner fa-spin`,
                    'aria-hidden': `true`,
                })
              : (0, f.jsx)(`i`, {
                    className: p ? `fa-solid fa-check` : `fa-solid fa-plus`,
                    'aria-hidden': `true`,
                })),
          (t[72] = p),
          (t[73] = _.processing),
          (t[74] = V))
        : (V = t[74]);
    let Ie = p ? `Simpan perubahan` : `Simpan catatan`,
        H;
    t[75] !== _.processing || t[76] !== V || t[77] !== Ie
        ? ((H = (0, f.jsxs)(`button`, {
              type: `submit`,
              disabled: _.processing,
              className: `flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
              children: [V, Ie],
          })),
          (t[75] = _.processing),
          (t[76] = V),
          (t[77] = Ie),
          (t[78] = H))
        : (H = t[78]);
    let U;
    t[79] !== p || t[80] !== v
        ? ((U = p
              ? (0, f.jsx)(`button`, {
                    type: `button`,
                    onClick: v,
                    className: `flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50`,
                    children: `Batal`,
                })
              : null),
          (t[79] = p),
          (t[80] = v),
          (t[81] = U))
        : (U = t[81]);
    let W;
    t[82] !== H || t[83] !== U
        ? ((W = (0, f.jsxs)(`div`, {
              className: `flex gap-2`,
              children: [H, U],
          })),
          (t[82] = H),
          (t[83] = U),
          (t[84] = W))
        : (W = t[84]);
    let G;
    t[85] !== we ||
    t[86] !== ke ||
    t[87] !== w ||
    t[88] !== D ||
    t[89] !== A ||
    t[90] !== M ||
    t[91] !== z ||
    t[92] !== B ||
    t[93] !== W
        ? ((G = (0, f.jsxs)(c.form, {
              ref: me,
              variants: u,
              onSubmit: we,
              className: ke,
              noValidate: !0,
              children: [w, D, A, M, z, B, W],
          })),
          (t[85] = we),
          (t[86] = ke),
          (t[87] = w),
          (t[88] = D),
          (t[89] = A),
          (t[90] = M),
          (t[91] = z),
          (t[92] = B),
          (t[93] = W),
          (t[94] = G))
        : (G = t[94]);
    let Le;
    t[95] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = (0, f.jsx)(`h2`, {
              className: `text-lg font-semibold text-navy-900`,
              children: `Daftar catatan`,
          })),
          (t[95] = Le))
        : (Le = t[95]);
    let K;
    t[96] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((K = (0, f.jsx)(`i`, {
              className: `fa-solid fa-plus`,
              'aria-hidden': `true`,
          })),
          (t[96] = K))
        : (K = t[96]);
    let q;
    t[97] === ye
        ? (q = t[98])
        : ((q = (0, f.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                  Le,
                  (0, f.jsxs)(`button`, {
                      type: `button`,
                      onClick: ye,
                      className: `flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] lg:hidden`,
                      children: [K, `Tambah`],
                  }),
              ],
          })),
          (t[97] = ye),
          (t[98] = q));
    let J;
    t[99] !== a || t[100] !== r.length
        ? ((J = (0, f.jsx)(de, { filters: a, resultCount: r.length })),
          (t[99] = a),
          (t[100] = r.length),
          (t[101] = J))
        : (J = t[101]);
    let Y;
    t[102] !== Se || t[103] !== r
        ? ((Y = (0, f.jsx)(le, {
              transactions: r,
              emptyMessage: `Tidak ada catatan yang cocok. Coba ubah kata kunci atau filter.`,
              onEdit: Se,
              onDelete: Ee,
          })),
          (t[102] = Se),
          (t[103] = r),
          (t[104] = Y))
        : (Y = t[104]);
    let X;
    t[105] !== q || t[106] !== J || t[107] !== Y
        ? ((X = (0, f.jsxs)(c.div, { variants: u, children: [q, J, Y] })),
          (t[105] = q),
          (t[106] = J),
          (t[107] = Y),
          (t[108] = X))
        : (X = t[108]);
    let Z;
    t[109] !== S || t[110] !== G || t[111] !== X
        ? ((Z = (0, f.jsxs)(c.section, {
              variants: ae,
              initial: `hidden`,
              animate: `visible`,
              className: `grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start`,
              children: [S, G, X],
          })),
          (t[109] = S),
          (t[110] = G),
          (t[111] = X),
          (t[112] = Z))
        : (Z = t[112]);
    let Re = g !== null,
        ze = g?.name,
        Q;
    t[113] === ze
        ? (Q = t[114])
        : ((Q = (0, f.jsxs)(f.Fragment, {
              children: [
                  `Catatan`,
                  ` `,
                  (0, f.jsxs)(`strong`, {
                      className: `font-semibold text-navy-900`,
                      children: [`“`, ze, `”`],
                  }),
                  ` `,
                  `akan dihapus permanen dan tidak bisa dikembalikan.`,
              ],
          })),
          (t[113] = ze),
          (t[114] = Q));
    let Be;
    t[115] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Be = () => pe(null)), (t[115] = Be))
        : (Be = t[115]);
    let $;
    t[116] !== Oe || t[117] !== Re || t[118] !== Q
        ? (($ = (0, f.jsx)(s, {
              open: Re,
              title: `Hapus catatan?`,
              description: Q,
              confirmLabel: `Ya, hapus`,
              cancelLabel: `Batal`,
              onConfirm: Oe,
              onCancel: Be,
          })),
          (t[116] = Oe),
          (t[117] = Re),
          (t[118] = Q),
          (t[119] = $))
        : ($ = t[119]);
    let Ve;
    return (
        t[120] !== x || t[121] !== Z || t[122] !== $
            ? ((Ve = (0, f.jsxs)(f.Fragment, {
                  children: [
                      b,
                      (0, f.jsxs)(oe, {
                          title: `Pencatatan keuangan`,
                          children: [x, Z, $],
                      }),
                  ],
              })),
              (t[120] = x),
              (t[121] = Z),
              (t[122] = $),
              (t[123] = Ve))
            : (Ve = t[123]),
        Ve
    );
}
export { h as default };
