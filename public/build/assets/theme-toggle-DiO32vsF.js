import { a as e, c as t, l as n } from './app-BFN4gIYf.js';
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
    a = t((e) => {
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
    o = t((e, t) => {
        t.exports = a();
    }),
    s = () => ({}),
    c = (e) => (e === !0 ? `1` : e === !1 ? `0` : e.toString()),
    l = (e, t, n) => {
        Object.entries(e).forEach(([e, r]) => {
            if (r === void 0) return;
            let i = `${t}[${e}]`;
            Array.isArray(r)
                ? r.forEach((e) => n.append(`${i}[]`, c(e)))
                : typeof r == `object` && r
                  ? l(r, i, n)
                  : [`string`, `number`, `boolean`].includes(typeof r) &&
                    n.set(i, c(r));
        });
    },
    ee = (e, t) => {
        let n = new Set();
        (e.forEach((e, r) => {
            (r === t || r.startsWith(`${t}[`)) && n.add(r);
        }),
            n.forEach((t) => e.delete(t)));
    },
    u = (e) => {
        if (!e || (!e.query && !e.mergeQuery)) return ``;
        let t = e.query ?? e.mergeQuery,
            n = e.mergeQuery !== void 0,
            r = new URLSearchParams(
                n && typeof window < `u` ? window.location.search : ``,
            );
        for (let e in t) {
            let i = t[e];
            (n && ee(r, e),
                i != null &&
                    (Array.isArray(i)
                        ? i.forEach((t) => {
                              r.append(`${e}[]`, t.toString());
                          })
                        : typeof i == `object`
                          ? l(i, e, r)
                          : r.set(e, c(i))));
        }
        let i = r.toString();
        return i.length > 0 ? `?${i}` : ``;
    },
    te = (e) => {
        let t = { ...(e ?? {}) },
            n = s();
        for (let e in n) t[e] === void 0 && n[e] !== void 0 && (t[e] = n[e]);
        return t;
    },
    d = i();
function f(e) {
    var t,
        n,
        r = ``;
    if (typeof e == `string` || typeof e == `number`) r += e;
    else if (typeof e == `object`) {
        if (Array.isArray(e)) {
            var i = e.length;
            for (t = 0; t < i; t++)
                e[t] && (n = f(e[t])) && (r && (r += ` `), (r += n));
        } else for (n in e) e[n] && (r && (r += ` `), (r += n));
    }
    return r;
}
function p() {
    for (var e, t, n = 0, r = ``, i = arguments.length; n < i; n++)
        (e = arguments[n]) && (t = f(e)) && (r && (r += ` `), (r += t));
    return r;
}
var m = (e, t) => {
        let n = Array(e.length + t.length);
        for (let t = 0; t < e.length; t++) n[t] = e[t];
        for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
        return n;
    },
    ne = (e, t) => ({ classGroupId: e, validator: t }),
    h = (e = new Map(), t = null, n) => ({
        nextPart: e,
        validators: t,
        classGroupId: n,
    }),
    g = `-`,
    _ = [],
    v = `arbitrary..`,
    y = (e) => {
        let t = S(e),
            { conflictingClassGroups: n, conflictingClassGroupModifiers: r } =
                e;
        return {
            getClassGroupId: (e) => {
                if (e.startsWith(`[`) && e.endsWith(`]`)) return x(e);
                let n = e.split(g);
                return b(n, +(n[0] === `` && n.length > 1), t);
            },
            getConflictingClassGroupIds: (e, t) => {
                if (t) {
                    let t = r[e],
                        i = n[e];
                    return t ? (i ? m(i, t) : t) : i || _;
                }
                return n[e] || _;
            },
        };
    },
    b = (e, t, n) => {
        if (e.length - t === 0) return n.classGroupId;
        let r = e[t],
            i = n.nextPart.get(r);
        if (i) {
            let n = b(e, t + 1, i);
            if (n) return n;
        }
        let a = n.validators;
        if (a === null) return;
        let o = t === 0 ? e.join(g) : e.slice(t).join(g),
            s = a.length;
        for (let e = 0; e < s; e++) {
            let t = a[e];
            if (t.validator(o)) return t.classGroupId;
        }
    },
    x = (e) =>
        e.slice(1, -1).indexOf(`:`) === -1
            ? void 0
            : (() => {
                  let t = e.slice(1, -1),
                      n = t.indexOf(`:`),
                      r = t.slice(0, n);
                  return r ? v + r : void 0;
              })(),
    S = (e) => {
        let { theme: t, classGroups: n } = e;
        return re(n, t);
    },
    re = (e, t) => {
        let n = h();
        for (let r in e) {
            let i = e[r];
            C(i, n, r, t);
        }
        return n;
    },
    C = (e, t, n, r) => {
        let i = e.length;
        for (let a = 0; a < i; a++) {
            let i = e[a];
            w(i, t, n, r);
        }
    },
    w = (e, t, n, r) => {
        typeof e == `string`
            ? ie(e, t, n)
            : typeof e == `function`
              ? T(e, t, n, r)
              : E(e, t, n, r);
    },
    ie = (e, t, n) => {
        let r = e === `` ? t : D(t, e);
        r.classGroupId = n;
    },
    T = (e, t, n, r) => {
        O(e)
            ? C(e(r), t, n, r)
            : (t.validators === null && (t.validators = []),
              t.validators.push(ne(n, e)));
    },
    E = (e, t, n, r) => {
        let i = Object.entries(e),
            a = i.length;
        for (let e = 0; e < a; e++) {
            let [a, o] = i[e];
            C(o, D(t, a), n, r);
        }
    },
    D = (e, t) => {
        let n = e,
            r = t.split(g),
            i = r.length;
        for (let e = 0; e < i; e++) {
            let t = r[e],
                i = n.nextPart.get(t);
            (i || ((i = h()), n.nextPart.set(t, i)), (n = i));
        }
        return n;
    },
    O = (e) => `isThemeGetter` in e && e.isThemeGetter === !0,
    ae = (e) => {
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
    k = `!`,
    A = `:`,
    oe = [],
    j = (e, t, n, r, i) => ({
        modifiers: e,
        hasImportantModifier: t,
        baseClassName: n,
        maybePostfixModifierPosition: r,
        isExternal: i,
    }),
    se = (e) => {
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
                        if (c === A) {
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
                s.endsWith(k)
                    ? ((c = s.slice(0, -1)), (l = !0))
                    : s.startsWith(k) && ((c = s.slice(1)), (l = !0));
                let ee = l && s.startsWith(k) ? 1 : 0,
                    u = a && a > i ? a - i - ee : void 0;
                return j(t, l, c, u);
            };
        if (t) {
            let e = t + A,
                n = r;
            r = (t) =>
                t.startsWith(e)
                    ? n(t.slice(e.length))
                    : j(oe, !1, t, void 0, !0);
        }
        if (n) {
            let e = r;
            r = (t) => n({ className: t, parseClassName: e });
        }
        return r;
    },
    ce = (e) => {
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
    M = (e) => ({
        cache: ae(e.cacheSize),
        parseClassName: se(e),
        sortModifiers: ce(e),
        postfixLookupClassGroupIds: N(e),
        ...y(e),
    }),
    N = (e) => {
        let t = Object.create(null),
            n = e.postfixLookupClassGroups;
        if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
        return t;
    },
    P = /\s+/,
    le = (e, t) => {
        let {
                parseClassName: n,
                getClassGroupId: r,
                getConflictingClassGroupIds: i,
                sortModifiers: a,
                postfixLookupClassGroupIds: o,
            } = t,
            s = [],
            c = e.trim().split(P),
            l = ``;
        for (let e = c.length - 1; e >= 0; --e) {
            let t = c[e],
                {
                    isExternal: ee,
                    modifiers: u,
                    hasImportantModifier: te,
                    baseClassName: d,
                    maybePostfixModifierPosition: f,
                } = n(t);
            if (ee) {
                l = t + (l.length > 0 ? ` ` + l : l);
                continue;
            }
            let p = !!f,
                m;
            if (p) {
                m = r(d.substring(0, f));
                let e = m && o[m] ? r(d) : void 0;
                e && e !== m && ((m = e), (p = !1));
            } else m = r(d);
            if (!m) {
                if (!p || ((m = r(d)), !m)) {
                    l = t + (l.length > 0 ? ` ` + l : l);
                    continue;
                }
                p = !1;
            }
            let ne =
                    u.length === 0
                        ? ``
                        : u.length === 1
                          ? u[0]
                          : a(u).join(`:`),
                h = te ? ne + k : ne,
                g = h + m;
            if (s.indexOf(g) > -1) continue;
            s.push(g);
            let _ = i(m, p);
            for (let e = 0; e < _.length; ++e) {
                let t = _[e];
                s.push(h + t);
            }
            l = t + (l.length > 0 ? ` ` + l : l);
        }
        return l;
    },
    F = (...e) => {
        let t = 0,
            n,
            r,
            i = ``;
        for (; t < e.length;)
            (n = e[t++]) && (r = I(n)) && (i && (i += ` `), (i += r));
        return i;
    },
    I = (e) => {
        if (typeof e == `string`) return e;
        let t,
            n = ``;
        for (let r = 0; r < e.length; r++)
            e[r] && (t = I(e[r])) && (n && (n += ` `), (n += t));
        return n;
    },
    L = (e, ...t) => {
        let n,
            r,
            i,
            a,
            o = (o) => (
                (n = M(t.reduce((e, t) => t(e), e()))),
                (r = n.cache.get),
                (i = n.cache.set),
                (a = s),
                s(o)
            ),
            s = (e) => {
                let t = r(e);
                if (t) return t;
                let a = le(e, n);
                return (i(e, a), a);
            };
        return ((a = o), (...e) => a(F(...e)));
    },
    R = [],
    z = (e) => {
        let t = (t) => t[e] || R;
        return ((t.isThemeGetter = !0), (t.themeKey = e), t);
    },
    B = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
    V = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
    ue = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
    de = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    fe =
        /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|Q|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^--spacing\(.+\)|^0$/,
    pe = /^[+-]?(?:\d*\.)?\d+(?:[eE][+-]?\d+)?(?:r?ic|r(?:cap|ch|ex))$/,
    me =
        /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix|color|light-dark|contrast-color|device-cmyk|--alpha)\(.+\)$/i,
    he =
        /^(?:_*[+-]?(?:\d|\.\d)|[\w-]+\(|_*(?:inherit|initial|revert(?:-layer)?|unset)_*$)/i,
    ge = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    _e =
        /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    H = (e) => ue.test(e),
    U = (e) => !!e && !Number.isNaN(Number(e)),
    W = (e) => !!e && Number.isInteger(Number(e)),
    ve = (e) => e.endsWith(`%`) && U(e.slice(0, -1)),
    G = (e) => de.test(e),
    ye = () => !0,
    be = (e) => (fe.test(e) || pe.test(e)) && !me.test(e),
    xe = (e) => he.test(e) && !me.test(e),
    Se = () => !1,
    Ce = (e) => ge.test(e),
    we = (e) => _e.test(e),
    Te = (e) => !K(e) && !J(e),
    Ee = (e) =>
        e.startsWith(`@container`) &&
        ((e[10] === `/` && e[11] !== void 0) ||
            (e[11] === `s` && e[16] !== void 0 && e.startsWith(`-size/`, 10)) ||
            (e[11] === `n` &&
                e[18] !== void 0 &&
                e.startsWith(`-normal/`, 10))),
    De = (e) => X(e, We, Se),
    K = (e) => B.test(e),
    q = (e) => X(e, Ge, be),
    Oe = (e) => X(e, Ke, xe),
    ke = (e) => X(e, qe, U),
    Ae = (e) => X(e, Ye, ye),
    je = (e) => X(e, Je, Se),
    Me = (e) => X(e, He, Se),
    Ne = (e) => X(e, Ue, we),
    Pe = (e) => X(e, Xe, Ce),
    J = (e) => V.test(e),
    Y = (e) => Z(e, Ge),
    Fe = (e) => Z(e, Ke, !0),
    Ie = (e) => Z(e, Je),
    Le = (e) => Z(e, He),
    Re = (e) => Z(e, We),
    ze = (e) => Z(e, Ue),
    Be = (e) => Z(e, Xe, !0),
    Ve = (e) => Z(e, Ye, !0),
    X = (e, t, n) => {
        let r = B.exec(e);
        return r ? (r[1] ? t(r[1]) : n(r[2])) : !1;
    },
    Z = (e, t, n = !1) => {
        let r = V.exec(e);
        return r ? (r[1] ? t(r[1]) : n) : !1;
    },
    He = (e) => e === `position` || e === `percentage`,
    Ue = (e) => e === `image` || e === `url`,
    We = (e) => e === `length` || e === `size` || e === `bg-size`,
    Ge = (e) => e === `length`,
    Ke = (e) => e !== `color`,
    qe = (e) => e === `number`,
    Je = (e) => e === `family-name`,
    Ye = (e) => e === `number` || e === `weight`,
    Xe = (e) => e === `shadow`,
    Ze = L(() => {
        let e = z(`color`),
            t = z(`font`),
            n = z(`text`),
            r = z(`font-weight`),
            i = z(`tracking`),
            a = z(`leading`),
            o = z(`breakpoint`),
            s = z(`container`),
            c = z(`spacing`),
            l = z(`radius`),
            ee = z(`shadow`),
            u = z(`inset-shadow`),
            te = z(`text-shadow`),
            d = z(`drop-shadow`),
            f = z(`blur`),
            p = z(`perspective`),
            m = z(`aspect`),
            ne = z(`ease`),
            h = z(`animate`),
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
            v = () => [..._(), J, K],
            y = () => [`auto`, `hidden`, `clip`, `visible`, `scroll`],
            b = () => [`auto`, `contain`, `none`],
            x = () => [J, K, c],
            S = () => [H, `full`, `auto`, ...x()],
            re = () => [W, `none`, `subgrid`, J, K],
            C = () => [`auto`, { span: [`full`, W, J, K] }, W, J, K],
            w = () => [W, `auto`, J, K],
            ie = () => [`auto`, `min`, `max`, `fr`, U, J, K],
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
                H,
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
                H,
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
                H,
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
            A = () => [e, J, K],
            oe = () => [..._(), Le, Me, { position: [J, K] }],
            j = () => [
                `no-repeat`,
                { repeat: [``, `x`, `y`, `space`, `round`] },
            ],
            se = () => [`auto`, `cover`, `contain`, Re, De, { size: [J, K] }],
            ce = () => [ve, Y, q],
            M = () => [``, `none`, `full`, l, J, K],
            N = () => [``, U, Y, q],
            P = () => [`solid`, `dashed`, `dotted`, `double`],
            le = () => [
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
            F = () => [U, ve, Fe, Oe],
            I = () => [``, `none`, f, J, K],
            L = () => [`none`, U, J, K],
            R = () => [`none`, U, J, K],
            B = () => [U, J, K],
            V = () => [H, `full`, ...x()];
        return {
            cacheSize: 500,
            theme: {
                animate: [`spin`, `ping`, `pulse`, `bounce`],
                aspect: [`video`],
                blur: [G],
                breakpoint: [G],
                color: [ye],
                container: [G],
                'drop-shadow': [G],
                ease: [`in`, `out`, `in-out`],
                font: [Te],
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
                'inset-shadow': [G],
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
                radius: [G],
                shadow: [G],
                spacing: [`px`, U],
                text: [G],
                'text-shadow': [G],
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
                aspect: [{ aspect: [`auto`, `square`, H, K, J, m] }],
                container: [`container`],
                'container-type': [
                    { '@container': [``, `normal`, `size`, J, K] },
                ],
                'container-named': [Ee],
                columns: [{ columns: [U, `auto`, K, J, s] }],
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
                contain: [{ contain: [`none`, `content`, `strict`, J, K] }],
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
                z: [{ z: [W, `auto`, J, K] }],
                basis: [{ basis: [H, `full`, `auto`, s, ...x()] }],
                'flex-direction': [
                    { flex: [`row`, `row-reverse`, `col`, `col-reverse`] },
                ],
                'flex-wrap': [{ flex: [`nowrap`, `wrap`, `wrap-reverse`] }],
                flex: [{ flex: [U, H, `auto`, `initial`, `none`, J, K] }],
                grow: [{ grow: [``, U, J, K] }],
                shrink: [{ shrink: [``, U, J, K] }],
                order: [{ order: [W, `first`, `last`, `none`, J, K] }],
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
                'font-size': [{ text: [`base`, n, Y, q] }],
                'font-smoothing': [`antialiased`, `subpixel-antialiased`],
                'font-style': [`italic`, `not-italic`],
                'font-weight': [{ font: [r, Ve, Ae] }],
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
                            ve,
                            J,
                            K,
                        ],
                    },
                ],
                'font-family': [{ font: [Ie, je, t] }],
                'font-features': [{ 'font-features': [J, K] }],
                'fvn-normal': [`normal-nums`],
                'fvn-ordinal': [`ordinal`],
                'fvn-slashed-zero': [`slashed-zero`],
                'fvn-figure': [`lining-nums`, `oldstyle-nums`],
                'fvn-spacing': [`proportional-nums`, `tabular-nums`],
                'fvn-fraction': [`diagonal-fractions`, `stacked-fractions`],
                tracking: [{ tracking: [i, J, K] }],
                'line-clamp': [{ 'line-clamp': [U, `none`, J, K] }],
                leading: [{ leading: [`none`, a, ...x()] }],
                'list-image': [{ 'list-image': [`none`, J, K] }],
                'list-style-position': [{ list: [`inside`, `outside`] }],
                'list-style-type': [
                    { list: [`disc`, `decimal`, `none`, J, K] },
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
                    { decoration: [U, `from-font`, `auto`, Y, Le, q] },
                ],
                'text-decoration-color': [{ decoration: A() }],
                'underline-offset': [{ 'underline-offset': [U, `auto`, J, K] }],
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
                'tab-size': [{ tab: [W, J, K] }],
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
                            J,
                            K,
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
                content: [{ content: [`none`, J, K] }],
                'bg-attachment': [{ bg: [`fixed`, `local`, `scroll`] }],
                'bg-clip': [
                    { 'bg-clip': [`border`, `padding`, `content`, `text`] },
                ],
                'bg-origin': [
                    { 'bg-origin': [`border`, `padding`, `content`] },
                ],
                'bg-position': [{ bg: oe() }],
                'bg-repeat': [{ bg: j() }],
                'bg-size': [{ bg: se() }],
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
                                    W,
                                    J,
                                    K,
                                ],
                                radial: [``, J, K],
                                conic: [``, W, J, K],
                            },
                            ze,
                            Ne,
                        ],
                    },
                ],
                'bg-color': [{ bg: A() }],
                'gradient-from-pos': [{ from: ce() }],
                'gradient-via-pos': [{ via: ce() }],
                'gradient-to-pos': [{ to: ce() }],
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
                'outline-offset': [{ 'outline-offset': [U, J, K] }],
                'outline-w': [{ outline: [``, U, Y, q] }],
                'outline-color': [{ outline: A() }],
                shadow: [{ shadow: [``, `inner`, `none`, ee, Be, Pe] }],
                'shadow-color': [{ shadow: A() }],
                'inset-shadow': [{ 'inset-shadow': [`none`, u, Be, Pe] }],
                'inset-shadow-color': [{ 'inset-shadow': A() }],
                'ring-w': [{ ring: N() }],
                'ring-w-inset': [`ring-inset`],
                'ring-color': [{ ring: A() }],
                'ring-offset-w': [{ 'ring-offset': [U, q] }],
                'ring-offset-color': [{ 'ring-offset': A() }],
                'inset-ring-w': [{ 'inset-ring': N() }],
                'inset-ring-color': [{ 'inset-ring': A() }],
                'text-shadow': [{ 'text-shadow': [`none`, te, Be, Pe] }],
                'text-shadow-color': [{ 'text-shadow': A() }],
                opacity: [{ opacity: [U, J, K] }],
                'mix-blend': [
                    { 'mix-blend': [...le(), `plus-darker`, `plus-lighter`] },
                ],
                'bg-blend': [{ 'bg-blend': le() }],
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
                'mask-image-linear-pos': [{ 'mask-linear': [U, J, K] }],
                'mask-image-linear-from-pos': [{ 'mask-linear-from': F() }],
                'mask-image-linear-to-pos': [{ 'mask-linear-to': F() }],
                'mask-image-linear-from-color': [{ 'mask-linear-from': A() }],
                'mask-image-linear-to-color': [{ 'mask-linear-to': A() }],
                'mask-image-t-from-pos': [{ 'mask-t-from': F() }],
                'mask-image-t-to-pos': [{ 'mask-t-to': F() }],
                'mask-image-t-from-color': [{ 'mask-t-from': A() }],
                'mask-image-t-to-color': [{ 'mask-t-to': A() }],
                'mask-image-r-from-pos': [{ 'mask-r-from': F() }],
                'mask-image-r-to-pos': [{ 'mask-r-to': F() }],
                'mask-image-r-from-color': [{ 'mask-r-from': A() }],
                'mask-image-r-to-color': [{ 'mask-r-to': A() }],
                'mask-image-b-from-pos': [{ 'mask-b-from': F() }],
                'mask-image-b-to-pos': [{ 'mask-b-to': F() }],
                'mask-image-b-from-color': [{ 'mask-b-from': A() }],
                'mask-image-b-to-color': [{ 'mask-b-to': A() }],
                'mask-image-l-from-pos': [{ 'mask-l-from': F() }],
                'mask-image-l-to-pos': [{ 'mask-l-to': F() }],
                'mask-image-l-from-color': [{ 'mask-l-from': A() }],
                'mask-image-l-to-color': [{ 'mask-l-to': A() }],
                'mask-image-x-from-pos': [{ 'mask-x-from': F() }],
                'mask-image-x-to-pos': [{ 'mask-x-to': F() }],
                'mask-image-x-from-color': [{ 'mask-x-from': A() }],
                'mask-image-x-to-color': [{ 'mask-x-to': A() }],
                'mask-image-y-from-pos': [{ 'mask-y-from': F() }],
                'mask-image-y-to-pos': [{ 'mask-y-to': F() }],
                'mask-image-y-from-color': [{ 'mask-y-from': A() }],
                'mask-image-y-to-color': [{ 'mask-y-to': A() }],
                'mask-image-radial': [{ 'mask-radial': [J, K] }],
                'mask-image-radial-from-pos': [{ 'mask-radial-from': F() }],
                'mask-image-radial-to-pos': [{ 'mask-radial-to': F() }],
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
                'mask-image-conic-pos': [{ 'mask-conic': [U, J, K] }],
                'mask-image-conic-from-pos': [{ 'mask-conic-from': F() }],
                'mask-image-conic-to-pos': [{ 'mask-conic-to': F() }],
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
                'mask-repeat': [{ mask: j() }],
                'mask-size': [{ mask: se() }],
                'mask-type': [{ 'mask-type': [`alpha`, `luminance`] }],
                'mask-image': [{ mask: [`none`, J, K] }],
                filter: [{ filter: [``, `none`, J, K] }],
                blur: [{ blur: I() }],
                brightness: [{ brightness: [U, J, K] }],
                contrast: [{ contrast: [U, J, K] }],
                'drop-shadow': [{ 'drop-shadow': [``, `none`, d, Be, Pe] }],
                'drop-shadow-color': [{ 'drop-shadow': A() }],
                grayscale: [{ grayscale: [``, U, J, K] }],
                'hue-rotate': [{ 'hue-rotate': [U, J, K] }],
                invert: [{ invert: [``, U, J, K] }],
                saturate: [{ saturate: [U, J, K] }],
                sepia: [{ sepia: [``, U, J, K] }],
                'backdrop-filter': [{ 'backdrop-filter': [``, `none`, J, K] }],
                'backdrop-blur': [{ 'backdrop-blur': I() }],
                'backdrop-brightness': [{ 'backdrop-brightness': [U, J, K] }],
                'backdrop-contrast': [{ 'backdrop-contrast': [U, J, K] }],
                'backdrop-grayscale': [{ 'backdrop-grayscale': [``, U, J, K] }],
                'backdrop-hue-rotate': [{ 'backdrop-hue-rotate': [U, J, K] }],
                'backdrop-invert': [{ 'backdrop-invert': [``, U, J, K] }],
                'backdrop-opacity': [{ 'backdrop-opacity': [U, J, K] }],
                'backdrop-saturate': [{ 'backdrop-saturate': [U, J, K] }],
                'backdrop-sepia': [{ 'backdrop-sepia': [``, U, J, K] }],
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
                            J,
                            K,
                        ],
                    },
                ],
                'transition-behavior': [{ transition: [`normal`, `discrete`] }],
                duration: [{ duration: [U, `initial`, J, K] }],
                ease: [{ ease: [`linear`, `initial`, ne, J, K] }],
                delay: [{ delay: [U, J, K] }],
                animate: [{ animate: [`none`, h, J, K] }],
                backface: [{ backface: [`hidden`, `visible`] }],
                perspective: [{ perspective: [p, J, K] }],
                'perspective-origin': [{ 'perspective-origin': v() }],
                rotate: [{ rotate: L() }],
                'rotate-x': [{ 'rotate-x': L() }],
                'rotate-y': [{ 'rotate-y': L() }],
                'rotate-z': [{ 'rotate-z': L() }],
                scale: [{ scale: R() }],
                'scale-x': [{ 'scale-x': R() }],
                'scale-y': [{ 'scale-y': R() }],
                'scale-z': [{ 'scale-z': R() }],
                'scale-3d': [`scale-3d`],
                skew: [{ skew: B() }],
                'skew-x': [{ 'skew-x': B() }],
                'skew-y': [{ 'skew-y': B() }],
                transform: [{ transform: [J, K, ``, `none`, `gpu`, `cpu`] }],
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
                zoom: [{ zoom: [W, J, K] }],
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
                            J,
                            K,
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
                            J,
                            K,
                        ],
                    },
                ],
                fill: [{ fill: [`none`, ...A()] }],
                'stroke-w': [{ stroke: [U, Y, q, ke] }],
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
function Qe(...e) {
    return Ze(p(e));
}
var Q = o();
function $(e) {
    let t = (0, d.c)(5),
        { name: n, className: r } = e,
        i = r ?? ``,
        a;
    if (t[0] !== n || t[1] !== i) {
        let e = i.split(` `).filter($e).join(` `);
        ((a = Qe(`fa-solid`, `fa-${n}`, e)),
            (t[0] = n),
            (t[1] = i),
            (t[2] = a));
    } else a = t[2];
    let o;
    return (
        t[3] === a
            ? (o = t[4])
            : ((o = (0, Q.jsx)(`i`, { className: a, 'aria-hidden': `true` })),
              (t[3] = a),
              (t[4] = o)),
        o
    );
}
function $e(e) {
    return e !== `` && !/^(?:h|w)-/.test(e);
}
function et(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `envelope`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function tt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `lock`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function nt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `eye`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function rt(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `eye-slash`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function it(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `fingerprint`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function at(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `arrow-left`, className: n })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function ot(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, {
                  name: `circle-exclamation`,
                  className: n,
              })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
function st(e) {
    let t = (0, d.c)(2),
        { className: n } = e,
        r;
    return (
        t[0] === n
            ? (r = t[1])
            : ((r = (0, Q.jsx)($, { name: `trash-can`, className: n })),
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
            : ((r = (0, Q.jsx)($, {
                  name: `right-from-bracket`,
                  className: n,
              })),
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
            : ((r = (0, Q.jsx)($, {
                  name: `mobile-screen-button`,
                  className: n,
              })),
              (t[0] = n),
              (t[1] = r)),
        r
    );
}
var ut = n(e(), 1),
    dt = `tabunganku:theme`;
function ft() {
    return typeof document > `u`
        ? `light`
        : document.documentElement.classList.contains(`dark`)
          ? `dark`
          : `light`;
}
function pt(e) {
    (document.documentElement.classList.toggle(`dark`, e === `dark`),
        (document.documentElement.style.colorScheme = e));
    try {
        localStorage.setItem(dt, e);
    } catch {
        return;
    }
}
function mt() {
    let e = (0, d.c)(6),
        [t, n] = (0, ut.useState)(ft),
        r,
        i;
    (e[0] === t
        ? ((r = e[1]), (i = e[2]))
        : ((r = () => {
              pt(t);
          }),
          (i = [t]),
          (e[0] = t),
          (e[1] = r),
          (e[2] = i)),
        (0, ut.useEffect)(r, i));
    let a;
    e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((a = () => {
              n(ht);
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
function ht(e) {
    return e === `dark` ? `light` : `dark`;
}
function gt(e) {
    let t = (0, d.c)(7),
        { className: n } = e,
        { theme: r, toggleTheme: i } = mt(),
        a = r === `dark` ? `Aktifkan tema terang` : `Aktifkan tema gelap`,
        o = `icon-button flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${n ?? ``}`,
        s = `fa-solid ${r === `dark` ? `fa-sun` : `fa-moon`}`,
        c;
    t[0] === s
        ? (c = t[1])
        : ((c = (0, Q.jsx)(`i`, { className: s, 'aria-hidden': `true` })),
          (t[0] = s),
          (t[1] = c));
    let l;
    return (
        t[2] !== a || t[3] !== o || t[4] !== c || t[5] !== i
            ? ((l = (0, Q.jsx)(`button`, {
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
export {
    nt as a,
    tt as c,
    st as d,
    Qe as f,
    i as g,
    o as h,
    lt as i,
    ct as l,
    u as m,
    ot as n,
    rt as o,
    te as p,
    at as r,
    it as s,
    gt as t,
    et as u,
};
