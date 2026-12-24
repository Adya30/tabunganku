import {
    a as e,
    c as t,
    g as n,
    h as r,
    m as i,
    o as a,
    p as o,
    r as s,
    u as c,
} from './theme-toggle-DiO32vsF.js';
import { a as l, l as u, n as d, r as f, t as p } from './app-BFN4gIYf.js';
import { t as m } from './auth-layout-CqppGCX8.js';
import { t as h } from './form-input-B92mXOGz.js';
import { r as g } from './routes-DFz1Lnoc.js';
var _ = u(l(), 1),
    v = n(),
    y = (e, t) => ({ url: y.url(e, t), method: `get` });
((y.definition = { methods: [`get`, `head`], url: `/reset-password/{token}` }),
    (y.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { token: e }),
            Array.isArray(e) && (e = { token: e[0] }),
            (e = o(e)));
        let n = { token: e.token };
        return (
            y.definition.url
                .replace(`{token}`, n.token.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (y.get = (e, t) => ({ url: y.url(e, t), method: `get` })),
    (y.head = (e, t) => ({ url: y.url(e, t), method: `head` })));
var b = (e, t) => ({ action: y.url(e, t), method: `get` });
((b.get = (e, t) => ({ action: y.url(e, t), method: `get` })),
    (b.head = (e, t) => ({
        action: y.url(e, {
            [t?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(t?.query ?? t?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (y.form = b));
var x = (e) => ({ url: x.url(e), method: `post` });
((x.definition = { methods: [`post`], url: `/reset-password` }),
    (x.url = (e) => x.definition.url + i(e)),
    (x.post = (e) => ({ url: x.url(e), method: `post` })));
var S = (e) => ({ action: x.url(e), method: `post` });
((S.post = (e) => ({ action: x.url(e), method: `post` })), (x.form = S));
var C = r();
function w(n) {
    let r = (0, v.c)(50),
        { token: i, email: o } = n,
        l;
    r[0] !== o || r[1] !== i
        ? ((l = {
              token: i,
              email: o,
              password: ``,
              password_confirmation: ``,
          }),
          (r[0] = o),
          (r[1] = i),
          (r[2] = l))
        : (l = r[2]);
    let { data: u, setData: y, post: b, processing: S, errors: w } = f(l),
        [E, D] = (0, _.useState)(!1),
        O;
    r[3] === b
        ? (O = r[4])
        : ((O = function (e) {
              (e.preventDefault(), b(x.url()));
          }),
          (r[3] = b),
          (r[4] = O));
    let k = O,
        A;
    r[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, C.jsx)(p, { title: `Reset Password` })), (r[5] = A))
        : (A = r[5]);
    let j;
    r[6] === y
        ? (j = r[7])
        : ((j = (e) => y(`email`, e.target.value)), (r[6] = y), (r[7] = j));
    let M;
    r[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, C.jsx)(c, { className: `h-5 w-5` })), (r[8] = M))
        : (M = r[8]);
    let N;
    r[9] !== u.email || r[10] !== w.email || r[11] !== j
        ? ((N = (0, C.jsx)(h, {
              id: `email`,
              name: `email`,
              type: `email`,
              label: `Email`,
              placeholder: `nama@email.com`,
              autoComplete: `email`,
              required: !0,
              value: u.email,
              onChange: j,
              error: w.email,
              icon: M,
          })),
          (r[9] = u.email),
          (r[10] = w.email),
          (r[11] = j),
          (r[12] = N))
        : (N = r[12]);
    let P = E ? `text` : `password`,
        F;
    r[13] === y
        ? (F = r[14])
        : ((F = (e) => y(`password`, e.target.value)),
          (r[13] = y),
          (r[14] = F));
    let I;
    r[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, C.jsx)(t, { className: `h-5 w-5` })), (r[15] = I))
        : (I = r[15]);
    let L;
    r[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = () => D(T)), (r[16] = L))
        : (L = r[16]);
    let R = E ? `Sembunyikan password` : `Tampilkan password`,
        z;
    r[17] === E
        ? (z = r[18])
        : ((z = E
              ? (0, C.jsx)(a, { className: `h-5 w-5` })
              : (0, C.jsx)(e, { className: `h-5 w-5` })),
          (r[17] = E),
          (r[18] = z));
    let B;
    r[19] !== R || r[20] !== z
        ? ((B = (0, C.jsx)(`button`, {
              type: `button`,
              onClick: L,
              className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
              'aria-label': R,
              children: z,
          })),
          (r[19] = R),
          (r[20] = z),
          (r[21] = B))
        : (B = r[21]);
    let V;
    r[22] !== u.password ||
    r[23] !== w.password ||
    r[24] !== B ||
    r[25] !== P ||
    r[26] !== F
        ? ((V = (0, C.jsx)(h, {
              id: `password`,
              name: `password`,
              type: P,
              label: `Password baru`,
              placeholder: `Minimal 8 karakter`,
              autoComplete: `new-password`,
              autoFocus: !0,
              required: !0,
              value: u.password,
              onChange: F,
              error: w.password,
              icon: I,
              trailing: B,
          })),
          (r[22] = u.password),
          (r[23] = w.password),
          (r[24] = B),
          (r[25] = P),
          (r[26] = F),
          (r[27] = V))
        : (V = r[27]);
    let H = E ? `text` : `password`,
        U;
    r[28] === y
        ? (U = r[29])
        : ((U = (e) => y(`password_confirmation`, e.target.value)),
          (r[28] = y),
          (r[29] = U));
    let W;
    r[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, C.jsx)(t, { className: `h-5 w-5` })), (r[30] = W))
        : (W = r[30]);
    let G;
    r[31] !== u.password_confirmation || r[32] !== H || r[33] !== U
        ? ((G = (0, C.jsx)(h, {
              id: `password_confirmation`,
              name: `password_confirmation`,
              type: H,
              label: `Konfirmasi password baru`,
              placeholder: `Ulangi password baru`,
              autoComplete: `new-password`,
              required: !0,
              value: u.password_confirmation,
              onChange: U,
              icon: W,
          })),
          (r[31] = u.password_confirmation),
          (r[32] = H),
          (r[33] = U),
          (r[34] = G))
        : (G = r[34]);
    let K;
    r[35] === S
        ? (K = r[36])
        : ((K = S
              ? (0, C.jsxs)(C.Fragment, {
                    children: [
                        (0, C.jsx)(`i`, {
                            className: `fa-solid fa-spinner fa-spin`,
                            'aria-hidden': `true`,
                        }),
                        `Menyimpan password...`,
                    ],
                })
              : `Simpan password baru`),
          (r[35] = S),
          (r[36] = K));
    let q;
    r[37] !== S || r[38] !== K
        ? ((q = (0, C.jsx)(`button`, {
              type: `submit`,
              disabled: S,
              className: `flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60`,
              children: K,
          })),
          (r[37] = S),
          (r[38] = K),
          (r[39] = q))
        : (q = r[39]);
    let J;
    r[40] !== k || r[41] !== V || r[42] !== G || r[43] !== q || r[44] !== N
        ? ((J = (0, C.jsxs)(`form`, {
              onSubmit: k,
              className: `space-y-4`,
              noValidate: !0,
              children: [N, V, G, q],
          })),
          (r[40] = k),
          (r[41] = V),
          (r[42] = G),
          (r[43] = q),
          (r[44] = N),
          (r[45] = J))
        : (J = r[45]);
    let Y;
    r[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = g.url()), (r[46] = Y))
        : (Y = r[46]);
    let X;
    r[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, C.jsx)(`div`, {
              className: `mt-5 text-center`,
              children: (0, C.jsxs)(d, {
                  href: Y,
                  className: `inline-flex items-center gap-2 text-sm font-medium text-brand-700 underline-offset-4 transition hover:text-brand-800 hover:underline`,
                  children: [
                      (0, C.jsx)(s, { className: `h-4 w-4` }),
                      `Kembali ke halaman masuk`,
                  ],
              }),
          })),
          (r[47] = X))
        : (X = r[47]);
    let Z;
    return (
        r[48] === J
            ? (Z = r[49])
            : ((Z = (0, C.jsxs)(C.Fragment, {
                  children: [
                      A,
                      (0, C.jsxs)(m, {
                          title: `Buat password baru`,
                          subtitle: `Masukkan password baru untuk akun Anda. Gunakan minimal 8 karakter.`,
                          children: [J, X],
                      }),
                  ],
              })),
              (r[48] = J),
              (r[49] = Z)),
        Z
    );
}
function T(e) {
    return !e;
}
export { w as default };
