import { a as e, c as t, l as n } from './app-B9ayZU2v.js';
var r = t((t) => {
        var n =
            e().__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
        t.c = function (e) {
            return n.H.useMemoCache(e);
        };
    }),
    i = t((e, t) => {
        t.exports = r();
    }),
    a = () => ({}),
    o = (e) => (e === !0 ? `1` : e === !1 ? `0` : e.toString()),
    s = (e, t, n) => {
        Object.entries(e).forEach(([e, r]) => {
            if (r === void 0) return;
            let i = `${t}[${e}]`;
            Array.isArray(r)
                ? r.forEach((e) => n.append(`${i}[]`, o(e)))
                : typeof r == `object` && r
                  ? s(r, i, n)
                  : [`string`, `number`, `boolean`].includes(typeof r) &&
                    n.set(i, o(r));
        });
    },
    c = (e, t) => {
        let n = new Set();
        (e.forEach((e, r) => {
            (r === t || r.startsWith(`${t}[`)) && n.add(r);
        }),
            n.forEach((t) => e.delete(t)));
    },
    l = (e) => {
        if (!e || (!e.query && !e.mergeQuery)) return ``;
        let t = e.query ?? e.mergeQuery,
            n = e.mergeQuery !== void 0,
            r = new URLSearchParams(
                n && typeof window < `u` ? window.location.search : ``,
            );
        for (let e in t) {
            let i = t[e];
            (n && c(r, e),
                i != null &&
                    (Array.isArray(i)
                        ? i.forEach((t) => {
                              r.append(`${e}[]`, t.toString());
                          })
                        : typeof i == `object`
                          ? s(i, e, r)
                          : r.set(e, o(i))));
        }
        let i = r.toString();
        return i.length > 0 ? `?${i}` : ``;
    },
    u = (e) => {
        let t = { ...(e ?? {}) },
            n = a();
        for (let e in n) t[e] === void 0 && n[e] !== void 0 && (t[e] = n[e]);
        return t;
    },
    d = i(),
    f = n(e(), 1),
    p = `tabunganku:theme`;
function ee() {
    return typeof document > `u`
        ? `light`
        : document.documentElement.classList.contains(`dark`)
          ? `dark`
          : `light`;
}
function m(e) {
    (document.documentElement.classList.toggle(`dark`, e === `dark`),
        (document.documentElement.style.colorScheme = e));
    try {
        localStorage.setItem(p, e);
    } catch {
        return;
    }
}
function h() {
    let e = (0, d.c)(6),
        [t, n] = (0, f.useState)(ee),
        r,
        i;
    (e[0] === t
        ? ((r = e[1]), (i = e[2]))
        : ((r = () => {
              m(t);
          }),
          (i = [t]),
          (e[0] = t),
          (e[1] = r),
          (e[2] = i)),
        (0, f.useEffect)(r, i));
    let a;
    e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = () => {
              n(te);
          }),
          (e[3] = a))
        : (a = e[3]);
    let o = a,
        s;
    return (
        e[4] === t
            ? (s = e[5])
            : ((s = { theme: t, toggleTheme: o }), (e[4] = t), (e[5] = s)),
        s
    );
}
function te(e) {
    return e === `dark` ? `light` : `dark`;
}
var ne = t((e) => {
        var t = Symbol.for(`react.transitional.element`),
            n = Symbol.for(`react.fragment`);
        function r(e, n, r) {
            var i = null;
            if (
                (r !== void 0 && (i = `` + r),
                n.key !== void 0 && (i = `` + n.key),
                `key` in n)
            )
                for (var a in ((r = {}), n)) a !== `key` && (r[a] = n[a]);
            else r = n;
            return (
                (n = r.ref),
                {
                    $$typeof: t,
                    type: e,
                    key: i,
                    ref: n === void 0 ? null : n,
                    props: r,
                }
            );
        }
        ((e.Fragment = n), (e.jsx = r), (e.jsxs = r));
    }),
    g = t((e, t) => {
        t.exports = ne();
    }),
    _ = g();
function v(e) {
    let t = (0, d.c)(7),
        { className: n } = e,
        { theme: r, toggleTheme: i } = h(),
        a = r === `dark` ? `Aktifkan tema terang` : `Aktifkan tema gelap`,
        o = `icon-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${n ?? ``}`,
        s = `fa-solid ${r === `dark` ? `fa-sun` : `fa-moon`}`,
        c;
    t[0] === s
        ? (c = t[1])
        : ((c = (0, _.jsx)(`i`, { className: s, 'aria-hidden': `true` })),
          (t[0] = s),
          (t[1] = c));
    let l;
    return (
        t[2] !== a || t[3] !== o || t[4] !== c || t[5] !== i
            ? ((l = (0, _.jsx)(`button`, {
                  type: `button`,
                  onClick: i,
                  title: a,
                  'aria-label': a,
                  className: o,
                  children: c,
              })),
              (t[2] = a),
              (t[3] = o),
              (t[4] = c),
              (t[5] = i),
              (t[6] = l))
            : (l = t[6]),
        l
    );
}
function y(e) {
    var t,
        n,
        r = ``;
    if (typeof e == `string` || typeof e == `number`) r += e;
    else if (typeof e == `object`) {
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++)
                e[t] && (n = y(e[t])) && (r && (r += ` `), (r += n));
        } else for (n in e) e[n] && (r && (r += ` `), (r += n));
    }
    return r;
}
function b() {
    for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
        (e = arguments[n]) && (t = y(e)) && (r && (r += ` `), (r += t));
    return r;
}
var x = (e, t) => {
        let n = Array(e.length + t.length);
        for (let t = 0; t < e.length; t++) n[t] = e[t];
        for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
        return n;
    },
    S = (e, t) => ({ classGroupId: e, validator: t }),
    re = (e = new Map(), t = null, n) => ({
        nextPart: e,
        validators: t,
        classGroupId: n,
    }),
    C = `-`,
    w = [],
    ie = `arbitrary..`,
    T = (e) => {
        let t = O(e),
            { conflictingClassGroups: n, conflictingClassGroupModifiers: r } =
                e;
        return {
            getClassGroupId: (e) => {
                if (e.startsWith(`[`) && e.endsWith(`]`)) return D(e);
                let n = e.split(C);
                return E(n, +(n[0] === `` && n.length > 1), t);
            },
            getConflictingClassGroupIds: (e, t) => {
                if (t) {
                    let t = r[e],
                        i = n[e];
                    return t ? (i ? x(i, t) : t) : i || w;
                }
                return n[e] || w;
            },
        };
    },
    E = (e, t, n) => {
        if (e.length - t === 0) return n.classGroupId;
        let r = e[t],
            i = n.nextPart.get(r);
        if (i) {
            let n = E(e, t + 1, i);
            if (n) return n;
        }
        let a = n.validators;
        if (a === null) return;
        let o = t === 0 ? e.join(C) : e.slice(t).join(C),
            s = a.length;
        for (let e = 0; e < s; e++) {
            let t = a[e];
            if (t.validator(o)) return t.classGroupId;
        }
    },
    D = (e) =>
        e.slice(1, -1).indexOf(`:`) === -1
            ? void 0
            : (() => {
                  let t = e.slice(1, -1),
                      n = t.indexOf(`:`),
                      r = t.slice(0, n);
                  return r ? ie + r : void 0;
              })(),
    O = (e) => {
        let { theme: t, classGroups: n } = e;
        return ae(n, t);
    },
    ae = (e, t) => {
        let n = re();
        for (let r in e) {
            let i = e[r];
            k(i, n, r, t);
        }
        return n;
    },
    k = (e, t, n, r) => {
        let i = e.length;
        for (let a = 0; a < i; a++) {
            let i = e[a];
            A(i, t, n, r);
        }
    },
    A = (e, t, n, r) => {
        typeof e == `string`
            ? oe(e, t, n)
            : typeof e == `function`
              ? se(e, t, n, r)
              : ce(e, t, n, r);
    },
    oe = (e, t, n) => {
        let r = e === `` ? t : j(t, e);
        r.classGroupId = n;
    },
    se = (e, t, n, r) => {
        M(e)
            ? k(e(r), t, n, r)
            : (t.validators === null && (t.validators = []),
              t.validators.push(S(n, e)));
    },
    ce = (e, t, n, r) => {
        let i = Object.entries(e),
            a = i.length;
        for (let e = 0; e < a; e++) {
            let [a, o] = i[e];
            k(o, j(t, a), n, r);
        }
    },
    j = (e, t) => {
        let n = e,
            r = t.split(C),
            i = r.length;
        for (let e = 0; e < i; e++) {
            let t = r[e],
                i = n.nextPart.get(t);
            (i || ((i = re()), n.nextPart.set(t, i)), (n = i));
        }
        return n;
    },
    M = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
    N = (e) => {
        if (e < 1) return { get: () => void 0, set: () => {} };
        let t = 0,
            n = Object.create(null),
            r = Object.create(null),
            i = (i, a) => {
                ((n[i] = a),
                    t++,
                    t > e && ((t = 0), (r = n), (n = Object.create(null))));
            };
        return {
            get(e) {
                let t = n[e];
                if (t !== void 0) return t;
                if ((t = r[e]) !== void 0) return (i(e, t), t);
            },
            set(e, t) {
                e in n ? (n[e] = t) : i(e, t);
            },
        };
    },
    P = `!`,
    F = `:`,
    I = [],
    L = (e, t, n, r, i) => ({
        modifiers: e,
        hasImportantModifier: t,
        baseClassName: n,
        maybePostfixModifierPosition: r,
        isExternal: i,
    }),
    R = (e) => {
        let { prefix: t, experimentalParseClassName: n } = e,
            r = (e) => {
                let t = [],
                    n = 0,
                    r = 0,
                    i = 0,
                    a,
                    o = e.length;
                for (let s = 0; s < o; s++) {
                    let c = e[s];
                    if (n === 0 && r === 0) {
                        if (c === F) {
                            (t.push(e.slice(i, s)), (i = s + 1));
                            continue;
                        }
                        if (c === `/`) {
                            a = s;
                            continue;
                        }
                    }
                    if (c === `[`) n++;
                    else if (c === `]`) n--;
                    else if (c === `(`) r++;
                    else if (c === `)`) r--;
                    else if (c === `\\`) s++;
                    else if (c === `"` || c === `'`)
                        for (; ++s < o;) {
                            let t = e[s];
                            if (t === `\\`) s++;
                            else if (t === c) break;
                        }
                }
                let s = t.length === 0 ? e : e.slice(i),
                    c = s,
                    l = !1;
                s.endsWith(P)
                    ? ((c = s.slice(0, -1)), (l = !0))
                    : s.startsWith(P) && ((c = s.slice(1)), (l = !0));
                let u = l && s.startsWith(P) ? 1 : 0,
                    d = a && a > i ? a - i - u : void 0;
                return L(t, l, c, d);
            };
        if (t) {
            let e = t + F,
                n = r;
            r = (t) =>
                t.startsWith(e)
                    ? n(t.slice(e.length))
                    : L(I, !1, t, void 0, !0);
        }
        if (n) {
            let e = r;
            r = (t) => n({ className: t, parseClassName: e });
        }
        return r;
    },
    z = (e) => {
        let t = new Map();
        return (
            e.orderSensitiveModifiers.forEach((e, n) => {
                t.set(e, 1e6 + n);
            }),
            (e) => {
                let n = [],
                    r = [];
                for (let i = 0; i < e.length; i++) {
                    let a = e[i],
                        o = a[0] === `[`,
                        s = t.has(a);
                    o || s
                        ? (r.length > 0 && (r.sort(), n.push(...r), (r = [])),
                          n.push(a))
                        : r.push(a);
                }
                return (r.length > 0 && (r.sort(), n.push(...r)), n);
            }
        );
    },
    B = (e) => ({
        cache: N(e.cacheSize),
        parseClassName: R(e),
        sortModifiers: z(e),
        postfixLookupClassGroupIds: V(e),
        ...T(e),
    }),
    V = (e) => {
        let t = Object.create(null),
            n = e.postfixLookupClassGroups;
        if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
        return t;
    },
    le = /\s+/,
    ue = (e, t) => {
        let {
                parseClassName: n,
                getClassGroupId: r,
                getConflictingClassGroupIds: i,
                sortModifiers: a,
                postfixLookupClassGroupIds: o,
            } = t,
            s = [],
            c = e.trim().split(le),
            l = ``;
        for (let e = c.length - 1; e >= 0; --e) {
            let t = c[e],
                {
                    isExternal: u,
                    modifiers: d,
                    hasImportantModifier: f,
                    baseClassName: p,
                    maybePostfixModifierPosition: ee,
                } = n(t);
            if (u) {
                l = t + (l.length > 0 ? ` ` + l : l);
                continue;
            }
            let m = !!ee,
                h;
            if (m) {
                h = r(p.substring(0, ee));
                let e = h && o[h] ? r(p) : void 0;
                e && e !== h && ((h = e), (m = !1));
            } else h = r(p);
            if (!h) {
                if (!m || ((h = r(p)), !h)) {
                    l = t + (l.length > 0 ? ` ` + l : l);
                    continue;
                }
                m = !1;
            }
            let te =
                    d.length === 0
                        ? ``
                        : d.length === 1
                          ? d[0]
                          : a(d).join(`:`),
                ne = f ? te + P : te,
                g = ne + h;
            if (s.indexOf(g) > -1) continue;
            s.push(g);
            let _ = i(h, m);
            for (let e = 0; e < _.length; ++e) {
                let t = _[e];
                s.push(ne + t);
            }
            l = t + (l.length > 0 ? ` ` + l : l);
        }
        return l;
    },
    de = (...e) => {
        let t = 0,
            n,
            r,
            i = ``;
        for (; t < e.length;)
            (n = e[t++]) && (r = fe(n)) && (i && (i += ` `), (i += r));
        return i;
    },
    fe = (e) => {
        if (typeof e == `string`) return e;
        let t,
            n = ``;
        for (let r = 0; r < e.length; r++)
            e[r] && (t = fe(e[r])) && (n && (n += ` `), (n += t));
        return n;
    },
    pe = (e, ...t) => {
        let n,
            r,
            i,
            a,
            o = (o) => (
                (n = B(t.reduce((e, t) => t(e), e()))),
                (r = n.cache.get),
                (i = n.cache.set),
                (a = s),
                s(o)
            ),
            s = (e) => {
                let t = r(e);
                if (t) return t;
                let a = ue(e, n);
                return (i(e, a), a);
            };
        return ((a = o), (...e) => a(de(...e)));
    },
    me = [],
    H = (e) => {
        let t = (t) => t[e] || me;
        return ((t.isThemeGetter = !0), (t.themeKey = e), t);
    },
    he = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
    ge = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
    _e = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
    ve = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    ye =
        /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
    be = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,
    xe =
        /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
    Se =
        /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
    Ce = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    we =
        /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    U = (e) => _e.test(e),
    W = (e) => !!e && !Number.isNaN(Number(e)),
    G = (e) => !!e && Number.isInteger(Number(e)),
    Te = (e) => e.endsWith(`%`) && W(e.slice(0, -1)),
    K = (e) => ve.test(e),
    Ee = () => !0,
    De = (e) => (ye.test(e) || be.test(e)) && !xe.test(e),
    Oe = (e) => Se.test(e) && !xe.test(e),
    ke = () => !1,
    Ae = (e) => Ce.test(e),
    je = (e) => we.test(e),
    Me = (e) => !q(e) && !Y(e),
    Ne = (e) =>
        e.startsWith(`@container`) &&
        ((e[10] === `/` && e[11] !== void 0) ||
            (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
            (e[11] === `n` &&
                e[18] !== void 0 &&
                e.startsWith(`-normal/`, 10))),
    Pe = (e) => Z(e, Ze, ke),
    q = (e) => he.test(e),
    J = (e) => Z(e, Qe, De),
    Fe = (e) => Z(e, $e, Oe),
    Ie = (e) => Z(e, et, W),
    Le = (e) => Z(e, nt, Ee),
    Re = (e) => Z(e, tt, ke),
    ze = (e) => Z(e, Ye, ke),
    Be = (e) => Z(e, Xe, je),
    Ve = (e) => Z(e, rt, Ae),
    Y = (e) => ge.test(e),
    X = (e) => Q(e, Qe),
    He = (e) => Q(e, $e, !0),
    Ue = (e) => Q(e, tt),
    We = (e) => Q(e, Ye),
    Ge = (e) => Q(e, Ze),
    Ke = (e) => Q(e, Xe),
    qe = (e) => Q(e, rt, !0),
    Je = (e) => Q(e, nt, !0),
    Z = (e, t, n) => {
        let r = he.exec(e);
        return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
    },
    Q = (e, t, n = !1) => {
        let r = ge.exec(e);
        return r ? (r[1] ? t(r[1]) : n) : !1;
    },
    Ye = (e) => e === `position` || e === `percentage`,
    Xe = (e) => e === `image` || e === `url`,
    Ze = (e) => e === `length` || e === `size` || e === `bg-size`,
    Qe = (e) => e === `length`,
    $e = (e) => e !== `color`,
    et = (e) => e === `number`,
    tt = (e) => e === `family-name`,
    nt = (e) => e === `number` || e === `weight`,
    rt = (e) => e === `shadow`,
    it = pe(() => {
        let e = H(`color`),
            t = H(`font`),
            n = H(`text`),
            r = H(`font-weight`),
            i = H(`tracking`),
            a = H(`leading`),
            o = H(`breakpoint`),
            s = H(`container`),
            c = H(`spacing`),
            l = H(`radius`),
            u = H(`shadow`),
            d = H(`inset-shadow`),
            f = H(`text-shadow`),
            p = H(`drop-shadow`),
            ee = H(`blur`),
            m = H(`perspective`),
            h = H(`aspect`),
            te = H(`ease`),
            ne = H(`animate`),
            g = () => [
                `auto`,
                `avoid`,
                `all`,
                `avoid-page`,
                `page`,
                `left`,
                `right`,
                `column`,
            ],
            _ = () => [
                `center`,
                `top`,
                `bottom`,
                `left`,
                `right`,
                `top-left`,
                `left-top`,
                `top-right`,
                `right-top`,
                `bottom-right`,
                `right-bottom`,
                `bottom-left`,
                `left-bottom`,
            ],
            v = () => [..._(), Y, q],
            y = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
            b = () => [`auto`, `contain`, `none`],
            x = () => [Y, q, c],
            S = () => [U, `full`, `auto`, ...x()],
            re = () => [G, `none`, `subgrid`, Y, q],
            C = () => [`auto`, { span: [`full`, G, Y, q] }, G, Y, q],
            w = () => [G, `auto`, Y, q],
            ie = () => [`auto`, `min`, `max`, `fr`, W, Y, q],
            T = () => [
                `start`,
                `end`,
                `center`,
                `between`,
                `around`,
                `evenly`,
                `stretch`,
                `baseline`,
                `center-safe`,
                `end-safe`,
            ],
            E = () => [
                `start`,
                `end`,
                `center`,
                `stretch`,
                `center-safe`,
                `end-safe`,
            ],
            D = () => [`auto`, ...x()],
            O = () => [
                U,
                `auto`,
                `full`,
                `dvw`,
                `dvh`,
                `lvw`,
                `lvh`,
                `svw`,
                `svh`,
                `min`,
                `max`,
                `fit`,
                ...x(),
            ],
            ae = () => [
                s,
                U,
                `screen`,
                `full`,
                `dvw`,
                `lvw`,
                `svw`,
                `min`,
                `max`,
                `fit`,
                ...x(),
            ],
            k = () => [
                U,
                `screen`,
                `full`,
                `lh`,
                `dvh`,
                `lvh`,
                `svh`,
                `min`,
                `max`,
                `fit`,
                ...x(),
            ],
            A = () => [e, Y, q],
            oe = () => [..._(), We, ze, { position: [Y, q] }],
            se = () => [
                `no-repeat`,
                { repeat: [``, `x`, `y`, `space`, `round`] },
            ],
            ce = () => [`auto`, `cover`, `contain`, Ge, Pe, { size: [Y, q] }],
            j = () => [Te, X, J],
            M = () => [``, `none`, `full`, l, Y, q],
            N = () => [``, W, X, J],
            P = () => [`solid`, `dashed`, `dotted`, `double`],
            F = () => [
                `normal`,
                `multiply`,
                `screen`,
                `overlay`,
                `darken`,
                `lighten`,
                `color-dodge`,
                `color-burn`,
                `hard-light`,
                `soft-light`,
                `difference`,
                `exclusion`,
                `hue`,
                `saturation`,
                `color`,
                `luminosity`,
            ],
            I = () => [W, Te, He, Fe],
            L = () => [``, `none`, ee, Y, q],
            R = () => [`none`, W, Y, q],
            z = () => [`none`, W, Y, q],
            B = () => [W, Y, q],
            V = () => [U, `full`, ...x()];
        return {
            cacheSize: 500,
            theme: {
                animate: [`spin`, `ping`, `pulse`, `bounce`],
                aspect: [`video`],
                blur: [K],
                breakpoint: [K],
                color: [Ee],
                container: [K],
                'drop-shadow': [K],
                ease: [`in`, `out`, `in-out`],
                font: [Me],
                'font-weight': [
                    `thin`,
                    `extralight`,
                    `light`,
                    `normal`,
                    `medium`,
                    `semibold`,
                    `bold`,
                    `extrabold`,
                    `black`,
                ],
                'inset-shadow': [K],
                leading: [
                    `none`,
                    `tight`,
                    `snug`,
                    `normal`,
                    `relaxed`,
                    `loose`,
                ],
                perspective: [
                    `dramatic`,
                    `near`,
                    `normal`,
                    `midrange`,
                    `distant`,
                    `none`,
                ],
                radius: [K],
                shadow: [K],
                spacing: [`px`, W],
                text: [K],
                'text-shadow': [K],
                tracking: [
                    `tighter`,
                    `tight`,
                    `normal`,
                    `wide`,
                    `wider`,
                    `widest`,
                ],
            },
            classGroups: {
                aspect: [{ aspect: [`auto`, `square`, U, q, Y, h] }],
                container: [`container`],
                'container-type': [
                    { '@container': [``, `normal`, `size`, Y, q] },
                ],
                'container-named': [Ne],
                columns: [{ columns: [W, `auto`, q, Y, s] }],
                'break-after': [{ 'break-after': g() }],
                'break-before': [{ 'break-before': g() }],
                'break-inside': [
                    {
                        'break-inside': [
                            `auto`,
                            `avoid`,
                            `avoid-page`,
                            `avoid-column`,
                        ],
                    },
                ],
                'box-decoration': [{ 'box-decoration': [`slice`, `clone`] }],
                box: [{ box: [`border`, `content`] }],
                display: [
                    `block`,
                    `inline-block`,
                    `inline`,
                    `flex`,
                    `inline-flex`,
                    `table`,
                    `inline-table`,
                    `table-caption`,
                    `table-cell`,
                    `table-column`,
                    `table-column-group`,
                    `table-footer-group`,
                    `table-header-group`,
                    `table-row-group`,
                    `table-row`,
                    `flow-root`,
                    `grid`,
                    `inline-grid`,
                    `contents`,
                    `list-item`,
                    `hidden`,
                ],
                sr: [`sr-only`],
                'not-sr': [`not-sr-only`],
                float: [{ float: [`right`, `left`, `none`, `start`, `end`] }],
                clear: [
                    {
                        clear: [
                            `left`,
                            `right`,
                            `both`,
                            `none`,
                            `start`,
                            `end`,
                        ],
                    },
                ],
                isolation: [`isolate`, `isolation-auto`],
                contain: [{ contain: [`none`, `content`, `strict`, Y, q] }],
                'contain-size': [{ contain: [`size`, `inline-size`] }],
                'contain-layout': [`contain-layout`],
                'contain-paint': [`contain-paint`],
                'contain-style': [`contain-style`],
                'object-fit': [
                    {
                        object: [
                            `contain`,
                            `cover`,
                            `fill`,
                            `none`,
                            `scale-down`,
                        ],
                    },
                ],
                'object-position': [{ object: v() }],
                overflow: [{ overflow: y() }],
                'overflow-x': [{ 'overflow-x': y() }],
                'overflow-y': [{ 'overflow-y': y() }],
                overscroll: [{ overscroll: b() }],
                'overscroll-x': [{ 'overscroll-x': b() }],
                'overscroll-y': [{ 'overscroll-y': b() }],
                position: [`static`, `fixed`, `absolute`, `relative`, `sticky`],
                inset: [{ inset: S() }],
                'inset-x': [{ 'inset-x': S() }],
                'inset-y': [{ 'inset-y': S() }],
                start: [{ 'inset-s': S(), start: S() }],
                end: [{ 'inset-e': S(), end: S() }],
                'inset-bs': [{ 'inset-bs': S() }],
                'inset-be': [{ 'inset-be': S() }],
                top: [{ top: S() }],
                right: [{ right: S() }],
                bottom: [{ bottom: S() }],
                left: [{ left: S() }],
                visibility: [`visible`, `invisible`, `collapse`],
                z: [{ z: [G, `auto`, Y, q] }],
                basis: [{ basis: [U, `full`, `auto`, s, ...x()] }],
                'flex-direction': [
                    { flex: [`row`, `row-reverse`, `col`, `col-reverse`] },
                ],
                'flex-wrap': [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
                flex: [{ flex: [W, U, `auto`, `initial`, `none`, Y, q] }],
                grow: [{ grow: [``, W, Y, q] }],
                shrink: [{ shrink: [``, W, Y, q] }],
                order: [{ order: [G, `first`, `last`, `none`, Y, q] }],
                'grid-cols': [{ 'grid-cols': re() }],
                'col-start-end': [{ col: C() }],
                'col-start': [{ 'col-start': w() }],
                'col-end': [{ 'col-end': w() }],
                'grid-rows': [{ 'grid-rows': re() }],
                'row-start-end': [{ row: C() }],
                'row-start': [{ 'row-start': w() }],
                'row-end': [{ 'row-end': w() }],
                'grid-flow': [
                    {
                        'grid-flow': [
                            `row`,
                            `col`,
                            `dense`,
                            `row-dense`,
                            `col-dense`,
                        ],
                    },
                ],
                'auto-cols': [{ 'auto-cols': ie() }],
                'auto-rows': [{ 'auto-rows': ie() }],
                gap: [{ gap: x() }],
                'gap-x': [{ 'gap-x': x() }],
                'gap-y': [{ 'gap-y': x() }],
                'justify-content': [{ justify: [...T(), `normal`] }],
                'justify-items': [{ 'justify-items': [...E(), `normal`] }],
                'justify-self': [{ 'justify-self': [`auto`, ...E()] }],
                'align-content': [{ content: [`normal`, ...T()] }],
                'align-items': [
                    { items: [...E(), { baseline: [``, `last`] }] },
                ],
                'align-self': [
                    { self: [`auto`, ...E(), { baseline: [``, `last`] }] },
                ],
                'place-content': [{ 'place-content': T() }],
                'place-items': [{ 'place-items': [...E(), `baseline`] }],
                'place-self': [{ 'place-self': [`auto`, ...E()] }],
                p: [{ p: x() }],
                px: [{ px: x() }],
                py: [{ py: x() }],
                ps: [{ ps: x() }],
                pe: [{ pe: x() }],
                pbs: [{ pbs: x() }],
                pbe: [{ pbe: x() }],
                pt: [{ pt: x() }],
                pr: [{ pr: x() }],
                pb: [{ pb: x() }],
                pl: [{ pl: x() }],
                m: [{ m: D() }],
                mx: [{ mx: D() }],
                my: [{ my: D() }],
                ms: [{ ms: D() }],
                me: [{ me: D() }],
                mbs: [{ mbs: D() }],
                mbe: [{ mbe: D() }],
                mt: [{ mt: D() }],
                mr: [{ mr: D() }],
                mb: [{ mb: D() }],
                ml: [{ ml: D() }],
                'space-x': [{ 'space-x': x() }],
                'space-x-reverse': [`space-x-reverse`],
                'space-y': [{ 'space-y': x() }],
                'space-y-reverse': [`space-y-reverse`],
                size: [{ size: O() }],
                'inline-size': [{ inline: [`auto`, ...ae()] }],
                'min-inline-size': [{ 'min-inline': [`auto`, ...ae()] }],
                'max-inline-size': [{ 'max-inline': [`none`, ...ae()] }],
                'block-size': [{ block: [`auto`, ...k()] }],
                'min-block-size': [{ 'min-block': [`auto`, ...k()] }],
                'max-block-size': [{ 'max-block': [`none`, ...k()] }],
                w: [{ w: [s, `screen`, ...O()] }],
                'min-w': [{ 'min-w': [s, `screen`, `none`, ...O()] }],
                'max-w': [
                    {
                        'max-w': [
                            s,
                            `screen`,
                            `none`,
                            `prose`,
                            { screen: [o] },
                            ...O(),
                        ],
                    },
                ],
                h: [{ h: [`screen`, `lh`, ...O()] }],
                'min-h': [{ 'min-h': [`screen`, `lh`, `none`, ...O()] }],
                'max-h': [{ 'max-h': [`screen`, `lh`, `none`, ...O()] }],
                'font-size': [{ text: [`base`, n, X, J] }],
                'font-smoothing': [`antialiased`, `subpixel-antialiased`],
                'font-style': [`italic`, `not-italic`],
                'font-weight': [{ font: [r, Je, Le] }],
                'font-stretch': [
                    {
                        'font-stretch': [
                            `ultra-condensed`,
                            `extra-condensed`,
                            `condensed`,
                            `semi-condensed`,
                            `normal`,
                            `semi-expanded`,
                            `expanded`,
                            `extra-expanded`,
                            `ultra-expanded`,
                            Te,
                            Y,
                            q,
                        ],
                    },
                ],
                'font-family': [{ font: [Ue, Re, t] }],
                'font-features': [{ 'font-features': [Y, q] }],
                'fvn-normal': [`normal-nums`],
                'fvn-ordinal': [`ordinal`],
                'fvn-slashed-zero': [`slashed-zero`],
                'fvn-figure': [`lining-nums`, `oldstyle-nums`],
                'fvn-spacing': [`proportional-nums`, `tabular-nums`],
                'fvn-fraction': [`diagonal-fractions`, `stacked-fractions`],
                tracking: [{ tracking: [i, Y, q] }],
                'line-clamp': [{ 'line-clamp': [W, `none`, Y, q] }],
                leading: [{ leading: [`none`, a, ...x()] }],
                'list-image': [{ 'list-image': [`none`, Y, q] }],
                'list-style-position': [{ list: [`inside`, `outside`] }],
                'list-style-type': [
                    { list: [`disc`, `decimal`, `none`, Y, q] },
                ],
                'text-alignment': [
                    {
                        text: [
                            `left`,
                            `center`,
                            `right`,
                            `justify`,
                            `start`,
                            `end`,
                        ],
                    },
                ],
                'placeholder-color': [{ placeholder: A() }],
                'text-color': [{ text: A() }],
                'text-decoration': [
                    `underline`,
                    `overline`,
                    `line-through`,
                    `no-underline`,
                ],
                'text-decoration-style': [{ decoration: [...P(), `wavy`] }],
                'text-decoration-thickness': [
                    { decoration: [W, `from-font`, `auto`, X, We, J] },
                ],
                'text-decoration-color': [{ decoration: A() }],
                'underline-offset': [{ 'underline-offset': [W, `auto`, Y, q] }],
                'text-transform': [
                    `uppercase`,
                    `lowercase`,
                    `capitalize`,
                    `normal-case`,
                ],
                'text-overflow': [`text-ellipsis`, `text-clip`],
                truncate: [`truncate`],
                'text-wrap': [
                    { text: [`wrap`, `nowrap`, `balance`, `pretty`] },
                ],
                indent: [{ indent: x() }],
                'tab-size': [{ tab: [G, Y, q] }],
                'vertical-align': [
                    {
                        align: [
                            `baseline`,
                            `top`,
                            `middle`,
                            `bottom`,
                            `text-top`,
                            `text-bottom`,
                            `sub`,
                            `super`,
                            Y,
                            q,
                        ],
                    },
                ],
                whitespace: [
                    {
                        whitespace: [
                            `normal`,
                            `nowrap`,
                            `pre`,
                            `pre-line`,
                            `pre-wrap`,
                            `break-spaces`,
                        ],
                    },
                ],
                break: [{ break: [`normal`, `words`, `all`, `keep`] }],
                wrap: [{ wrap: [`break-word`, `anywhere`, `normal`] }],
                hyphens: [{ hyphens: [`none`, `manual`, `auto`] }],
                content: [{ content: [`none`, Y, q] }],
                'bg-attachment': [{ bg: [`fixed`, `local`, `scroll`] }],
                'bg-clip': [
                    { 'bg-clip': [`border`, `padding`, `content`, `text`] },
                ],
                'bg-origin': [
                    { 'bg-origin': [`border`, `padding`, `content`] },
                ],
                'bg-position': [{ bg: oe() }],
                'bg-repeat': [{ bg: se() }],
                'bg-size': [{ bg: ce() }],
                'bg-image': [
                    {
                        bg: [
                            `none`,
                            {
                                linear: [
                                    {
                                        to: [
                                            `t`,
                                            `tr`,
                                            `r`,
                                            `br`,
                                            `b`,
                                            `bl`,
                                            `l`,
                                            `tl`,
                                        ],
                                    },
                                    G,
                                    Y,
                                    q,
                                ],
                                radial: [``, Y, q],
                                conic: [``, G, Y, q],
                            },
                            Ke,
                            Be,
                        ],
                    },
                ],
                'bg-color': [{ bg: A() }],
                'gradient-from-pos': [{ from: j() }],
                'gradient-via-pos': [{ via: j() }],
                'gradient-to-pos': [{ to: j() }],
                'gradient-from': [{ from: A() }],
                'gradient-via': [{ via: A() }],
                'gradient-to': [{ to: A() }],
                rounded: [{ rounded: M() }],
                'rounded-s': [{ 'rounded-s': M() }],
                'rounded-e': [{ 'rounded-e': M() }],
                'rounded-t': [{ 'rounded-t': M() }],
                'rounded-r': [{ 'rounded-r': M() }],
                'rounded-b': [{ 'rounded-b': M() }],
                'rounded-l': [{ 'rounded-l': M() }],
                'rounded-ss': [{ 'rounded-ss': M() }],
                'rounded-se': [{ 'rounded-se': M() }],
                'rounded-ee': [{ 'rounded-ee': M() }],
                'rounded-es': [{ 'rounded-es': M() }],
                'rounded-tl': [{ 'rounded-tl': M() }],
                'rounded-tr': [{ 'rounded-tr': M() }],
                'rounded-br': [{ 'rounded-br': M() }],
                'rounded-bl': [{ 'rounded-bl': M() }],
                'border-w': [{ border: N() }],
                'border-w-x': [{ 'border-x': N() }],
                'border-w-y': [{ 'border-y': N() }],
                'border-w-s': [{ 'border-s': N() }],
                'border-w-e': [{ 'border-e': N() }],
                'border-w-bs': [{ 'border-bs': N() }],
                'border-w-be': [{ 'border-be': N() }],
                'border-w-t': [{ 'border-t': N() }],
                'border-w-r': [{ 'border-r': N() }],
                'border-w-b': [{ 'border-b': N() }],
                'border-w-l': [{ 'border-l': N() }],
                'divide-x': [{ 'divide-x': N() }],
                'divide-x-reverse': [`divide-x-reverse`],
                'divide-y': [{ 'divide-y': N() }],
                'divide-y-reverse': [`divide-y-reverse`],
                'border-style': [{ border: [...P(), `hidden`, `none`] }],
                'divide-style': [{ divide: [...P(), `hidden`, `none`] }],
                'border-color': [{ border: A() }],
                'border-color-x': [{ 'border-x': A() }],
                'border-color-y': [{ 'border-y': A() }],
                'border-color-s': [{ 'border-s': A() }],
                'border-color-e': [{ 'border-e': A() }],
                'border-color-bs': [{ 'border-bs': A() }],
                'border-color-be': [{ 'border-be': A() }],
                'border-color-t': [{ 'border-t': A() }],
                'border-color-r': [{ 'border-r': A() }],
                'border-color-b': [{ 'border-b': A() }],
                'border-color-l': [{ 'border-l': A() }],
                'divide-color': [{ divide: A() }],
                'outline-style': [{ outline: [...P(), `none`, `hidden`] }],
                'outline-offset': [{ 'outline-offset': [W, Y, q] }],
                'outline-w': [{ outline: [``, W, X, J] }],
                'outline-color': [{ outline: A() }],
                shadow: [{ shadow: [``, `inner`, `none`, u, qe, Ve] }],
                'shadow-color': [{ shadow: A() }],
                'inset-shadow': [{ 'inset-shadow': [`none`, d, qe, Ve] }],
                'inset-shadow-color': [{ 'inset-shadow': A() }],
                'ring-w': [{ ring: N() }],
                'ring-w-inset': [`ring-inset`],
                'ring-color': [{ ring: A() }],
                'ring-offset-w': [{ 'ring-offset': [W, J] }],
                'ring-offset-color': [{ 'ring-offset': A() }],
                'inset-ring-w': [{ 'inset-ring': N() }],
                'inset-ring-color': [{ 'inset-ring': A() }],
                'text-shadow': [{ 'text-shadow': [`none`, f, qe, Ve] }],
                'text-shadow-color': [{ 'text-shadow': A() }],
                opacity: [{ opacity: [W, Y, q] }],
                'mix-blend': [
                    { 'mix-blend': [...F(), `plus-darker`, `plus-lighter`] },
                ],
                'bg-blend': [{ 'bg-blend': F() }],
                'mask-clip': [
                    {
                        'mask-clip': [
                            `border`,
                            `padding`,
                            `content`,
                            `fill`,
                            `stroke`,
                            `view`,
                        ],
                    },
                    `mask-no-clip`,
                ],
                'mask-composite': [
                    { mask: [`add`, `subtract`, `intersect`, `exclude`] },
                ],
                'mask-image-linear-pos': [{ 'mask-linear': [W, Y, q] }],
                'mask-image-linear-from-pos': [{ 'mask-linear-from': I() }],
                'mask-image-linear-to-pos': [{ 'mask-linear-to': I() }],
                'mask-image-linear-from-color': [{ 'mask-linear-from': A() }],
                'mask-image-linear-to-color': [{ 'mask-linear-to': A() }],
                'mask-image-t-from-pos': [{ 'mask-t-from': I() }],
                'mask-image-t-to-pos': [{ 'mask-t-to': I() }],
                'mask-image-t-from-color': [{ 'mask-t-from': A() }],
                'mask-image-t-to-color': [{ 'mask-t-to': A() }],
                'mask-image-r-from-pos': [{ 'mask-r-from': I() }],
                'mask-image-r-to-pos': [{ 'mask-r-to': I() }],
                'mask-image-r-from-color': [{ 'mask-r-from': A() }],
                'mask-image-r-to-color': [{ 'mask-r-to': A() }],
                'mask-image-b-from-pos': [{ 'mask-b-from': I() }],
                'mask-image-b-to-pos': [{ 'mask-b-to': I() }],
                'mask-image-b-from-color': [{ 'mask-b-from': A() }],
                'mask-image-b-to-color': [{ 'mask-b-to': A() }],
                'mask-image-l-from-pos': [{ 'mask-l-from': I() }],
                'mask-image-l-to-pos': [{ 'mask-l-to': I() }],
                'mask-image-l-from-color': [{ 'mask-l-from': A() }],
                'mask-image-l-to-color': [{ 'mask-l-to': A() }],
                'mask-image-x-from-pos': [{ 'mask-x-from': I() }],
                'mask-image-x-to-pos': [{ 'mask-x-to': I() }],
                'mask-image-x-from-color': [{ 'mask-x-from': A() }],
                'mask-image-x-to-color': [{ 'mask-x-to': A() }],
                'mask-image-y-from-pos': [{ 'mask-y-from': I() }],
                'mask-image-y-to-pos': [{ 'mask-y-to': I() }],
                'mask-image-y-from-color': [{ 'mask-y-from': A() }],
                'mask-image-y-to-color': [{ 'mask-y-to': A() }],
                'mask-image-radial': [{ 'mask-radial': [Y, q] }],
                'mask-image-radial-from-pos': [{ 'mask-radial-from': I() }],
                'mask-image-radial-to-pos': [{ 'mask-radial-to': I() }],
                'mask-image-radial-from-color': [{ 'mask-radial-from': A() }],
                'mask-image-radial-to-color': [{ 'mask-radial-to': A() }],
                'mask-image-radial-shape': [{ mask: [`circle`, `ellipse`] }],
                'mask-image-radial-size': [
                    {
                        'mask-radial': [
                            {
                                closest: [`side`, `corner`],
                                farthest: [`side`, `corner`],
                            },
                        ],
                    },
                ],
                'mask-image-radial-pos': [{ 'mask-radial-at': v() }],
                'mask-image-conic-pos': [{ 'mask-conic': [W, Y, q] }],
                'mask-image-conic-from-pos': [{ 'mask-conic-from': I() }],
                'mask-image-conic-to-pos': [{ 'mask-conic-to': I() }],
                'mask-image-conic-from-color': [{ 'mask-conic-from': A() }],
                'mask-image-conic-to-color': [{ 'mask-conic-to': A() }],
                'mask-mode': [{ mask: [`alpha`, `luminance`, `match`] }],
                'mask-origin': [
                    {
                        'mask-origin': [
                            `border`,
                            `padding`,
                            `content`,
                            `fill`,
                            `stroke`,
                            `view`,
                        ],
                    },
                ],
                'mask-position': [{ mask: oe() }],
                'mask-repeat': [{ mask: se() }],
                'mask-size': [{ mask: ce() }],
                'mask-type': [{ 'mask-type': [`alpha`, `luminance`] }],
                'mask-image': [{ mask: [`none`, Y, q] }],
                filter: [{ filter: [``, `none`, Y, q] }],
                blur: [{ blur: L() }],
                brightness: [{ brightness: [W, Y, q] }],
                contrast: [{ contrast: [W, Y, q] }],
                'drop-shadow': [{ 'drop-shadow': [``, `none`, p, qe, Ve] }],
                'drop-shadow-color': [{ 'drop-shadow': A() }],
                grayscale: [{ grayscale: [``, W, Y, q] }],
                'hue-rotate': [{ 'hue-rotate': [W, Y, q] }],
                invert: [{ invert: [``, W, Y, q] }],
                saturate: [{ saturate: [W, Y, q] }],
                sepia: [{ sepia: [``, W, Y, q] }],
                'backdrop-filter': [{ 'backdrop-filter': [``, `none`, Y, q] }],
                'backdrop-blur': [{ 'backdrop-blur': L() }],
                'backdrop-brightness': [{ 'backdrop-brightness': [W, Y, q] }],
                'backdrop-contrast': [{ 'backdrop-contrast': [W, Y, q] }],
                'backdrop-grayscale': [{ 'backdrop-grayscale': [``, W, Y, q] }],
                'backdrop-hue-rotate': [{ 'backdrop-hue-rotate': [W, Y, q] }],
                'backdrop-invert': [{ 'backdrop-invert': [``, W, Y, q] }],
                'backdrop-opacity': [{ 'backdrop-opacity': [W, Y, q] }],
                'backdrop-saturate': [{ 'backdrop-saturate': [W, Y, q] }],
                'backdrop-sepia': [{ 'backdrop-sepia': [``, W, Y, q] }],
                'border-collapse': [{ border: [`collapse`, `separate`] }],
                'border-spacing': [{ 'border-spacing': x() }],
                'border-spacing-x': [{ 'border-spacing-x': x() }],
                'border-spacing-y': [{ 'border-spacing-y': x() }],
                'table-layout': [{ table: [`auto`, `fixed`] }],
                caption: [{ caption: [`top`, `bottom`] }],
                transition: [
                    {
                        transition: [
                            ``,
                            `all`,
                            `colors`,
                            `opacity`,
                            `shadow`,
                            `transform`,
                            `none`,
                            Y,
                            q,
                        ],
                    },
                ],
                'transition-behavior': [{ transition: [`normal`, `discrete`] }],
                duration: [{ duration: [W, `initial`, Y, q] }],
                ease: [{ ease: [`linear`, `initial`, te, Y, q] }],
                delay: [{ delay: [W, Y, q] }],
                animate: [{ animate: [`none`, ne, Y, q] }],
                backface: [{ backface: [`hidden`, `visible`] }],
                perspective: [{ perspective: [m, Y, q] }],
                'perspective-origin': [{ 'perspective-origin': v() }],
                rotate: [{ rotate: R() }],
                'rotate-x': [{ 'rotate-x': R() }],
                'rotate-y': [{ 'rotate-y': R() }],
                'rotate-z': [{ 'rotate-z': R() }],
                scale: [{ scale: z() }],
                'scale-x': [{ 'scale-x': z() }],
                'scale-y': [{ 'scale-y': z() }],
                'scale-z': [{ 'scale-z': z() }],
                'scale-3d': [`scale-3d`],
                skew: [{ skew: B() }],
                'skew-x': [{ 'skew-x': B() }],
                'skew-y': [{ 'skew-y': B() }],
                transform: [{ transform: [Y, q, ``, `none`, `gpu`, `cpu`] }],
                'transform-origin': [{ origin: v() }],
                'transform-style': [{ transform: [`3d`, `flat`] }],
                'transform-box': [
                    {
                        transform: [
                            `content`,
                            `border`,
                            `fill`,
                            `stroke`,
                            `view`,
                        ],
                    },
                ],
                translate: [{ translate: V() }],
                'translate-x': [{ 'translate-x': V() }],
                'translate-y': [{ 'translate-y': V() }],
                'translate-z': [{ 'translate-z': V() }],
                'translate-none': [`translate-none`],
                'translate-3d': [`translate-3d`],
                zoom: [{ zoom: [G, Y, q] }],
                accent: [{ accent: A() }],
                appearance: [{ appearance: [`none`, `auto`] }],
                'caret-color': [{ caret: A() }],
                'color-scheme': [
                    {
                        scheme: [
                            `normal`,
                            `dark`,
                            `light`,
                            `light-dark`,
                            `only-dark`,
                            `only-light`,
                        ],
                    },
                ],
                cursor: [
                    {
                        cursor: [
                            `auto`,
                            `default`,
                            `pointer`,
                            `wait`,
                            `text`,
                            `move`,
                            `help`,
                            `not-allowed`,
                            `none`,
                            `context-menu`,
                            `progress`,
                            `cell`,
                            `crosshair`,
                            `vertical-text`,
                            `alias`,
                            `copy`,
                            `no-drop`,
                            `grab`,
                            `grabbing`,
                            `all-scroll`,
                            `col-resize`,
                            `row-resize`,
                            `n-resize`,
                            `e-resize`,
                            `s-resize`,
                            `w-resize`,
                            `ne-resize`,
                            `nw-resize`,
                            `se-resize`,
                            `sw-resize`,
                            `ew-resize`,
                            `ns-resize`,
                            `nesw-resize`,
                            `nwse-resize`,
                            `zoom-in`,
                            `zoom-out`,
                            Y,
                            q,
                        ],
                    },
                ],
                'field-sizing': [{ 'field-sizing': [`fixed`, `content`] }],
                'pointer-events': [{ 'pointer-events': [`auto`, `none`] }],
                resize: [{ resize: [`none`, ``, `y`, `x`] }],
                'scroll-behavior': [{ scroll: [`auto`, `smooth`] }],
                'scrollbar-thumb-color': [{ 'scrollbar-thumb': A() }],
                'scrollbar-track-color': [{ 'scrollbar-track': A() }],
                'scrollbar-gutter': [
                    { 'scrollbar-gutter': [`auto`, `stable`, `both`] },
                ],
                'scrollbar-w': [{ scrollbar: [`auto`, `thin`, `none`] }],
                'scroll-m': [{ 'scroll-m': x() }],
                'scroll-mx': [{ 'scroll-mx': x() }],
                'scroll-my': [{ 'scroll-my': x() }],
                'scroll-ms': [{ 'scroll-ms': x() }],
                'scroll-me': [{ 'scroll-me': x() }],
                'scroll-mbs': [{ 'scroll-mbs': x() }],
                'scroll-mbe': [{ 'scroll-mbe': x() }],
                'scroll-mt': [{ 'scroll-mt': x() }],
                'scroll-mr': [{ 'scroll-mr': x() }],
                'scroll-mb': [{ 'scroll-mb': x() }],
                'scroll-ml': [{ 'scroll-ml': x() }],
                'scroll-p': [{ 'scroll-p': x() }],
                'scroll-px': [{ 'scroll-px': x() }],
                'scroll-py': [{ 'scroll-py': x() }],
                'scroll-ps': [{ 'scroll-ps': x() }],
                'scroll-pe': [{ 'scroll-pe': x() }],
                'scroll-pbs': [{ 'scroll-pbs': x() }],
                'scroll-pbe': [{ 'scroll-pbe': x() }],
                'scroll-pt': [{ 'scroll-pt': x() }],
                'scroll-pr': [{ 'scroll-pr': x() }],
                'scroll-pb': [{ 'scroll-pb': x() }],
                'scroll-pl': [{ 'scroll-pl': x() }],
                'snap-align': [
                    { snap: [`start`, `end`, `center`, `align-none`] },
                ],
                'snap-stop': [{ snap: [`normal`, `always`] }],
                'snap-type': [{ snap: [`none`, `x`, `y`, `both`] }],
                'snap-strictness': [{ snap: [`mandatory`, `proximity`] }],
                touch: [{ touch: [`auto`, `none`, `manipulation`] }],
                'touch-x': [{ 'touch-pan': [`x`, `left`, `right`] }],
                'touch-y': [{ 'touch-pan': [`y`, `up`, `down`] }],
                'touch-pz': [`touch-pinch-zoom`],
                select: [{ select: [`none`, `text`, `all`, `auto`] }],
                'will-change': [
                    {
                        'will-change': [
                            `auto`,
                            `scroll`,
                            `contents`,
                            `transform`,
                            Y,
                            q,
                        ],
                    },
                ],
                fill: [{ fill: [`none`, ...A()] }],
                'stroke-w': [{ stroke: [W, X, J, Ie] }],
                stroke: [{ stroke: [`none`, ...A()] }],
                'forced-color-adjust': [
                    { 'forced-color-adjust': [`auto`, `none`] },
                ],
            },
            conflictingClassGroups: {
                'container-named': [`container-type`],
                overflow: [`overflow-x`, `overflow-y`],
                overscroll: [`overscroll-x`, `overscroll-y`],
                inset: [
                    `inset-x`,
                    `inset-y`,
                    `inset-bs`,
                    `inset-be`,
                    `start`,
                    `end`,
                    `top`,
                    `right`,
                    `bottom`,
                    `left`,
                ],
                'inset-x': [`start`, `end`, `right`, `left`],
                'inset-y': [`inset-bs`, `inset-be`, `top`, `bottom`],
                flex: [`basis`, `grow`, `shrink`],
                gap: [`gap-x`, `gap-y`],
                'place-content': [`align-content`, `justify-content`],
                'place-items': [`align-items`, `justify-items`],
                'place-self': [`align-self`, `justify-self`],
                p: [
                    `px`,
                    `py`,
                    `ps`,
                    `pe`,
                    `pbs`,
                    `pbe`,
                    `pt`,
                    `pr`,
                    `pb`,
                    `pl`,
                ],
                px: [`ps`, `pe`, `pr`, `pl`],
                py: [`pbs`, `pbe`, `pt`, `pb`],
                m: [
                    `mx`,
                    `my`,
                    `ms`,
                    `me`,
                    `mbs`,
                    `mbe`,
                    `mt`,
                    `mr`,
                    `mb`,
                    `ml`,
                ],
                mx: [`ms`, `me`, `mr`, `ml`],
                my: [`mbs`, `mbe`, `mt`, `mb`],
                size: [`w`, `h`],
                'font-size': [`leading`],
                'fvn-normal': [
                    `fvn-ordinal`,
                    `fvn-slashed-zero`,
                    `fvn-figure`,
                    `fvn-spacing`,
                    `fvn-fraction`,
                ],
                'fvn-ordinal': [`fvn-normal`],
                'fvn-slashed-zero': [`fvn-normal`],
                'fvn-figure': [`fvn-normal`],
                'fvn-spacing': [`fvn-normal`],
                'fvn-fraction': [`fvn-normal`],
                'line-clamp': [`display`, `overflow`],
                truncate: [
                    `text-overflow`,
                    `overflow`,
                    `overflow-x`,
                    `overflow-y`,
                    `whitespace`,
                ],
                sr: `not-sr.position.size.w.h.p.px.py.ps.pe.pbs.pbe.pt.pr.pb.pl.m.mx.my.ms.me.mbs.mbe.mt.mr.mb.ml.overflow.overflow-x.overflow-y.whitespace`.split(
                    `.`,
                ),
                'not-sr': [`sr`],
                rounded: [
                    `rounded-s`,
                    `rounded-e`,
                    `rounded-t`,
                    `rounded-r`,
                    `rounded-b`,
                    `rounded-l`,
                    `rounded-ss`,
                    `rounded-se`,
                    `rounded-ee`,
                    `rounded-es`,
                    `rounded-tl`,
                    `rounded-tr`,
                    `rounded-br`,
                    `rounded-bl`,
                ],
                'rounded-s': [`rounded-ss`, `rounded-es`],
                'rounded-e': [`rounded-se`, `rounded-ee`],
                'rounded-t': [`rounded-tl`, `rounded-tr`],
                'rounded-r': [`rounded-tr`, `rounded-br`],
                'rounded-b': [`rounded-br`, `rounded-bl`],
                'rounded-l': [`rounded-tl`, `rounded-bl`],
                'border-spacing': [`border-spacing-x`, `border-spacing-y`],
                'border-w': [
                    `border-w-x`,
                    `border-w-y`,
                    `border-w-s`,
                    `border-w-e`,
                    `border-w-bs`,
                    `border-w-be`,
                    `border-w-t`,
                    `border-w-r`,
                    `border-w-b`,
                    `border-w-l`,
                ],
                'border-w-x': [
                    `border-w-s`,
                    `border-w-e`,
                    `border-w-r`,
                    `border-w-l`,
                ],
                'border-w-y': [
                    `border-w-bs`,
                    `border-w-be`,
                    `border-w-t`,
                    `border-w-b`,
                ],
                'border-color': [
                    `border-color-x`,
                    `border-color-y`,
                    `border-color-s`,
                    `border-color-e`,
                    `border-color-bs`,
                    `border-color-be`,
                    `border-color-t`,
                    `border-color-r`,
                    `border-color-b`,
                    `border-color-l`,
                ],
                'border-color-x': [
                    `border-color-s`,
                    `border-color-e`,
                    `border-color-r`,
                    `border-color-l`,
                ],
                'border-color-y': [
                    `border-color-bs`,
                    `border-color-be`,
                    `border-color-t`,
                    `border-color-b`,
                ],
                'mask-image-x-from-pos': [
                    `mask-image-r-from-pos`,
                    `mask-image-l-from-pos`,
                ],
                'mask-image-x-to-pos': [
                    `mask-image-r-to-pos`,
                    `mask-image-l-to-pos`,
                ],
                'mask-image-x-from-color': [
                    `mask-image-r-from-color`,
                    `mask-image-l-from-color`,
                ],
                'mask-image-x-to-color': [
                    `mask-image-r-to-color`,
                    `mask-image-l-to-color`,
                ],
                'mask-image-y-from-pos': [
                    `mask-image-t-from-pos`,
                    `mask-image-b-from-pos`,
                ],
                'mask-image-y-to-pos': [
                    `mask-image-t-to-pos`,
                    `mask-image-b-to-pos`,
                ],
                'mask-image-y-from-color': [
                    `mask-image-t-from-color`,
                    `mask-image-b-from-color`,
                ],
                'mask-image-y-to-color': [
                    `mask-image-t-to-color`,
                    `mask-image-b-to-color`,
                ],
                translate: [`translate-x`, `translate-y`, `translate-none`],
                'translate-none': [
                    `translate`,
                    `translate-x`,
                    `translate-y`,
                    `translate-z`,
                    `translate-3d`,
                ],
                'translate-x': [`translate-none`],
                'translate-y': [`translate-none`],
                'translate-z': [`translate-none`],
                'translate-3d': [`translate-none`],
                'scroll-m': [
                    `scroll-mx`,
                    `scroll-my`,
                    `scroll-ms`,
                    `scroll-me`,
                    `scroll-mbs`,
                    `scroll-mbe`,
                    `scroll-mt`,
                    `scroll-mr`,
                    `scroll-mb`,
                    `scroll-ml`,
                ],
                'scroll-mx': [
                    `scroll-ms`,
                    `scroll-me`,
                    `scroll-mr`,
                    `scroll-ml`,
                ],
                'scroll-my': [
                    `scroll-mbs`,
                    `scroll-mbe`,
                    `scroll-mt`,
                    `scroll-mb`,
                ],
                'scroll-p': [
                    `scroll-px`,
                    `scroll-py`,
                    `scroll-ps`,
                    `scroll-pe`,
                    `scroll-pbs`,
                    `scroll-pbe`,
                    `scroll-pt`,
                    `scroll-pr`,
                    `scroll-pb`,
                    `scroll-pl`,
                ],
                'scroll-px': [
                    `scroll-ps`,
                    `scroll-pe`,
                    `scroll-pr`,
                    `scroll-pl`,
                ],
                'scroll-py': [
                    `scroll-pbs`,
                    `scroll-pbe`,
                    `scroll-pt`,
                    `scroll-pb`,
                ],
                contain: [
                    `contain-size`,
                    `contain-layout`,
                    `contain-paint`,
                    `contain-style`,
                ],
                'contain-size': [`contain`],
                'contain-layout': [`contain`],
                'contain-paint': [`contain`],
                'contain-style': [`contain`],
                touch: [`touch-x`, `touch-y`, `touch-pz`],
                'touch-x': [`touch`],
                'touch-y': [`touch`],
                'touch-pz': [`touch`],
            },
            conflictingClassGroupModifiers: { 'font-size': [`leading`] },
            postfixLookupClassGroups: [`container-type`],
            orderSensitiveModifiers: [
                `*`,
                `**`,
                `after`,
                `backdrop`,
                `before`,
                `details-content`,
                `file`,
                `first-letter`,
                `first-line`,
                `marker`,
                `placeholder`,
                `selection`,
            ],
        };
    });
function at(...e) {
    return it(b(e));
}
function $(e) {
    let t = (0, d.c)(5),
        { name: n, className: r } = e,
        i = r ?? ``,
        a;
    if (t[0] !== n || t[1] !== i) {
        let e = i.split(` `).filter(ot).join(` `);
        ((a = at(`fa-solid`, `fa-${n}`, e)),
            (t[0] = n),
            (t[1] = i),
            (t[2] = a));
    } else a = t[2];
    let o;
    return (
        t[3] === a
            ? (o = t[4])
            : ((o = (0, _.jsx)(`i`, { className: a, 'aria-hidden': `true` })),
              (t[3] = a),
              (t[4] = o)),
        o
    );
}
function ot(e) {
    return e !== `` && !/^(?:h|w)-/.test(e);
}
function st(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `envelope`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function ct(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `lock`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function lt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `eye`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function ut(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `eye-slash`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function dt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `fingerprint`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function ft(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `arrow-left`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function pt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, {
                  name: `circle-exclamation`,
                  className: n,
              })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function mt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, { name: `trash-can`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function ht(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, {
                  name: `right-from-bracket`,
                  className: n,
              })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function gt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, _.jsx)($, {
                  name: `mobile-screen-button`,
                  className: n,
              })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
export {
    ut as a,
    ht as c,
    at as d,
    v as f,
    i as g,
    l as h,
    lt as i,
    st as l,
    u as m,
    ft as n,
    dt as o,
    g as p,
    gt as r,
    ct as s,
    pt as t,
    mt as u,
};
