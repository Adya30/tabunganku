import { f as e, g as t, h as n } from './theme-toggle-DiO32vsF.js';
var r = t(),
    i = n();
function a(t) {
    let n = (0, r.c)(39),
        a,
        o,
        s,
        c,
        l,
        u,
        d,
        f;
    n[0] === t
        ? ((a = n[1]),
          (o = n[2]),
          (s = n[3]),
          (c = n[4]),
          (l = n[5]),
          (u = n[6]),
          (d = n[7]),
          (f = n[8]))
        : (({
              id: l,
              label: u,
              error: o,
              hint: s,
              icon: c,
              trailing: f,
              className: a,
              ...d
          } = t),
          (n[0] = t),
          (n[1] = a),
          (n[2] = o),
          (n[3] = s),
          (n[4] = c),
          (n[5] = l),
          (n[6] = u),
          (n[7] = d),
          (n[8] = f));
    let p = o ? `${l}-error` : s ? `${l}-hint` : void 0,
        m;
    n[9] !== l || n[10] !== u
        ? ((m = (0, i.jsx)(`label`, {
              htmlFor: l,
              className: `block text-sm font-medium text-navy-900`,
              children: u,
          })),
          (n[9] = l),
          (n[10] = u),
          (n[11] = m))
        : (m = n[11]);
    let h;
    n[12] === c
        ? (h = n[13])
        : ((h = c
              ? (0, i.jsx)(`span`, {
                    className: `pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400`,
                    'aria-hidden': `true`,
                    children: c,
                })
              : null),
          (n[12] = c),
          (n[13] = h));
    let g = o ? !0 : void 0,
        _ = c ? `pl-10` : `pl-4`,
        v = f ? `pr-11` : `pr-4`,
        y = o
            ? `border-red-400 focus:border-red-500 focus:ring-red-100`
            : `border-slate-200 hover:border-slate-300 focus:border-brand-600 focus:ring-brand-100`,
        b;
    n[14] !== a || n[15] !== _ || n[16] !== v || n[17] !== y
        ? ((b = e(
              `h-11 w-full rounded-xl border bg-white text-base text-navy-900 transition duration-200 outline-none placeholder:text-slate-400 focus:ring-4 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500`,
              _,
              v,
              y,
              a,
          )),
          (n[14] = a),
          (n[15] = _),
          (n[16] = v),
          (n[17] = y),
          (n[18] = b))
        : (b = n[18]);
    let x;
    n[19] !== p || n[20] !== l || n[21] !== d || n[22] !== g || n[23] !== b
        ? ((x = (0, i.jsx)(`input`, {
              id: l,
              'aria-invalid': g,
              'aria-describedby': p,
              className: b,
              ...d,
          })),
          (n[19] = p),
          (n[20] = l),
          (n[21] = d),
          (n[22] = g),
          (n[23] = b),
          (n[24] = x))
        : (x = n[24]);
    let S;
    n[25] === f
        ? (S = n[26])
        : ((S = f
              ? (0, i.jsx)(`span`, {
                    className: `absolute inset-y-0 right-0 flex items-center pr-1`,
                    children: f,
                })
              : null),
          (n[25] = f),
          (n[26] = S));
    let C;
    n[27] !== h || n[28] !== x || n[29] !== S
        ? ((C = (0, i.jsxs)(`div`, {
              className: `relative`,
              children: [h, x, S],
          })),
          (n[27] = h),
          (n[28] = x),
          (n[29] = S),
          (n[30] = C))
        : (C = n[30]);
    let w;
    n[31] !== o || n[32] !== s || n[33] !== l
        ? ((w = o
              ? (0, i.jsx)(`p`, {
                    id: `${l}-error`,
                    className: `text-xs text-red-600`,
                    role: `alert`,
                    children: o,
                })
              : s
                ? (0, i.jsx)(`p`, {
                      id: `${l}-hint`,
                      className: `text-xs text-slate-500`,
                      children: s,
                  })
                : null),
          (n[31] = o),
          (n[32] = s),
          (n[33] = l),
          (n[34] = w))
        : (w = n[34]);
    let T;
    return (
        n[35] !== m || n[36] !== C || n[37] !== w
            ? ((T = (0, i.jsxs)(`div`, {
                  className: `space-y-1`,
                  children: [m, C, w],
              })),
              (n[35] = m),
              (n[36] = C),
              (n[37] = w),
              (n[38] = T))
            : (T = n[38]),
        T
    );
}
export { a as t };
