import {
    a as e,
    g as t,
    h as n,
    i as r,
    l as i,
    m as a,
    n as o,
    p as s,
    s as c,
} from './icons-corhGKMR.js';
import { a as l, l as u, n as d, r as f, t as p } from './app-B9ayZU2v.js';
import { t as m } from './auth-layout-DBaNbBaD.js';
import { t as h } from './form-input-DrFAlr7x.js';
import { r as g } from './routes-TJbTIpgK.js';
var _ = u(l(), 1),
    v = t(),
    y = (e, t) => ({ url: y.url(e, t), method: `get` });
((y.definition = { methods: [`get`, `head`], url: `/reset-password/{token}` }),
    (y.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { token: e }),
            Array.isArray(e) && (e = { token: e[0] }),
            (e = a(e)));
        let r = { token: e.token };
        return (
            y.definition.url
                .replace(`{token}`, r.token.toString())
                .replace(/\/+$/, ``) + n(t)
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
    (x.url = (e) => x.definition.url + n(e)),
    (x.post = (e) => ({ url: x.url(e), method: `post` })));
var S = (e) => ({ action: x.url(e), method: `post` });
((S.post = (e) => ({ action: x.url(e), method: `post` })), (x.form = S));
var C = s();
function w(t) {
    let n = (0, v.c)(50),
        { token: a, email: s } = t,
        l;
    n[0] !== s || n[1] !== a
        ? ((l = {
              token: a,
              email: s,
              password: ``,
              password_confirmation: ``,
          }),
          (n[0] = s),
          (n[1] = a),
          (n[2] = l))
        : (l = n[2]);
    let { data: u, setData: y, post: b, processing: S, errors: w } = f(l),
        [E, D] = (0, _.useState)(!1),
        O;
    n[3] === b
        ? (O = n[4])
        : ((O = function (e) {
              (e.preventDefault(), b(x.url()));
          }),
          (n[3] = b),
          (n[4] = O));
    let k = O,
        A;
    n[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, C.jsx)(p, { title: `Reset Password` })), (n[5] = A))
        : (A = n[5]);
    let j;
    n[6] === y
        ? (j = n[7])
        : ((j = (e) => y(`email`, e.target.value)), (n[6] = y), (n[7] = j));
    let M;
    n[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((M = (0, C.jsx)(i, { className: `h-5 w-5` })), (n[8] = M))
        : (M = n[8]);
    let N;
    n[9] !== u.email || n[10] !== w.email || n[11] !== j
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
          (n[9] = u.email),
          (n[10] = w.email),
          (n[11] = j),
          (n[12] = N))
        : (N = n[12]);
    let P = E ? `text` : `password`,
        F;
    n[13] === y
        ? (F = n[14])
        : ((F = (e) => y(`password`, e.target.value)),
          (n[13] = y),
          (n[14] = F));
    let I;
    n[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = (0, C.jsx)(c, { className: `h-5 w-5` })), (n[15] = I))
        : (I = n[15]);
    let L;
    n[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = () => D(T)), (n[16] = L))
        : (L = n[16]);
    let R = E ? `Sembunyikan password` : `Tampilkan password`,
        z;
    n[17] === E
        ? (z = n[18])
        : ((z = E
              ? (0, C.jsx)(e, { className: `h-5 w-5` })
              : (0, C.jsx)(r, { className: `h-5 w-5` })),
          (n[17] = E),
          (n[18] = z));
    let B;
    n[19] !== R || n[20] !== z
        ? ((B = (0, C.jsx)(`button`, {
              type: `button`,
              onClick: L,
              className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition hover:bg-slate-100 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
              'aria-label': R,
              children: z,
          })),
          (n[19] = R),
          (n[20] = z),
          (n[21] = B))
        : (B = n[21]);
    let V;
    n[22] !== u.password ||
    n[23] !== w.password ||
    n[24] !== B ||
    n[25] !== P ||
    n[26] !== F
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
          (n[22] = u.password),
          (n[23] = w.password),
          (n[24] = B),
          (n[25] = P),
          (n[26] = F),
          (n[27] = V))
        : (V = n[27]);
    let H = E ? `text` : `password`,
        U;
    n[28] === y
        ? (U = n[29])
        : ((U = (e) => y(`password_confirmation`, e.target.value)),
          (n[28] = y),
          (n[29] = U));
    let W;
    n[30] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((W = (0, C.jsx)(c, { className: `h-5 w-5` })), (n[30] = W))
        : (W = n[30]);
    let G;
    n[31] !== u.password_confirmation || n[32] !== H || n[33] !== U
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
          (n[31] = u.password_confirmation),
          (n[32] = H),
          (n[33] = U),
          (n[34] = G))
        : (G = n[34]);
    let K;
    n[35] === S
        ? (K = n[36])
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
          (n[35] = S),
          (n[36] = K));
    let q;
    n[37] !== S || n[38] !== K
        ? ((q = (0, C.jsx)(`button`, {
              type: `submit`,
              disabled: S,
              className: `flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-600 px-4 text-sm font-semibold text-white shadow-sm shadow-brand-600/25 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60`,
              children: K,
          })),
          (n[37] = S),
          (n[38] = K),
          (n[39] = q))
        : (q = n[39]);
    let J;
    n[40] !== k || n[41] !== V || n[42] !== G || n[43] !== q || n[44] !== N
        ? ((J = (0, C.jsxs)(`form`, {
              onSubmit: k,
              className: `space-y-4`,
              noValidate: !0,
              children: [N, V, G, q],
          })),
          (n[40] = k),
          (n[41] = V),
          (n[42] = G),
          (n[43] = q),
          (n[44] = N),
          (n[45] = J))
        : (J = n[45]);
    let Y;
    n[46] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Y = g.url()), (n[46] = Y))
        : (Y = n[46]);
    let X;
    n[47] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((X = (0, C.jsx)(`div`, {
              className: `mt-5 text-center`,
              children: (0, C.jsxs)(d, {
                  href: Y,
                  className: `inline-flex items-center gap-2 text-sm font-medium text-brand-700 underline-offset-4 transition hover:text-brand-800 hover:underline`,
                  children: [
                      (0, C.jsx)(o, { className: `h-4 w-4` }),
                      `Kembali ke halaman masuk`,
                  ],
              }),
          })),
          (n[47] = X))
        : (X = n[47]);
    let Z;
    return (
        n[48] === J
            ? (Z = n[49])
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
              (n[48] = J),
              (n[49] = Z)),
        Z
    );
}
function T(e) {
    return !e;
}
export { w as default };
