import { g as e, h as t, n } from './theme-toggle-DiO32vsF.js';
import {
    a as r,
    i,
    l as a,
    r as ee,
    s as te,
    t as ne,
} from './app-BFN4gIYf.js';
import {
    c as re,
    d as o,
    f as ie,
    i as s,
    l as ae,
    p as oe,
    r as se,
    t as ce,
    u as le,
    w as ue,
} from './app-layout-dO5LGf45.js';
import { t as de } from './form-input-B92mXOGz.js';
import { t as fe } from './transaction-list-8nwB7U8Z.js';
var pe = e(),
    c = a(r(), 1),
    l = t(),
    u = `h-11 w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3 text-sm text-navy-900 transition focus-visible:border-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
    d = `block text-xs font-medium text-slate-600`;
function me({ filters: e, resultCount: t }) {
    let [n, r] = (0, c.useState)(e.q),
        [i, a] = (0, c.useState)(!1),
        ee = (0, c.useRef)(!0),
        ne = e.type ?? ``,
        re = e.date ?? ``,
        ie = e.q !== `` || ne !== `` || re !== ``;
    function s(e) {
        let t = { q: e.q ?? n, type: e.type ?? ne, date: e.date ?? re },
            r = {},
            i = t.q.trim();
        (i !== `` && (r.q = i),
            t.type !== `` && (r.type = t.type),
            t.date !== `` && (r.date = t.date),
            te.get(o.url(), r, {
                preserveState: !0,
                preserveScroll: !0,
                replace: !0,
            }));
    }
    (0, c.useEffect)(() => {
        if (ee.current) {
            ee.current = !1;
            return;
        }
        let e = setTimeout(() => s({ q: n }), 350);
        return () => clearTimeout(e);
    }, [n]);
    function ae() {
        (r(``),
            (ee.current = !0),
            te.get(
                o.url(),
                {},
                { preserveState: !0, preserveScroll: !0, replace: !0 },
            ));
    }
    return (0, l.jsxs)(`section`, {
        className: `mt-4 rounded-2xl border border-brand-100 bg-white p-4 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
        'aria-label': `Cari dan saring catatan`,
        children: [
            (0, l.jsxs)(`button`, {
                type: `button`,
                onClick: () => a((e) => !e),
                'aria-expanded': i,
                'aria-controls': `transaction-filter-panel`,
                className: `flex h-11 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-slate-200 px-3 text-sm font-medium text-navy-900 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:hidden`,
                children: [
                    (0, l.jsxs)(`span`, {
                        className: `flex items-center gap-2`,
                        children: [
                            (0, l.jsx)(`i`, {
                                className: `fa-solid fa-magnifying-glass text-brand-700`,
                                'aria-hidden': `true`,
                            }),
                            `Cari & filter`,
                            ie
                                ? (0, l.jsx)(`span`, {
                                      className: `h-2 w-2 rounded-full bg-brand-600`,
                                      'aria-label': `Filter aktif`,
                                  })
                                : null,
                        ],
                    }),
                    (0, l.jsx)(`i`, {
                        className: `fa-solid text-xs text-slate-400 ${i ? `fa-chevron-up` : `fa-chevron-down`}`,
                        'aria-hidden': `true`,
                    }),
                ],
            }),
            (0, l.jsxs)(`div`, {
                id: `transaction-filter-panel`,
                className: `space-y-3 ${i ? `mt-3 block` : `hidden`} sm:mt-0 sm:block`,
                children: [
                    (0, l.jsxs)(`div`, {
                        className: `grid items-end gap-2 sm:grid-cols-2 lg:grid-cols-[1fr_200px_200px]`,
                        children: [
                            (0, l.jsxs)(`label`, {
                                className: `space-y-1 sm:col-span-2 lg:col-span-1`,
                                children: [
                                    (0, l.jsx)(`span`, {
                                        className: d,
                                        children: `Cari`,
                                    }),
                                    (0, l.jsxs)(`span`, {
                                        className: `relative block`,
                                        children: [
                                            (0, l.jsx)(`i`, {
                                                className: `fa-solid fa-magnifying-glass pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-sm text-slate-400`,
                                                'aria-hidden': `true`,
                                            }),
                                            (0, l.jsx)(`input`, {
                                                type: `search`,
                                                value: n,
                                                onChange: (e) =>
                                                    r(e.target.value),
                                                placeholder: `Nama catatan, contoh: makan`,
                                                className: `h-11 w-full rounded-xl border border-slate-200 bg-white pr-3 pl-10 text-sm text-navy-900 transition placeholder:text-slate-400 focus-visible:border-brand-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, l.jsxs)(`label`, {
                                className: `space-y-1`,
                                children: [
                                    (0, l.jsx)(`span`, {
                                        className: d,
                                        children: `Jenis`,
                                    }),
                                    (0, l.jsxs)(`span`, {
                                        className: `relative block`,
                                        children: [
                                            (0, l.jsxs)(`select`, {
                                                value: ne,
                                                onChange: (e) =>
                                                    s({ type: e.target.value }),
                                                className: `${u} appearance-none pr-9`,
                                                children: [
                                                    (0, l.jsx)(`option`, {
                                                        value: ``,
                                                        children: `Semua jenis`,
                                                    }),
                                                    (0, l.jsx)(`option`, {
                                                        value: `income`,
                                                        children: `Pemasukan`,
                                                    }),
                                                    (0, l.jsx)(`option`, {
                                                        value: `expense`,
                                                        children: `Pengeluaran`,
                                                    }),
                                                ],
                                            }),
                                            (0, l.jsx)(`i`, {
                                                className: `fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[10px] text-slate-400`,
                                                'aria-hidden': `true`,
                                            }),
                                        ],
                                    }),
                                ],
                            }),
                            (0, l.jsxs)(`label`, {
                                className: `space-y-1`,
                                children: [
                                    (0, l.jsx)(`span`, {
                                        className: d,
                                        children: `Tanggal`,
                                    }),
                                    (0, l.jsx)(`input`, {
                                        type: `date`,
                                        value: re,
                                        onChange: (e) =>
                                            s({ date: e.target.value }),
                                        className: u,
                                    }),
                                ],
                            }),
                        ],
                    }),
                    (0, l.jsxs)(`div`, {
                        className: `flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500`,
                        children: [
                            (0, l.jsx)(`p`, {
                                children: ie
                                    ? `${t} catatan cocok dengan filter.`
                                    : `${t} catatan tersimpan.`,
                            }),
                            ie
                                ? (0, l.jsxs)(`button`, {
                                      type: `button`,
                                      onClick: ae,
                                      className: `flex h-8 cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 font-medium text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                      children: [
                                          (0, l.jsx)(`i`, {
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
function f(e) {
    let t = (0, pe.c)(132),
        { transactions: r, filters: a } = e,
        { flash: o } = i().props,
        [u, d] = (0, c.useState)(null),
        [f, he] = (0, c.useState)(!1),
        [p, ge] = (0, c.useState)(null),
        _e = (0, c.useRef)(null),
        ve;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ve = re()), (t[0] = ve))
        : (ve = t[0]);
    let ye;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ye = {
              name: ``,
              amount: ``,
              date: ve,
              type: `expense`,
              expense_type: `harian`,
              is_routine: !1,
          }),
          (t[1] = ye))
        : (ye = t[1]);
    let m = ee(ye),
        be;
    t[2] === m
        ? (be = t[3])
        : ((be = function () {
              (m.reset(), d(null), m.clearErrors());
          }),
          (t[2] = m),
          (t[3] = be));
    let h = be,
        xe;
    t[4] === h
        ? (xe = t[5])
        : ((xe = function () {
              (h(), he(!0));
          }),
          (t[4] = h),
          (t[5] = xe));
    let Se = xe,
        Ce;
    t[6] === h
        ? (Ce = t[7])
        : ((Ce = function () {
              (he(!1), h());
          }),
          (t[6] = h),
          (t[7] = Ce));
    let g = Ce,
        we;
    t[8] === m
        ? (we = t[9])
        : ((we = function (e) {
              (m.clearErrors(),
                  d(e),
                  he(!0),
                  m.setData({
                      name: e.name,
                      amount: String(e.amount),
                      date: e.date,
                      type: e.type,
                      expense_type: e.expense_type ?? `harian`,
                      is_routine: e.is_routine,
                  }),
                  window.matchMedia(`(min-width: 1024px)`).matches &&
                      _e.current?.scrollIntoView({
                          behavior: `smooth`,
                          block: `start`,
                      }));
          }),
          (t[8] = m),
          (t[9] = we));
    let Te = we,
        Ee;
    t[10] !== g || t[11] !== u || t[12] !== m
        ? ((Ee = function (e) {
              e.preventDefault();
              let t = { preserveScroll: !0, onSuccess: () => g() };
              u ? m.put(oe.url(u.id), t) : m.post(ie.url(), t);
          }),
          (t[10] = g),
          (t[11] = u),
          (t[12] = m),
          (t[13] = Ee))
        : (Ee = t[13]);
    let De = Ee,
        Oe;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Oe = function (e) {
              ge(e);
          }),
          (t[14] = Oe))
        : (Oe = t[14]);
    let ke = Oe,
        Ae;
    t[15] !== p || t[16] !== u?.id || t[17] !== h
        ? ((Ae = function () {
              if (!p) return;
              u?.id === p.id && h();
              let e = p;
              (ge(null), te.delete(le.url(e.id), { preserveScroll: !0 }));
          }),
          (t[15] = p),
          (t[16] = u?.id),
          (t[17] = h),
          (t[18] = Ae))
        : (Ae = t[18]);
    let je = Ae,
        Me;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Me = (0, l.jsx)(ne, { title: `Pencatatan` })), (t[19] = Me))
        : (Me = t[19]);
    let _;
    t[20] === o
        ? (_ = t[21])
        : ((_ = o?.status
              ? (0, l.jsxs)(`div`, {
                    className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, l.jsx)(n, { className: `mt-0.5 h-5 w-5 shrink-0` }),
                        (0, l.jsx)(`p`, { children: o.status }),
                    ],
                })
              : null),
          (t[20] = o),
          (t[21] = _));
    let v;
    t[22] !== g || t[23] !== f
        ? ((v = f
              ? (0, l.jsx)(`div`, {
                    className: `fixed inset-0 z-50 bg-navy-900/40 backdrop-blur-sm lg:hidden`,
                    'aria-hidden': `true`,
                    onClick: g,
                })
              : null),
          (t[22] = g),
          (t[23] = f),
          (t[24] = v))
        : (v = t[24]);
    let Ne = `scroll-mt-4 space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6 ${f ? `fixed inset-x-3 top-4 bottom-4 z-[60] overflow-y-auto` : `hidden`} lg:static lg:z-auto lg:block lg:overflow-visible`,
        y;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = (0, l.jsx)(`i`, {
              className: `fa-solid fa-xmark`,
              'aria-hidden': `true`,
          })),
          (t[25] = y))
        : (y = t[25]);
    let b;
    t[26] === g
        ? (b = t[27])
        : ((b = (0, l.jsx)(`div`, {
              className: `flex items-start justify-between gap-3`,
              children: (0, l.jsx)(`button`, {
                  type: `button`,
                  onClick: g,
                  'aria-label': `Tutup formulir`,
                  className: `flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:hidden`,
                  children: y,
              }),
          })),
          (t[26] = g),
          (t[27] = b));
    let x;
    t[28] === m
        ? (x = t[29])
        : ((x = (e) => m.setData(`name`, e.target.value)),
          (t[28] = m),
          (t[29] = x));
    let S;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((S = (0, l.jsx)(`i`, {
              className: `fa-solid fa-pen-to-square`,
              'aria-hidden': `true`,
          })),
          (t[30] = S))
        : (S = t[30]);
    let C;
    t[31] !== m.data.name || t[32] !== m.errors.name || t[33] !== x
        ? ((C = (0, l.jsx)(de, {
              id: `name`,
              name: `name`,
              label: `Nama`,
              placeholder: `Contoh: Gaji, makan siang`,
              value: m.data.name,
              onChange: x,
              error: m.errors.name,
              required: !0,
              icon: S,
          })),
          (t[31] = m.data.name),
          (t[32] = m.errors.name),
          (t[33] = x),
          (t[34] = C))
        : (C = t[34]);
    let w;
    t[35] === m
        ? (w = t[36])
        : ((w = (e) => m.setData(`amount`, e.target.value)),
          (t[35] = m),
          (t[36] = w));
    let T;
    t[37] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((T = (0, l.jsx)(`i`, {
              className: `fa-solid fa-money-bill-wave`,
              'aria-hidden': `true`,
          })),
          (t[37] = T))
        : (T = t[37]);
    let E;
    t[38] !== m.data.amount || t[39] !== m.errors.amount || t[40] !== w
        ? ((E = (0, l.jsx)(de, {
              id: `amount`,
              name: `amount`,
              type: `number`,
              min: 1,
              inputMode: `numeric`,
              label: `Nominal (Rp)`,
              placeholder: `50000`,
              value: m.data.amount,
              onChange: w,
              error: m.errors.amount,
              required: !0,
              icon: T,
          })),
          (t[38] = m.data.amount),
          (t[39] = m.errors.amount),
          (t[40] = w),
          (t[41] = E))
        : (E = t[41]);
    let D;
    t[42] === m
        ? (D = t[43])
        : ((D = (e) => m.setData(`date`, e.target.value)),
          (t[42] = m),
          (t[43] = D));
    let O;
    t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((O = (0, l.jsx)(`i`, {
              className: `fa-solid fa-calendar-days`,
              'aria-hidden': `true`,
          })),
          (t[44] = O))
        : (O = t[44]);
    let k;
    t[45] !== m.data.date || t[46] !== m.errors.date || t[47] !== D
        ? ((k = (0, l.jsx)(de, {
              id: `date`,
              name: `date`,
              type: `date`,
              label: `Tanggal`,
              value: m.data.date,
              onChange: D,
              error: m.errors.date,
              required: !0,
              icon: O,
          })),
          (t[45] = m.data.date),
          (t[46] = m.errors.date),
          (t[47] = D),
          (t[48] = k))
        : (k = t[48]);
    let Pe;
    t[49] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Pe = (0, l.jsx)(`span`, {
              className: `block text-sm font-medium text-navy-900`,
              children: `Jenis`,
          })),
          (t[49] = Pe))
        : (Pe = t[49]);
    let A;
    t[50] === m
        ? (A = t[51])
        : ((A = () => m.setData(`type`, `income`)), (t[50] = m), (t[51] = A));
    let Fe = `flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${m.data.type === `income` ? `border-emerald-500 bg-emerald-50 text-emerald-700` : `border-slate-200 text-slate-600 hover:bg-slate-50`}`,
        Ie;
    t[52] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ie = (0, l.jsx)(`i`, {
              className: `fa-solid fa-arrow-trend-up`,
              'aria-hidden': `true`,
          })),
          (t[52] = Ie))
        : (Ie = t[52]);
    let j;
    t[53] !== A || t[54] !== Fe
        ? ((j = (0, l.jsxs)(`button`, {
              type: `button`,
              onClick: A,
              className: Fe,
              children: [Ie, `Pemasukan`],
          })),
          (t[53] = A),
          (t[54] = Fe),
          (t[55] = j))
        : (j = t[55]);
    let M;
    t[56] === m
        ? (M = t[57])
        : ((M = () => m.setData(`type`, `expense`)), (t[56] = m), (t[57] = M));
    let Le = `flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border text-sm font-semibold transition ${m.data.type === `expense` ? `border-red-500 bg-red-50 text-red-700` : `border-slate-200 text-slate-600 hover:bg-slate-50`}`,
        Re;
    t[58] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Re = (0, l.jsx)(`i`, {
              className: `fa-solid fa-arrow-trend-down`,
              'aria-hidden': `true`,
          })),
          (t[58] = Re))
        : (Re = t[58]);
    let N;
    t[59] !== M || t[60] !== Le
        ? ((N = (0, l.jsxs)(`button`, {
              type: `button`,
              onClick: M,
              className: Le,
              children: [Re, `Pengeluaran`],
          })),
          (t[59] = M),
          (t[60] = Le),
          (t[61] = N))
        : (N = t[61]);
    let P;
    t[62] !== j || t[63] !== N
        ? ((P = (0, l.jsxs)(`div`, {
              className: `grid grid-cols-2 gap-2`,
              children: [j, N],
          })),
          (t[62] = j),
          (t[63] = N),
          (t[64] = P))
        : (P = t[64]);
    let F;
    t[65] === m.errors.type
        ? (F = t[66])
        : ((F = m.errors.type
              ? (0, l.jsx)(`p`, {
                    className: `text-xs text-red-600`,
                    children: m.errors.type,
                })
              : null),
          (t[65] = m.errors.type),
          (t[66] = F));
    let I;
    t[67] !== P || t[68] !== F
        ? ((I = (0, l.jsxs)(`div`, {
              className: `space-y-1.5`,
              children: [Pe, P, F],
          })),
          (t[67] = P),
          (t[68] = F),
          (t[69] = I))
        : (I = t[69]);
    let L;
    t[70] === m
        ? (L = t[71])
        : ((L =
              m.data.type === `expense`
                  ? (0, l.jsx)(`div`, {
                        className: `space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5`,
                        children: (0, l.jsxs)(`div`, {
                            className: `space-y-1.5`,
                            children: [
                                (0, l.jsx)(`span`, {
                                    className: `block text-sm font-medium text-navy-900`,
                                    children: `Jenis pengeluaran`,
                                }),
                                (0, l.jsx)(`div`, {
                                    className: `grid grid-cols-2 gap-2`,
                                    children: [`harian`, `bulanan`].map((e) =>
                                        (0, l.jsx)(
                                            `button`,
                                            {
                                                type: `button`,
                                                onClick: () =>
                                                    m.setData(
                                                        `expense_type`,
                                                        e,
                                                    ),
                                                className: `h-10 cursor-pointer rounded-lg border text-sm font-medium capitalize transition ${m.data.expense_type === e ? `border-brand-500 bg-white text-brand-700` : `border-slate-200 bg-white/60 text-slate-600 hover:bg-white`}`,
                                                children: e,
                                            },
                                            e,
                                        ),
                                    ),
                                }),
                                m.errors.expense_type
                                    ? (0, l.jsx)(`p`, {
                                          className: `text-xs text-red-600`,
                                          children: m.errors.expense_type,
                                      })
                                    : null,
                            ],
                        }),
                    })
                  : null),
          (t[70] = m),
          (t[71] = L));
    let R;
    t[72] === m
        ? (R = t[73])
        : ((R = (e) => m.setData(`is_routine`, e.target.checked)),
          (t[72] = m),
          (t[73] = R));
    let z;
    t[74] !== m.data.is_routine || t[75] !== R
        ? ((z = (0, l.jsx)(`input`, {
              type: `checkbox`,
              checked: m.data.is_routine,
              onChange: R,
              className: `h-4 w-4 cursor-pointer rounded border-slate-300 accent-brand-600`,
          })),
          (t[74] = m.data.is_routine),
          (t[75] = R),
          (t[76] = z))
        : (z = t[76]);
    let ze = m.data.type === `income` ? `Pemasukan rutin` : `Pengeluaran rutin`,
        B;
    t[77] !== z || t[78] !== ze
        ? ((B = (0, l.jsxs)(`label`, {
              className: `flex cursor-pointer items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-sm text-slate-700`,
              children: [z, ze],
          })),
          (t[77] = z),
          (t[78] = ze),
          (t[79] = B))
        : (B = t[79]);
    let V;
    t[80] !== u || t[81] !== m.processing
        ? ((V = m.processing
              ? (0, l.jsx)(`i`, {
                    className: `fa-solid fa-spinner fa-spin`,
                    'aria-hidden': `true`,
                })
              : (0, l.jsx)(`i`, {
                    className: u ? `fa-solid fa-check` : `fa-solid fa-plus`,
                    'aria-hidden': `true`,
                })),
          (t[80] = u),
          (t[81] = m.processing),
          (t[82] = V))
        : (V = t[82]);
    let Be = u ? `Simpan perubahan` : `Simpan catatan`,
        H;
    t[83] !== m.processing || t[84] !== V || t[85] !== Be
        ? ((H = (0, l.jsxs)(`button`, {
              type: `submit`,
              disabled: m.processing,
              className: `flex h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
              children: [V, Be],
          })),
          (t[83] = m.processing),
          (t[84] = V),
          (t[85] = Be),
          (t[86] = H))
        : (H = t[86]);
    let U;
    t[87] !== u || t[88] !== h
        ? ((U = u
              ? (0, l.jsx)(`button`, {
                    type: `button`,
                    onClick: h,
                    className: `flex h-11 cursor-pointer items-center justify-center rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-600 transition hover:bg-slate-50`,
                    children: `Batal`,
                })
              : null),
          (t[87] = u),
          (t[88] = h),
          (t[89] = U))
        : (U = t[89]);
    let W;
    t[90] !== H || t[91] !== U
        ? ((W = (0, l.jsxs)(`div`, {
              className: `flex gap-2`,
              children: [H, U],
          })),
          (t[90] = H),
          (t[91] = U),
          (t[92] = W))
        : (W = t[92]);
    let G;
    t[93] !== De ||
    t[94] !== Ne ||
    t[95] !== b ||
    t[96] !== C ||
    t[97] !== E ||
    t[98] !== k ||
    t[99] !== I ||
    t[100] !== L ||
    t[101] !== B ||
    t[102] !== W
        ? ((G = (0, l.jsxs)(ue.form, {
              ref: _e,
              variants: s,
              onSubmit: De,
              className: Ne,
              noValidate: !0,
              children: [b, C, E, k, I, L, B, W],
          })),
          (t[93] = De),
          (t[94] = Ne),
          (t[95] = b),
          (t[96] = C),
          (t[97] = E),
          (t[98] = k),
          (t[99] = I),
          (t[100] = L),
          (t[101] = B),
          (t[102] = W),
          (t[103] = G))
        : (G = t[103]);
    let Ve;
    t[104] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ve = (0, l.jsx)(`i`, {
              className: `fa-solid fa-plus`,
              'aria-hidden': `true`,
          })),
          (t[104] = Ve))
        : (Ve = t[104]);
    let K;
    t[105] === Se
        ? (K = t[106])
        : ((K = (0, l.jsx)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: (0, l.jsxs)(`button`, {
                  type: `button`,
                  onClick: Se,
                  className: `flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] lg:hidden`,
                  children: [Ve, `Tambah`],
              }),
          })),
          (t[105] = Se),
          (t[106] = K));
    let q;
    t[107] !== a || t[108] !== r.length
        ? ((q = (0, l.jsx)(me, { filters: a, resultCount: r.length })),
          (t[107] = a),
          (t[108] = r.length),
          (t[109] = q))
        : (q = t[109]);
    let J;
    t[110] !== Te || t[111] !== r
        ? ((J = (0, l.jsx)(fe, {
              transactions: r,
              emptyMessage: `Tidak ada catatan yang cocok. Coba ubah kata kunci atau filter.`,
              onEdit: Te,
              onDelete: ke,
          })),
          (t[110] = Te),
          (t[111] = r),
          (t[112] = J))
        : (J = t[112]);
    let Y;
    t[113] !== K || t[114] !== q || t[115] !== J
        ? ((Y = (0, l.jsxs)(ue.div, { variants: s, children: [K, q, J] })),
          (t[113] = K),
          (t[114] = q),
          (t[115] = J),
          (t[116] = Y))
        : (Y = t[116]);
    let X;
    t[117] !== v || t[118] !== G || t[119] !== Y
        ? ((X = (0, l.jsxs)(ue.section, {
              variants: se,
              initial: `hidden`,
              animate: `visible`,
              className: `grid gap-6 lg:grid-cols-[380px_1fr] lg:items-start`,
              children: [v, G, Y],
          })),
          (t[117] = v),
          (t[118] = G),
          (t[119] = Y),
          (t[120] = X))
        : (X = t[120]);
    let He = p !== null,
        Ue = p?.name,
        Z;
    t[121] === Ue
        ? (Z = t[122])
        : ((Z = (0, l.jsxs)(l.Fragment, {
              children: [
                  `Catatan`,
                  ` `,
                  (0, l.jsxs)(`strong`, {
                      className: `font-semibold text-navy-900`,
                      children: [`“`, Ue, `”`],
                  }),
                  ` `,
                  `akan dihapus permanen dan tidak bisa dikembalikan.`,
              ],
          })),
          (t[121] = Ue),
          (t[122] = Z));
    let We;
    t[123] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = () => ge(null)), (t[123] = We))
        : (We = t[123]);
    let Q;
    t[124] !== je || t[125] !== He || t[126] !== Z
        ? ((Q = (0, l.jsx)(ae, {
              open: He,
              title: `Hapus catatan?`,
              description: Z,
              confirmLabel: `Ya, hapus`,
              cancelLabel: `Batal`,
              onConfirm: je,
              onCancel: We,
          })),
          (t[124] = je),
          (t[125] = He),
          (t[126] = Z),
          (t[127] = Q))
        : (Q = t[127]);
    let $;
    return (
        t[128] !== _ || t[129] !== X || t[130] !== Q
            ? (($ = (0, l.jsxs)(l.Fragment, {
                  children: [
                      Me,
                      (0, l.jsxs)(ce, {
                          title: `Pencatatan keuangan`,
                          children: [_, X, Q],
                      }),
                  ],
              })),
              (t[128] = _),
              (t[129] = X),
              (t[130] = Q),
              (t[131] = $))
            : ($ = t[131]),
        $
    );
}
export { f as default };
