import { g as e, h as t, t as n } from './theme-toggle-DiO32vsF.js';
var r = e(),
    i = t();
function a(e) {
    let t = (0, r.c)(16),
        { title: a, subtitle: o, children: s } = e,
        c;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (0, i.jsx)(`div`, {
              className: `pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-white/10 blur-2xl`,
              'aria-hidden': `true`,
          })),
          (t[0] = c))
        : (c = t[0]);
    let l;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((l = (0, i.jsx)(`div`, {
              className: `animate-auth-fade-up relative z-10 flex items-center gap-3`,
              children: (0, i.jsx)(`div`, {
                  className: `keep-white rounded-xl bg-white p-2 shadow-md shadow-brand-900/20`,
                  children: (0, i.jsx)(`img`, {
                      src: `/logo.webp`,
                      alt: `Tabunganku Invest`,
                      className: `h-12 w-auto xl:h-14`,
                      width: 320,
                      height: 160,
                  }),
              }),
          })),
          (t[1] = l))
        : (l = t[1]);
    let u;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((u = (0, i.jsxs)(`div`, {
              className: `animate-auth-fade-up-delayed relative z-10 max-w-md`,
              children: [
                  (0, i.jsx)(`p`, {
                      className: `text-xs font-semibold tracking-[0.2em] text-brand-100 uppercase`,
                      children: `Tabunganku Invest`,
                  }),
                  (0, i.jsx)(`h1`, {
                      className: `mt-3 text-3xl leading-tight font-semibold xl:text-4xl`,
                      children: `Tabungan tumbuh, akses tetap aman.`,
                  }),
                  (0, i.jsx)(`p`, {
                      className: `mt-3 text-[15px] leading-relaxed text-brand-100/90`,
                      children: `Ayo catat pemasukan dan pengeluaran untuk investasi lebih awal`,
                  }),
              ],
          })),
          (t[2] = u))
        : (u = t[2]);
    let d;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((d = (0, i.jsxs)(`aside`, {
              className: `relative hidden h-full flex-col justify-between overflow-hidden bg-gradient-to-br from-brand-700 to-brand-600 p-10 text-white lg:flex xl:p-14`,
              children: [
                  c,
                  l,
                  u,
                  (0, i.jsxs)(`p`, {
                      className: `relative z-10 text-xs text-brand-100/70`,
                      children: [
                          `© `,
                          new Date().getFullYear(),
                          ` Tabunganku Invest`,
                      ],
                  }),
              ],
          })),
          (t[3] = d))
        : (d = t[3]);
    let f;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((f = (0, i.jsx)(`div`, {
              className: `absolute top-4 right-4 z-20`,
              children: (0, i.jsx)(n, {}),
          })),
          (t[4] = f))
        : (f = t[4]);
    let p;
    t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((p = (0, i.jsx)(`div`, {
              className: `mb-4 flex justify-center lg:hidden`,
              children: (0, i.jsx)(`img`, {
                  src: `/logo.webp`,
                  alt: `Tabunganku Invest`,
                  className: `brand-logo h-10 w-auto`,
                  width: 320,
                  height: 160,
              }),
          })),
          (t[5] = p))
        : (p = t[5]);
    let m;
    t[6] === a
        ? (m = t[7])
        : ((m = (0, i.jsx)(`h1`, {
              className: `text-2xl font-semibold tracking-tight text-navy-900`,
              children: a,
          })),
          (t[6] = a),
          (t[7] = m));
    let h;
    t[8] === o
        ? (h = t[9])
        : ((h = (0, i.jsx)(`p`, {
              className: `mt-1.5 text-sm leading-relaxed text-slate-600`,
              children: o,
          })),
          (t[8] = o),
          (t[9] = h));
    let g;
    t[10] !== m || t[11] !== h
        ? ((g = (0, i.jsxs)(`header`, { className: `mb-6`, children: [m, h] })),
          (t[10] = m),
          (t[11] = h),
          (t[12] = g))
        : (g = t[12]);
    let _;
    return (
        t[13] !== s || t[14] !== g
            ? ((_ = (0, i.jsxs)(`div`, {
                  className: `h-dvh max-h-dvh overflow-hidden bg-white lg:grid lg:grid-cols-[1fr_1fr]`,
                  children: [
                      d,
                      (0, i.jsxs)(`main`, {
                          className: `relative flex h-full items-center justify-center overflow-hidden bg-[#f7faff] px-4 py-4 sm:px-6 lg:px-10`,
                          children: [
                              f,
                              (0, i.jsxs)(`div`, {
                                  className: `animate-auth-fade-up-delayed w-full max-w-[400px]`,
                                  children: [p, g, s],
                              }),
                          ],
                      }),
                  ],
              })),
              (t[13] = s),
              (t[14] = g),
              (t[15] = _))
            : (_ = t[15]),
        _
    );
}
export { a as t };
