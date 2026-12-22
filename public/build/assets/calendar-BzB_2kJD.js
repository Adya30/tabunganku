import { g as e, p as t, t as n, u as r } from './icons-CSxZgtbr.js';
import {
    a as i,
    i as ee,
    l as a,
    r as te,
    s as ne,
    t as re,
} from './app-nW-eaq-N.js';
import {
    _ as ie,
    a as ae,
    b as o,
    i as oe,
    r as se,
    t as ce,
    v as le,
    x as ue,
    y as de,
} from './app-layout-DejoUae0.js';
import { t as fe } from './form-input-DSbv4hYq.js';
var pe = e(),
    me = a(i(), 1),
    s = t(),
    he = [
        `Januari`,
        `Februari`,
        `Maret`,
        `April`,
        `Mei`,
        `Juni`,
        `Juli`,
        `Agustus`,
        `September`,
        `Oktober`,
        `November`,
        `Desember`,
    ],
    ge = [`Sen`, `Sel`, `Rab`, `Kam`, `Jum`, `Sab`, `Min`];
function _e(e) {
    return String(e).padStart(2, `0`);
}
function ve(e, t) {
    let n = (new Date(e, t, 1).getDay() + 6) % 7,
        r = new Date(e, t + 1, 0).getDate(),
        i = [];
    for (let e = 0; e < n; e++) i.push(null);
    for (let n = 1; n <= r; n++) i.push(`${e}-${_e(t + 1)}-${_e(n)}`);
    for (; i.length % 7 != 0;) i.push(null);
    return i;
}
function ye(e, t) {
    return t.startsWith(`${e}-`) ? Number(t.slice(5, 7)) - 1 : 0;
}
function c(e) {
    let t = (0, pe.c)(145),
        { year: i, today: a, notes: c } = e,
        { flash: Se } = ee().props,
        [l, Ce] = (0, me.useState)(a),
        we;
    t[0] !== a || t[1] !== i
        ? ((we = () => ye(i, a)), (t[0] = a), (t[1] = i), (t[2] = we))
        : (we = t[2]);
    let [u, Te] = (0, me.useState)(we),
        [d, Ee] = (0, me.useState)(null),
        De = (0, me.useRef)(null),
        Oe;
    t[3] === a
        ? (Oe = t[4])
        : ((Oe = { title: ``, date: a }), (t[3] = a), (t[4] = Oe));
    let f = te(Oe),
        ke;
    t[5] !== u || t[6] !== i
        ? ((ke = ve(i, u)), (t[5] = u), (t[6] = i), (t[7] = ke))
        : (ke = t[7]);
    let Ae = ke,
        je;
    t[8] === c
        ? (je = t[9])
        : ((je = new Set(c.map(xe))), (t[8] = c), (t[9] = je));
    let p = je,
        Me = u + 1,
        Ne;
    t[10] === Me ? (Ne = t[11]) : ((Ne = _e(Me)), (t[10] = Me), (t[11] = Ne));
    let m = `${i}-${Ne}`,
        Pe;
    if (t[12] !== m || t[13] !== c) {
        let e;
        (t[15] === m
            ? (e = t[16])
            : ((e = (e) => e.date.startsWith(m)), (t[15] = m), (t[16] = e)),
            (Pe = c.filter(e)),
            (t[12] = m),
            (t[13] = c),
            (t[14] = Pe));
    } else Pe = t[14];
    let h = Pe,
        g;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((g = function (e) {
              Te(Math.min(11, Math.max(0, e)));
          }),
          (t[17] = g))
        : (g = t[17]);
    let _ = g,
        v;
    t[18] === f
        ? (v = t[19])
        : ((v = function (e) {
              (Ce(e), f.setData(`date`, e));
          }),
          (t[18] = f),
          (t[19] = v));
    let y = v,
        b;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((b = function (e) {
              (e.pointerType !== `mouse` || e.button === 0) &&
                  (De.current = { x: e.clientX, y: e.clientY });
          }),
          (t[20] = b))
        : (b = t[20]);
    let Fe = b,
        Ie;
    t[21] === u
        ? (Ie = t[22])
        : ((Ie = function (e) {
              let t = De.current;
              if (((De.current = null), !t)) return;
              let n = e.clientX - t.x,
                  r = e.clientY - t.y;
              Math.abs(n) < 60 ||
                  Math.abs(n) < Math.abs(r) ||
                  _(n < 0 ? u + 1 : u - 1);
          }),
          (t[21] = u),
          (t[22] = Ie));
    let Le = Ie,
        Re;
    t[23] === f
        ? (Re = t[24])
        : ((Re = function (e) {
              (e.preventDefault(),
                  f.post(de.url(), {
                      preserveScroll: !0,
                      onSuccess: () => f.reset(`title`),
                  }));
          }),
          (t[23] = f),
          (t[24] = Re));
    let ze = Re,
        Be;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Be = function (e) {
              Ee(e);
          }),
          (t[25] = Be))
        : (Be = t[25]);
    let Ve = Be,
        He;
    t[26] === d
        ? (He = t[27])
        : ((He = function () {
              if (!d) return;
              let e = d;
              (Ee(null), ne.delete(le.url(e.id), { preserveScroll: !0 }));
          }),
          (t[26] = d),
          (t[27] = He));
    let Ue = He,
        We;
    t[28] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = (0, s.jsx)(re, { title: `Kalender` })), (t[28] = We))
        : (We = t[28]);
    let x;
    t[29] === Se
        ? (x = t[30])
        : ((x = Se?.status
              ? (0, s.jsxs)(`div`, {
                    className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, s.jsx)(n, { className: `mt-0.5 h-5 w-5 shrink-0` }),
                        (0, s.jsx)(`p`, { children: Se.status }),
                    ],
                })
              : null),
          (t[29] = Se),
          (t[30] = x));
    let S;
    t[31] === f
        ? (S = t[32])
        : ((S = (e) => f.setData(`title`, e.target.value)),
          (t[31] = f),
          (t[32] = S));
    let Ge;
    t[33] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ge = (0, s.jsx)(`i`, {
              className: `fa-solid fa-pen-to-square`,
              'aria-hidden': `true`,
          })),
          (t[33] = Ge))
        : (Ge = t[33]);
    let C;
    t[34] !== f.data.title || t[35] !== f.errors.title || t[36] !== S
        ? ((C = (0, s.jsx)(fe, {
              id: `calendar-title`,
              name: `title`,
              label: `Nama catatan`,
              placeholder: `Contoh: Bayar cicilan, ulang tahun`,
              value: f.data.title,
              onChange: S,
              error: f.errors.title,
              required: !0,
              icon: Ge,
          })),
          (t[34] = f.data.title),
          (t[35] = f.errors.title),
          (t[36] = S),
          (t[37] = C))
        : (C = t[37]);
    let w;
    t[38] !== f || t[39] !== i
        ? ((w = (e) => {
              (Ce(e.target.value),
                  f.setData(`date`, e.target.value),
                  e.target.value.startsWith(`${i}-`) &&
                      _(Number(e.target.value.slice(5, 7)) - 1));
          }),
          (t[38] = f),
          (t[39] = i),
          (t[40] = w))
        : (w = t[40]);
    let Ke = `${i}-01-01`,
        qe = `${i}-12-31`,
        Je;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Je = (0, s.jsx)(`i`, {
              className: `fa-solid fa-calendar-days`,
              'aria-hidden': `true`,
          })),
          (t[41] = Je))
        : (Je = t[41]);
    let T;
    t[42] !== f.data.date ||
    t[43] !== f.errors.date ||
    t[44] !== w ||
    t[45] !== Ke ||
    t[46] !== qe
        ? ((T = (0, s.jsx)(fe, {
              id: `calendar-date`,
              name: `date`,
              type: `date`,
              label: `Tanggal`,
              value: f.data.date,
              onChange: w,
              error: f.errors.date,
              required: !0,
              min: Ke,
              max: qe,
              icon: Je,
          })),
          (t[42] = f.data.date),
          (t[43] = f.errors.date),
          (t[44] = w),
          (t[45] = Ke),
          (t[46] = qe),
          (t[47] = T))
        : (T = t[47]);
    let E;
    t[48] !== C || t[49] !== T
        ? ((E = (0, s.jsxs)(`div`, {
              className: `grid gap-4 md:grid-cols-[1fr_220px]`,
              children: [C, T],
          })),
          (t[48] = C),
          (t[49] = T),
          (t[50] = E))
        : (E = t[50]);
    let D;
    t[51] === f.processing
        ? (D = t[52])
        : ((D = f.processing
              ? (0, s.jsx)(`i`, {
                    className: `fa-solid fa-spinner fa-spin`,
                    'aria-hidden': `true`,
                })
              : (0, s.jsx)(`i`, {
                    className: `fa-solid fa-plus`,
                    'aria-hidden': `true`,
                })),
          (t[51] = f.processing),
          (t[52] = D));
    let O;
    t[53] !== f.processing || t[54] !== D
        ? ((O = (0, s.jsxs)(`button`, {
              type: `submit`,
              disabled: f.processing,
              className: `flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-5 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60`,
              children: [D, `Simpan catatan`],
          })),
          (t[53] = f.processing),
          (t[54] = D),
          (t[55] = O))
        : (O = t[55]);
    let k;
    t[56] !== ze || t[57] !== E || t[58] !== O
        ? ((k = (0, s.jsxs)(o.form, {
              variants: oe,
              onSubmit: ze,
              className: `space-y-4 rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6`,
              noValidate: !0,
              children: [E, O],
          })),
          (t[56] = ze),
          (t[57] = E),
          (t[58] = O),
          (t[59] = k))
        : (k = t[59]);
    let Ye = he[u],
        A;
    t[60] !== Ye || t[61] !== i
        ? ((A = (0, s.jsxs)(`h2`, {
              className: `text-lg font-semibold text-navy-900`,
              children: [Ye, ` `, i],
          })),
          (t[60] = Ye),
          (t[61] = i),
          (t[62] = A))
        : (A = t[62]);
    let Xe;
    t[63] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Xe = (0, s.jsx)(`p`, {
              className: `mt-1 text-sm text-slate-600`,
              children: `Geser kiri atau kanan untuk pindah bulan.`,
          })),
          (t[63] = Xe))
        : (Xe = t[63]);
    let j;
    t[64] === A
        ? (j = t[65])
        : ((j = (0, s.jsxs)(`div`, { children: [A, Xe] })),
          (t[64] = A),
          (t[65] = j));
    let Ze;
    t[66] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ze = (0, s.jsx)(`i`, {
              className: `fa-solid fa-calendar-day`,
              'aria-hidden': `true`,
          })),
          (t[66] = Ze))
        : (Ze = t[66]);
    let M;
    t[67] === a ? (M = t[68]) : ((M = ae(a)), (t[67] = a), (t[68] = M));
    let N;
    t[69] === M
        ? (N = t[70])
        : ((N = (0, s.jsxs)(`span`, {
              className: `inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700`,
              children: [Ze, `Hari ini: `, M],
          })),
          (t[69] = M),
          (t[70] = N));
    let P;
    t[71] !== j || t[72] !== N
        ? ((P = (0, s.jsxs)(`div`, {
              className: `flex flex-wrap items-center justify-between gap-3`,
              children: [j, N],
          })),
          (t[71] = j),
          (t[72] = N),
          (t[73] = P))
        : (P = t[73]);
    let F;
    t[74] === u
        ? (F = t[75])
        : ((F = () => _(u - 1)), (t[74] = u), (t[75] = F));
    let Qe = u === 0,
        $e;
    t[76] === Symbol.for(`react.memo_cache_sentinel`)
        ? (($e = (0, s.jsx)(`i`, {
              className: `fa-solid fa-chevron-left`,
              'aria-hidden': `true`,
          })),
          (t[76] = $e))
        : ($e = t[76]);
    let I;
    t[77] !== F || t[78] !== Qe
        ? ((I = (0, s.jsx)(`button`, {
              type: `button`,
              onClick: F,
              disabled: Qe,
              'aria-label': `Bulan sebelumnya`,
              className: `flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40`,
              children: $e,
          })),
          (t[77] = F),
          (t[78] = Qe),
          (t[79] = I))
        : (I = t[79]);
    let et = u + 1,
        L;
    t[80] === et
        ? (L = t[81])
        : ((L = (0, s.jsxs)(`p`, {
              className: `text-sm font-semibold text-navy-900`,
              children: [et, ` / 12`],
          })),
          (t[80] = et),
          (t[81] = L));
    let R;
    t[82] === u
        ? (R = t[83])
        : ((R = () => _(u + 1)), (t[82] = u), (t[83] = R));
    let tt = u === 11,
        nt;
    t[84] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((nt = (0, s.jsx)(`i`, {
              className: `fa-solid fa-chevron-right`,
              'aria-hidden': `true`,
          })),
          (t[84] = nt))
        : (nt = t[84]);
    let z;
    t[85] !== R || t[86] !== tt
        ? ((z = (0, s.jsx)(`button`, {
              type: `button`,
              onClick: R,
              disabled: tt,
              'aria-label': `Bulan berikutnya`,
              className: `flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40`,
              children: nt,
          })),
          (t[85] = R),
          (t[86] = tt),
          (t[87] = z))
        : (z = t[87]);
    let B;
    t[88] !== I || t[89] !== L || t[90] !== z
        ? ((B = (0, s.jsxs)(`div`, {
              className: `mt-5 flex items-center justify-between gap-3`,
              children: [I, L, z],
          })),
          (t[88] = I),
          (t[89] = L),
          (t[90] = z),
          (t[91] = B))
        : (B = t[91]);
    let rt;
    t[92] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((rt = () => {
              De.current = null;
          }),
          (t[92] = rt))
        : (rt = t[92]);
    let it;
    t[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((it = (0, s.jsx)(`div`, {
              className: `grid grid-cols-7 gap-1 text-center text-xs font-medium text-slate-400 sm:gap-2`,
              children: ge.map(be),
          })),
          (t[93] = it))
        : (it = t[93]);
    let at, ot, V;
    t[94] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((at = { opacity: 0, y: 6 }),
          (ot = { opacity: 1, y: 0 }),
          (V = { duration: 0.22, ease: `easeOut` }),
          (t[94] = at),
          (t[95] = ot),
          (t[96] = V))
        : ((at = t[94]), (ot = t[95]), (V = t[96]));
    let H;
    if (
        t[97] !== Ae ||
        t[98] !== p ||
        t[99] !== y ||
        t[100] !== l ||
        t[101] !== a
    ) {
        let e;
        (t[103] !== p || t[104] !== y || t[105] !== l || t[106] !== a
            ? ((e = (e, t) => {
                  if (!e)
                      return (0, s.jsx)(
                          `span`,
                          { className: `h-12 sm:h-16` },
                          `blank-${t}`,
                      );
                  let n = e === a,
                      r = e === l,
                      i = p.has(e);
                  return (0, s.jsxs)(
                      `button`,
                      {
                          type: `button`,
                          onClick: () => y(e),
                          'aria-label': `Pilih tanggal ${ae(e)}`,
                          'aria-pressed': r,
                          className: `relative flex h-12 w-full cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition sm:h-16 ${r ? `bg-brand-600 text-white` : n ? `bg-brand-50 text-brand-700 ring-1 ring-brand-300` : `text-slate-600 hover:bg-slate-50 hover:text-navy-900`}`,
                          children: [
                              Number(e.slice(8, 10)),
                              i
                                  ? (0, s.jsx)(`span`, {
                                        className: `absolute bottom-1.5 h-1.5 w-1.5 rounded-full ${r ? `bg-white` : `bg-brand-600`}`,
                                    })
                                  : null,
                          ],
                      },
                      e,
                  );
              }),
              (t[103] = p),
              (t[104] = y),
              (t[105] = l),
              (t[106] = a),
              (t[107] = e))
            : (e = t[107]),
            (H = Ae.map(e)),
            (t[97] = Ae),
            (t[98] = p),
            (t[99] = y),
            (t[100] = l),
            (t[101] = a),
            (t[102] = H));
    } else H = t[102];
    let U;
    t[108] !== m || t[109] !== H
        ? ((U = (0, s.jsx)(
              o.div,
              {
                  initial: at,
                  animate: ot,
                  transition: V,
                  className: `mt-2 grid grid-cols-7 gap-1 sm:gap-2`,
                  children: H,
              },
              m,
          )),
          (t[108] = m),
          (t[109] = H),
          (t[110] = U))
        : (U = t[110]);
    let W;
    t[111] !== Le || t[112] !== U
        ? ((W = (0, s.jsxs)(`div`, {
              className: `mt-4 touch-pan-y`,
              onPointerDown: Fe,
              onPointerUp: Le,
              onPointerCancel: rt,
              children: [it, U],
          })),
          (t[111] = Le),
          (t[112] = U),
          (t[113] = W))
        : (W = t[113]);
    let st = he[u],
        G;
    t[114] !== st || t[115] !== i
        ? ((G = (0, s.jsxs)(`h3`, {
              className: `text-sm font-semibold text-navy-900`,
              children: [`Catatan `, st, ` `, i],
          })),
          (t[114] = st),
          (t[115] = i),
          (t[116] = G))
        : (G = t[116]);
    let K;
    t[117] === h.length
        ? (K = t[118])
        : ((K = (0, s.jsxs)(`p`, {
              className: `mt-1 text-xs text-slate-500`,
              children: [h.length, ` catatan ditandai.`],
          })),
          (t[117] = h.length),
          (t[118] = K));
    let q;
    t[119] !== u || t[120] !== h
        ? ((q =
              h.length === 0
                  ? (0, s.jsxs)(`div`, {
                        className: `mt-3 rounded-2xl border border-dashed border-slate-200 bg-slate-50/60 px-4 py-6 text-center`,
                        children: [
                            (0, s.jsx)(`i`, {
                                className: `fa-solid fa-calendar-plus text-xl text-slate-400`,
                                'aria-hidden': `true`,
                            }),
                            (0, s.jsx)(`p`, {
                                className: `mt-2 text-sm text-slate-600`,
                                children: `Belum ada catatan di bulan ini.`,
                            }),
                        ],
                    })
                  : (0, s.jsx)(`ul`, {
                        className: `mt-3 divide-y divide-slate-100`,
                        children: (0, s.jsx)(ue, {
                            initial: !1,
                            children: h.map((e) =>
                                (0, s.jsxs)(
                                    o.li,
                                    {
                                        layout: !0,
                                        initial: { opacity: 0, y: 8 },
                                        animate: { opacity: 1, y: 0 },
                                        exit: { opacity: 0, x: -12 },
                                        transition: {
                                            duration: 0.2,
                                            ease: `easeOut`,
                                        },
                                        className: `flex items-center justify-between gap-3 py-3`,
                                        children: [
                                            (0, s.jsxs)(`div`, {
                                                className: `flex min-w-0 items-center gap-3`,
                                                children: [
                                                    (0, s.jsxs)(`span`, {
                                                        className: `flex h-10 w-10 shrink-0 flex-col items-center justify-center rounded-xl bg-brand-50 text-brand-700`,
                                                        children: [
                                                            (0, s.jsx)(`span`, {
                                                                className: `text-sm leading-none font-semibold`,
                                                                children:
                                                                    Number(
                                                                        e.date.slice(
                                                                            8,
                                                                            10,
                                                                        ),
                                                                    ),
                                                            }),
                                                            (0, s.jsx)(`span`, {
                                                                className: `mt-0.5 text-[9px] leading-none uppercase`,
                                                                children: he[
                                                                    u
                                                                ]?.slice(0, 3),
                                                            }),
                                                        ],
                                                    }),
                                                    (0, s.jsxs)(`div`, {
                                                        className: `min-w-0`,
                                                        children: [
                                                            (0, s.jsx)(`p`, {
                                                                className: `truncate text-sm font-medium text-navy-900`,
                                                                children:
                                                                    e.title,
                                                            }),
                                                            (0, s.jsx)(`p`, {
                                                                className: `mt-0.5 text-xs text-slate-500`,
                                                                children: ae(
                                                                    e.date,
                                                                ),
                                                            }),
                                                        ],
                                                    }),
                                                ],
                                            }),
                                            (0, s.jsx)(`button`, {
                                                type: `button`,
                                                onClick: () => Ve(e),
                                                className: `flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600`,
                                                'aria-label': `Hapus ${e.title}`,
                                                title: `Hapus catatan`,
                                                children: (0, s.jsx)(r, {}),
                                            }),
                                        ],
                                    },
                                    e.id,
                                ),
                            ),
                        }),
                    })),
          (t[119] = u),
          (t[120] = h),
          (t[121] = q))
        : (q = t[121]);
    let J;
    t[122] !== G || t[123] !== K || t[124] !== q
        ? ((J = (0, s.jsxs)(`div`, {
              className: `mt-6 border-t border-slate-100 pt-5`,
              children: [G, K, q],
          })),
          (t[122] = G),
          (t[123] = K),
          (t[124] = q),
          (t[125] = J))
        : (J = t[125]);
    let Y;
    t[126] !== P || t[127] !== B || t[128] !== W || t[129] !== J
        ? ((Y = (0, s.jsxs)(o.section, {
              variants: oe,
              className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)] sm:p-6`,
              children: [P, B, W, J],
          })),
          (t[126] = P),
          (t[127] = B),
          (t[128] = W),
          (t[129] = J),
          (t[130] = Y))
        : (Y = t[130]);
    let X;
    t[131] !== k || t[132] !== Y
        ? ((X = (0, s.jsxs)(o.div, {
              variants: se,
              initial: `hidden`,
              animate: `visible`,
              className: `space-y-6`,
              children: [k, Y],
          })),
          (t[131] = k),
          (t[132] = Y),
          (t[133] = X))
        : (X = t[133]);
    let ct = d !== null,
        lt = d?.title,
        Z;
    t[134] === lt
        ? (Z = t[135])
        : ((Z = (0, s.jsxs)(s.Fragment, {
              children: [
                  `Catatan`,
                  ` `,
                  (0, s.jsxs)(`strong`, {
                      className: `font-semibold text-navy-900`,
                      children: [`“`, lt, `”`],
                  }),
                  ` `,
                  `akan dihapus dari kalender.`,
              ],
          })),
          (t[134] = lt),
          (t[135] = Z));
    let ut;
    t[136] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ut = () => Ee(null)), (t[136] = ut))
        : (ut = t[136]);
    let Q;
    t[137] !== Ue || t[138] !== ct || t[139] !== Z
        ? ((Q = (0, s.jsx)(ie, {
              open: ct,
              title: `Hapus catatan kalender?`,
              description: Z,
              confirmLabel: `Ya, hapus`,
              cancelLabel: `Batal`,
              onConfirm: Ue,
              onCancel: ut,
          })),
          (t[137] = Ue),
          (t[138] = ct),
          (t[139] = Z),
          (t[140] = Q))
        : (Q = t[140]);
    let $;
    return (
        t[141] !== x || t[142] !== X || t[143] !== Q
            ? (($ = (0, s.jsxs)(s.Fragment, {
                  children: [
                      We,
                      (0, s.jsxs)(ce, {
                          title: `Kalender`,
                          children: [x, X, Q],
                      }),
                  ],
              })),
              (t[141] = x),
              (t[142] = X),
              (t[143] = Q),
              (t[144] = $))
            : ($ = t[144]),
        $
    );
}
function be(e) {
    return (0, s.jsx)(`span`, { children: e }, e);
}
function xe(e) {
    return e.date;
}
export { c as default };
