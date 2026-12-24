import { g as e, h as t, n } from './theme-toggle-DiO32vsF.js';
import { a as r, i, l as a, s as o, t as s } from './app-BFN4gIYf.js';
import {
    C as c,
    S as l,
    i as u,
    r as d,
    t as f,
    w as p,
} from './app-layout-dO5LGf45.js';
var m = e(),
    h = a(r(), 1),
    g = t();
function _(e) {
    let t = (0, m.c)(21),
        { features: r, users: a } = e,
        { flash: _ } = i().props,
        y;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((y = {}), (t[0] = y))
        : (y = t[0]);
    let [b, x] = (0, h.useState)(y),
        S;
    t[1] === b
        ? (S = t[2])
        : ((S = function (e) {
              let t = b[e];
              t &&
                  o.post(
                      c.url(e),
                      { user_id: t },
                      {
                          preserveScroll: !0,
                          onSuccess: () => x((t) => ({ ...t, [e]: `` })),
                      },
                  );
          }),
          (t[1] = b),
          (t[2] = S));
    let C = S,
        w;
    t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((w = function (e, t) {
              o.delete(l.url({ feature: e, user: t }), { preserveScroll: !0 });
          }),
          (t[3] = w))
        : (w = t[3]);
    let T = w,
        E;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((E = (0, g.jsx)(s, { title: `Akses Fitur` })), (t[4] = E))
        : (E = t[4]);
    let D;
    t[5] === _
        ? (D = t[6])
        : ((D = _?.status
              ? (0, g.jsxs)(`div`, {
                    className: `flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800`,
                    role: `status`,
                    children: [
                        (0, g.jsx)(n, { className: `mt-0.5 h-5 w-5 shrink-0` }),
                        (0, g.jsx)(`p`, { children: _.status }),
                    ],
                })
              : null),
          (t[5] = _),
          (t[6] = D));
    let O;
    if (t[7] !== C || t[8] !== r || t[9] !== b || t[10] !== a) {
        let e;
        (t[12] !== C || t[13] !== b || t[14] !== a
            ? ((e = (e) =>
                  (0, g.jsxs)(
                      p.div,
                      {
                          variants: u,
                          className: `rounded-2xl border border-brand-100 bg-white p-5 shadow-[0_14px_40px_-30px_rgba(21,91,196,0.4)]`,
                          children: [
                              (0, g.jsxs)(`div`, {
                                  className: `flex flex-wrap items-center justify-between gap-3`,
                                  children: [
                                      (0, g.jsxs)(`div`, {
                                          children: [
                                              (0, g.jsx)(`h2`, {
                                                  className: `text-base font-semibold text-navy-900`,
                                                  children: e.label,
                                              }),
                                              (0, g.jsx)(`p`, {
                                                  className: `text-xs text-slate-500`,
                                                  children: e.slug,
                                              }),
                                          ],
                                      }),
                                      (0, g.jsxs)(`div`, {
                                          className: `flex items-center gap-2`,
                                          children: [
                                              (0, g.jsxs)(`span`, {
                                                  className: `relative block`,
                                                  children: [
                                                      (0, g.jsxs)(`select`, {
                                                          value:
                                                              b[e.slug] ?? ``,
                                                          onChange: (t) =>
                                                              x((n) => ({
                                                                  ...n,
                                                                  [e.slug]:
                                                                      t.target
                                                                          .value,
                                                              })),
                                                          className: `h-11 cursor-pointer appearance-none rounded-xl border border-brand-200 bg-white pr-10 pl-4 text-sm font-medium text-navy-900 shadow-sm transition hover:border-brand-300 focus:border-brand-400 focus:ring-2 focus:ring-brand-100 focus:outline-none`,
                                                          children: [
                                                              (0, g.jsx)(
                                                                  `option`,
                                                                  {
                                                                      value: ``,
                                                                      children: `Pilih user...`,
                                                                  },
                                                              ),
                                                              a.map(v),
                                                          ],
                                                      }),
                                                      (0, g.jsx)(`i`, {
                                                          className: `fa-solid fa-chevron-down pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-xs text-brand-600 transition`,
                                                          'aria-hidden': `true`,
                                                      }),
                                                  ],
                                              }),
                                              (0, g.jsxs)(`button`, {
                                                  type: `button`,
                                                  onClick: () => C(e.slug),
                                                  className: `flex h-11 cursor-pointer items-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:-translate-y-0.5 hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                                  children: [
                                                      (0, g.jsx)(`i`, {
                                                          className: `fa-solid fa-plus`,
                                                          'aria-hidden': `true`,
                                                      }),
                                                      `Tambah akses`,
                                                  ],
                                              }),
                                          ],
                                      }),
                                  ],
                              }),
                              (0, g.jsx)(`div`, {
                                  className: `mt-4 space-y-2`,
                                  children:
                                      e.users.length === 0
                                          ? (0, g.jsx)(`p`, {
                                                className: `text-sm text-slate-500`,
                                                children: `Belum ada user dengan akses.`,
                                            })
                                          : e.users.map((t) =>
                                                (0, g.jsxs)(
                                                    `div`,
                                                    {
                                                        className: `flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2`,
                                                        children: [
                                                            (0, g.jsxs)(`div`, {
                                                                children: [
                                                                    (0, g.jsx)(
                                                                        `p`,
                                                                        {
                                                                            className: `text-sm font-medium text-navy-900`,
                                                                            children:
                                                                                t.name,
                                                                        },
                                                                    ),
                                                                    (0, g.jsx)(
                                                                        `p`,
                                                                        {
                                                                            className: `text-xs text-slate-500`,
                                                                            children:
                                                                                t.email,
                                                                        },
                                                                    ),
                                                                ],
                                                            }),
                                                            (0, g.jsx)(
                                                                `button`,
                                                                {
                                                                    type: `button`,
                                                                    onClick:
                                                                        () =>
                                                                            T(
                                                                                e.slug,
                                                                                t.id,
                                                                            ),
                                                                    className: `rounded-lg border border-red-200 px-3 py-1.5 text-xs text-red-600 hover:bg-red-50`,
                                                                    children: `Hapus`,
                                                                },
                                                            ),
                                                        ],
                                                    },
                                                    t.id,
                                                ),
                                            ),
                              }),
                          ],
                      },
                      e.slug,
                  )),
              (t[12] = C),
              (t[13] = b),
              (t[14] = a),
              (t[15] = e))
            : (e = t[15]),
            (O = r.map(e)),
            (t[7] = C),
            (t[8] = r),
            (t[9] = b),
            (t[10] = a),
            (t[11] = O));
    } else O = t[11];
    let k;
    t[16] === O
        ? (k = t[17])
        : ((k = (0, g.jsx)(p.section, {
              variants: d,
              initial: `hidden`,
              animate: `visible`,
              className: `space-y-4`,
              children: O,
          })),
          (t[16] = O),
          (t[17] = k));
    let A;
    return (
        t[18] !== D || t[19] !== k
            ? ((A = (0, g.jsxs)(g.Fragment, {
                  children: [
                      E,
                      (0, g.jsxs)(f, {
                          title: `Akses Fitur`,
                          children: [D, k],
                      }),
                  ],
              })),
              (t[18] = D),
              (t[19] = k),
              (t[20] = A))
            : (A = t[20]),
        A
    );
}
function v(e) {
    return (0, g.jsxs)(
        `option`,
        { value: e.id, children: [e.name, ` (`, e.email, `)`] },
        e.id,
    );
}
export { _ as default };
