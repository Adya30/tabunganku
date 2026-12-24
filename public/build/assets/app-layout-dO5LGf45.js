import {
    f as e,
    g as t,
    h as n,
    l as r,
    m as i,
    p as a,
    t as o,
} from './theme-toggle-DiO32vsF.js';
import { a as s, c, i as l, l as u, n as d, s as f } from './app-BFN4gIYf.js';
import { n as p, t as m } from './routes-DFz1Lnoc.js';
import { n as h, t as g } from './http-BYOmIIAq.js';
var _ = n(),
    v = u(s(), 1),
    y = (0, v.createContext)({});
function b(e) {
    let t = (0, v.useRef)(null);
    return (t.current === null && (t.current = e()), t.current);
}
var x = typeof window < `u` ? v.useLayoutEffect : v.useEffect,
    S = (0, v.createContext)(null);
function C(e, t) {
    e.indexOf(t) === -1 && e.push(t);
}
function w(e, t) {
    let n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
}
var T = (e, t, n) => (n > t ? t : n < e ? e : n),
    E = {},
    D = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?$/iu.test(e),
    O = (e) => typeof e == `object` && !!e,
    k = (e) => /^0[^.\s]+$/u.test(e);
function A(e) {
    let t;
    return () => (t === void 0 && (t = e()), t);
}
var j = (e) => e,
    ee = (...e) => e.reduce((e, t) => (n) => t(e(n))),
    te = (e, t, n) => {
        let r = t - e;
        return r ? (n - e) / r : 1;
    },
    ne = class {
        constructor() {
            this.subscriptions = [];
        }
        add(e) {
            return (C(this.subscriptions, e), () => this.remove(e));
        }
        remove(e) {
            w(this.subscriptions, e);
        }
        notify(e, t, n) {
            let r = this.subscriptions.length;
            if (r) {
                if (r === 1) this.subscriptions[0](e, t, n);
                else
                    for (let i = 0; i < r; i++) {
                        let r = this.subscriptions[i];
                        r && r(e, t, n);
                    }
            }
        }
        getSize() {
            return this.subscriptions.length;
        }
        clear() {
            this.subscriptions.length = 0;
        }
    },
    M = (e) => e * 1e3,
    N = (e) => e / 1e3,
    re = (e, t) => (t ? (1e3 / t) * e : 0),
    P = (e, t, n) => e * (3 * (1 - e) * ((1 - e) * t + e * n) + e * e);
function F(e, t, n, r) {
    return e === t && n === r
        ? j
        : (i) => {
              let a = 0,
                  o = 1,
                  s = i;
              for (let t = 0; ; t++) {
                  (s >= a && s <= o) || (s = (a + o) / 2);
                  let r = P(s, e, n) - i;
                  if (r * r < 1e-28 || t === 40) break;
                  (r > 0 ? (o = s) : (a = s),
                      (s -= (r * 1e-7) / (P(s + 1e-7, e, n) - i - r)));
              }
              return P(s, t, r);
          };
}
var I = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
    L = (e) => (t) => 1 - e(1 - t),
    R = F(0.33, 1.53, 0.69, 0.99),
    ie = L(R),
    ae = I(ie),
    oe = (e) =>
        e >= 1
            ? 1
            : (e *= 2) < 1
              ? 0.5 * ie(e)
              : 0.5 * (2 - 2 ** (-10 * (e - 1))),
    se = (e) => 1 - Math.sin(Math.acos(e)),
    ce = L(se),
    le = I(se),
    ue = F(0.42, 0, 1, 1),
    de = F(0, 0, 0.58, 1),
    fe = F(0.42, 0, 0.58, 1),
    pe = (e) => Array.isArray(e) && typeof e[0] != `number`,
    me = (e) => Array.isArray(e) && typeof e[0] == `number`,
    he = {
        linear: j,
        easeIn: ue,
        easeInOut: fe,
        easeOut: de,
        circIn: se,
        circInOut: le,
        circOut: ce,
        backIn: ie,
        backInOut: ae,
        backOut: R,
        anticipate: oe,
    },
    ge = (e) => typeof e == `string`,
    _e = (e) => {
        if (me(e)) {
            let [t, n, r, i] = e;
            return F(t, n, r, i);
        }
        return ge(e) ? he[e] : e;
    },
    z = { delta: 0, timestamp: 0, isProcessing: !1 },
    B;
function ve() {
    B = void 0;
}
var V = {
        now: () => (
            B === void 0 &&
                V.set(
                    z.isProcessing || E.useManualTiming
                        ? z.timestamp
                        : performance.now(),
                ),
            B
        ),
        set: (e) => {
            ((B = e), queueMicrotask(ve));
        },
    },
    ye = (e) => e.startsWith(`--`);
function be(e, t, n) {
    ye(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
var xe = (e, t, n) => e.animate(t, n),
    Se = (e, t, n) => new Animation(new KeyframeEffect(e, t, n));
function Ce(e, { repeat: t, repeatType: n = `loop` }, r, i = 1) {
    let a,
        o,
        s = 0;
    for (let t = 0; t < e.length; t++) {
        let n = e[t];
        n !== null && (s++ || (a = n), (o = n));
    }
    let c = i < 0 || (t && n !== `loop` && t % 2 == 1) ? 0 : s - 1;
    return !c || r === void 0 ? (c ? o : a) : r;
}
var we = (e, t, n = 10) => {
        let r = ``,
            i = Math.max(Math.round(t / n), 2);
        for (let t = 0; t < i; t++)
            r += Math.round(e(t / (i - 1)) * 1e4) / 1e4 + `, `;
        return `linear(${r.substring(0, r.length - 2)})`;
    },
    Te = 2e4;
function Ee(e, t = 50, n = Te, r) {
    let i = 0,
        a = e.next(i);
    for (r?.push(a.value); !a.done && i < n;)
        ((i += t), (a = e.next(i)), r?.push(a.value));
    return i >= n ? 1 / 0 : i;
}
function De(e, t = 100, n) {
    let { keyframes: r, velocity: i } = e,
        a = r && r[r.length - 1] - r[0],
        o = n({ ...e, velocity: i && a ? (i * t) / a : i, keyframes: [0, t] }),
        s = Math.min(Ee(o), Te);
    return {
        type: `keyframes`,
        ease: (e) => o.next(s * e).value / t,
        duration: N(s),
    };
}
var Oe = 100,
    ke = 10,
    Ae = 1,
    je = 800,
    Me = 0.3,
    Ne = 0.3,
    Pe = 0.01,
    Fe = 2,
    Ie = 0.005,
    Le = 0.5,
    Re = 0.01,
    ze = 10,
    Be = 0.05,
    Ve = (e) => (e < 0 ? 1 / Math.max(1 + e, Be) : Math.max(1 - e, Be));
function He(e, t) {
    if (!(e > 1)) return 1;
    let n = Math.sqrt(e * e - 1),
        r = e - n,
        i = e + n,
        a = 2 * n * Math.exp(-t) * (1 + t);
    return (
        Ge(
            (e) => i * Math.exp(-r * e) - r * Math.exp(-i * e) - a,
            (e) => Math.exp(-i * e) - Math.exp(-r * e),
            t,
        ) / t
    );
}
function Ue(e, t) {
    return e * Math.sqrt(1 - t * t);
}
var We = 12;
function Ge(e, t, n) {
    let r = n;
    for (let n = 1; n < We; n++) r -= e(r) / t(r);
    return r;
}
var H = 0.001;
function Ke({ duration: e = je, bounce: t = Me }) {
    let n,
        r,
        i = Ve(t);
    ((e = T(Re, ze, N(e))),
        i < 1
            ? ((n = (t) => {
                  let n = t * i,
                      r = n * e,
                      a = Ue(t, i),
                      o = Math.exp(-r);
                  return H - (n / a) * o;
              }),
              (r = (t) => {
                  let r = t * i * e,
                      a = i * i * t * t * e,
                      o = Math.exp(-r),
                      s = Ue(t * t, i);
                  return ((-n(t) + H > 0 ? -1 : 1) * -a * o) / s;
              }))
            : ((n = (t) => -0.001 + Math.exp(-t * e) * (t * e + 1)),
              (r = (t) => Math.exp(-t * e) * (-t * (e * e)))));
    let a = 5 / e,
        o = Ge(n, r, a),
        s = o * He(i, o * e),
        c = s * s;
    return { stiffness: c, damping: i * 2 * Math.sqrt(c), duration: M(e) };
}
var qe = (e, t) => (t ? e >= 0 : e > 0) && e < 1 / 0;
function Je(e, t) {
    if (qe(e, t)) return e;
}
function Ye(e) {
    let t = Je(e.stiffness),
        n = Je(e.damping, !0),
        r = Je(e.mass),
        i = {
            ...e,
            stiffness: t ?? Oe,
            damping: n ?? ke,
            mass: r ?? Ae,
            isResolvedFromDuration: !1,
            isTimeDefined:
                (t ?? n ?? r) === void 0 &&
                (e.duration !== void 0 || e.bounce !== void 0),
        };
    if (i.isTimeDefined) {
        if (e.visualDuration) {
            let t = Ve(e.bounce || 0),
                n =
                    ((2 * Math.PI) / (e.visualDuration * 1.2)) *
                    He(t, (2 * Math.PI) / 1.2);
            ((i.stiffness = n * n),
                (i.damping = 2 * t * Math.sqrt(i.stiffness)));
        } else (Object.assign(i, Ke(i)), (i.isResolvedFromDuration = !0));
        (qe(i.stiffness) && qe(i.damping, !0)) ||
            ((i.stiffness = Oe), (i.damping = ke));
    }
    return i;
}
function Xe(e = Ne, t = Me) {
    let n =
            typeof e == `object`
                ? e
                : { visualDuration: e, keyframes: [0, 1], bounce: t },
        r = n.keyframes[0],
        i = n.keyframes[n.keyframes.length - 1],
        a = { done: !1, value: r },
        {
            stiffness: o,
            damping: s,
            mass: c,
            duration: l,
            isResolvedFromDuration: u,
            isTimeDefined: d,
        } = Ye(n),
        f = (e) => (u ? 0 : -N(e)),
        p = s / (2 * Math.sqrt(o * c)),
        m = N(Math.sqrt(o / c)),
        h = p * m,
        g = {
            target: i,
            delta: i - r,
            velocity: f(n.velocity) || 0,
            restSpeed: 0,
            restDelta: 0,
        },
        _ = () => {
            let e = Math.abs(g.delta) < 5;
            ((g.restSpeed = n.restSpeed || (e ? Pe : Fe)),
                (g.restDelta = n.restDelta || (e ? Ie : Le)));
        };
    _();
    let v, y, b;
    if (p < 1) {
        let e = Ue(m, p),
            t = { A: 0, sinC: 0, cosC: 0, t: -1, env: 0, sin: 0, cos: 0 };
        b = () => {
            ((t.A = (g.velocity + h * g.delta) / e),
                (t.sinC = h * t.A + g.delta * e),
                (t.cosC = h * g.delta - t.A * e));
        };
        let n = (n) => {
            n !== t.t &&
                ((t.t = n),
                (t.env = Math.exp(-h * n)),
                (t.sin = Math.sin(e * n)),
                (t.cos = Math.cos(e * n)));
        };
        ((v = (e) => (
            n(e),
            g.target - t.env * (t.A * t.sin + g.delta * t.cos)
        )),
            (y = (e) => (n(e), t.env * (t.sinC * t.sin + t.cosC * t.cos))));
    } else if (p === 1) {
        let e = { C: 0 };
        ((b = () => {
            e.C = g.velocity + m * g.delta;
        }),
            (v = (t) => g.target - Math.exp(-m * t) * (g.delta + e.C * t)),
            (y = (t) => Math.exp(-m * t) * (m * e.C * t - g.velocity)));
    } else {
        let e = m * Math.sqrt(p * p - 1),
            t = h - e,
            n = h + e,
            r = e < 1 || d ? 1 / 0 : 300 / e,
            i = (e, t) => Math.exp(t > r ? (h - e) * r - h * t : -e * t),
            a = { S: 0, F: 0 };
        ((b = () => {
            let t = (g.velocity + h * g.delta) / e;
            ((a.S = (g.delta + t) / 2), (a.F = (g.delta - t) / 2));
        }),
            (v = (e) => g.target - a.S * i(t, e) - a.F * i(n, e)),
            (y = (e) => t * a.S * i(t, e) + n * a.F * i(n, e)));
    }
    b();
    let x = (u && l) || null,
        S = {
            calculatedDuration: x,
            retarget: (e, t) => {
                ((g.target = e[e.length - 1]),
                    (g.delta = g.target - e[0]),
                    (g.velocity = f(t)),
                    (n.restSpeed && n.restDelta) || _(),
                    (S.calculatedDuration = x),
                    (a.done = !1),
                    b());
            },
            velocity: (e) => M(y(e)),
            next: (e) => {
                let t = v(e);
                if (u) a.done = e >= l;
                else {
                    let n = M(y(e));
                    a.done =
                        Math.abs(n) <= g.restSpeed &&
                        Math.abs(g.target - t) <= g.restDelta;
                }
                return ((a.value = a.done ? g.target : t), a);
            },
            toString: () => {
                let e = Math.min(Ee(S), Te),
                    t = we((t) => S.next(e * t).value, e, 30);
                return e + `ms ` + t;
            },
        };
    return S;
}
var Ze = Object.assign(Xe, {
    applyToOptions: (e) => {
        let t = De(e, 100, Xe);
        return (
            (e.ease = t.ease),
            (e.duration = M(t.duration)),
            (e.type = `keyframes`),
            e
        );
    },
});
function Qe({
    keyframes: e,
    velocity: t = 0,
    power: n = 0.8,
    timeConstant: r = 325,
    bounceDamping: i = 10,
    bounceStiffness: a = 500,
    modifyTarget: o,
    min: s,
    max: c,
    restDelta: l = 0.5,
    restSpeed: u,
}) {
    let d = e[0],
        f = { done: !1, value: d },
        p = (e) => e < s || e > c,
        m = (e) =>
            s === void 0
                ? c
                : c === void 0 || Math.abs(s - e) < Math.abs(c - e)
                  ? s
                  : c,
        h = n * t,
        g = d + h,
        _ = o ? o(g) : g;
    _ !== g && (h = _ - d);
    let v = (e) => -h * Math.exp(-e / r),
        y = (e) => {
            let t = v(e);
            ((f.done = Math.abs(t) <= l),
                (f.value = f.done ? _ : e ? _ + t : d));
        },
        b,
        x,
        S = (e) => {
            p(f.value) &&
                ((b = e),
                (x = Ze({
                    keyframes: [f.value, m(f.value)],
                    velocity: (-v(e) / r) * 1e3,
                    damping: i,
                    stiffness: a,
                    restDelta: l,
                    restSpeed: u,
                })));
        };
    return (
        S(0),
        {
            calculatedDuration: null,
            next: (e) => {
                let t = !1;
                return (
                    !x && b === void 0 && ((t = !0), y(e), S(e)),
                    b !== void 0 && e >= b ? x.next(e - b) : (!t && y(e), f)
                );
            },
        }
    );
}
var $e = [
    `setup`,
    `read`,
    `resolveKeyframes`,
    `preUpdate`,
    `update`,
    `preRender`,
    `render`,
    `postRender`,
];
function et(e) {
    let t = new Set(),
        n = new Set(),
        r = !1,
        i = !1,
        a,
        o = new Set(),
        s;
    function c(t) {
        o.has(t) && (n.add(t), e());
        try {
            (a = t)(s);
        } catch (e) {
            queueMicrotask(() => {
                throw e;
            });
        }
    }
    let l = {
        schedule: (e, i = !1, s = !1) => {
            let c = s && r,
                l = c ? t : n;
            return (i && o.add(e), c && e !== a && l.delete(e), l.add(e), e);
        },
        cancel: (e) => {
            (n.delete(e), o.delete(e));
        },
        process: (e) => {
            if (((s = e), r)) {
                i = !0;
                return;
            }
            r = !0;
            let o = t;
            ((t = n),
                (n = o),
                t.forEach(c),
                t.clear(),
                (a = void 0),
                (r = !1),
                i && ((i = !1), l.process(e)));
        },
    };
    return l;
}
var tt = 40;
function nt(e, t, n = { delta: 0, timestamp: 0, isProcessing: !1 }) {
    let r = !1,
        i = !0,
        a = () => (r = !0),
        o = {},
        s = {};
    for (let e of $e) {
        let t = (o[e] = et(a));
        s[e] = (e, n = !1, i = !1) => (r || _(), t.schedule(e, n, i));
    }
    let {
            setup: c,
            read: l,
            resolveKeyframes: u,
            preUpdate: d,
            update: f,
            preRender: p,
            render: m,
            postRender: h,
        } = o,
        g = () => {
            let a = E.useManualTiming,
                o = a ? n.timestamp : performance.now();
            ((r = !1),
                a ||
                    (n.delta = i
                        ? 1e3 / 60
                        : Math.max(Math.min(o - n.timestamp, tt), 1)),
                (n.timestamp = o),
                (n.isProcessing = !0),
                c.process(n),
                l.process(n),
                u.process(n),
                d.process(n),
                f.process(n),
                p.process(n),
                m.process(n),
                h.process(n),
                (n.isProcessing = !1),
                r && t && ((i = !1), e(g)));
        },
        _ = () => {
            ((r = !0), (i = !0), n.isProcessing || e(g));
        };
    return {
        schedule: s,
        cancel: (e) => {
            for (let t = 0; t < $e.length; t++) o[$e[t]].cancel(e);
        },
        state: n,
        steps: o,
    };
}
var rt = nt(
        typeof requestAnimationFrame < `u` ? requestAnimationFrame : j,
        !0,
        z,
    ),
    U = rt.schedule,
    W = rt.cancel,
    G = rt.steps,
    it = (e) => {
        let t = ({ timestamp: t }) => e(t);
        return {
            start: (e = !0) => U.update(t, e),
            stop: () => W(t),
            now: () => (z.isProcessing ? z.timestamp : V.now()),
        };
    },
    K = (e) => Math.round(e * 1e5) / 1e5,
    at = (e) => (t) => typeof t == `string` && t.startsWith(e),
    ot = at(`--`),
    st = at(`var(--`),
    ct = (e) => (st(e) ? lt.test(e.split(`/*`)[0].trim()) : !1),
    lt =
        /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ut(e) {
    return typeof e == `string` && e.split(`/*`)[0].includes(`var(--`);
}
var dt = (e) => typeof e == `number`,
    ft = { test: dt, parse: parseFloat, transform: (e) => e },
    pt = { test: dt, parse: parseFloat, transform: (e) => T(0, 1, e) },
    mt = { test: dt, parse: parseFloat, transform: (e) => e, default: 1 },
    ht = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/giu,
    gt =
        /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))$/iu,
    _t = (e, t) => (n) =>
        !!(
            (typeof n == `string` && gt.test(n) && n.startsWith(e)) ||
            (t && n != null && Object.prototype.hasOwnProperty.call(n, t))
        ),
    vt = (e, t, n) => (r) => {
        if (typeof r != `string`) return r;
        let [i, a, o, s] = r.match(ht);
        return {
            [e]: parseFloat(i),
            [t]: parseFloat(a),
            [n]: parseFloat(o),
            alpha: s === void 0 ? 1 : parseFloat(s),
        };
    },
    yt = {
        test: (e) => typeof e == `number`,
        parse: parseFloat,
        transform: (e) => Math.round(T(0, 255, e)),
    },
    bt = ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
        `rgba(` +
        yt.transform(e) +
        `, ` +
        yt.transform(t) +
        `, ` +
        yt.transform(n) +
        `, ` +
        K(pt.transform(r)) +
        `)`,
    xt = {
        test: _t(`rgb`, `red`),
        parse: vt(`red`, `green`, `blue`),
        transform: bt,
    },
    St = (e, t, n) => {
        let r = e.substring(1 + t * n, 1 + (t + 1) * n);
        return n > 1 ? r : r + r;
    };
function Ct(e) {
    let t = e.length > 5 ? 2 : 1,
        n = St(e, 3, t);
    return {
        red: parseInt(St(e, 0, t), 16),
        green: parseInt(St(e, 1, t), 16),
        blue: parseInt(St(e, 2, t), 16),
        alpha: n ? parseInt(n, 16) / 255 : 1,
    };
}
var wt = { test: _t(`#`), parse: Ct, transform: bt },
    Tt = (e) => ({
        test: (t) =>
            typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
        parse: parseFloat,
        transform: (t) => `${t}${e}`,
    }),
    Et = Tt(`deg`),
    Dt = Tt(`%`),
    q = Tt(`px`),
    Ot = Tt(`vh`),
    kt = Tt(`vw`),
    At = {
        ...Dt,
        parse: (e) => Dt.parse(e) / 100,
        transform: (e) => Dt.transform(e * 100),
    },
    jt = {
        test: _t(`hsl`, `hue`),
        parse: vt(`hue`, `saturation`, `lightness`),
        transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
            `hsla(` +
            Math.round(e) +
            `, ` +
            Dt.transform(K(t)) +
            `, ` +
            Dt.transform(K(n)) +
            `, ` +
            K(pt.transform(r)) +
            `)`,
    },
    Mt = {
        test: (e) => xt.test(e) || wt.test(e) || jt.test(e),
        parse: (e) =>
            xt.test(e) ? xt.parse(e) : jt.test(e) ? jt.parse(e) : wt.parse(e),
        transform: (e) =>
            typeof e == `string`
                ? e
                : e.hasOwnProperty(`red`)
                  ? xt.transform(e)
                  : jt.transform(e),
        getAnimatableNone: (e) => {
            let t = Mt.parse(e);
            return ((t.alpha = 0), Mt.transform(t));
        },
    },
    Nt = /-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?/,
    Pt =
        /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\))/i;
function Ft(e) {
    return isNaN(e) && typeof e == `string` && Vt(e);
}
var J = `number`,
    It = `color`,
    Lt = `var`,
    Rt = `var(`,
    zt = '${}',
    Bt =
        /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+(?:e[-+]?\d+)?%?[,\s]+){2}-?[\d.]+(?:e[-+]?\d+)?%?\s*(?:[,/]\s*)?(?:(?:\b\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)(?:e[-+]?\d+)?(?![a-z]*\()/giu;
function Vt(e) {
    let t = e.toString();
    return Nt.test(t) || Pt.test(t);
}
function Ht(e) {
    let t = e.toString(),
        n = [],
        r = { color: [], number: [], var: [] },
        i = [],
        a = 0;
    return {
        values: n,
        split: t
            .replace(
                Bt,
                (e) => (
                    Mt.test(e)
                        ? (r.color.push(a), i.push(It), n.push(Mt.parse(e)))
                        : e.startsWith(Rt)
                          ? (r.var.push(a), i.push(Lt), n.push(e))
                          : (r.number.push(a),
                            i.push(J),
                            n.push(parseFloat(e))),
                    ++a,
                    zt
                ),
            )
            .split(zt),
        indexes: r,
        types: i,
    };
}
function Ut(e) {
    return Ht(e).values;
}
function Wt({ split: e, types: t }) {
    let n = e.length;
    return (r) => {
        let i = ``;
        for (let a = 0; a < n; a++)
            if (((i += e[a]), r[a] !== void 0)) {
                let e = t[a];
                i += e === J ? K(r[a]) : e === It ? Mt.transform(r[a]) : r[a];
            }
        return i;
    };
}
function Gt(e) {
    return Wt(Ht(e));
}
var Kt = (e, t) =>
    typeof e == `number`
        ? t?.trim().endsWith(`/`)
            ? e
            : 0
        : Mt.test(e)
          ? Mt.getAnimatableNone(e)
          : e;
function qt(e) {
    let t = Ht(e);
    return Wt(t)(t.values.map((e, n) => Kt(e, t.split[n])));
}
var Jt = { test: Ft, parse: Ut, createTransformer: Gt, getAnimatableNone: qt };
function Yt(e, t, n) {
    return (
        n < 0 && (n += 1),
        n > 1 && --n,
        n < 1 / 6
            ? e + (t - e) * 6 * n
            : n < 1 / 2
              ? t
              : n < 2 / 3
                ? e + (t - e) * (2 / 3 - n) * 6
                : e
    );
}
function Xt({ hue: e, saturation: t, lightness: n, alpha: r }) {
    ((e /= 360), (t /= 100), (n /= 100));
    let i = 0,
        a = 0,
        o = 0;
    if (!t) i = a = o = n;
    else {
        let r = n < 0.5 ? n * (1 + t) : n + t - n * t,
            s = 2 * n - r;
        ((i = Yt(s, r, e + 1 / 3)),
            (a = Yt(s, r, e)),
            (o = Yt(s, r, e - 1 / 3)));
    }
    return {
        red: Math.round(i * 255),
        green: Math.round(a * 255),
        blue: Math.round(o * 255),
        alpha: r,
    };
}
function Zt(e, t) {
    return (n) => (n > 0 ? t : e);
}
var Y = (e, t, n) => e + (t - e) * n,
    Qt = (e, t) => (n) => Y(e, t, n),
    $t = (e, t, n) => {
        let r = e * e,
            i = n * (t * t - r) + r;
        return i < 0 ? 0 : Math.sqrt(i);
    },
    en = [wt, xt, jt],
    tn = (e) => en.find((t) => t.test(e));
function nn(e) {
    let t = tn(e);
    if (!t) return !1;
    let n = t.parse(e);
    return (t === jt && (n = Xt(n)), n);
}
var rn = (e, t) => {
        let n = nn(e),
            r = nn(t);
        if (!n || !r) return Zt(e, t);
        let i = { ...n };
        return (e) => (
            (i.red = $t(n.red, r.red, e)),
            (i.green = $t(n.green, r.green, e)),
            (i.blue = $t(n.blue, r.blue, e)),
            (i.alpha = Y(n.alpha, r.alpha, e)),
            xt.transform(i)
        );
    },
    an = new Set([`none`, `hidden`]);
function on(e, t) {
    return an.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function sn(e) {
    return typeof e == `number`
        ? Qt
        : typeof e == `string`
          ? ct(e)
              ? Zt
              : Mt.test(e)
                ? rn
                : un
          : Array.isArray(e)
            ? cn
            : typeof e == `object`
              ? Mt.test(e)
                  ? rn
                  : ln
              : Zt;
}
function cn(e, t) {
    let n = [...e],
        r = n.length,
        i = e.map((e, n) => sn(e)(e, t[n]));
    return (e) => {
        for (let t = 0; t < r; t++) n[t] = i[t](e);
        return n;
    };
}
function ln(e, t) {
    let n = { ...e, ...t },
        r = {};
    for (let i in n)
        e[i] !== void 0 && t[i] !== void 0 && (r[i] = sn(e[i])(e[i], t[i]));
    return (e) => {
        for (let t in r) n[t] = r[t](e);
        return n;
    };
}
function X(e, t) {
    let n = [],
        r = { color: 0, var: 0, number: 0 };
    for (let i = 0; i < t.values.length; i++) {
        let a = t.types[i],
            o = e.indexes[a][r[a]],
            s = e.values[o] ?? 0;
        ((n[i] = s), r[a]++);
    }
    return n;
}
var un = (e, t) => {
        let n = Ht(e),
            r = Ht(t);
        return n.indexes.var.length === r.indexes.var.length &&
            n.indexes.color.length === r.indexes.color.length &&
            n.indexes.number.length >= r.indexes.number.length
            ? (an.has(e) && !r.values.length) || (an.has(t) && !n.values.length)
                ? on(e, t)
                : ee(cn(X(n, r), r.values), Wt(r))
            : Zt(e, t);
    },
    dn = /^(-?(?:\d+(?:\.\d*)?|\.\d+))([a-z%]*)$/iu;
function fn(e, t) {
    let n = dn.exec(e);
    if (!n) return;
    let r = dn.exec(t);
    if (!r || n[2] !== r[2]) return;
    let i = n[2],
        a = parseFloat(n[1]),
        o = parseFloat(r[1]);
    return (e) => K(Y(a, o, e)) + i;
}
function pn(e, t, n) {
    if (typeof e == `number` && typeof t == `number` && typeof n == `number`)
        return Y(e, t, n);
    if (typeof e == `string` && typeof t == `string`) {
        let n = fn(e, t);
        if (n) return n;
    }
    return sn(e)(e, t);
}
function mn(e, t, n) {
    let r = [],
        i = E.mix || pn,
        a = e.length - 1;
    for (let o = 0; o < a; o++) {
        let a = n?.(e[o], e[o + 1]) || i(e[o], e[o + 1]);
        (t && (a = ee(Array.isArray(t) ? t[o] || j : t, a)), r.push(a));
    }
    return r;
}
function hn(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
    let a = e.length;
    if (a === 1) return () => t[0];
    if (a === 2 && t[0] === t[1]) return () => t[1];
    let o = e[0] === e[1];
    e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
    let s = mn(t, r, i),
        c = s.length,
        l = (n) => {
            if (o && n < e[0]) return t[0];
            let r = 0;
            if (c > 1) for (; r < e.length - 2 && !(n < e[r + 1]); r++);
            let i = te(e[r], e[r + 1], n);
            return s[r](i);
        };
    return n ? (t) => l(T(e[0], e[a - 1], t)) : l;
}
function gn(e) {
    let t = [0],
        n = e.length - 1;
    for (let e = 1; e <= n; e++) t.push(e / n);
    return t;
}
function _n(e, t) {
    return e.map((e) => e * t);
}
function vn(e, t) {
    return e.map(() => t || fe).splice(0, e.length - 1);
}
function yn(e) {
    return bn(e, pn, hn);
}
function bn(
    {
        duration: e = 300,
        keyframes: t,
        times: n,
        ease: r = `easeInOut`,
        mixer: i,
    },
    a,
    o,
) {
    let s = typeof t[0] == `number` ? void 0 : i,
        c = pe(r) ? r.map(_e) : _e(r) || fe,
        l = { done: !1, value: t[0] },
        u = o ? -1 : 0;
    if (o && !s) {
        for (let e = 1; e < t.length; e++)
            if (t[e] !== t[e - 1]) {
                if (u >= 0) {
                    u = -2;
                    break;
                }
                u = e - 1;
            }
    }
    let d = n && n.length === t.length ? n : gn(t);
    if (u >= 0 || !o) {
        let n = d[u] * e,
            r = d[u + 1] * e,
            i = t[u],
            o = t[u + 1],
            s = Array.isArray(c) ? c[u] : c,
            f = (E.mix || a)(i, o),
            p = t.length - 2;
        return {
            calculatedDuration: e,
            next: (t) => (
                (l.value =
                    u && t < n
                        ? f(0)
                        : u < p && (t >= r || !e)
                          ? typeof o == `number`
                              ? o
                              : f(1)
                          : f(
                                s(
                                    t >= r || !e
                                        ? 1
                                        : t <= n
                                          ? 0
                                          : (t - n) / (r - n),
                                ),
                            )),
                (l.done = t >= e),
                l
            ),
        };
    }
    let f = o(_n(d, e), t, { ease: Array.isArray(c) ? c : vn(t, c), mixer: s });
    return {
        calculatedDuration: e,
        next: (t) => ((l.value = f(t)), (l.done = t >= e), l),
    };
}
var xn = { decay: Qe, inertia: Qe, spring: Ze };
function Sn(e, t) {
    let { type: n } = e;
    typeof n == `string` &&
        (e.type = n === `tween` || n === `keyframes` ? t : xn[n]);
}
function Cn(e, t) {
    let { options: n } = e;
    Sn(n, yn);
    let {
            type: r,
            repeat: i = 0,
            repeatDelay: a = 0,
            repeatType: o,
            velocity: s = 0,
        } = n,
        { keyframes: c } = n,
        l = r || yn;
    if (t && l === yn && o !== `mirror`) {
        (wn(e, n.duration ?? 300, i, a),
            (e.generator = void 0),
            (e.mixKeyframes = void 0));
        return;
    }
    if (((e.mixKeyframes = void 0), l !== yn && typeof c[0] != `number`)) {
        let t = n.mixer?.(c[0], c[1]) || pn(c[0], c[1]);
        ((e.mixKeyframes = (e) => t(e / 100)), (c = [0, 100]));
    }
    let u = l(c === n.keyframes ? n : { ...n, keyframes: c });
    (o === `mirror` &&
        (e.mirroredGenerator = l({
            ...n,
            keyframes: [...c].reverse(),
            velocity: -s,
        })),
        u.calculatedDuration === null && (u.calculatedDuration = Ee(u)),
        wn(e, u.calculatedDuration, i, a),
        (e.generator = u));
}
function wn(e, t, n, r) {
    ((e.calculatedDuration = t),
        (e.resolvedDuration = t + r),
        (e.totalDuration = e.resolvedDuration * (n + 1) - r));
}
function Tn(e, t, n) {
    let {
            generator: r,
            totalDuration: i,
            mixKeyframes: a,
            mirroredGenerator: o,
            resolvedDuration: s,
        } = e,
        { keyframes: c, repeat: l, repeatType: u, repeatDelay: d } = e.options;
    if (n) {
        let t = (e.delayState ||= { done: !1, value: void 0 });
        return ((t.value = c[0]), t);
    }
    let f = t,
        p = r;
    if (l) {
        let e = Math.min(t, i) / s,
            n = Math.floor(e),
            r = e % 1;
        (!r && e >= 1 && (r = 1),
            r === 1 && n--,
            (n = Math.min(n, l + 1)),
            n % 2 &&
                (u === `reverse`
                    ? ((r = 1 - r), d && (r -= d / s))
                    : u === `mirror` && (p = o)),
            (f = T(0, 1, r) * s));
    }
    let m = p.next(f);
    return (a && (m.value = a(m.value)), m);
}
var En = 40,
    Dn = (e, t) => (t - e > En && !E.useManualTiming ? t : e);
function On(e, t) {
    return {
        kind: e,
        animation: t,
        timestamp: V.now(),
        frameTimestamp: z.timestamp,
        frameIsProcessing: z.isProcessing,
    };
}
function kn(e, t, n) {
    let r = globalThis.__MOTION_INSPECT__;
    if (r)
        try {
            r({ ...On(`animation-start`, e), options: n ? { ...t, ...n } : t });
        } catch {}
}
function An(e, t) {
    let n = globalThis.__MOTION_INSPECT__;
    if (n)
        try {
            n({ ...On(`layout-animation-start`, e), node: t });
        } catch {}
}
var jn = class {
        constructor() {
            this.isResolved = !1;
        }
        get finished() {
            return (this._finished ||= this.isResolved
                ? Promise.resolve()
                : new Promise((e) => {
                      this._resolve = e;
                  }));
        }
        updateFinished() {
            ((this._finished = this._resolve = void 0), (this.isResolved = !1));
        }
        notifyFinished() {
            ((this.isResolved = !0), this._resolve?.());
        }
        then(e, t) {
            return this.finished.then(e, t);
        }
    },
    Mn = new WeakMap(),
    Nn = {},
    Pn = new Set(),
    Fn = 0,
    In = (e, t) => {
        (t ? Pn.add(e) : Pn.delete(e), (Fn = Pn.size));
    },
    Ln = new Map(),
    Rn = new Map(),
    zn = (e) => e.size >= 6,
    Bn = () => zn(Rn) || zn(Ln),
    Vn = (e) => (zn(Rn) && Rn.has(e)) || (zn(Ln) && Ln.has(e)),
    Hn = new Set(),
    Un = 1e3 / 60,
    Wn = Un,
    Gn = 0,
    Kn = 0,
    qn = 0,
    Jn = 0,
    Yn = 0,
    Xn = 0,
    Zn = 0,
    Qn,
    $n = () => (Jn = performance.now()),
    er = 4,
    tr = () => {
        let e = performance.now();
        if (!qn || e - Jn > 500) return (Zn = 0);
        ((Xn += Math.max(e - Zn - er - 1, 0)), (Zn = e), setTimeout(tr, er));
    },
    nr = { computer: 2e3, touch: 100, max: 500 },
    rr,
    ir = () =>
        typeof matchMedia < `u` &&
        (rr ||= matchMedia(`(pointer:coarse)`)).matches,
    ar = (e) => Math.max(Rn.size, Ln.size) > e,
    or = () => ar(ir() ? nr.touch : nr.computer),
    sr = (e) =>
        Wn > Un * e &&
        Gn >
            (ar(nr.max) && ir()
                ? ar(nr.max * 2)
                    ? 1 / 0
                    : Un
                : Math.max(Un, Kn) / 4),
    cr = !1,
    lr = 0,
    ur = 0,
    dr = 30,
    fr = (e) => e.schedule(!0),
    pr = (e) => {
        ((cr = e),
            (lr = 12),
            (ur = 0),
            e ? (Hn.forEach(fr), Hn.clear()) : Pn.forEach(gr));
    },
    mr = () => {
        let { timestamp: e } = z;
        if (
            (qn &&
                e - qn < 500 &&
                ((Wn += (Math.min(e - qn, 100) - Wn) * 0.1),
                (Gn += (Math.max(Xn - Yn, 0) - Gn) * 0.1),
                (Kn += (Yn - Kn) * 0.1),
                (Un = Math.max(4, Math.min(Un, Wn)))),
            (qn = e),
            (Xn = 0),
            (Yn = (Jn = performance.now()) - e),
            !Qn &&
                typeof MessageChannel < `u` &&
                typeof requestAnimationFrame < `u`)
        ) {
            let e = new MessageChannel();
            ((Qn = e.port2),
                (e.port1.onmessage = () => {
                    ((Yn += performance.now() - Jn), requestAnimationFrame($n));
                }));
        }
        (Zn || ((Zn = Jn), setTimeout(tr, er)),
            Qn?.postMessage(0),
            (lr && --lr) ||
                (cr
                    ? sr(1.1)
                        ? (ur = 0)
                        : ++ur >= dr && ((dr *= 2), pr(!1))
                    : sr(1.25)
                      ? pr(!0)
                      : Pn.forEach(gr)));
    },
    hr = (e) => !!(Nn.mark = yr) && Bn() && !cr && or() && !!Hn.add(e),
    gr = (e) => e.isScrolling || (hr(e) && e.demote(!0)),
    _r = (e) => Hn.delete(e),
    vr = () => {
        ((Ln = Rn),
            (Rn = new Map()),
            Ln.forEach(
                (e, t) => e?.animation?.state === `running` && Rn.set(t, e),
            ),
            Bn() && or()
                ? mr()
                : (pr(!0),
                  (cr = !1),
                  (lr = qn = Gn = Kn = 0),
                  (Wn = Un = 1e3 / 60),
                  (dr = 30)),
            Ln.size ? U.postRender(vr) : (qn = 0));
    },
    yr = (e, t) => {
        Rn.has(e)
            ? t && Rn.set(e, t)
            : (Rn.size || U.postRender(vr), Rn.set(e, t));
    },
    br = class extends jn {
        constructor(e, t, n, r, i) {
            (super(),
                (this.parent = e),
                (this.options = t),
                (this.value = n),
                (this.plan = r),
                (this.onDone = i),
                (this.name = t.name),
                (this.calculatedDuration =
                    this.resolvedDuration =
                    this.totalDuration =
                        0),
                (this.stop = () => wr(this)));
        }
        update(e) {
            (this.value.set(e), this.plan.transition.onUpdate?.(e));
        }
        init() {
            ((this.resolver = void 0),
                this.isStopped ||
                    ((this.isReady = !0),
                    this.composition &&
                        (this.canAccelerate = this.composition.canAccelerate(
                            this.options,
                        )),
                    Cn(this, this.canAccelerate),
                    this.parent.onTrackReady(this),
                    this.composition &&
                        this.parent.state === `running` &&
                        xr(this)));
        }
        at(e) {
            return (
                (this.scrollTimeline && this.group?.scrollTime(this)) ??
                Rr(this.parent, this, Er(this.parent, e))
            );
        }
        sampleAt(e, t) {
            return this.sampleTime(this.at(e), t);
        }
        sampleTime(e, t, n) {
            this.generator || Cn(this);
            let { options: r, totalDuration: i } = this;
            return (
                (e -= r.delay || 0),
                !n && e >= i && r.type !== Qe
                    ? Ce(r.keyframes, r, t ? void 0 : r.finalKeyframe)
                    : Tn(this, Math.max(e, 0), e < 0).value
            );
        }
        isAccelerated() {
            let { group: e } = this;
            return (
                e &&
                !e.isJS &&
                this.canAccelerate &&
                !this.isDone &&
                e.tracks.has(this)
            );
        }
        demote() {
            let { parent: e } = this;
            this.native &&
                (Br(e, this),
                this.generator || Cn(this),
                e.state === `running` && e.driver?.start());
        }
        schedule() {
            let { parent: e, pooled: t } = this;
            if (
                !(
                    this.native ||
                    this.isDone ||
                    this.isStopped ||
                    e.isStopped ||
                    e.isCancelled ||
                    e.unfollow ||
                    !t
                )
            )
                try {
                    let n = Mr(this, ...t);
                    ((n.playbackRate = e.playbackSpeed), Nr(e, n));
                } catch {}
        }
        sync() {
            Ir(this, (e) => this.sampleAt(e, !0));
        }
        get grouped() {
            return this.parent;
        }
        liveValue() {
            return (this.native && !this.isDone) || this.isAccelerated()
                ? this.sampleAt(V.now())
                : void 0;
        }
        get state() {
            return this.isDone
                ? `finished`
                : this.isStopped
                  ? `idle`
                  : this.parent.state;
        }
        get startTime() {
            return this.parent.startTime;
        }
        get speed() {
            return this.parent.playbackSpeed;
        }
        set speed(e) {
            this.parent.speed = e;
        }
        complete() {
            this.isDone ||
                (this.update(
                    this.options.type === Qe
                        ? this.sampleAt(V.now())
                        : Cr(this),
                ),
                Sr(this));
        }
    };
function xr(e) {
    Pr(e.parent, V.now());
    let t = (e.group = e.composition.join(e));
    t.isJS || t.schedule(!1);
}
function Sr(e) {
    let { parent: t, group: n } = e;
    (e.isDone || t.numDone++,
        (e.isDone = !0),
        e.notifyFinished(),
        e.onDone(),
        e.pooled && _r(e),
        e.plan.transition.onComplete?.(),
        n && !n.isFinishing && n.release(e),
        (e.native || n) && Vr(t));
}
function Cr(e) {
    let { options: t } = e;
    return Ce(t.keyframes, t, t.finalKeyframe, e.parent.playbackSpeed);
}
function wr(e) {
    e.isStopped ||
        (e.parent.state === `idle` || e.options.onStop?.(),
        (e.isStopped = !0),
        e.resolver?.cancel(),
        Gr(e),
        Xr(e.parent, e));
}
var Tr = class extends jn {
    constructor(e) {
        (super(),
            (this.state = `idle`),
            (this.playbackSpeed = 1),
            (this.tracks = []),
            (this.startTime = this.holdTime = null),
            (this.calculatedDuration =
                this.totalDuration =
                this.currentTime =
                this.numPending =
                this.numDone =
                this.numOut =
                    0),
            (this.options = { driver: e }),
            (this.stop = () => this.stopAnimation()));
    }
    updateTime(e) {
        this.currentTime =
            this.holdTime ??
            Math.round(e - this.startTime) * this.playbackSpeed;
    }
    add(e, t, n, r) {
        let i = new br(this, e, t, n, r);
        return (this.tracks.push(i), this.numPending++, i);
    }
    onTrackReady(e, t = e) {
        (kn(t, e.options), this.numPending--, this.js?.start());
        let { calculatedDuration: n, totalDuration: r, options: i } = e;
        n > this.calculatedDuration && (this.calculatedDuration = n);
        let a = r + (i.delay || 0);
        a > this.totalDuration && (this.totalDuration = a);
    }
    start() {
        (Hr(this),
            this.options.autoplay === !1 ? Ur(this) : Wr(this, !1, !0),
            Fr(this, (e) => Nr(this, e)));
    }
    pool(e, t, n) {
        if (
            e.name === `transform` &&
            !n[0].pseudoElement &&
            ((e.pooled = [t, n]), hr(e))
        )
            return e.init();
        e.resolver = void 0;
        let r = Ar(e, n),
            i;
        r && Or?.[0] === this && Or[1] === t && Or[2] === r
            ? ((Or[4][e.name] = e.options.keyframes),
              (i = Or[3]),
              jr.set(i, (jr.get(i) || 1) + 1),
              i.effect.setKeyframes(Or[4]),
              $r((e.native = i), e))
            : ((i = Mr(e, t, n)),
              r &&
                  i.effect.setKeyframes &&
                  (Or || queueMicrotask(() => (Or = void 0)),
                  (Or = [this, t, r, i, kr])));
        let { duration: a, iterations: o } = n[0];
        ((e.calculatedDuration = e.resolvedDuration = a),
            (e.totalDuration = a * o),
            (e.isReady = !0),
            this.onTrackReady(e),
            Nr(this, i));
    }
    get js() {
        return this.isOffloaded ? this.driver : void 0;
    }
    tick(e) {
        if (this.startTime === null) return;
        Pr(this, e);
        let {
            playbackSpeed: t,
            holdTime: n,
            totalDuration: r,
            tracks: i,
        } = this;
        (t &&
            (this.startTime = Math.min(this.startTime, t > 0 ? e : e - r / t)),
            this.updateTime(e));
        let a = this.currentTime,
            o = t >= 0,
            s = n === null,
            c = this.state === `finished` && s,
            l = this.state === `running` && s,
            u = zr(this),
            d = this.numPending,
            f = 0,
            p = !1;
        for (let e = 0; e < i.length; e++) {
            let t = i[e];
            if (t.isDone || t.isStopped || !t.isReady) continue;
            let { options: n } = t,
                r = n.delay || 0,
                s = t.totalDuration,
                m = Rr(this, t, a, u) - (o ? r : -r),
                h = o ? m < 0 : m > s,
                g = c ? s : Math.max(m, 0);
            if (
                (p || ((p = !0), (this.currentTime = g)),
                t.native || (!c && !this.isCancelling && t.isAccelerated()))
            ) {
                (d++, f++);
                continue;
            }
            if (
                h &&
                !c &&
                t.value.get?.() === n.keyframes[0] &&
                !t.plan.transition.onUpdate &&
                !t.value.passiveEffect
            ) {
                d++;
                continue;
            }
            t.generator || Cn(t);
            let _ = Tn(t, g, h),
                { value: v } = _,
                y =
                    !h &&
                    (o
                        ? t.calculatedDuration < 1 / 0
                            ? g >= s
                            : _.done
                        : g <= 0),
                b = c || (l && y);
            (b && n.type !== Qe && (v = Cr(t)), t.update(v), b ? Sr(t) : d++);
        }
        ((this.numOut &&= ((this.tracks = i.filter((e) => !e.isStopped)), 0)),
            (this.isOffloaded = d > 0 && d === f),
            !d && (l || c) && this.finish());
    }
    finish() {
        (Jr(this, `finished`), Vr(this));
    }
    stopAnimation() {
        for (let e of this.tracks) e.isStopped || Yr(this, e);
        ((this.isStopped = !0),
            Kr(this),
            this.state !== `idle` && (Jr(this), Dr(this, `onStop`)),
            qr(this));
    }
};
function Er(e, t) {
    return (
        e.holdTime ??
        Math.round((t - e.startTime) * e.playbackSpeed * 1e4) / 1e4
    );
}
function Dr(e, t) {
    for (let n of e.tracks) n.isStopped || n.options[t]?.();
}
var Or,
    kr,
    Ar = (
        { name: e, plan: t, options: { delay: n, times: r, keyframes: i } },
        [a, o],
    ) =>
        (e !== `transform` && e !== `opacity`) || a.pseudoElement || o || r
            ? ``
            : [
                  a.duration,
                  a.easing,
                  a.iterations,
                  a.direction,
                  n,
                  i.length,
                  t.base.allowFlatten,
              ] + ``,
    jr = new WeakMap();
function Mr(e, t, [n, r]) {
    let { name: i, keyframes: a, times: o, delay: s } = e.options,
        c = (kr = { [i]: a });
    (o && (c.offset = o), r && (c.easing = r));
    let l = xe(t, c, { ...n, delay: s });
    return ($r((e.native = l), e), l);
}
function Nr(e, t) {
    if (e.isCancelled) return t.cancel();
    e.startTime !== null &&
        (e.state === `paused`
            ? (t.pause(), (t.currentTime = e.holdTime ?? 0))
            : ((t.startTime = Pr(e, V.now())),
              e.holdTime === null || (t.currentTime = e.holdTime)));
}
function Pr(e, t) {
    return (
        e.startTime === e.pendingStartTime &&
            (e.startTime = Dn(e.startTime, t)),
        (e.pendingStartTime = void 0),
        e.startTime
    );
}
function Fr(e, t, n) {
    for (let r of e.tracks) {
        let { native: e } = r;
        e && !r.isStopped && (n || !r.isScrolling) && t(e, r);
    }
}
function Ir(e, t) {
    let n = V.now(),
        { state: r, playbackSpeed: i } = e.parent,
        a = t(n);
    return (
        e.value.setWithVelocity(r === `running` && i ? t(n - 10) : a, a, 10), a
    );
}
var Lr = (e, t) => e.sampleTime(e.at(t), !1, !0);
function Rr(e, { calculatedDuration: t, options: n }, r, i = zr(e)) {
    return i ? (r * (t + (n.delay || 0))) / i : r;
}
function zr(e) {
    return e.unfollow && M(e.iterationDuration);
}
function Br(e, t) {
    let n = t.native,
        r = t.options.pseudoElement;
    ((t.native = void 0), $r(n, t, !1), Or?.[3] === n && (Or = void 0));
    let i = (jr.get(n) || 1) - 1,
        a = i > 0;
    if (
        (a && jr.set(n, i),
        a &&
            n.effect.setKeyframes(
                n.effect.getKeyframes().map(({ [t.name]: e, ...n }) => n),
            ),
        !t.isDone && e.startTime !== null)
    ) {
        let e = Ir(t, (e) => Lr(t, e));
        r || Qr(t, e);
    }
    r || a || n.cancel();
}
function Vr(e) {
    e.numDone < e.tracks.length - e.numOut ||
        (e.startTime !== null &&
            ((e.currentTime = e.playbackSpeed < 0 ? 0 : e.totalDuration),
            Jr(e, `finished`)),
        e.isInterrupted || e.notifyFinished());
}
function Hr(e) {
    let { driver: t = it, startTime: n } = e.options;
    ((e.driver ||= t((t) => {
        (e.tick(t), e.isOffloaded && e.driver?.stop());
    })),
        Dr(e, `onPlay`));
    let r = e.driver.now();
    (e.state === `finished`
        ? (e.updateFinished(),
          (e.startTime = r + (e.playbackSpeed < 0 ? e.calculatedDuration : 0)))
        : e.holdTime === null
          ? (e.startTime ||= n ?? (e.pendingStartTime = r))
          : (e.startTime = r - e.holdTime / (e.playbackSpeed || 1)),
        (e.holdTime = null),
        (e.state = `running`),
        e.driver.start());
}
function Ur(e) {
    ((e.state = `paused`), e.updateTime(V.now()), (e.holdTime = e.currentTime));
}
function Wr(e, t, n) {
    for (let r of e.tracks) {
        let { group: e } = r;
        !r.composition ||
            !r.isReady ||
            r.isStopped ||
            r.isDone ||
            r.scrollTimeline ||
            (n ? xr(r) : e && !e.isJS && e.schedule(!1, t));
    }
}
function Gr(e) {
    let { value: t } = e;
    t.animation === e && (t.animation = void 0);
}
function Kr(e) {
    e.tracks.forEach(Gr);
}
function qr(e) {
    for (let t of e.tracks) t.group?.release(t);
}
function Jr(e, t = `idle`) {
    ((e.state = t),
        e.driver?.stop(),
        (e.driver = void 0),
        (e.startTime = e.holdTime = null));
}
function Yr(e, t) {
    if ((t.pooled && _r(t), t.native)) Br(e, t);
    else if (t.isAccelerated()) t.sync();
    else {
        let n = V.now();
        t.isReady &&
            !t.isDone &&
            e.startTime !== null &&
            t.value.updatedAt !== n &&
            ((t.value.updatedAt = n), t.update(Lr(t, n)));
    }
}
function Xr(e, t) {
    (Yr(e, t),
        t.group?.release(t),
        t.isReady || e.numPending--,
        t.isDone && ((t.isDone = !1), e.numDone--),
        (e.isInterrupted = !0),
        e.numOut++,
        e.numOut === e.tracks.length && Jr(e));
}
function Zr() {
    let e = this.tracks;
    if (($r(this), !e[0].options.pseudoElement)) {
        for (let t of e) {
            let e = Cr(t);
            (t.update(e), Qr(t, e));
        }
        this.cancel();
    }
    e.forEach((e) => e.isStopped || Sr(e));
}
var Qr = (e, t) => {
    let n = e.value.owner.current;
    n && be(n, e.name, t);
};
function $r(e, t, n = !0) {
    let r = e.tracks || [];
    for (let e of t ? [t] : r) e.pooled && In(e, !!t && n);
    ((r = t ? r.filter((e) => e !== t).concat(n ? t : []) : []),
        (e.tracks = r.length ? r : void 0),
        (e.onfinish = r.length ? Zr : null));
}
var ei = {};
function ti(e, t) {
    let n = A(e);
    return () => ei[t] ?? n();
}
var ni = (e) => (e * 180) / Math.PI,
    ri = (e) => ai(ni(Math.atan2(e[1], e[0]))),
    ii = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scaleZ: () => 1,
        scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: ri,
        rotateZ: ri,
        skewX: (e) => ni(Math.atan(e[1])),
        skewY: (e) => ni(Math.atan(e[2])),
        skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
    },
    ai = (e) => ((e %= 360), e < 0 && (e += 360), e),
    oi = ri,
    si = (e) => Math.hypot(e[0], e[1]),
    ci = (e) => Math.hypot(e[4], e[5]),
    li = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: si,
        scaleY: ci,
        scaleZ: (e) => Math.hypot(e[8], e[9], e[10]),
        scale: (e) => (si(e) + ci(e)) / 2,
        rotateX: (e) => ai(ni(Math.atan2(e[6], e[5]))),
        rotateY: (e) => ai(ni(Math.atan2(-e[2], e[0]))),
        rotateZ: oi,
        rotate: oi,
        skewX: (e) => ni(Math.atan(e[4])),
        skewY: (e) => ni(Math.atan(e[1])),
        skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
    };
function ui(e) {
    return +!!e.includes(`scale`);
}
function di(e, t) {
    if (!e || e === `none`) return ui(t);
    let n = e.match(/^matrix(3d)?\(([-\d.e\s,]+)\)$/u);
    if (!n) return ui(t);
    let r = (n[1] ? li : ii)[t],
        i = n[2].split(`,`).map((e) => parseFloat(e));
    return typeof r == `function` ? r(i) : i[r];
}
var fi = !1,
    pi,
    mi;
function hi(e) {
    fi = !0;
    try {
        e();
    } finally {
        ((fi = !1), (pi = mi = void 0));
    }
}
var gi = (e, t) => (
        (fi && e === pi) ||
            ((pi = e), (mi = getComputedStyle(e).transform || `none`)),
        di(mi, t)
    ),
    _i = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
function vi(e) {
    let [t, n] = e.slice(0, -1).split(`(`);
    if (t === `drop-shadow`) return e;
    let [r] = n.match(ht) || [];
    if (!r) return e;
    let i = n.replace(r, ``),
        a = +!!_i.has(t);
    return (r !== n && (a *= 100), t + `(` + a + i + `)`);
}
var yi = /\b([a-z-]*)\(.*?\)/gu,
    bi = Object.assign({}, Jt, {
        getAnimatableNone: (e) => {
            let t = e.match(yi);
            return t ? t.map(vi).join(` `) : e;
        },
    }),
    xi = Object.assign({}, Jt, {
        getAnimatableNone: (e) => {
            let t = Jt.parse(e);
            return Jt.createTransformer(e)(
                t.map((e) =>
                    typeof e == `number`
                        ? 0
                        : typeof e == `object`
                          ? { ...e, alpha: 1 }
                          : e,
                ),
            );
        },
    }),
    Si,
    Ci,
    wi;
function Ti(e, t) {
    return (
        (e === Si && t === Ci) ||
            ((wi = (
                e === `filter` || e === `WebkitFilter`
                    ? bi
                    : e === `mask` || e === `WebkitMask`
                      ? xi
                      : Jt
            ).getAnimatableNone(t)),
            (Si = e),
            (Ci = t)),
        wi
    );
}
function Ei(e) {
    for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
var Di = [
        `transformPerspective`,
        `x`,
        `y`,
        `z`,
        `translateX`,
        `translateY`,
        `translateZ`,
        `scale`,
        `scaleX`,
        `scaleY`,
        `scaleZ`,
        `rotate`,
        `rotateX`,
        `rotateY`,
        `rotateZ`,
        `skew`,
        `skewX`,
        `skewY`,
    ],
    Oi = new Set([...Di, `pathRotation`]),
    ki = (e) => e === ft || e === q,
    Ai = new Set([`x`, `y`, `z`]),
    ji = Di.filter((e) => !Ai.has(e));
function Mi(e) {
    let t = [];
    return (
        ji.forEach((n) => {
            let r = e.getValue(n);
            if (r !== void 0) {
                let e = r.get(),
                    i = ui(n);
                if (e === i) return;
                (t.push([n, e]), r.set(i));
            }
        }),
        t
    );
}
var Ni = new Set([`bottom`, `right`]);
function Pi(e, t, n, r, i, a) {
    let o = parseFloat(e);
    if (!isNaN(o)) return o;
    let { min: s, max: c } = t()[n],
        l = c - s;
    return a === `border-box` ? l : l - parseFloat(r) - parseFloat(i);
}
var Fi = ({ transform: e }) => di(e, `x`),
    Ii = ({ transform: e }) => di(e, `y`),
    Li = {
        width: (
            {
                width: e,
                paddingLeft: t = `0`,
                paddingRight: n = `0`,
                boxSizing: r,
            },
            i,
        ) => Pi(e, i, `x`, t, n, r),
        height: (
            {
                height: e,
                paddingTop: t = `0`,
                paddingBottom: n = `0`,
                boxSizing: r,
            },
            i,
        ) => Pi(e, i, `y`, t, n, r),
        top: ({ top: e }) => parseFloat(e),
        left: ({ left: e }) => parseFloat(e),
        bottom: ({ top: e }, t) => {
            let { y: n } = t();
            return parseFloat(e) + (n.max - n.min);
        },
        right: ({ left: e }, t) => {
            let { x: n } = t();
            return parseFloat(e) + (n.max - n.min);
        },
        x: Fi,
        y: Ii,
        translateX: Fi,
        translateY: Ii,
    },
    Ri = new Set(),
    zi = !1,
    Bi = !1,
    Vi = !1;
function Hi() {
    if (Bi) {
        let e = [],
            t = new Set(),
            n = new Set();
        Ri.forEach((r) => {
            r.needsMeasurement &&
                (e.push(r),
                t.add(r.element),
                Ni.has(r.name) && n.add(r.element));
        });
        let r = new Map();
        (n.forEach((e) => {
            let t = Mi(e);
            t.length && (r.set(e, t), e.render());
        }),
            e.forEach((e) => e.measureInitialState()),
            t.forEach((e) => {
                e.render();
                let t = r.get(e);
                t &&
                    t.forEach(([t, n]) => {
                        e.getValue(t)?.set(n);
                    });
            }),
            e.forEach((e) => e.measureEndState()),
            e.forEach((e) => {
                e.suspendedScrollY !== void 0 &&
                    window.scrollTo(0, e.suspendedScrollY);
            }));
    }
    ((Bi = !1), (zi = !1), Ri.forEach((e) => e.complete(Vi)), Ri.clear());
}
function Ui() {
    hi(() =>
        Ri.forEach((e) => {
            (e.readKeyframes(), e.needsMeasurement && (Bi = !0));
        }),
    );
}
function Wi(e, t, n) {
    if (typeof e == `string`) {
        if (D(e) || k(e)) return parseFloat(e);
        if (!Jt.test(e) && Jt.test(n)) return Ti(t, n);
    }
    return e ?? void 0;
}
function Gi(e, t, n, r) {
    (e.setCurrent(t), r && n?.latestValues && (n.latestValues[r] = t));
}
var Ki = class {
        constructor(e, t, n, r, i, a = !1) {
            ((this.state = `pending`),
                (this.needsMeasurement = !1),
                (this.unresolvedKeyframes = [...e]),
                (this.onComplete = t),
                (this.name = n),
                (this.motionValue = r),
                (this.element = i),
                (this.isAsync = a));
        }
        scheduleResolve() {
            ((this.state = `scheduled`),
                this.isAsync
                    ? (Ri.add(this),
                      zi || ((zi = !0), U.read(Ui), U.resolveKeyframes(Hi)))
                    : (this.readKeyframes(), this.complete()));
        }
        readKeyframes() {
            let {
                unresolvedKeyframes: e,
                name: t,
                element: n,
                motionValue: r,
            } = this;
            if (e[0] === null) {
                let i = r?.get(),
                    a = e[e.length - 1];
                if (i !== void 0) e[0] = i;
                else if (n && t) {
                    let r = Wi(n.readValue(t, a), t, a);
                    r !== void 0 && (e[0] = r);
                }
                if ((e[0] === void 0 && (e[0] = a), r && i === void 0)) {
                    let i = e[0];
                    e.some((e) => e !== null && e !== i)
                        ? Gi(r, i, n, t)
                        : r.set(i);
                }
            }
            Ei(e);
        }
        measureInitialState() {}
        measureEndState() {}
        complete(e = !1) {
            ((this.state = `complete`),
                this.onComplete(
                    this.unresolvedKeyframes,
                    this.finalKeyframe,
                    e,
                ),
                Ri.delete(this));
        }
        cancel() {
            this.state === `scheduled` &&
                (Ri.delete(this), (this.state = `pending`));
        }
        resume() {
            this.state === `pending` && this.scheduleResolve();
        }
    },
    qi = (e, t) => (t && typeof e == `number` ? t.transform(e) : e),
    Ji = {
        test: (e) => typeof e == `number`,
        parse: parseFloat,
        transform: Math.round,
    },
    Yi = {
        rotate: Et,
        pathRotation: Et,
        rotateX: Et,
        rotateY: Et,
        rotateZ: Et,
        scale: mt,
        scaleX: mt,
        scaleY: mt,
        scaleZ: mt,
        skew: Et,
        skewX: Et,
        skewY: Et,
        distance: q,
        translateX: q,
        translateY: q,
        translateZ: q,
        x: q,
        y: q,
        z: q,
        perspective: q,
        transformPerspective: q,
        opacity: pt,
        originX: At,
        originY: At,
        originZ: q,
    },
    Xi = Object.assign(
        {
            borderWidth: q,
            borderTopWidth: q,
            borderRightWidth: q,
            borderBottomWidth: q,
            borderLeftWidth: q,
            borderRadius: q,
            borderTopLeftRadius: q,
            borderTopRightRadius: q,
            borderBottomRightRadius: q,
            borderBottomLeftRadius: q,
            width: q,
            maxWidth: q,
            height: q,
            maxHeight: q,
            top: q,
            right: q,
            bottom: q,
            left: q,
            inset: q,
            insetBlock: q,
            insetBlockStart: q,
            insetBlockEnd: q,
            insetInline: q,
            insetInlineStart: q,
            insetInlineEnd: q,
            padding: q,
            paddingTop: q,
            paddingRight: q,
            paddingBottom: q,
            paddingLeft: q,
            paddingBlock: q,
            paddingBlockStart: q,
            paddingBlockEnd: q,
            paddingInline: q,
            paddingInlineStart: q,
            paddingInlineEnd: q,
            margin: q,
            marginTop: q,
            marginRight: q,
            marginBottom: q,
            marginLeft: q,
            marginBlock: q,
            marginBlockStart: q,
            marginBlockEnd: q,
            marginInline: q,
            marginInlineStart: q,
            marginInlineEnd: q,
            fontSize: q,
            backgroundPositionX: q,
            backgroundPositionY: q,
        },
        Yi,
        { zIndex: Ji, fillOpacity: pt, strokeOpacity: pt, numOctaves: Ji },
    ),
    Zi = {
        x: `translateX`,
        y: `translateY`,
        z: `translateZ`,
        transformPerspective: `perspective`,
    },
    Qi = {},
    $i = (e, t, n = qi(t, Yi[e])) =>
        (Qi[e] || (Qi[e] = (Zi[e] || e) + `(`)) + n + `)`,
    ea = (e, t) =>
        (typeof t == `number` ? t : parseFloat(t)) === +!!e.startsWith(`scale`);
function ta(e, t, n, r = Di) {
    let i = ``;
    for (let a = 0; a < r.length; a++) {
        let o = r[a],
            s = e[o];
        if (s === void 0) continue;
        let c = n && (t[o] = qi(s, Xi[o]));
        ea(o, s) || (i += (i && ` `) + $i(o, s, c || void 0));
    }
    let a = e.pathRotation;
    return (
        a && (i += (i && ` `) + $i(`rotate`, a)), n ? n(t, i) : i || `none`
    );
}
var na = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
    ra = {
        linear: `linear`,
        ease: `ease`,
        easeIn: `ease-in`,
        easeOut: `ease-out`,
        easeInOut: `ease-in-out`,
        circIn: na([0, 0.65, 0.55, 1]),
        circOut: na([0.55, 0, 1, 0.45]),
        backIn: na([0.31, 0.01, 0.66, -0.59]),
        backOut: na([0.33, 1.53, 0.69, 0.99]),
    },
    ia = new Set([`opacity`, `clipPath`, `filter`, `transform`]),
    aa = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/,
    oa = (e) => e.some((e) => typeof e == `string` && aa.test(e)),
    sa = ({ mixer: e, keyframes: t }) =>
        e && typeof t[0] != `number` && t.some((n, r) => r && e(t[r - 1], n)),
    ca = new Set([
        `color`,
        `backgroundColor`,
        `outlineColor`,
        `fill`,
        `stroke`,
        `borderColor`,
        `borderTopColor`,
        `borderRightColor`,
        `borderBottomColor`,
        `borderLeftColor`,
    ]),
    la = () =>
        !E.useManualTiming &&
        Object.hasOwnProperty.call(Element.prototype, `animate`);
function ua(e, t) {
    let { onUpdate: n, transformTemplate: r } = e.motionValue.owner.getProps();
    return !n && !e.hasOnUpdate && (!t || !r) && e.type !== `inertia` && !sa(e);
}
function da(e) {
    let {
            motionValue: t,
            name: n,
            repeatDelay: r,
            repeatType: i,
            damping: a,
            keyframes: o,
        } = e,
        s = !!(n && ia.has(n));
    if (!s && !(n && ca.has(n))) return !1;
    let c = t?.owner?.current;
    return !(c instanceof HTMLElement) && !(c instanceof SVGElement)
        ? !1
        : la() &&
              (s || oa(o)) &&
              !r &&
              i !== `mirror` &&
              a !== 0 &&
              ua(e, n === `transform`);
}
var fa = ti(() => {
        try {
            document
                .createElement(`div`)
                .animate({ opacity: 0 }, { easing: `linear(0, 1)` });
        } catch {
            return !1;
        }
        return !0;
    }, `linearEasing`),
    pa = {},
    ma = 50,
    ha = new Map(),
    ga = (e, t, n) => {
        e = Math.ceil(e);
        let r = ha.get(e);
        if (!r) {
            let n = (r = new Set());
            (ha.set(e, r),
                setTimeout(() => {
                    (ha.delete(e), n.forEach((e) => e()));
                }, e - t));
        }
        return (r.add(n), () => r.delete(n));
    },
    _a = 16,
    va = 100,
    ya = new WeakMap(),
    ba = (e, t) => {
        let n = ya.get(e);
        return (n?.[0] !== t && ya.set(e, (n = [t, we(e, t + 1, 1)])), n[1]);
    },
    xa = (e, t) => {
        if (me(e)) return na(e);
        let n = typeof e == `string` && ra[e];
        return n && n[0] !== `c` ? n : ba(_e(e), t);
    },
    Sa = (e, t) => e - t,
    Ca = (e) => e.motionValue.owner,
    wa = (e) => Mn.get(e),
    Ta = ({ state: e }) => e === `idle` || e === `finished`,
    Ea = (e) => !e.scrollTimeline && (e.parent.holdTime !== null || !e.speed),
    Da = (e) =>
        e.startTime + ((e.options.delay || 0) + e.totalDuration) / e.speed,
    Oa = (e, t) => {
        let n = e.getValue(t);
        return n ? n.get() : e.latestValues?.[t];
    },
    ka = (e) => {
        let t = ``;
        for (let n in e) t += $i(n, e[n]) + ` `;
        return t || `none`;
    },
    Aa = { canAccelerate: Ma, join: za },
    ja = (e, t, n) =>
        ((e !== `pathRotation` && Oi.has(e)) ||
            (n && e !== `transform` && ia.has(e))) &&
        t.owner?.current instanceof HTMLElement &&
        la() &&
        fa()
            ? Aa
            : void 0;
function Ma(e) {
    let t = Ca(e);
    return (
        (Oa(t, `transform`) || `none`) === `none` &&
        !Oa(t, `pathRotation`) &&
        !t.projection?.isProjecting() &&
        ua(e, !0)
    );
}
function Na(e, t) {
    let {
            startTime: n,
            calculatedDuration: r,
            resolvedDuration: i,
            totalDuration: a,
            options: o,
        } = e,
        { speed: s } = e,
        {
            keyframes: c,
            repeat: l,
            repeatType: u,
            repeatDelay: d,
            type: f,
            delay: p,
        } = o,
        m = T(2, ma, Math.ceil(r / 10)),
        { ease: h, times: g } = o,
        _ = g || gn(c),
        v;
    if (
        !(i < 1 / 0) ||
        !s ||
        u === `mirror` ||
        (t && l) ||
        _.length !== c.length ||
        _[0] ||
        _[_.length - 1] !== 1 ||
        _.some((e, t) => t && e <= _[t - 1])
    )
        return;
    if (f === yn)
        ((h ??= `easeInOut`),
            (v = _.slice(1).map((e, t) =>
                xa(pe(h) ? h[t] || `linear` : h, m),
            )));
    else {
        let t = parseFloat(c[0]),
            n = parseFloat(c[1]) - t;
        if (!(Math.abs(n) > 0)) return;
        ((_ = [0, 1]),
            (v = [
                we(
                    (i) => (parseFloat(e.sampleTime(p + i * r, !0)) - t) / n,
                    m + 1,
                    1,
                ),
            ]));
    }
    let y = c,
        b = n + p / s,
        x = l ? i : a,
        S = l + 1,
        C = u === `reverse`,
        w = () => {
            (_.unshift(0), (y = [y[0], ...y]), v.unshift(`linear`));
        };
    if (t) {
        if (p) {
            let e = a / (p + a);
            ((_ = _.map((t) => 1 - e + t * e)), w());
        }
        ((b = x = 0), (S = s = 1));
    } else if (l && d) {
        let e = r / i,
            t = C ? (1 - e) / 2 : 0;
        ((_ = [..._.map((n) => t + n * e), 1]),
            (y = [...y, y[y.length - 1]]),
            v.push(`linear`),
            C && (w(), (b -= (t * i) / s)),
            (S -= 1 - e - t));
    }
    return [b, x, S, l && C ? `alternate` : `normal`, s, _, y, v];
}
var Pa,
    Fa = (e, t) => e.length === t.length && e.every((e, n) => e === t[n]),
    Ia,
    La = 100,
    Ra = (e) => {
        (Ia ||
            queueMicrotask(() => {
                let e = Ia;
                ((Ia = void 0), e.forEach((e) => e()));
            }),
            (Ia ||= []).push(e));
    };
function za(e) {
    let t = Ca(e.options),
        n = wa(t.current) || Ba(t);
    return (n.tracks.add(e), n);
}
function Ba(e) {
    let t = e.current,
        n = new Set(),
        r = {},
        i = [],
        a = [],
        o = new Set(),
        s = new Map(),
        c,
        l = () => F(!0),
        u = (e) => {
            (clearTimeout(c), e === void 0 || (c = setTimeout(l, e)));
        },
        d,
        f,
        p,
        m = 0,
        h = 0,
        g = !1,
        _ = !1,
        v,
        y = !1,
        b = !1,
        x = !1,
        S = !1,
        C = !1,
        w = -1 / 0,
        T = (e) => {
            for (let t of n) if (t.name === e) return !0;
        },
        E = () => {
            let n = {},
                r;
            for (let t of Di) {
                let i = Oa(e, t);
                i !== void 0 && (r = n[t] = i);
            }
            (o.forEach((n) => {
                let r = Oa(e, n);
                r !== void 0 && be(t, n, r);
            }),
                r !== void 0 && be(t, `transform`, ta(n, {})));
        },
        D = (e = !0) => {
            (e && E(),
                clearTimeout(c),
                v?.(),
                (d = void 0),
                f &&
                    ((f.onfinish = f.oncancel = null),
                    f.cancel(),
                    (f = p = void 0),
                    (L.isScrolling = !1),
                    In(L, !1)));
        },
        O = (t) => {
            let s = {};
            ((r = {}), (a = []));
            for (let e of n) {
                let { name: n } = e;
                ((s[n] = e),
                    Oi.has(n) ||
                        (a.push(n), o.add(n), Ea(e) && (r[n] = e.sampleAt(t))));
            }
            return (
                (i = Di.filter((n) => {
                    let i = s[n];
                    if (i && !Ea(i)) return !0;
                    let a = (r[n] = i ? i.sampleAt(t) : Oa(e, n));
                    return a !== void 0 && !ea(n, a);
                })),
                s
            );
        },
        k = () => {
            let e = i.length ? { transform: [] } : {};
            for (let t of a) e[t] = [];
            return e;
        },
        A = (e, n) => {
            let r = Se(t, e, n);
            return (
                (r.oncancel = () => f === r && I()), f || In(L, !0), (f = r)
            );
        },
        j = (e, t) => {
            let n = {},
                o,
                s = !1,
                c = [],
                l = i.concat(a),
                u = {};
            for (let r of l) {
                let i = e[r];
                if (!i || Ea(i)) continue;
                let a = Na(i, t);
                if (!a) return;
                n[r] = a;
                let { curve: o } = i.options;
                o && !(u[o]?.[1] >= a[1]) && (u[o] = a);
            }
            for (let t in n) {
                let r = n[t],
                    i = u[e[t].options.curve];
                if ((i && ((r[1] = i[1]), (r[7] = i[7])), o)) {
                    if (r[2] !== o[2] || r[3] !== o[3] || r[4] !== o[4]) return;
                    s ||=
                        Math.abs(r[0] - o[0]) > 1 || Math.abs(r[1] - o[1]) > 1;
                }
                o ||= r;
            }
            if (!o) return null;
            let { 0: d, 1: f, 2: p, 3: m, 4: h } = o,
                g = Object.values(n);
            if (s) {
                if (p !== 1 || !(h > 0)) return;
                ((d = Math.min(...g.map((e) => e[0]))),
                    (f = Math.max(...g.map(([e, t]) => (e - d) * h + t))));
                let e = d;
                for (let [t, n] of [...g].sort((e, t) => e[0] - t[0])) {
                    if (t > e + 1) return;
                    e = Math.max(e, t + n / h);
                }
                for (let e of g) {
                    let t = (e[0] - d) * h;
                    e[5] = e[5].map((n) => (t + n * e[1]) / f);
                }
            }
            for (let e of g) for (let t of e[5]) c.includes(t) || c.push(t);
            if ((c.sort(Sa), g.every((e) => e[5].length === c.length))) {
                let e = [],
                    t = k(),
                    i = !0;
                for (let a = 0; a < c.length; a++) {
                    let o = {},
                        s;
                    for (let e of l) {
                        let c = n[e],
                            l = c ? c[6][a] : r[e];
                        (c &&
                            l !== c[6][a + 1] &&
                            (s && s !== c[7][a] && (i = !1), (s = c[7][a])),
                            t[e] ? t[e].push(l) : (o[e] = l));
                    }
                    (t.transform?.push(ka(o)),
                        a < c.length - 1 && e.push(s || `linear`));
                }
                if (i) return [d, f, p, m, h, c, t, e];
            }
            let _ = p === 1 && !t,
                v = (e) => d + (e * f) / h,
                b = (e, t) => {
                    let n = e.length - 1,
                        r = e.indexOf(t);
                    return r >= 0 || t > e[n]
                        ? r >= 0
                            ? r
                            : n
                        : e.findIndex((e) => e > t) - 1;
                },
                x = (e, t) => t >= 0 && t < e.length - 1 && e[t] !== e[t + 1],
                S = c.slice(1).map((e, r) => {
                    let i = `linear`,
                        a,
                        o = !0;
                    for (let s in n) {
                        let { 5: l, 6: u, 7: d } = n[s],
                            f = b(l, c[r]);
                        if (!x(u, f)) continue;
                        let p = d[f];
                        ((((l[f] !== c[r] || l[f + 1] !== e) &&
                            (t || p !== `linear`)) ||
                            (a && a !== p)) &&
                            (o = !1),
                            (i = a = p));
                    }
                    if (o) return i;
                }),
                C = 0;
            if (
                (S.forEach((e, t) => e === void 0 && (C += c[t + 1] - c[t])),
                C && !_)
            )
                return;
            let w = Math.max((32 * h) / f, (2 * C) / ma),
                T = [],
                E = [],
                D = k(),
                O = (t, i, a) => {
                    let o = {};
                    for (let s of l) {
                        let l = r[s];
                        if (n[s]) {
                            let { 5: r, 6: o } = n[s],
                                u = b(r, c[i]);
                            if (
                                ((l = o[Math.max(u, 0)]),
                                x(o, u) && (a || r[u] !== t))
                            ) {
                                let n = l;
                                if (
                                    ((l = e[s].sampleAt(v(t))),
                                    typeof l != typeof n)
                                )
                                    return !0;
                            }
                        }
                        D[s] ? D[s].push(l) : (o[s] = l);
                    }
                    (D.transform?.push(ka(o)), T.push(t));
                };
            for (let e = 0; e < c.length; e++) {
                if (O(c[e], e)) return;
                if (e < S.length) {
                    let t = S[e];
                    if (t === void 0) {
                        for (let t = c[e] + w; t < c[e + 1] - w / 2; t += w)
                            if ((E.push(`linear`), O(t, e, !0))) return;
                    }
                    E.push(t || `linear`);
                }
            }
            return ((y = s), [d, f, p, m, h, T, D, E]);
        },
        ee = (e, t) => {
            let n = [t, i + ``, a + ``];
            for (let t of i.concat(a)) {
                let i = e[t];
                if (i && !Ea(i)) {
                    let {
                        delay: e,
                        velocity: t,
                        times: r,
                        keyframes: a,
                    } = i.options;
                    n.push(
                        i.plan,
                        i.startTime,
                        i.speed,
                        e,
                        t,
                        r + ``,
                        a.length,
                        ...a,
                    );
                } else n.push(r[t]);
            }
            let o;
            if (Pa && Fa(Pa[0], n)) [, o, y] = Pa;
            else {
                if (((o = j(e)), !o)) return o;
                (Pa || U.postRender(() => (Pa = void 0)), (Pa = [n, o, y]));
            }
            let s = [...o];
            return ((s[6] = { ...o[6] }), s);
        },
        te = (e, t) => {
            let o = 1 / 0,
                s = [],
                c = [];
            for (let e of n) {
                if (e.speed < 0) return;
                Ea(e) || (c.push(e), (o = Math.min(o, Da(e))));
            }
            if (!(o < 1 / 0)) return;
            let l = o - t,
                u = Math.max(_a, l / ma);
            for (let e = t; e < o; e += u) s.push(e);
            s.push(o);
            for (let e of c) {
                let {
                        startTime: n,
                        speed: r,
                        resolvedDuration: i,
                        options: a,
                    } = e,
                    { delay: c, repeat: l, repeatType: u } = a;
                if (!l || u !== `loop`) continue;
                let d = n + c / r,
                    f = i / r;
                for (let e = d + f * Math.ceil((t - d) / f); e < o; e += f)
                    e > t && s.push(e, e + 0.01);
            }
            s.sort(Sa);
            let d = (t, n) => {
                    let i = e[t];
                    return i && !Ea(i) ? i.sampleAt(n) : r[t];
                },
                f = k();
            for (let e of s) {
                let t = {};
                for (let n of i) t[n] = d(n, e);
                f.transform?.push(ka(t));
                for (let t of a) f[t].push(d(t, e));
            }
            return [t, l, 1, `normal`, 1, s.map((e) => (e - t) / l), f];
        },
        ne = (e) => {
            ((x = !1), s.clear());
            for (let t of n) s.set(t, [t.at(e), t.speed, Ea(t)]);
            let t = O(e);
            y = !1;
            let r = ee(t, e);
            if ((r === void 0 && (r = te(t, e)), D(!1), r === null))
                return (E(), !0);
            if (!r) return;
            let [i, a, o, c, f, p, g, _] = r,
                v = 0;
            if (o === 1 && f > 0) {
                let t = Object.values(g),
                    r = (e) => t.map((t) => t[e]) + ``,
                    o = 0,
                    s = p.length - 1;
                for (; o < s && r(o + 1) === r(o);) o++;
                for (; s > o && r(s - 1) === r(s);) s--;
                if (o < s) {
                    let t = p[o],
                        r = p[s] - t;
                    ((i += (t * a) / f),
                        (v = (1 - p[s]) * a),
                        (a *= r),
                        (p = p.slice(o, s + 1).map((e) => (e - t) / r)));
                    for (let e in g) g[e] = g[e].slice(o, s + 1);
                    _ &&= _.slice(o, s);
                    let c = Math.floor((i - La) / La) * La - e;
                    if (c > 0)
                        return (n.forEach((e) => e.sync()), u((d = c)), !0);
                }
            }
            let b = null,
                S = !1;
            for (let e in g) {
                let t = g[e];
                t.some((e) => e !== t[0]) ? ((b ||= {})[e] = t) : (S = !0);
            }
            (S && E(),
                b &&
                    p.length > 2 &&
                    ((b.offset = p),
                    _?.some((e) => e !== `linear`) && (b.easing = _)),
                (m = i - e),
                (h = a * o + v));
            let C = A(b, {
                duration: a,
                iterations: o,
                direction: c,
                endDelay: v,
                easing: p.length > 2 ? `linear` : _?.[0] || `linear`,
                fill: `both`,
            });
            return (
                f !== 1 && (C.playbackRate = f),
                (C.startTime = V.now() + m),
                o < 1 / 0 && (C.onfinish = l),
                !0
            );
        },
        M = (e) => {
            s.clear();
            let t = j(O(V.now()), !0);
            if ((D(!1), !t)) return t === null ? E() : I(!0);
            let n = t[6];
            ((n.offset = t[5]), (n.easing = t[7]));
            let r = A(n, { duration: 1e3, fill: `both` });
            ((r.timeline = e.timeline),
                e.onAttach ? e.onAttach(r) : r.play(),
                (p = r),
                (L.isScrolling = !0),
                _r(L));
        },
        N = () =>
            !n.size &&
            ((S = !0), _r(L), wa(t) === L && Mn.delete(t), L.isJS || D(), !0),
        re = () => {
            let t = V.now();
            if (
                (L.isJS ||
                    ((L.isFinishing = !0),
                    n.forEach((n) => {
                        if (n.state !== `running` || n.scrollTimeline) return;
                        let { speed: i } = n;
                        (i > 0 ? Da(n) <= t + 1 : i < 0 && n.at(t) <= 1) &&
                            (n.complete(),
                            (r[n.name] = Oa(e, n.name)),
                            s.has(n) || (g = !0));
                    }),
                    (L.isFinishing = !1)),
                (_ = !1),
                S || (n.forEach((e) => Ta(e) && n.delete(e)), N()))
            )
                return;
            let i = !1;
            for (let e of n) {
                let { scrollTimeline: t } = e;
                if (!e.canAccelerate || (i !== !1 && t !== i)) return I(!0);
                i = t;
            }
            if (!i && hr(L)) return I(!0);
            L.isJS && ((L.isJS = !1), (g = !0));
            let a = g,
                o = C,
                c = b && f;
            if (((g = C = b = !1), i)) return M(i);
            if (
                ((x ||= !!c),
                !c && (a || x || !pa.retime?.(n, s, f, d, m, h, u, t, o)))
            ) {
                if (o) {
                    if (t - w < va) return I();
                    w = t;
                }
                if (!ne(t)) return I(!0);
            } else if (d !== void 0 && !o) return;
            (P(t), n.forEach((e) => Ea(e) && e.sync()));
        },
        P = (e) => {
            if ((v?.(), !f || !y)) return;
            let t = 1 / 0,
                r = 0;
            for (let i of n) {
                if (Ea(i) || i.speed <= 0) continue;
                let n = Da(i);
                (n > e + 1 && (t = Math.min(t, n)), (r = Math.max(r, n)));
            }
            t < r - 1 &&
                (v = ga(t, e, () => {
                    let e = _;
                    (F(!1), (b = !e));
                }));
        },
        F = (e, t) => {
            S ||
                ((b = !1),
                (g ||= e),
                (C ||= !!t),
                _ ||
                    ((_ = !0), z.isProcessing ? U.render(re, !1, !0) : Ra(re)));
        },
        I = (e) => {
            if (!(L.isJS || S))
                return (
                    n.forEach((t) => {
                        (t.isAccelerated() && t.sync(),
                            e || (t.canAccelerate = !1));
                    }),
                    (L.isJS = !0),
                    s.clear(),
                    D(),
                    n.forEach((e) => Ta(e) || e.parent.js?.start()),
                    n.forEach((e) => e.scrollTimeline && e.observe()),
                    !0
                );
        },
        L = {
            tracks: n,
            isJS: !1,
            isFinishing: !1,
            schedule: F,
            demote: I,
            scrollTime(e) {
                let t = !L.isJS && p?.effect?.getComputedTiming().progress;
                return typeof t == `number`
                    ? t * e.iterationDuration * 1e3
                    : void 0;
            },
            release(e) {
                (Ta(e) && n.delete(e), N() || F(!0));
            },
            check() {
                if (!L.isJS) {
                    for (let t in r)
                        if (Oa(e, t) !== r[t] && !T(t)) return F(!0, !0);
                }
            },
        };
    return (Mn.set(t, L), L);
}
function Va(e, t) {
    if (e)
        return typeof e == `function`
            ? fa()
                ? we(e, t)
                : `ease-out`
            : me(e)
              ? na(e)
              : Array.isArray(e)
                ? e.map((e) => Va(e, t) || ra.easeOut)
                : ra[e];
}
function Ha(e) {
    return typeof e == `function` && `applyToOptions` in e;
}
var Ua = (e) => Array.from(e).sort((e, t) => e.sortNodePosition(t));
function Wa(e, t, n, r = 0, i = 1, a) {
    let o = typeof n == `function`;
    if (!o && !r) return 0;
    let s = (a || Ua(e)).indexOf(t),
        c = e.size;
    return o ? n(s, c) : i === 1 ? s * r : (c - 1 - s) * r;
}
var Ga = 30,
    Ka = (e) => !isNaN(parseFloat(e)),
    qa = { current: void 0 },
    Ja = class {
        constructor(e, t = {}) {
            ((this.canTrackVelocity = null),
                (this.hasAnimated = !1),
                this.setCurrent(e),
                (this.owner = t.owner));
        }
        setCurrent(e) {
            ((this.current = e),
                (this.updatedAt = V.now()),
                this.canTrackVelocity === null &&
                    e !== void 0 &&
                    (this.canTrackVelocity = Ka(this.current)));
        }
        setPrevFrameValue(e = this.current) {
            ((this.prevFrameValue = e), (this.prevUpdatedAt = this.updatedAt));
        }
        onChange(e) {
            return this.on(`change`, e);
        }
        on(e, t) {
            var n;
            return e === `change`
                ? (this.addChangeSubscriber(t),
                  () => this.removeChangeSubscriber(t))
                : ((n = this.events ||= {})[e] || (n[e] = new ne())).add(t);
        }
        addChangeSubscriber(e) {
            var t;
            if (!this.events?.change && !this.changeSubscriber)
                this.changeSubscriber = e;
            else {
                let n =
                    (t = this.events ||= {}).change || (t.change = new ne());
                ((this.changeSubscriber &&=
                    (n.add(this.changeSubscriber), void 0)),
                    n.add(e));
            }
        }
        removeChangeSubscriber(e) {
            (this.changeSubscriber === e
                ? (this.changeSubscriber = void 0)
                : this.events?.change?.remove(e),
                this.stopIfUnobserved());
        }
        stopIfUnobserved() {
            U.read(() => {
                !this.changeSubscriber &&
                    !this.events?.change?.getSize() &&
                    this.stop();
            });
        }
        clearListeners() {
            this.changeSubscriber = void 0;
            for (let e in this.events) this.events[e].clear();
        }
        attach(e, t) {
            ((this.passiveEffect = e), (this.stopPassiveEffect = t));
        }
        set(e) {
            this.passiveEffect
                ? this.passiveEffect(
                      e,
                      (this.boundUpdateAndNotify ||= (e) =>
                          this.updateAndNotify(e)),
                  )
                : this.updateAndNotify(e);
        }
        setWithVelocity(e, t, n) {
            (this.set(t),
                (this.prev = void 0),
                (this.prevFrameValue = e),
                (this.prevUpdatedAt = this.updatedAt - n));
        }
        jump(e, t = !0) {
            (t && ((this.updatedAt = V.now()), this.stop()),
                this.updateAndNotify(e),
                (this.prev = e),
                (this.prevUpdatedAt = this.prevFrameValue = void 0),
                this.stopPassiveEffect?.());
        }
        dirty() {
            let { current: e, changeSubscriber: t } = this;
            t ? t(e) : this.events?.change?.notify(e);
        }
        addDependent(e) {
            (this.dependents ||= new Set()).add(e);
        }
        removeDependent(e) {
            this.dependents?.delete(e);
        }
        updateAndNotify(e) {
            let t = V.now(),
                n = (this.prev = this.current);
            if (
                (this.updatedAt !== t &&
                    ((this.prevFrameValue = n),
                    (this.prevUpdatedAt = this.updatedAt)),
                (this.current = e),
                (this.updatedAt = t),
                this.canTrackVelocity === null &&
                    e !== void 0 &&
                    (this.canTrackVelocity = Ka(e)),
                e !== n && (this.dirty(), this.dependents))
            )
                for (let e of this.dependents) e.dirty();
        }
        get() {
            qa.current?.push(this);
            let e = this.animation?.liveValue?.();
            return e === void 0 ? this.current : e;
        }
        getCurrent() {
            return this.current;
        }
        getPrevious() {
            return this.prev;
        }
        getVelocity() {
            let e = V.now();
            if (
                !this.canTrackVelocity ||
                this.prevFrameValue === void 0 ||
                e - this.updatedAt > Ga
            )
                return 0;
            let t = Math.min(this.updatedAt - this.prevUpdatedAt, Ga),
                { current: n, prevFrameValue: r } = this;
            return re(
                typeof n == `number` && typeof r == `number`
                    ? n - r
                    : parseFloat(n) - parseFloat(r),
                t,
            );
        }
        start(e) {
            return new Promise((t) => this.run(e, t));
        }
        run(e, t) {
            (this.stop(), (this.hasAnimated = !0));
            let n = !1,
                r;
            ((r = e(() => {
                ((n = !0),
                    this.events?.animationComplete?.notify(),
                    this.animation === r && (this.animation = void 0),
                    t?.());
            })),
                n || (this.animation = r),
                this.events?.animationStart?.notify());
        }
        stop() {
            (this.animation &&
                (this.animation.stop(), this.events?.animationCancel?.notify()),
                (this.animation = void 0));
        }
        isAnimating() {
            return !!this.animation;
        }
        destroy() {
            (this.dependents?.clear(),
                this.events?.destroy?.notify(),
                this.clearListeners(),
                this.stop(),
                this.stopPassiveEffect?.());
        }
    };
function Ya(e, t) {
    return new Ja(e, t);
}
var Xa = (e, t) =>
    t !== `zIndex` &&
    !!(
        typeof e == `number` ||
        Array.isArray(e) ||
        (typeof e == `string` &&
            (Jt.test(e) || e === `0`) &&
            !e.startsWith(`url(`))
    );
function Za(e) {
    let t = e[0];
    if (e.length === 1) return !0;
    for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Qa(e, t, n, r) {
    let i = e[0];
    if (i === null) return !1;
    if (t === `display` || t === `visibility`) return !0;
    let a = e[e.length - 1],
        o = Xa(i, t),
        s = Xa(a, t);
    return !o || !s ? !1 : Za(e) || ((n === `spring` || Ha(n)) && r);
}
var $a = { type: `spring`, stiffness: 500, damping: 25, restSpeed: 10 },
    eo = (e) => ({
        type: `spring`,
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10,
    }),
    to = { type: `keyframes`, duration: 0.8 },
    no = { type: `keyframes`, ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
    ro = (e, { keyframes: t }) =>
        t.length > 2
            ? to
            : Oi.has(e)
              ? e.startsWith(`scale`)
                  ? eo(t[1])
                  : $a
              : no;
function io(e, t) {
    if (e?.inherit && t) {
        let { inherit: n, ...r } = e;
        return { ...t, ...r };
    }
    return e;
}
function ao(e, t) {
    let n = e?.[t] ?? e?.default ?? e;
    return n === e ? n : io(n, e);
}
var oo = new Set([
    `when`,
    `delay`,
    `delayChildren`,
    `staggerChildren`,
    `staggerDirection`,
    `repeat`,
    `repeatType`,
    `repeatDelay`,
    `from`,
    `elapsed`,
    `out`,
    `mixer`,
]);
function so(e) {
    for (let t in e) if (!oo.has(t)) return !0;
    return !1;
}
function co(e) {
    ((e.duration = 0), (e.type = `keyframes`));
}
function lo(e) {
    ((e.autoplay ??= !0),
        (e.delay ??= 0),
        (e.type ??= `keyframes`),
        (e.repeat ??= 0),
        (e.repeatDelay ??= 0),
        (e.repeatType ??= `loop`));
}
function uo(e, t) {
    if (e === t) return !0;
    let n = 0;
    for (let r in e) {
        if (r !== `delay` && r !== `times` && !fo(e[r], t[r])) return !1;
        n++;
    }
    for (let e in t) n--;
    return n === 0;
}
var fo = (e, t) =>
    e === t ||
    (Array.isArray(e) &&
        Array.isArray(t) &&
        e.length === t.length &&
        e.every((e, n) => e === t[n]));
function po(e, t, n, r) {
    let i = {
        ease: `easeOut`,
        ...t,
        name: e,
        element: r,
        hasOnUpdate: !!t.onUpdate,
    };
    ((i.onUpdate = i.onComplete = i.velocity = void 0),
        so(t) || Object.assign(i, ro(e, { keyframes: n })),
        (i.duration &&= M(i.duration)),
        (i.repeatDelay &&= M(i.repeatDelay)));
    let a = i.type === !1 || (i.duration === 0 && !i.repeatDelay),
        o = !!(
            E.instantAnimations ||
            E.skipAnimations ||
            r?.shouldSkipAnimations ||
            t.skipAnimations
        );
    return (
        (a || o) && co(i),
        (i.allowFlatten = !t.type && !t.ease),
        lo(i),
        {
            transition: t,
            base: i,
            isInstant: a,
            isSkipped: o,
            isLong: n.length > 2,
            target: n[1],
        }
    );
}
function mo(e) {
    if (!(`ease` in e)) {
        let { ease: t } = e.base;
        e.ease = pe(t) ? t : _e(t);
    }
    return e.ease;
}
function ho(e, t, n, r, i) {
    let a = (e.plans ||= {}),
        o = a[t];
    return (
        (o &&
            uo(o.transition, n) &&
            o.isLong === r.length > 2 &&
            (o.target === r[1] || (o.target !== 0 && r[1] !== 0)) &&
            o.base.element?.shouldSkipAnimations === i?.shouldSkipAnimations) ||
            (o = a[t] = po(t, n, r, i)),
        o
    );
}
function go(e, t) {
    let { type: n, repeat: r = 0, repeatType: i, pseudoElement: a } = e,
        { duration: o = 300 } = e;
    if (Ha(n)) fa() && ({ duration: o, ease: t } = n.applyToOptions({ ...e }));
    else if (n !== yn) return !1;
    let s = Va(
            t === `anticipate` || t === `backInOut` || t === `circInOut`
                ? _e(t)
                : t,
            o,
        ),
        c = Array.isArray(s);
    return [
        {
            duration: o,
            easing: c ? `linear` : s,
            fill: `both`,
            iterations: r + 1,
            direction: i === `reverse` ? `alternate` : `normal`,
            pseudoElement: a,
        },
        c ? s : void 0,
    ];
}
function _o(e, t) {
    let n = [...e];
    if (n[0] === null) {
        let e = t.get();
        ((n[0] = e ?? n[n.length - 1]), e === void 0 && t.set(n[0]));
    }
    return (Ei(n), n);
}
function vo(e, t) {
    let { keyframes: n } = e,
        r = Math.abs(parseFloat(n[1]) - parseFloat(n[0])) || 100,
        i =
            [
                e.stiffness,
                e.damping,
                e.mass,
                e.duration,
                e.bounce,
                e.visualDuration,
                e.restDelta,
                e.restSpeed,
            ] + ``,
        a = i + r;
    if (!t[a]) {
        let n = De(e, r, Ze);
        t[a] = { ease: n.ease, duration: M(n.duration), type: yn, curve: i };
    }
    Object.assign(e, t[a]);
}
function yo(e, t, n, r, i) {
    let { options: a } = e,
        o = (r, o) => {
            let { name: s, type: c, velocity: l, delay: u } = a,
                d = Qa(r, s, c, l);
            if (
                (d ||
                    ((E.instantAnimations || !u) && e.update(Ce(r, a, o)),
                    (r[0] = r[r.length - 1]),
                    co(a),
                    (a.repeat = 0)),
                (a.finalKeyframe = o),
                (a.keyframes = r),
                i && d && vo(a, i),
                d && !e.composition && da(a))
            ) {
                Sn(a, yn);
                let { plan: r } = e,
                    i =
                        a.type === yn
                            ? (r.waapi ??= go(a, r.base.ease))
                            : go(a, r.base.ease);
                if (e.isStopped || t.isStopped) return;
                if (i)
                    try {
                        return t.pool(e, n.owner.current, i);
                    } catch {}
            }
            e.init();
        },
        s = r && (r.KeyframeResolver || Ki);
    if (s) {
        let t = new s(a.keyframes, o, a.name, n, r);
        ((e.resolver = t), t.scheduleResolve());
    } else o(_o(a.keyframes, n));
}
var bo =
        (e, t, n, r, i = {}, a, o, s, c) =>
        (l) => {
            let u = e || {},
                d = ao(i, t) || {},
                f = Array.isArray(r) ? r : [null, r],
                p = ho(u, t, d, f, o),
                { base: m } = p,
                h = p.isSkipped
                    ? 0
                    : -((i.elapsed || 0) - M(d.delay || i.delay || 0));
            if (
                (m.from !== void 0 && (f[0] = m.from),
                (p.isSkipped || (p.isInstant && !h)) &&
                    !c &&
                    n.get() !== void 0)
            ) {
                let e = Ce(f, d);
                if (e !== void 0) {
                    U.update(() => {
                        (n.set(e), d.onUpdate?.(e), l(), d.onComplete?.());
                    });
                    return;
                }
            }
            let g = `velocity` in d ? d.velocity : n.getVelocity(),
                _ = a?.(t, n, s),
                v = (u.animation ||= new Tr(m.driver)),
                y = v.options;
            (m.autoplay === !1 && (y.autoplay = !1),
                (y.startTime ??= m.startTime));
            let b = c || m.isSync ? void 0 : o,
                x = {
                    ...m,
                    element: b,
                    ease: _ ? m.ease : mo(p),
                    keyframes: f,
                    times: d.times,
                    delay: h,
                    velocity: g,
                    motionValue: n,
                },
                { type: S } = x,
                C =
                    _ &&
                    (S === `spring` || S === Ze) &&
                    !g &&
                    (u.springs ||= {}),
                w = v.add(x, n, p, l);
            return ((w.composition = _), yo(w, v, n, b, C), e || v.start(), w);
        },
    xo = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function So(e) {
    let t = xo.exec(e);
    if (!t) return [,];
    let [, n, r, i] = t;
    return [`--${n ?? r}`, i];
}
function Co(e, t, n = 1) {
    let [r, i] = So(e);
    if (!r) return;
    let a = window.getComputedStyle(t).getPropertyValue(r);
    if (a) {
        let e = a.trim();
        return D(e) ? parseFloat(e) : e;
    }
    return ct(i) ? Co(i, t, n + 1) : i;
}
var wo = (e, t, n, r, i, a) => bo(void 0, e, t, n, r, ja, i, !1, a),
    To = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...Di]);
function Eo(e) {
    let t = [{}, {}];
    return (
        e?.values.forEach((e, n) => {
            ((t[0][n] = e.get()), (t[1][n] = e.getVelocity()));
        }),
        t
    );
}
function Do(e, t, n, r) {
    let i = (t) =>
        typeof t == `function` ? t(n === void 0 ? e.custom : n, ...Eo(r)) : t;
    return (
        (t = i(t)),
        typeof t == `string` && (t = e.variants && e.variants[t]),
        i(t)
    );
}
function Oo(e, t, n) {
    return Do(e.getProps(), t, n, e);
}
var ko = (e, t) => (t === `exit` ? e.presenceContext?.custom : void 0),
    Ao = (e) => Array.isArray(e);
function jo(e, t, n) {
    e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, Ya(n));
}
function Mo(e) {
    return Ao(e) ? e[e.length - 1] || 0 : e;
}
function No(e, t) {
    let { transitionEnd: n = {}, transition: r = {}, ...i } = Oo(e, t) || {};
    i = { ...i, ...n };
    for (let t in i) jo(e, t, Mo(i[t]));
}
var Z = (e) => !!(e && e.getVelocity);
function Po(e) {
    return !!(Z(e) && e.add);
}
function Fo(e, t) {
    let n = e.getValue(`willChange`);
    if (Po(n)) return n.add(t);
    if (!n && E.WillChange) {
        let n = new E.WillChange(`auto`);
        (e.addValue(`willChange`, n), n.add(t));
    }
}
var Io = `data-framer-appear-id`;
function Lo(e) {
    return e.props[Io];
}
var Ro = typeof window < `u`;
function zo({ protectedKeys: e, needsAnimating: t }, n) {
    let r = n in e && !t[n];
    return ((t[n] = !1), r);
}
function Bo(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
    let { transition: a, transitionEnd: o, ...s } = t,
        c = e.getDefaultTransition();
    a = a ? io(a, c) : c;
    let l = a?.reduceMotion,
        u = a?.skipAnimations;
    r && (a = r);
    let d = [],
        f = {},
        p = {},
        m = i && e.animationState?.getState()[i],
        h = a?.path;
    h &&
        (h.animateValues
            ? h.animateValues(
                  (t) => e.getValue(t, e.latestValues[t] ?? 0),
                  s,
                  a,
                  n,
                  d,
              )
            : h.animateVisualElement?.(e, s, a, n, d));
    for (let t in s) {
        let r = e.getValue(t, e.latestValues[t] ?? null),
            i = s[t];
        if (i === void 0 || (m && zo(m, t))) continue;
        let o = { delay: n, ...ao(m?.out[t] || a, t) };
        u && (o.skipAnimations = !0);
        let c = r.get();
        if (
            c !== void 0 &&
            !r.isAnimating() &&
            !Array.isArray(i) &&
            i === c &&
            !o.velocity
        ) {
            U.update(() => r.set(i));
            continue;
        }
        let h = !1;
        if (Ro && window.MotionHandoffAnimation) {
            let n = Lo(e);
            if (n) {
                let e = window.MotionHandoffAnimation(n, t, U);
                e !== null && ((o.startTime = e), (h = !0));
            }
        }
        Fo(e, t);
        let g = l ?? e.shouldReduceMotion;
        r.run(
            bo(
                h ? p : f,
                t,
                r,
                i,
                g && To.has(t) ? { type: !1 } : o,
                ja,
                e,
                !1,
                h,
            ),
        );
        let _ = r.animation;
        _ && d.push(_);
    }
    if ((f.animation?.start(), p.animation?.start(), o)) {
        let t = () => U.update(() => No(e, o));
        d.length ? Promise.all(d).then(t) : t();
    }
    return d;
}
function Vo(e, t, n = {}) {
    let r = Oo(e, t, ko(e, n.type)),
        i =
            n.transitionOverride ||
            (r?.transition ?? (e.getDefaultTransition() || {})),
        a = () => Promise.all(r ? Bo(e, r, n) : []),
        o = (r = 0) => {
            let { variantChildren: a } = e,
                {
                    delayChildren: o = 0,
                    staggerChildren: s,
                    staggerDirection: c,
                } = i,
                l = [],
                u = a && (typeof o == `function` || s) && Ua(a);
            return (
                a?.forEach((e) => {
                    (e.notify(`AnimationStart`, t),
                        l.push(
                            Vo(e, t, {
                                ...n,
                                delay:
                                    r +
                                    (typeof o == `function` ? 0 : o) +
                                    Wa(a, e, o, s, c, u || void 0),
                            }).then(() => e.notify(`AnimationComplete`, t)),
                        ));
                }),
                Promise.all(l)
            );
        },
        { when: s } = i;
    return s
        ? s === `beforeChildren`
            ? a().then(() => o())
            : o().then(a)
        : Promise.all([a(), o(n.delay)]);
}
function Ho(e, t, n = {}) {
    return (
        e.notify(`AnimationStart`, t),
        (Array.isArray(t)
            ? Promise.all(t.map((t) => Vo(e, t, n)))
            : typeof t == `string`
              ? Vo(e, t, n)
              : Promise.all(Bo(e, Oo(e, t, n.custom), n))
        ).then(() => {
            e.notify(`AnimationComplete`, t);
        })
    );
}
var Uo = { test: (e) => e === `auto`, parse: (e) => e },
    Wo = (e) => (t) => t.test(e),
    Go = [ft, q, Dt, Et, kt, Ot, Uo],
    Ko = (e) => Go.find(Wo(e));
function qo(e) {
    return typeof e == `number`
        ? e === 0
        : e === null || e === `none` || e === `0` || k(e);
}
var Jo = new Set([`auto`, `none`, `0`]);
function Yo(e, t, n) {
    let r = 0,
        i;
    for (; r < e.length && !i;) {
        let t = e[r];
        (typeof t == `string` && !Jo.has(t) && Vt(t) && (i = e[r]), r++);
    }
    if (i && n) for (let r of t) e[r] !== i && (e[r] = Ti(n, i));
}
var Xo = class extends Ki {
        constructor(e, t, n, r, i) {
            super(e, t, n, r, i, !0);
        }
        scheduleResolve() {
            if (
                this.canReadNow() &&
                (this.readKeyframes(), !this.needsMeasurement)
            )
                return this.complete();
            super.scheduleResolve();
        }
        canReadNow() {
            let { unresolvedKeyframes: e, element: t, motionValue: n } = this,
                r = e[0] ?? n?.get();
            if (!t?.current || r === void 0) return !1;
            for (let t = 0; t < e.length; t++) if (ut(t ? e[t] : r)) return !1;
            return !0;
        }
        readKeyframes() {
            let { unresolvedKeyframes: e, element: t, name: n } = this;
            if (!t?.current) return;
            super.readKeyframes();
            for (let n = 0; n < e.length; n++) {
                let r = e[n];
                if (typeof r == `string` && ((r = r.trim()), ct(r))) {
                    let i = Co(r, t.current);
                    (i !== void 0 && (e[n] = i),
                        n === e.length - 1 && (this.finalKeyframe = r));
                }
            }
            if ((this.resolveNoneKeyframes(), !To.has(n) || e.length !== 2))
                return;
            let [r, i] = e;
            if (typeof r == `number` && typeof i == `number`) return;
            let a = Ko(r),
                o = Ko(i);
            if (ut(r) !== ut(i) && Li[n]) this.needsMeasurement = !0;
            else if (a !== o) {
                if (ki(a) && ki(o))
                    for (let t = 0; t < e.length; t++) {
                        let n = e[t];
                        typeof n == `string` && (e[t] = parseFloat(n));
                    }
                else Li[n] && (this.needsMeasurement = !0);
            }
        }
        resolveNoneKeyframes() {
            let { unresolvedKeyframes: e, name: t } = this,
                n = [];
            for (let t = 0; t < e.length; t++)
                (e[t] === null || qo(e[t])) && n.push(t);
            n.length && Yo(e, n, t);
        }
        measure() {
            let { element: e, name: t } = this;
            return Li[t](window.getComputedStyle(e.current), () =>
                e.measureViewportBox(),
            );
        }
        measureInitialState() {
            let { element: e, unresolvedKeyframes: t, name: n } = this;
            if (!e?.current) return;
            (n === `height` && (this.suspendedScrollY = window.pageYOffset),
                (this.measuredOrigin = this.measure()),
                (t[0] = this.measuredOrigin));
            let r = t[t.length - 1];
            r !== void 0 && this.motionValue?.jump(r, !1);
        }
        measureEndState() {
            let { element: e, unresolvedKeyframes: t } = this;
            if (!e?.current) return;
            this.motionValue?.jump(this.measuredOrigin, !1);
            let n = t.length - 1,
                r = t[n];
            ((t[n] = this.measure()),
                r !== null &&
                    this.finalKeyframe === void 0 &&
                    (this.finalKeyframe = r),
                this.resolveNoneKeyframes());
        }
    },
    Zo = new WeakMap();
function Qo(e) {
    return O(e) && `offsetHeight` in e && !(`ownerSVGElement` in e);
}
function $o(e) {
    return O(e) && `ownerSVGElement` in e;
}
var es = {};
function ts(e) {
    return (es.current?.add(e), e);
}
var ns = (e) => (es.current ? es.current.bind(e) : e);
function rs(e, t, n) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == `string`) {
        let r = t ? t.current : es.current?.root || document,
            i = n?.[e] ?? r.querySelectorAll(e);
        return i ? Array.from(i) : [];
    }
    return Array.from(e).filter((e) => e != null);
}
var is = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
    as = () => ({ x: is(), y: is() }),
    os = () => ({ min: 0, max: 0 }),
    Q = () => ({ x: os(), y: os() }),
    ss = {},
    cs = new Map();
function ls(e) {
    let t = cs.get(e);
    if (!t) {
        let n = {
            nodes: [],
            flush: () => {
                let { nodes: t } = n;
                n.nodes = [];
                for (let e = 0; e < t.length; e++) t[e].flush();
                n.nodes.length && e(n.flush);
            },
        };
        cs.set(e, (t = n));
    }
    return t;
}
var us = class {
        constructor(e = U.render, t) {
            ((this.step = e),
                (this.isSync = t),
                (this.current = null),
                (this.latestValues = {}),
                (this.values = new Map()),
                (this.bindings = {}),
                (this.pending = []),
                (this.numPending = 0),
                (this.batch = ls(e)));
        }
        set(e, t, n) {
            this.unbind(e);
            let { latestValues: r, isSync: i, onChange: a } = this,
                o = { render: n, value: t, onChange: void 0 };
            if (((this.bindings[e] = o), t)) {
                this.values.set(e, t);
                let s = t.get();
                (s !== void 0 &&
                    ((r[e] = s), n && !this.isSilent && this.schedule(n)),
                    t.addChangeSubscriber(
                        (o.onChange = (t) => {
                            i && z.isProcessing
                                ? n?.(t)
                                : ((r[e] = t),
                                  a?.call(this, e),
                                  n && this.schedule(n));
                        }),
                    ));
            } else n && this.schedule(n);
            return () => {
                this.bindings[e] === o &&
                    (this.unbind(e), this.values.delete(e));
            };
        }
        unbind(e) {
            let t = this.bindings[e];
            if (!t) return;
            let { render: n } = t;
            if ((this.stop(t), n)) {
                if (n.shared) this.schedule(n);
                else {
                    let { pending: e } = this;
                    for (let t = 0; t < this.numPending; t++)
                        e[t] === n && (e[t] = e[--this.numPending]);
                }
            }
            this.bindings[e] = void 0;
        }
        stop({ value: e, onChange: t, stop: n }) {
            (t && e.removeChangeSubscriber(t), n?.());
        }
        bindValue(e, t) {
            this.bind ? this.bind(this.current, this, e, t) : this.set(e, t);
        }
        addValue(e, t) {
            if (t === this.values.get(e)) return;
            if (this.current) return this.bindValue(e, t);
            (this.unbind(e), this.values.set(e, t));
            let n = t.get();
            n !== void 0 && (this.latestValues[e] = n);
        }
        removeValue(e) {
            (this.unbind(e),
                this.values.delete(e),
                delete this.latestValues[e]);
        }
        getValue(e, t) {
            let n = this.values.get(e);
            return (
                !n &&
                    t !== void 0 &&
                    ((n = Ya(t ?? this.getDefaultValue?.(e), { owner: this })),
                    this.addValue(e, n)),
                n
            );
        }
        readValue(e, t) {
            return (
                this.latestValues[e] ??
                (this.current && this.read?.(this.current, e, t))
            );
        }
        queue(e) {
            let { pending: t, numPending: n } = this;
            for (let r = 0; r < n; r++) if (t[r] === e) return;
            t[this.numPending++] = e;
        }
        requestFlush() {
            if (this.isScheduled) return;
            this.isScheduled = !0;
            let { batch: e } = this;
            (e.nodes.length || this.step(e.flush, !1, !0), e.nodes.push(this));
        }
        schedule(e) {
            (this.requestFlush(), this.queue(e));
        }
        flush() {
            ((this.isScheduled = !1),
                this.isAllPending &&
                    ((this.isAllPending = !1), this.queueAll()));
            let { pending: e, numPending: t } = this;
            this.numPending = 0;
            for (let n = 0; n < t; n++) e[n]();
        }
        queueAll(e) {
            let { bindings: t, latestValues: n } = this;
            for (let r in t) {
                let i = t[r]?.render;
                i && n[r] !== void 0 && (!e || e(r)) && this.queue(i);
            }
        }
        render() {
            this.current && ((this.isAllPending = !0), this.flush());
        }
        measureViewportBox() {
            return Q();
        }
        getProps() {
            return ss;
        }
    },
    ds = (e, t, n) => {
        let r = (e.shared ||= {});
        return r[t] || (r[t] = Object.assign(n(), { shared: !0 }));
    },
    fs = /^(c[xy]|r[xy]?)$/,
    ps = (e, t) => qi(e.latestValues[t], Xi[t] || (fs.test(t) ? q : void 0)),
    ms = {},
    hs = (e, t, n) => {
        let r = ds(t, `transform`, () => {
                let n = [],
                    r = (e) => t.values?.get(e)?.isAnimating(),
                    i = t.scheduleRender ? void 0 : n,
                    { style: a } = e,
                    o = e.ownerSVGElement !== void 0 && e.tagName !== `svg`,
                    s = () => {
                        Mn.get(e)?.check();
                        let { latestValues: c } = t;
                        if (c.transform) return;
                        let { transformTemplate: l } = t.getProps(),
                            u = ta(c, l ? {} : ms, l, i),
                            d =
                                u === `none` &&
                                a.transform &&
                                a.transform !== `none` &&
                                n.some(r);
                        ((a.transform = d ? `translateX(0px)` : u),
                            d && t.schedule?.(s),
                            o &&
                                ((a.transformOrigin ||= `50% 50%`),
                                (a.transformBox ||=
                                    c.transformBox ||
                                    t.getProps().style?.transformBox ||
                                    `fill-box`)));
                    };
                return Object.assign(s, { keys: n });
            }),
            { keys: i } = r,
            a = n ? Di.indexOf(n) : -1;
        if (a >= 0 && !i.includes(n)) {
            let e = i.length;
            for (; e && Di.indexOf(i[e - 1]) > a;) e--;
            i.splice(e, 0, n);
        }
        return r;
    },
    gs = (e, t, n) =>
        Oi.has(n)
            ? hs(e, t, n)
            : n.startsWith(`origin`)
              ? ds(t, `origin`, () => () => {
                    e.style.transformOrigin = `${ps(t, `originX`) ?? `50%`} ${ps(t, `originY`) ?? `50%`} ${ps(t, `originZ`) ?? 0}`;
                })
              : _s(e, t, n),
    _s = (e, t, n) => {
        let r = ia.has(n);
        return () => {
            if (!r) {
                let r = t.values?.get(n);
                r?.isAnimating() && Nn.mark?.(e, r);
            }
            be(e, n, ps(t, n));
        };
    },
    vs = (e, t, n, r) => t.set(n, r, gs(e, t, n)),
    ys = (e, t) => {
        if (Oi.has(t)) return gi(e, t);
        let n = getComputedStyle(e),
            r = ye(t) ? n.getPropertyValue(t) : n[t];
        return (typeof r == `string` && r.trim()) || 0;
    };
function bs(e) {
    return e.replace(/([A-Z])/g, (e) => `-${e.toLowerCase()}`);
}
var xs = [
    `transform`,
    `opacity`,
    `clipPath`,
    `filter`,
    `offsetDistance`,
    `offsetPath`,
    `offsetRotate`,
    `offsetAnchor`,
];
function Ss(e, t) {
    if (!(t in e)) return !1;
    let n =
        Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), t) ||
        Object.getOwnPropertyDescriptor(e, t);
    return n && typeof n.set == `function`;
}
var Cs = (e, { latestValues: t }, n, r = n) => {
        let i = Ss(e, r);
        !i && (r.startsWith(`data`) || r.startsWith(`aria`)) && (r = bs(r));
        let a = Xi[n] || Xi[r];
        return i
            ? () => {
                  e[r] = qi(t[n], Xi[n]);
              }
            : () => {
                  let i = qi(t[n], a);
                  i == null
                      ? e.removeAttribute(r)
                      : e.setAttribute(r, String(i));
              };
    },
    ws = (e) => Oi.has(e) || e.startsWith(`origin`) || ye(e),
    Ts = (e, t, n) => {
        let { latestValues: r } = t;
        return n.startsWith(`path`) && !Oi.has(n)
            ? n === `pathOffset`
                ? () => {
                      (e.setAttribute(`pathLength`, `1`),
                          e.setAttribute(
                              `stroke-dashoffset`,
                              `${-r.pathOffset}`,
                          ));
                  }
                : ds(t, `dash`, () => () => {
                      let { pathLength: t = 1, pathSpacing: n } = r;
                      (e.setAttribute(`pathLength`, `1`),
                          e.setAttribute(
                              `stroke-dasharray`,
                              `${t} ${n ?? 1 - Number(t)}`,
                          ));
                  })
            : n.startsWith(`attr`)
              ? Cs(e, t, n, Os(n))
              : n === `d`
                ? () => {
                      let t = r.d?.replace(/path\(|["')]/g, ``);
                      t === void 0
                          ? e.removeAttribute(n)
                          : e.setAttribute(n, t);
                  }
                : (ws(n) ||
                      (n in e.style && (n !== `offset` || e.tagName !== `stop`))
                      ? gs
                      : Cs)(e, t, n);
    },
    Es = (e, t, n, r) => t.set(n, r, Ts(e, t, n)),
    Ds = (e, t) =>
        Oi.has(t)
            ? Xi[t]?.default || 0
            : ye(t) || xs.includes(t)
              ? ys(e, t) || e.getAttribute(bs(t)) || 0
              : ((t = Os(t)),
                e.getAttribute(bs(t)) ?? e.getAttribute(t) ?? void 0);
function Os(e) {
    return e.replace(/^attr([A-Z])/, (e, t) => t.toLowerCase());
}
function ks({ top: e, left: t, right: n, bottom: r }) {
    return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function As({ x: e, y: t }) {
    return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function js(e, t) {
    if (!t) return e;
    let n = t({ x: e.left, y: e.top }),
        r = t({ x: e.right, y: e.bottom });
    return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function Ms(e, t) {
    return ks(js(e.getBoundingClientRect(), t));
}
var Ns = nt(queueMicrotask, !1).schedule;
function Ps() {
    let e = V.now();
    ((z.delta = T(0, 1e3 / 60, e - z.timestamp)),
        (z.timestamp = e),
        (z.isProcessing = !0),
        G.update.process(z),
        G.preRender.process(z),
        G.render.process(z),
        (z.isProcessing = !1));
}
var Fs = {},
    Is = { value: null, addProjectionMetrics: null, countProjection: void 0 };
function Ls(e, t) {
    let n = V.now();
    e = ns(e);
    let r = ({ timestamp: i }) => {
        let a = i - n;
        a >= t && (W(r), e(a - t));
    };
    return (U.setup(r, !0), ts(() => W(r)));
}
function Rs(e) {
    return (
        e &&
        typeof e == `object` &&
        Object.prototype.hasOwnProperty.call(e, `current`)
    );
}
function zs(e) {
    return $o(e) && e.tagName === `svg`;
}
function Bs(e) {
    return Z(e) ? e.get() : e;
}
var Vs = [
        `borderTopLeftRadius`,
        `borderTopRightRadius`,
        `borderBottomRightRadius`,
        `borderBottomLeftRadius`,
    ],
    Hs = (e) => (typeof e == `number` ? e : parseFloat(e));
function Us(e) {
    return e === void 0 || e === 1;
}
function Ws({ scale: e, scaleX: t, scaleY: n }) {
    return !Us(e) || !Us(t) || !Us(n);
}
var Gs = [`rotate`, `rotateX`, `rotateY`, `rotateZ`, `skewX`, `skewY`];
function Ks(e) {
    return Ws(e) || Js(e) || qs(e);
}
function qs(e) {
    return (
        e.z ||
        e.rotate ||
        e.rotateX ||
        e.rotateY ||
        e.rotateZ ||
        e.skewX ||
        e.skewY
    );
}
function Js(e) {
    return Ys(e.x) || Ys(e.y);
}
function Ys(e) {
    return e && e !== `0%`;
}
var Xs = (e) => typeof e == `number` || q.test(e);
function Zs(e, t, n, r, i, a) {
    i
        ? ((e.opacity = Y(0, n.opacity ?? 1, $s(r))),
          (e.opacityExit = Y(t.opacity ?? 1, 0, ec(r))))
        : a && (e.opacity = Y(t.opacity ?? 1, n.opacity ?? 1, r));
    for (let i = 0; i < Vs.length; i++) {
        let a = Vs[i],
            o = Qs(t, a),
            s = Qs(n, a);
        (o !== void 0 || s !== void 0) &&
            ((o ||= 0),
            (s ||= 0),
            o === 0 || s === 0 || Xs(o) === Xs(s)
                ? ((e[a] = Math.max(Y(Hs(o), Hs(s), r), 0)),
                  (Dt.test(s) || Dt.test(o)) && (e[a] += `%`))
                : (e[a] = s));
    }
    for (let i = 0; i < Gs.length; i++) {
        let a = Gs[i];
        (t[a] || n[a]) && (e[a] = Y(t[a] || 0, n[a] || 0, r));
    }
}
function Qs(e, t) {
    return e[t] === void 0 ? e.borderRadius : e[t];
}
var $s = tc(0, 0.5, ce),
    ec = tc(0.5, 0.95, j);
function tc(e, t, n) {
    return (r) => (r < e ? 0 : r > t ? 1 : n(te(e, t, r)));
}
var nc = (e, t, { x: n, y: r }) => {
        let i = e * e + t * t;
        return i < 1 ? 0 : (-1e3 * (n * e + r * t)) / i;
    },
    rc = (e, t = 300) => {
        let n = T(0.25, 2, t / 300),
            { stiffness: r, damping: i } = Ye({
                ...e,
                duration: e.duration && M(e.duration),
            });
        return { ...e, stiffness: r, damping: i * Math.sqrt(n), mass: n };
    };
function ic(e, t) {
    ((e.min = t.min), (e.max = t.max));
}
function ac(e, t) {
    (ic(e.x, t.x), ic(e.y, t.y));
}
function oc(e, t) {
    ((e.translate = t.translate),
        (e.scale = t.scale),
        (e.originPoint = t.originPoint),
        (e.origin = t.origin));
}
function sc(e, t, n) {
    return n + t * (e - n);
}
function cc(e, t, n, r, i) {
    return (i !== void 0 && (e = sc(e, i, r)), sc(e, n, r) + t);
}
function lc(e, t = 0, n = 1, r, i) {
    ((e.min = cc(e.min, t, n, r, i)), (e.max = cc(e.max, t, n, r, i)));
}
function uc(e, { x: t, y: n }) {
    (lc(e.x, t.translate, t.scale, t.originPoint),
        lc(e.y, n.translate, n.scale, n.originPoint));
}
var dc = 0.999999999999,
    fc = 1.0000000000001;
function pc(e, t, n, r = !1) {
    let i = n.length;
    if (!i) return;
    t.x = t.y = 1;
    let a, o;
    for (let s = 0; s < i; s++)
        ((a = n[s]),
            (o = a.projectionDelta),
            a.options.visualElement?.props.style?.display !== `contents` &&
                (r === !0 &&
                    a.options.layoutScroll &&
                    a.scroll &&
                    a !== a.root &&
                    (mc(e.x, -a.scroll.offset.x), mc(e.y, -a.scroll.offset.y)),
                o && ((t.x *= o.x.scale), (t.y *= o.y.scale), uc(e, o)),
                r &&
                    (r.path?.[s] || r) !== a &&
                    Ks(a.latestValues) &&
                    _c(e, a.latestValues, a.layout?.layoutBox)));
    (t.x < fc && t.x > dc && (t.x = 1), t.y < fc && t.y > dc && (t.y = 1));
}
function mc(e, t) {
    ((e.min += t), (e.max += t));
}
function hc(e, t, n, r, i = 0.5) {
    lc(e, t, n, Y(e.min, e.max, i), r);
}
function gc(e, t) {
    return typeof e == `string` ? (parseFloat(e) / 100) * (t.max - t.min) : e;
}
function _c(e, t, n) {
    let r = n ?? e;
    (hc(e.x, gc(t.x, r.x), t.scaleX, t.scale, t.originX),
        hc(e.y, gc(t.y, r.y), t.scaleY, t.scale, t.originY));
}
var vc = 0.9999,
    yc = 1.0001,
    bc = -0.01,
    xc = 0.01;
function $(e) {
    return e.max - e.min;
}
function Sc(e, t, n) {
    return Math.abs(e - t) <= n;
}
function Cc(e, t, n, r = 0.5) {
    ((e.origin = r),
        (e.originPoint = Y(t.min, t.max, e.origin)),
        (e.scale = $(n) / $(t)),
        (e.translate = Y(n.min, n.max, e.origin) - e.originPoint),
        ((e.scale >= vc && e.scale <= yc) || isNaN(e.scale)) && (e.scale = 1),
        ((e.translate >= bc && e.translate <= xc) || isNaN(e.translate)) &&
            (e.translate = 0));
}
function wc(e, t, n, r) {
    (Cc(e.x, t.x, n.x, r?.originX), Cc(e.y, t.y, n.y, r?.originY));
}
function Tc(e, t, n, r = 0) {
    ((e.min = (r ? Y(n.min, n.max, r) : n.min) + t.min),
        (e.max = e.min + $(t)));
}
function Ec(e, t, n, r) {
    (Tc(e.x, t.x, n.x, r?.x), Tc(e.y, t.y, n.y, r?.y));
}
function Dc(e, t, n, r = 0) {
    let i = r ? Y(n.min, n.max, r) : n.min;
    ((e.min = t.min - i), (e.max = e.min + $(t)));
}
function Oc(e, t, n, r) {
    (Dc(e.x, t.x, n.x, r?.x), Dc(e.y, t.y, n.y, r?.y));
}
function kc(e, t, n, r, i) {
    return (
        (e -= t),
        (e = sc(e, 1 / n, r)),
        i !== void 0 && (e = sc(e, 1 / i, r)),
        e
    );
}
function Ac(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
    if (
        (Dt.test(t) &&
            ((t = parseFloat(t)), (t = Y(o.min, o.max, t / 100) - o.min)),
        typeof t != `number`)
    )
        return;
    let s = Y(a.min, a.max, r);
    (e === a && (s -= t),
        (e.min = kc(e.min, t, n, s, i)),
        (e.max = kc(e.max, t, n, s, i)));
}
function jc(e, t, [n, r, i], a, o) {
    Ac(e, t[n], t[r], t[i], t.scale, a, o);
}
var Mc = [`x`, `scaleX`, `originX`],
    Nc = [`y`, `scaleY`, `originY`];
function Pc(e, t, n, r) {
    (jc(e.x, t, Mc, n?.x, r?.x), jc(e.y, t, Nc, n?.y, r?.y));
}
var Fc = (e) =>
        typeof navigator < `u` &&
        navigator.userAgent &&
        navigator.userAgent.toLowerCase().includes(e),
    Ic;
function Lc(e, t) {
    ((e.min = t(e.min)), (e.max = t(e.max)));
}
function Rc(e) {
    ((Ic ??= Fc(`applewebkit/`) && !Fc(`chrome/`) ? Math.round : j),
        Lc(e.x, Ic),
        Lc(e.y, Ic));
}
function zc(e) {
    return e.translate === 0 && e.scale === 1;
}
function Bc(e) {
    return zc(e.x) && zc(e.y);
}
function Vc(e, t) {
    return e.min === t.min && e.max === t.max;
}
function Hc(e, t) {
    return Vc(e.x, t.x) && Vc(e.y, t.y);
}
function Uc(e, t) {
    return (
        Math.round(e.min) === Math.round(t.min) &&
        Math.round(e.max) === Math.round(t.max)
    );
}
function Wc(e, t) {
    return Uc(e.x, t.x) && Uc(e.y, t.y);
}
function Gc(e) {
    return $(e.x) / $(e.y);
}
function Kc(e, t) {
    return (
        e.translate === t.translate &&
        e.scale === t.scale &&
        e.originPoint === t.originPoint
    );
}
var qc = class {
    constructor() {
        this.members = [];
    }
    add(e) {
        C(this.members, e);
        for (let t = this.members.length - 1; t >= 0; t--) {
            let n = this.members[t];
            if (n === e || n === this.lead || n === this.prevLead) continue;
            let r = n.instance;
            (r && r.isConnected !== !1) ||
                n.snapshot ||
                (w(this.members, n), n.unmount());
        }
        e.scheduleRender();
    }
    remove(e) {
        if (
            (w(this.members, e),
            e === this.prevLead && (this.prevLead = void 0),
            e === this.lead)
        ) {
            let e = this.members[this.members.length - 1];
            e && this.promote(e);
        }
    }
    relegate(e) {
        for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
            let e = this.members[t];
            if (e.isPresent !== !1 && e.instance?.isConnected !== !1)
                return (this.promote(e), !0);
        }
        return !1;
    }
    promote(e, t) {
        let n = this.lead;
        if (e !== n && ((this.prevLead = n), (this.lead = e), e.show(), n)) {
            (n.updateSnapshot(), e.scheduleRender());
            let { layoutDependency: r } = n.options,
                { layoutDependency: i } = e.options;
            ((r === void 0 || r !== i) &&
                ((e.resumeFrom = n),
                t && (n.preserveOpacity = !0),
                n.snapshot &&
                    ((e.snapshot = n.snapshot),
                    (e.snapshot.latestValues =
                        n.animationValues || n.latestValues)),
                e.root?.isUpdating && (e.isLayoutDirty = !0)),
                e.options.crossfade === !1 && n.hide());
        }
    }
    exitAnimationComplete() {
        this.members.forEach((e) => {
            (e.options.onExitComplete?.(),
                e.resumingFrom?.options.onExitComplete?.());
        });
    }
    scheduleRender() {
        this.members.forEach((e) => e.instance && e.scheduleRender(!1));
    }
    removeLeadSnapshot() {
        this.lead?.snapshot && (this.lead.snapshot = void 0);
    }
};
function Jc(e, t) {
    return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
var Yc = {
        correct: (e, t) => {
            if (!t.target) return e;
            if (typeof e == `string`) {
                if (q.test(e)) e = parseFloat(e);
                else return e;
            }
            return `${Jc(e, t.target.x)}% ${Jc(e, t.target.y)}%`;
        },
    },
    Xc,
    Zc,
    Qc,
    $c = {
        borderRadius: Object.assign({}, Yc, { applyTo: Vs.slice() }),
        borderTopLeftRadius: Yc,
        borderTopRightRadius: Yc,
        borderBottomLeftRadius: Yc,
        borderBottomRightRadius: Yc,
        boxShadow: {
            correct: (e, { treeScale: t, projectionDelta: n }) => {
                if (e !== Xc) {
                    let t = Ht(e);
                    ((Xc = e), (Zc = t.values), (Qc = Wt(t)));
                }
                if (Zc.length > 5) return e;
                let r = Zc.slice(),
                    i = Qc,
                    a = typeof r[0] == `number` ? 0 : 1,
                    o = n.x.scale * t.x,
                    s = n.y.scale * t.y;
                ((r[0 + a] /= o), (r[1 + a] /= s));
                let c = Y(o, s, 0.5);
                return (
                    typeof r[2 + a] == `number` && (r[2 + a] /= c),
                    typeof r[3 + a] == `number` && (r[3 + a] /= c),
                    i(r)
                );
            },
        },
    };
function el(e, t, n) {
    let r = ``,
        i = e.x.translate / t.x,
        a = e.y.translate / t.y,
        o = n?.z || 0;
    o
        ? (r = `translate3d(${i}px, ${a}px, ${o}px) `)
        : (i || a) && (r = `translate(${i}px, ${a}px) `);
    let s = ``;
    if (n) {
        let { transformPerspective: e } = n;
        e && (r = `perspective(${e}px) ${r}`);
        for (let e = 0; e < Gs.length; e++) {
            let t = Gs[e],
                r = n[t];
            (r && (s += `${t}(${r}deg) `),
                !e && n.pathRotation && (s += `rotate(${n.pathRotation}deg) `));
        }
    }
    if (s) {
        ((t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
            (r += s));
        let n = e.x.scale * t.x,
            i = e.y.scale * t.y;
        (n !== 1 || i !== 1) && (r += `scale(${n}, ${i})`);
    } else
        e.x.scale !== 1 || e.y.scale !== 1
            ? (r += `scale(${e.x.scale}, ${e.y.scale})`)
            : r || (t.x === 1 && t.y === 1) || (r = `scale(1, 1)`);
    return r || `none`;
}
function tl(e) {
    return [e(`x`), e(`y`)];
}
var nl = (e, t) => e.depth - t.depth,
    rl = class {
        constructor() {
            this.children = new Set();
        }
        add(e) {
            (this.children.add(e), (this.sorted = void 0));
        }
        remove(e) {
            this.children.delete(e) && (this.sorted = void 0);
        }
        forEach(e) {
            let { children: t } = this,
                n = (this.sorted ||= [...t].sort(nl));
            for (let r = 0; r < n.length; r++) {
                let i = n[r];
                (n === this.sorted || t.has(i)) && e(i);
            }
        }
    },
    il = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
    al = 1e3,
    ol = () => (window.matchMedia?.(`(pointer: coarse)`).matches ? 100 : 300),
    sl = 0,
    cl = [],
    ll = (e) => {
        let { projectionDelta: t, treeScale: n } = e;
        if (t.x.scale * n.x !== 1 || t.y.scale * n.y !== 1) {
            let t = e.animationValues || e.latestValues;
            for (let e in Fs) if (t[e] !== void 0) return !0;
        }
    },
    ul = (e) => ll(e) || Vn(e.instance),
    dl = (e) => {
        let { projectionDelta: t, treeScale: n } = e;
        (e.relativeTarget || e.targetDelta) && e.layout && t
            ? e.hasLayer
                ? ul(e)
                    ? (e.hasLayer = !1)
                    : sl++
                : e.hasLayer !== void 0 ||
                  (Bc(t) && n.x === 1 && n.y === 1) ||
                  (ul(e) ? (e.hasLayer = !1) : cl.push(e))
            : (e.hasLayer = void 0);
    },
    fl = (e) =>
        !!(e.scroll?.wasRoot || e.options.layoutScroll || Ks(e.latestValues)),
    pl = (e, t, n, r) =>
        Math.max(e.max, t.max) > n - r && Math.min(e.min, t.min) < n + r * 2,
    ml = (e, t, n, r, i) =>
        !e.target ||
        fl(e) ||
        e.path.some((e, t) => !!t && fl(e)) ||
        (pl(e.target.x, e.layout.layoutBox.x, t, r) &&
            pl(e.target.y, e.layout.layoutBox.y, n, i)),
    hl = 0,
    gl = (e) =>
        e.instance && Mn.get(e.instance)?.demote() && e.resetSkewAndRotation();
function _l(e) {
    if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
    let { visualElement: t } = e.options;
    if (!t) return;
    let n = Lo(t);
    if (window.MotionHasOptimisedAnimation(n, `transform`)) {
        let { layout: t, layoutId: r } = e.options;
        window.MotionCancelOptimisedAnimation(n, `transform`, U, !(t || r));
    }
    let { parent: r } = e;
    r && !r.hasCheckedOptimisedAppear && _l(r);
}
function vl(e) {
    if (e)
        return e.options.allowProjection !== !1 && !e.projection?.isMeasureOnly
            ? e.projection
            : vl(e.parent);
}
function yl({
    attachResizeListener: e,
    defaultParent: t,
    measureScroll: n,
    checkIsScrollRoot: r,
    resetTransform: i,
}) {
    return (
        Object.assign(Fs, { ...$c, ...Fs }),
        class {
            static create(e, t, n) {
                let r = e.projection;
                if (r && !r.isMeasureOnly) return;
                let {
                        layoutId: i,
                        layout: a,
                        drag: o,
                        dragConstraints: s,
                        layoutScroll: c,
                        layoutRoot: l,
                        layoutAnchor: u,
                        layoutCrossfade: d,
                    } = t,
                    f = (e.projection = new this(
                        e.latestValues,
                        t[`data-framer-portal-id`] ? void 0 : vl(e.parent),
                    ));
                (f.setOptions({
                    layoutId: i,
                    layout: a,
                    alwaysMeasureLayout: !!o || (s && Rs(s)),
                    visualElement: e,
                    animationType: typeof a == `string` ? a : `both`,
                    initialPromotionConfig: n,
                    crossfade: d,
                    layoutScroll: c,
                    layoutRoot: l,
                    layoutAnchor: u,
                }),
                    r?.isMeasureOnly && r.upgrade?.([f]),
                    e.current && !f.instance && f.mount(e.current));
                let p = f.getStack()?.lead;
                p &&
                    !f.root.isUpdateBlocked() &&
                    (p.willUpdate(), p.scheduleCheckAfterUnmount());
            }
            constructor(e = {}, n = t?.()) {
                ((this.id = hl++),
                    (this.animationId = 0),
                    (this.animationCommitId = 0),
                    (this.children = new Set()),
                    (this.options = {}),
                    (this.isTreeAnimating = !1),
                    (this.isAnimationBlocked = !1),
                    (this.isLayoutDirty = !1),
                    (this.isProjectionDirty = !1),
                    (this.isSharedProjectionDirty = !1),
                    (this.isTransformDirty = !1),
                    (this.updateManuallyBlocked = !1),
                    (this.updateBlockedByResize = !1),
                    (this.isUpdating = !1),
                    (this.isSVG = !1),
                    (this.needsReset = !1),
                    (this.shouldResetTransform = !1),
                    (this.hasCheckedOptimisedAppear = !1),
                    (this.treeScale = { x: 1, y: 1 }),
                    (this.eventHandlers = new Map()),
                    (this.hasTreeAnimated = !1),
                    (this.updateScheduled = !1),
                    (this.scheduleUpdate = () => this.update()),
                    (this.projectionUpdateScheduled = !1),
                    (this.checkUpdateFailed = () => {
                        this.isUpdating &&
                            ((this.isUpdating = !1), this.clearAllSnapshots());
                    }),
                    (this.updateProjection = () => {
                        if (
                            ((this.projectionUpdateScheduled = !1),
                            this.nodes.forEach(Cl),
                            this.nodes.forEach(Il),
                            this.nodes.forEach(Ll),
                            this.nodes.forEach(wl),
                            (sl = Fn),
                            this.nodes.forEach(dl),
                            cl.length)
                        ) {
                            let { x: e, y: t } = this.scroll?.offset || {
                                    x: 0,
                                    y: 0,
                                },
                                { innerWidth: n, innerHeight: r } = window,
                                i = cl.filter(
                                    (i) => (i.hasLayer = ml(i, e, t, n, r)),
                                );
                            (sl + i.length > ol() &&
                                i.forEach((e) => (e.hasLayer = !1)),
                                (cl.length = 0));
                        }
                        Is.countProjection?.();
                    }),
                    (this.resolvedRelativeTargetAt = 0),
                    (this.hasProjected = !1),
                    (this.written = {}),
                    (this.isVisible = !0),
                    (this.animationProgress = 0),
                    (this.sharedNodes = new Map()),
                    (this.stacksChanged = 0),
                    (this.latestValues = e),
                    (this.root = n ? n.root || n : this),
                    (this.path = n ? [...n.path, n] : []),
                    (this.parent = n),
                    (this.depth = n ? n.depth + 1 : 0));
                for (let e = 0; e < this.path.length; e++)
                    this.path[e].shouldResetTransform = !0;
                this.root === this && (this.nodes = new rl());
            }
            addEventListener(e, t) {
                return (
                    this.eventHandlers.has(e) ||
                        this.eventHandlers.set(e, new ne()),
                    this.eventHandlers.get(e).add(t)
                );
            }
            notifyListeners(e, ...t) {
                this.eventHandlers.get(e)?.notify(...t);
            }
            hasListeners(e) {
                return this.eventHandlers.has(e);
            }
            mount(t) {
                if (this.instance) return;
                ((this.isSVG = $o(t) && !zs(t)),
                    (this.instance = t),
                    (this.written = {}));
                let { layoutId: n, layout: r, visualElement: i } = this.options;
                if (
                    (i && !i.current && i.mount(t),
                    this.inTree ? this.root.nodes.add(this) : bl(this),
                    this.parent?.children.add(this),
                    this.root.hasTreeAnimated &&
                        (r || n) &&
                        (this.isLayoutDirty = !0),
                    e)
                ) {
                    let n,
                        r = 0,
                        i = () => (this.root.updateBlockedByResize = !1);
                    (U.read(() => {
                        r = window.innerWidth;
                    }),
                        e(t, () => {
                            let e = window.innerWidth;
                            e !== r &&
                                ((r = e),
                                (this.root.updateBlockedByResize = !0),
                                n?.(),
                                (n = Ls(i, 250)),
                                il.hasAnimatedSinceResize &&
                                    ((il.hasAnimatedSinceResize = !1),
                                    this.nodes.forEach(Fl)));
                        }));
                }
                (n && this.root.registerSharedNode(n, this),
                    this.addLayoutListener());
            }
            addLayoutListener() {
                let {
                    layoutId: e,
                    layout: t,
                    visualElement: n,
                    animate: r,
                } = this.options;
                this.instance &&
                    !this.hasLayoutListener &&
                    r !== !1 &&
                    n &&
                    (e || t) &&
                    ((this.hasLayoutListener = !0),
                    this.addEventListener(
                        `didUpdate`,
                        ({
                            delta: e,
                            hasLayoutChanged: t,
                            hasRelativeLayoutChanged: r,
                            layout: i,
                        }) => {
                            if (this.isAnimationBlocked) {
                                ((this.target = void 0),
                                    (this.relativeTarget = void 0));
                                return;
                            }
                            let a =
                                    this.options.transition ||
                                    n.getDefaultTransition() ||
                                    Jl,
                                {
                                    onLayoutAnimationStart: o,
                                    onLayoutAnimationComplete: s,
                                } = n.getProps(),
                                c =
                                    !this.targetLayout ||
                                    !Wc(this.targetLayout, i),
                                l = !t && r;
                            if (
                                this.options.layoutRoot ||
                                this.resumeFrom ||
                                l ||
                                (t && (c || !this.currentAnimation))
                            ) {
                                this.resumeFrom &&
                                    ((this.resumingFrom = this.resumeFrom),
                                    (this.resumingFrom.resumingFrom = void 0));
                                let t = {
                                    ...ao(a, `layout`),
                                    onPlay: o,
                                    onComplete: s,
                                };
                                ((n.shouldReduceMotion ||
                                    this.options.layoutRoot) &&
                                    ((t.delay = 0), (t.type = !1)),
                                    this.startAnimation(t),
                                    this.setAnimationOrigin(e, l, t.path));
                            } else
                                (t || Fl(this),
                                    this.isLead() &&
                                        this.options.onExitComplete?.());
                            this.targetLayout = i;
                        },
                    ));
            }
            unmount() {
                (this.options.layoutId && this.willUpdate(!0, !0),
                    this.root.nodes.remove(this),
                    this.getStack()?.remove(this),
                    this.parent?.children.delete(this),
                    (this.instance = void 0),
                    this.eventHandlers.clear(),
                    (this.hasLayoutListener = !1),
                    W(this.updateProjection));
            }
            blockUpdate() {
                this.updateManuallyBlocked = !0;
            }
            unblockUpdate() {
                this.updateManuallyBlocked = !1;
            }
            isUpdateBlocked() {
                return this.updateManuallyBlocked || this.updateBlockedByResize;
            }
            startUpdate(e) {
                this.isUpdateBlocked() ||
                    ((this.isUpdating = !0),
                    (this.pageBoxes = new Map()),
                    this.nodes?.forEach(Rl),
                    this.animationId++,
                    e || this.nodes?.forEach(jl));
            }
            getTransformTemplate() {
                let { visualElement: e } = this.options;
                return e?.getProps().transformTemplate;
            }
            willUpdate(e = !0, t) {
                if (
                    ((this.root.hasTreeAnimated = !0),
                    bl(this, !0),
                    this.root.isUpdateBlocked())
                ) {
                    this.options.onExitComplete?.();
                    return;
                }
                if (
                    (window.MotionCancelOptimisedAnimation &&
                        !this.hasCheckedOptimisedAppear &&
                        _l(this),
                    !this.root.isUpdating && this.root.startUpdate(t),
                    t && (this.root.pageBoxes = void 0),
                    this.isLayoutDirty)
                )
                    return;
                (gl(this), (this.isLayoutDirty = !0));
                for (let e = 0; e < this.path.length; e++) {
                    let t = this.path[e];
                    (Al(t),
                        t.options.layoutRoot && t.willUpdate(!1),
                        t.isAnimationBlocked &&
                            ((t.dragSnapshot ||= t.measure()),
                            (this.dragAncestor = t)));
                }
                let { layoutId: n, layout: r } = this.options;
                if (n === void 0 && !r) return;
                let i = this.getTransformTemplate();
                ((this.prevTransformTemplateValue = i
                    ? i(this.latestValues, ``)
                    : void 0),
                    this.updateSnapshot(),
                    e && this.notifyListeners(`willUpdate`));
            }
            update() {
                if (
                    ((this.updateScheduled = !1),
                    (this.pageBoxes = void 0),
                    this.isUpdateBlocked())
                ) {
                    let e = this.updateBlockedByResize;
                    (this.unblockUpdate(),
                        (this.updateBlockedByResize = !1),
                        this.clearAllSnapshots(),
                        e && this.nodes.forEach(Dl),
                        this.nodes.forEach(El));
                } else
                    this.animationId <= this.animationCommitId
                        ? this.nodes.forEach(Ol)
                        : ((this.animationCommitId = this.animationId),
                          this.isUpdating
                              ? ((this.isUpdating = !1),
                                this.nodes.forEach(Ml),
                                this.nodes.forEach(Nl),
                                this.nodes.forEach(Pl),
                                (this.pageBoxes = new Map()),
                                this.nodes.forEach(xl),
                                (this.pageBoxes = void 0),
                                this.nodes.forEach(Sl))
                              : this.nodes.forEach(Ol),
                          this.clearAllSnapshots(),
                          Ps());
            }
            didUpdate() {
                this.updateScheduled ||
                    ((this.updateScheduled = !0), Ns.read(this.scheduleUpdate));
            }
            clearAllSnapshots() {
                ((this.pageBoxes = void 0),
                    this.nodes.forEach(Tl),
                    this.sharedNodes.forEach((e, t) =>
                        e.members.length
                            ? e.removeLeadSnapshot()
                            : this.sharedNodes.delete(t) &&
                              this.stacksChanged++,
                    ));
            }
            scheduleUpdateProjection() {
                this.projectionUpdateScheduled ||
                    ((this.projectionUpdateScheduled = !0),
                    U.preRender(this.updateProjection, !1, !0));
            }
            scheduleCheckAfterUnmount() {
                U.postRender(() => {
                    this.isLayoutDirty
                        ? this.root.didUpdate()
                        : this.root.checkUpdateFailed();
                });
            }
            updateSnapshot() {
                if (this.snapshot || !this.instance) return;
                let e = this.measure(),
                    { x: t, y: n } = e.measuredBox;
                if (
                    ((this.snapshot = $(t) || $(n) ? e : void 0), this.snapshot)
                ) {
                    let { visualElement: e } = this.options,
                        t = this.currentAnimation?.state === `running`,
                        n = t && this.animationEdges;
                    t &&
                        this.relativeTarget &&
                        (this.snapshot.relativeVelocity =
                            this.relativeVelocity?.slice() || []);
                    let r = this.motionValue,
                        i =
                            (n &&
                                (r.current - r.prevFrameValue) /
                                    (r.updatedAt - r.prevUpdatedAt)) ||
                            0,
                        a = [0, 1, 2, 3, 4, 5].map(
                            (t) =>
                                (t < 4
                                    ? n &&
                                      (this.edgeValues
                                          ? this.edgeVelocity(t)
                                          : -n[t] * i)
                                    : e
                                          ?.getValue(t < 5 ? `x` : `y`)
                                          ?.getVelocity()) || 0,
                        );
                    a.some(Boolean) && (this.snapshot.velocity = a);
                }
            }
            updateLayout() {
                if (
                    !this.instance ||
                    (this.updateScroll(),
                    !(this.options.alwaysMeasureLayout && this.isLead()) &&
                        !this.isLayoutDirty)
                )
                    return;
                if (this.resumeFrom && !this.resumeFrom.instance)
                    for (let e = 0; e < this.path.length; e++)
                        this.path[e].updateScroll();
                let e = this.layout;
                ((this.layout = this.measure(!1)),
                    (this.layoutCorrected ||= Q()),
                    (this.isLayoutDirty = !1),
                    (this.projectionDelta = void 0),
                    this.notifyListeners(`measure`, this.layout.layoutBox));
                let { visualElement: t } = this.options;
                t?.notify(`LayoutMeasure`, this.layout.layoutBox, e?.layoutBox);
            }
            updateScroll(e = `measure`) {
                let { scroll: t, instance: i } = this,
                    { animationId: a } = this.root;
                if (
                    this.options.layoutScroll &&
                    i &&
                    !(t && t.animationId === a && t.phase === e)
                ) {
                    let o = r(i);
                    this.scroll = {
                        animationId: a,
                        phase: e,
                        isRoot: o,
                        offset: n(i),
                        wasRoot: t ? t.isRoot : o,
                    };
                }
            }
            resetTransform() {
                if (!i) return;
                let e =
                    this.isLayoutDirty ||
                    this.shouldResetTransform ||
                    this.options.alwaysMeasureLayout;
                e && gl(this);
                let t = this.projectionDelta && !Bc(this.projectionDelta),
                    n = this.getTransformTemplate(),
                    r = n ? n(this.latestValues, ``) : void 0,
                    a = r !== this.prevTransformTemplateValue;
                e &&
                    this.instance &&
                    (t || Ks(this.latestValues) || a) &&
                    (i(this.instance, r),
                    (this.shouldResetTransform = !1),
                    this.scheduleRender());
            }
            measure(e = !0) {
                let t = this.measurePageBox(),
                    n = this.removeElementScroll(t);
                return (
                    e && (n = this.removeTransform(n)),
                    Rc(n),
                    {
                        animationId: this.root.animationId,
                        measuredBox: t,
                        layoutBox: n,
                        latestValues: {},
                        source: this.id,
                    }
                );
            }
            measurePageBox() {
                let { visualElement: e } = this.options;
                if (!e) return Q();
                let t = e.measureViewportBox();
                if (!(this.scroll?.wasRoot || this.path.some(Zl))) {
                    let { scroll: e } = this.root;
                    e && (mc(t.x, e.offset.x), mc(t.y, e.offset.y));
                }
                return t;
            }
            removeElementScroll(e) {
                let t = Q();
                if ((ac(t, e), this.scroll?.wasRoot)) return t;
                for (let n = 0; n < this.path.length; n++) {
                    let r = this.path[n],
                        { scroll: i, options: a } = r;
                    r !== this.root &&
                        i &&
                        a.layoutScroll &&
                        (i.wasRoot && ac(t, e),
                        mc(t.x, i.offset.x),
                        mc(t.y, i.offset.y));
                }
                return t;
            }
            applyTransform(e, t = !1, n, r, i = 0) {
                let a = n || Q();
                ac(a, e);
                for (let e = i; e < this.path.length; e++) {
                    let n = this.path[e];
                    (!t &&
                        n.options.layoutScroll &&
                        n.scroll &&
                        n !== n.root &&
                        (mc(a.x, -n.scroll.offset.x),
                        mc(a.y, -n.scroll.offset.y)),
                        Ks(n.latestValues) &&
                            _c(a, n.latestValues, n.layout?.layoutBox));
                }
                return (
                    !r &&
                        Ks(this.latestValues) &&
                        _c(a, this.latestValues, this.layout?.layoutBox),
                    a
                );
            }
            removeTransform(e) {
                let t = Q();
                ac(t, e);
                for (let e = 0; e < this.path.length; e++) {
                    let n = this.path[e];
                    if (!Ks(n.latestValues)) continue;
                    let r;
                    if (n.instance) {
                        Ws(n.latestValues) && n.updateSnapshot();
                        let { pageBoxes: e } = this.root;
                        ((r = e?.get(n)),
                            r ||
                                ((r = Q()),
                                ac(r, n.measurePageBox()),
                                e?.set(n, r)));
                    }
                    Pc(t, n.latestValues, n.snapshot?.layoutBox, r);
                }
                return (Ks(this.latestValues) && Pc(t, this.latestValues), t);
            }
            setTargetDelta(e) {
                ((this.targetDelta = e),
                    this.root.scheduleUpdateProjection(),
                    (this.isProjectionDirty = !0));
            }
            setOptions(e) {
                ((this.options = { ...this.options, ...e }),
                    this.addLayoutListener(),
                    bl(this));
            }
            clearMeasurements() {
                ((this.scroll = void 0),
                    (this.layout = void 0),
                    (this.snapshot = void 0),
                    (this.prevTransformTemplateValue = void 0),
                    (this.targetDelta = void 0),
                    (this.target = void 0),
                    (this.isLayoutDirty = !1));
            }
            forceRelativeParentToResolveTarget() {
                let { relativeParent: e } = this;
                e &&
                    e.resolvedRelativeTargetAt !== z.timestamp &&
                    e.resolveTargetDelta(!0);
            }
            resolveTargetDelta(e = !1) {
                let t = this.getLead();
                ((this.isProjectionDirty ||= t.isProjectionDirty),
                    (this.isTransformDirty ||= t.isTransformDirty),
                    (this.isSharedProjectionDirty ||=
                        t.isSharedProjectionDirty));
                let n = !!this.resumingFrom || this !== t;
                if (
                    !(
                        e ||
                        (n && this.isSharedProjectionDirty) ||
                        this.isProjectionDirty ||
                        this.parent?.isProjectionDirty ||
                        this.attemptToResolveRelativeTarget ||
                        this.root.updateBlockedByResize
                    )
                )
                    return;
                let { layout: r, layoutId: i } = this.options;
                if (!this.layout || !(r || i)) return;
                this.resolvedRelativeTargetAt = z.timestamp;
                let a = this.getClosestProjectingParent();
                (!this.targetDelta &&
                    !this.relativeTarget &&
                    (this.options.layoutAnchor !== !1 && a?.layout
                        ? this.createRelativeTarget(
                              a,
                              this.layout.layoutBox,
                              a.layout.layoutBox,
                          )
                        : this.removeRelativeTarget()),
                    (this.relativeTarget || this.targetDelta) &&
                        (this.target ||
                            ((this.target = Q()),
                            (this.targetWithTransforms = Q())),
                        this.relativeTarget &&
                        this.relativeTargetOrigin &&
                        this.relativeParent?.target
                            ? (this.forceRelativeParentToResolveTarget(),
                              Ec(
                                  this.target,
                                  this.relativeTarget,
                                  this.relativeParent.target,
                                  this.options.layoutAnchor || void 0,
                              ))
                            : this.targetDelta
                              ? (this.resumingFrom
                                    ? this.applyTransform(
                                          this.layout.layoutBox,
                                          !1,
                                          this.target,
                                          !0,
                                      )
                                    : ac(this.target, this.layout.layoutBox),
                                uc(this.target, this.targetDelta))
                              : ac(this.target, this.layout.layoutBox),
                        this.attemptToResolveRelativeTarget &&
                            ((this.attemptToResolveRelativeTarget = !1),
                            this.options.layoutAnchor !== !1 &&
                            a &&
                            (!a.resumingFrom == !this.resumingFrom ||
                                (a.options.layoutRoot && !a.resumingFrom)) &&
                            !a.options.layoutScroll &&
                            a.target &&
                            this.animationProgress !== 1
                                ? this.createRelativeTarget(
                                      a,
                                      this.target,
                                      a.target,
                                  )
                                : (this.relativeParent = this.relativeTarget =
                                      void 0)),
                        Is.countProjection?.(1)));
            }
            getClosestProjectingParent() {
                if (
                    !(
                        !this.parent ||
                        Ws(this.parent.latestValues) ||
                        Js(this.parent.latestValues)
                    )
                )
                    return this.parent.isProjecting()
                        ? this.parent
                        : this.parent.getClosestProjectingParent();
            }
            isProjecting() {
                return !!(
                    (this.relativeTarget ||
                        this.targetDelta ||
                        this.options.layoutRoot) &&
                    this.layout
                );
            }
            createRelativeTarget(e, t, n) {
                ((this.relativeParent = e),
                    this.forceRelativeParentToResolveTarget(),
                    (this.relativeTarget = Q()),
                    (this.relativeTargetOrigin = Q()),
                    Oc(
                        this.relativeTargetOrigin,
                        t,
                        n,
                        this.options.layoutAnchor || void 0,
                    ),
                    ac(this.relativeTarget, this.relativeTargetOrigin));
            }
            removeRelativeTarget() {
                this.relativeParent = this.relativeTarget = void 0;
            }
            prepareFlush(e) {
                (e.isProjectionPending &&
                    ((e.isProjectionPending = !1),
                    e.isAllPending || e.queueAll(Ul)),
                    (e.numPending || e.isAllPending) && (this.written = {}));
            }
            calcProjection() {
                let e = this.getLead(),
                    t = !!this.resumingFrom || this !== e;
                if (
                    !(
                        this.isProjectionDirty ||
                        this.parent?.isProjectionDirty ||
                        (t &&
                            (this.isSharedProjectionDirty ||
                                this.isTransformDirty)) ||
                        this.resolvedRelativeTargetAt === z.timestamp
                    )
                )
                    return;
                let { layout: n, layoutId: r } = this.options;
                if (
                    ((this.isTreeAnimating = !!(
                        this.parent?.isTreeAnimating ||
                        this.currentAnimation ||
                        this.pendingAnimation
                    )),
                    this.isTreeAnimating ||
                        (this.targetDelta = this.relativeTarget = void 0),
                    !this.layout || !(n || r))
                )
                    return;
                ac(this.layoutCorrected, this.layout.layoutBox);
                let i = this.treeScale.x,
                    a = this.treeScale.y;
                (pc(
                    this.layoutCorrected,
                    this.treeScale,
                    this.path,
                    t &&
                        (e.relativeTarget && !e.relativeParent.resumingFrom
                            ? e.relativeParent
                            : !0),
                ),
                    e.layout &&
                        !e.target &&
                        (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
                        ((e.target = e.layout.layoutBox),
                        (e.targetWithTransforms = Q())));
                let { target: o } = e;
                o
                    ? (!this.projectionDelta || !this.prevProjectionDelta
                          ? this.createProjectionDeltas()
                          : (oc(
                                this.prevProjectionDelta.x,
                                this.projectionDelta.x,
                            ),
                            oc(
                                this.prevProjectionDelta.y,
                                this.projectionDelta.y,
                            )),
                      wc(
                          this.projectionDelta,
                          this.layoutCorrected,
                          o,
                          this.latestValues,
                      ),
                      (this.treeScale.x === i &&
                          this.treeScale.y === a &&
                          Kc(
                              this.projectionDelta.x,
                              this.prevProjectionDelta.x,
                          ) &&
                          Kc(
                              this.projectionDelta.y,
                              this.prevProjectionDelta.y,
                          )) ||
                          ((this.hasProjected = !0),
                          this.scheduleRender(),
                          this.notifyListeners(`projectionUpdate`, o)),
                      Is.countProjection?.(2))
                    : this.prevProjectionDelta &&
                      (this.createProjectionDeltas(), this.scheduleRender());
            }
            hide() {
                this.isVisible = !1;
            }
            show() {
                this.isVisible = !0;
            }
            scheduleRender(e = !0) {
                let t = this.options.visualElement;
                (t?.current && ((t.isProjectionPending = !0), t.requestFlush()),
                    e && this.getStack()?.scheduleRender(),
                    this.resumingFrom &&
                        !this.resumingFrom.instance &&
                        (this.resumingFrom = void 0));
            }
            createProjectionDeltas() {
                ((this.prevProjectionDelta = as()),
                    (this.projectionDelta = as()),
                    (this.projectionDeltaWithTransform = as()));
            }
            setAnimationOrigin(e, t = !1, n) {
                let r = this.snapshot,
                    i = r ? r.latestValues : {},
                    a = { ...this.latestValues },
                    o = as();
                (this.relativeParent?.options.layoutRoot ||
                    (this.relativeTarget = this.relativeTargetOrigin = void 0),
                    (this.attemptToResolveRelativeTarget = !t));
                let s = Q(),
                    c = r?.source !== this.layout?.source,
                    l = this.getStack(),
                    u = !l || l.members.length <= 1,
                    d =
                        c &&
                        !u &&
                        this.options.crossfade !== !1 &&
                        !this.path.some(ql);
                this.animationProgress = 0;
                let f,
                    p = n?.interpolateProjection(e),
                    m = this.layout?.layoutBox,
                    h =
                        m &&
                        [m.x.min, m.x.max, m.y.min, m.y.max].map((t, n) => {
                            let {
                                translate: r,
                                scale: i,
                                originPoint: a,
                            } = e[n < 2 ? `x` : `y`];
                            return (t - a) * (i - 1) + r;
                        });
                (h?.every(isFinite) || (h = void 0),
                    (this.animationEdges = h),
                    (this.edgeValues =
                        this.startVelocity =
                        this.impulse =
                        this.relativeVelocity =
                        this.relativeStart =
                            void 0));
                let g = r?.velocity,
                    _ = r?.relativeVelocity || g;
                if (
                    (_?.slice(0, 4).some(Boolean) &&
                        this.getClosestProjectingParent() &&
                        (this.relativeStart = _),
                    g && h)
                ) {
                    let t = g
                        .slice(0, 4)
                        .map((e, t) => e + (c ? g[4 + (t >> 1)] : 0));
                    t.some(Boolean) &&
                        (this.startVelocity = p
                            ? nc(e.x.translate, e.y.translate, {
                                  x: (t[0] + t[1]) / 2,
                                  y: (t[2] + t[3]) / 2,
                              })
                            : t);
                }
                ((this.mixTargetDelta = (t) => {
                    let n = t / 1e3,
                        r = p?.(n),
                        l = this.edgeValues;
                    for (let t = 0; t < 2; t++) {
                        let r = t ? `y` : `x`;
                        l
                            ? zl(
                                  o[r],
                                  e[r],
                                  this.layout.layoutBox[r],
                                  l[t * 2],
                                  l[t * 2 + 1],
                              )
                            : Bl(o[r], e[r], n);
                    }
                    if (
                        (r && ((o.x.translate = r.x), (o.y.translate = r.y)),
                        this.setTargetDelta(o),
                        this.relativeTarget &&
                            this.relativeTargetOrigin &&
                            this.layout &&
                            this.relativeParent?.layout)
                    ) {
                        Oc(
                            s,
                            this.layout.layoutBox,
                            this.relativeParent.layout.layoutBox,
                            this.options.layoutAnchor || void 0,
                        );
                        let e = this.relativeTargetOrigin,
                            t = s;
                        if (
                            (Hl(this.relativeTarget, e, t, n),
                            this.isSpringLayout)
                        ) {
                            let e = this.relativeTarget,
                                t = this.impulse || 0,
                                n = this.relativeStart,
                                r = V.now(),
                                i = (r - this.relativeTime) / 1e3;
                            this.relativeTime = r;
                            let a = (this.relativeVelocity ||= [0, 0, 0, 0]);
                            for (let r = 0; r < 4; r++) {
                                let o = r < 2 ? `x` : `y`,
                                    s = r & 1 ? `max` : `min`;
                                (n && (e[o][s] += n[r] * t),
                                    f &&
                                        i > 0 &&
                                        (a[r] = (e[o][s] - f[o][s]) / i));
                            }
                        }
                        (f &&
                            Hc(this.relativeTarget, f) &&
                            (this.isProjectionDirty = !1),
                            (f ||= Q()),
                            ac(f, this.relativeTarget));
                    }
                    (c &&
                        ((this.animationValues = a),
                        Zs(a, i, this.latestValues, n, d, u)),
                        r?.rotate !== void 0 &&
                            ((this.animationValues ||= a),
                            (this.animationValues.pathRotation = r.rotate)),
                        this.animationValues && this.scheduleRender(),
                        (this.animationProgress = n));
                }),
                    this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
            }
            startAnimation(e) {
                this.notifyListeners(`animationStart`);
                let t = (this.isSpringLayout = e.type === `spring`),
                    { transition: n } = this.options;
                (this.currentAnimation?.stop(),
                    this.resumingFrom?.currentAnimation?.stop(),
                    this.resumingFrom &&
                        (this.resumingFrom.edgeValues = void 0),
                    this.pendingAnimation && W(this.pendingAnimation),
                    (this.pendingAnimation = U.update(() => {
                        ((il.hasAnimatedSinceResize = !0),
                            (this.motionValue ||= Ya(0)),
                            this.motionValue.jump(0, !1));
                        let r = this.startVelocity;
                        this.startVelocity = void 0;
                        let i = e,
                            a = 0;
                        if (t) {
                            if (e.mass === `auto`) {
                                let t = this.layout?.layoutBox;
                                i = rc(e, t && Math.sqrt($(t.x) * $(t.y)));
                            }
                            let t = this.relativeStart;
                            if ((r || t) && !e.repeat) {
                                if (typeof r == `number`) a = r;
                                else {
                                    let e = r && this.animationEdges;
                                    i = {
                                        ...i,
                                        type: (n) => {
                                            let i = [
                                                    n.velocity,
                                                    ...(r || []),
                                                ].map((t, r) =>
                                                    Ze({
                                                        ...n,
                                                        keyframes: r
                                                            ? [e[r - 1], 0]
                                                            : n.keyframes,
                                                        velocity: t,
                                                    }),
                                                ),
                                                a = i.length;
                                            t &&
                                                i.push(
                                                    Ze({
                                                        ...n,
                                                        keyframes: [0, 0],
                                                        velocity: 1e3,
                                                        restDelta: 0.5,
                                                        restSpeed: 5,
                                                    }),
                                                );
                                            let o = 0,
                                                s = [],
                                                c = {
                                                    calculatedDuration: null,
                                                    next: (t) => {
                                                        o = t;
                                                        let n = i[0].next(t),
                                                            r = n.done;
                                                        for (
                                                            let e = 1;
                                                            e < i.length;
                                                            e++
                                                        ) {
                                                            let {
                                                                value: n,
                                                                done: o,
                                                            } = i[e].next(t);
                                                            (e < a
                                                                ? (s[e - 1] = n)
                                                                : (this.impulse =
                                                                      n / 1e3),
                                                                (r &&= o));
                                                        }
                                                        return (
                                                            e &&
                                                                (this.edgeValues =
                                                                    s),
                                                            (n.done = r),
                                                            n
                                                        );
                                                    },
                                                };
                                            return (
                                                (c.calculatedDuration = Ee(c)),
                                                c.next(0),
                                                (this.edgeVelocity = (e) =>
                                                    i[e + 1].velocity(o)),
                                                c
                                            );
                                        },
                                    };
                                }
                            }
                        }
                        (this.motionValue.run(
                            bo(Gl(n), ``, this.motionValue, [0, 1e3], {
                                ...i,
                                velocity: a,
                                isSync: !0,
                                onUpdate: (t) => {
                                    (this.mixTargetDelta(t),
                                        e.onUpdate && e.onUpdate(t));
                                },
                                onComplete: () => {
                                    (e.onComplete && e.onComplete(),
                                        this.completeAnimation());
                                },
                            }),
                        ),
                            (this.currentAnimation =
                                this.motionValue.animation),
                            An(this.currentAnimation, this),
                            this.resumingFrom &&
                                (this.resumingFrom.currentAnimation =
                                    this.currentAnimation),
                            (this.pendingAnimation = void 0));
                    })));
            }
            completeAnimation() {
                (this.resumingFrom &&
                    ((this.resumingFrom.currentAnimation = void 0),
                    (this.resumingFrom.preserveOpacity = void 0)),
                    this.getStack()?.exitAnimationComplete(),
                    (this.resumingFrom =
                        this.currentAnimation =
                        this.animationValues =
                        this.edgeValues =
                        this.edgeVelocity =
                        this.impulse =
                            void 0),
                    this.notifyListeners(`animationComplete`));
            }
            finishAnimation() {
                (this.currentAnimation &&
                    ((this.edgeValues = this.impulse = void 0),
                    this.mixTargetDelta?.(al),
                    this.currentAnimation.stop()),
                    this.completeAnimation());
            }
            applyTransformsToTarget() {
                let e = this.getLead(),
                    { targetWithTransforms: t, layout: n, latestValues: r } = e,
                    { target: i } = e;
                if (t && i && n) {
                    if (
                        this !== e &&
                        this.layout &&
                        Xl(
                            this.options.animationType,
                            this.layout.layoutBox,
                            n.layoutBox,
                        )
                    ) {
                        let { layoutBox: e } = this.layout,
                            t = i;
                        ((i = this.target || Q()),
                            Yl(i.x, t.x, e.x),
                            Yl(i.y, t.y, e.y));
                    }
                    (ac(t, i),
                        _c(t, r),
                        wc(
                            this.projectionDeltaWithTransform,
                            this.layoutCorrected,
                            t,
                            r,
                        ));
                }
            }
            registerSharedNode(e, t) {
                (this.sharedNodes.has(e) ||
                    (this.sharedNodes.set(e, new qc()), this.stacksChanged++),
                    this.sharedNodes.get(e).add(t));
                let n = t.options.initialPromotionConfig;
                t.promote({
                    transition: n?.transition,
                    preserveFollowOpacity: n?.shouldPreserveFollowOpacity
                        ? n.shouldPreserveFollowOpacity(t)
                        : void 0,
                });
            }
            isLead() {
                let e = this.getStack();
                return !e || e.lead === this;
            }
            getLead() {
                return this.getStack()?.lead || this;
            }
            getPrevLead() {
                return this.getStack()?.prevLead;
            }
            getStack() {
                let { layoutId: e } = this.options;
                if (!e) return;
                let { root: t } = this,
                    n = t.stacksChanged + `:` + e;
                return (
                    this.stackFor !== n &&
                        ((this.stack = t.sharedNodes.get(e)),
                        (this.stackFor = n)),
                    this.stack
                );
            }
            promote({
                needsReset: e,
                transition: t,
                preserveFollowOpacity: n,
            } = {}) {
                (this.getStack()?.promote(this, n),
                    e &&
                        ((this.projectionDelta = void 0),
                        (this.needsReset = !0)),
                    t && this.setOptions({ transition: t }));
            }
            relegate() {
                return this.getStack()?.relegate(this) || !1;
            }
            resetSkewAndRotation() {
                let { visualElement: e } = this.options;
                if (!e) return;
                let { latestValues: t } = e;
                if (!qs(t)) return;
                let n = {};
                ([`z`, `skew`, `skewZ`, ...Gs].forEach((r) => {
                    t[r] &&
                        ((n[r] = t[r]),
                        e.setStaticValue(r, 0),
                        this.animationValues && (this.animationValues[r] = 0));
                }),
                    e.render());
                for (let t in n)
                    (e.setStaticValue(t, n[t]),
                        this.animationValues &&
                            (this.animationValues[t] = n[t]));
                e.scheduleRender();
            }
            applyProjectionStyles(e, t) {
                if (!this.instance || this.isSVG) return;
                let { written: n } = this,
                    r = (t, r) => {
                        n[t] !== r && (e[t] = n[t] = r);
                    },
                    i = this.getLead(),
                    a = (e) => {
                        (e || this.wroteLayer) &&
                            !t?.willChange &&
                            !this.latestValues.willChange &&
                            ((this.wroteLayer = e),
                            r(`willChange`, e ? `transform` : ``));
                    };
                if (!this.isVisible && i !== this) {
                    (r(`visibility`, `hidden`), a());
                    return;
                }
                let o = this.getTransformTemplate();
                if (this.needsReset) {
                    ((this.needsReset = !1),
                        r(`visibility`, ``),
                        r(`opacity`, ``),
                        r(`pointerEvents`, Bs(t?.pointerEvents) || ``),
                        (e.transform = o ? o(this.latestValues, ``) : `none`),
                        a());
                    return;
                }
                if (!this.projectionDelta || !this.layout || !i.target) {
                    ((this.options.layoutId || this.needsShow) &&
                        ((this.needsShow = !1),
                        r(`visibility`, ``),
                        r(
                            `opacity`,
                            this.latestValues.opacity === void 0
                                ? 1
                                : this.latestValues.opacity,
                        ),
                        r(`pointerEvents`, Bs(t?.pointerEvents) || ``)),
                        this.hasProjected &&
                            !Ks(this.latestValues) &&
                            ((e.transform = o ? o({}, ``) : `none`),
                            (this.hasProjected = !1)),
                        a());
                    return;
                }
                r(`visibility`, ``);
                let s = i.animationValues || i.latestValues,
                    c = el(
                        i !== this ||
                            Ws(this.latestValues) ||
                            Js(this.latestValues)
                            ? (this.applyTransformsToTarget(),
                              this.projectionDeltaWithTransform)
                            : this.projectionDelta,
                        this.treeScale,
                        s,
                    );
                (a(c !== `none` && this.hasLayer),
                    o && (c = o(s, c)),
                    (e.transform = c));
                let { x: l, y: u } = this.projectionDelta;
                (r(
                    `transformOrigin`,
                    `${l.origin * 100}% ${u.origin * 100}% 0`,
                ),
                    r(
                        `opacity`,
                        i.animationValues
                            ? i === this
                                ? (s.opacity ?? this.latestValues.opacity ?? 1)
                                : this.preserveOpacity
                                  ? this.latestValues.opacity
                                  : s.opacityExit
                            : i === this
                              ? s.opacity === void 0
                                  ? ``
                                  : s.opacity
                              : s.opacityExit === void 0
                                ? 0
                                : s.opacityExit,
                    ));
                for (let t in Fs) {
                    if (s[t] === void 0) continue;
                    let { correct: n, applyTo: r, isCSSVariable: a } = Fs[t],
                        o = c === `none` ? s[t] : n(s[t], i);
                    if (r) {
                        let t = r.length;
                        for (let n = 0; n < t; n++) e[r[n]] = o;
                    } else a ? e.setProperty(t, o) : (e[t] = o);
                }
                this.options.layoutId &&
                    r(
                        `pointerEvents`,
                        i === this ? Bs(t?.pointerEvents) || `` : `none`,
                    );
            }
            clearSnapshot() {
                this.resumeFrom =
                    this.snapshot =
                    this.dragSnapshot =
                    this.dragAncestor =
                        void 0;
            }
            resetTree() {
                (this.root.nodes.forEach((e) => e.currentAnimation?.stop()),
                    this.root.nodes.forEach(El),
                    this.root.sharedNodes.clear(),
                    this.root.stacksChanged++);
            }
        }
    );
}
function bl(e, t) {
    let { options: n } = e;
    !e.inTree &&
        (t ||
            n.layout ||
            n.layoutId ||
            n.alwaysMeasureLayout ||
            !e.parent ||
            n.visualElement?.getProps().onBeforeLayoutMeasure) &&
        ((e.inTree = !0),
        e.parent && bl(e.parent, !0),
        e.instance &&
            (e.root.nodes.add(e),
            t && e.root.isUpdating && e.resetSkewAndRotation()));
}
function xl(e) {
    (e.updateLayout(), kl(e));
}
function Sl(e) {
    let t = e.resumeFrom?.snapshot || e.snapshot;
    if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
        let { layoutBox: n, measuredBox: r } = e.layout,
            { animationType: i } = e.options,
            a = t.source !== e.layout.source,
            o = (r, a) => {
                if (i === `size`)
                    tl((e) => {
                        let t = $(r[e]);
                        ((r[e].min = a[e].min), (r[e].max = r[e].min + t));
                    });
                else if (i === `x` || i === `y`) {
                    let e = i === `x` ? `y` : `x`;
                    ic(r[e], a[e]);
                } else
                    Xl(i, t.layoutBox, n) &&
                        tl((t) => {
                            let n = $(a[t]);
                            ((r[t].max = r[t].min + n),
                                e.relativeTarget &&
                                    !e.currentAnimation &&
                                    ((e.isProjectionDirty = !0),
                                    (e.relativeTarget[t].max =
                                        e.relativeTarget[t].min + n)));
                        });
            },
            s = a ? t.measuredBox : t.layoutBox;
        o(s, n);
        let c = as();
        wc(c, n, t.layoutBox);
        let l = as();
        wc(l, a ? e.applyTransform(r, !0) : n, s);
        let u = !Bc(c),
            d = !1,
            f = e.getClosestProjectingParent();
        if (
            (!a || (f?.options.layoutRoot && e.resumeFrom?.path.includes(f))) &&
            f &&
            !f.resumeFrom
        ) {
            let { snapshot: r, layout: i } = f;
            if (r && i) {
                let s = e.options.layoutAnchor || void 0,
                    c = Q();
                Oc(
                    c,
                    a
                        ? e.resumeFrom.applyTransform(
                              t.layoutBox,
                              !0,
                              void 0,
                              !0,
                              f.depth + 1,
                          )
                        : t.layoutBox,
                    r.layoutBox,
                    s,
                );
                let l = Q();
                (Oc(l, n, i.layoutBox, s),
                    a && o(c, l),
                    Wc(c, l) || (d = !0),
                    f.options.layoutRoot &&
                        ((e.relativeTarget = l),
                        (e.relativeTargetOrigin = c),
                        (e.relativeParent = f)));
            }
        }
        e.notifyListeners(`didUpdate`, {
            layout: n,
            snapshot: t,
            delta: l,
            layoutDelta: c,
            hasLayoutChanged: u,
            hasRelativeLayoutChanged: d,
        });
    } else e.isLead() && e.options.onExitComplete?.();
    e.options.transition = void 0;
}
function Cl(e) {
    (Is.countProjection?.(0),
        e.parent &&
            (e.isProjecting() ||
                (e.isProjectionDirty = e.parent.isProjectionDirty),
            (e.isSharedProjectionDirty ||= !!(
                e.isProjectionDirty ||
                e.parent.isProjectionDirty ||
                e.parent.isSharedProjectionDirty
            )),
            (e.isTransformDirty ||= e.parent.isTransformDirty)));
}
function wl(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function Tl(e) {
    e.clearSnapshot();
}
function El(e) {
    e.clearMeasurements();
}
function Dl(e) {
    ((e.isLayoutDirty = !0), e.updateLayout());
}
function Ol(e) {
    e.isLayoutDirty = !1;
}
function kl(e) {
    let { snapshot: t, dragAncestor: n } = e,
        r = n?.isAnimationBlocked && n.layout;
    if (!t || !r || e.resumeFrom || e.isAnimationBlocked) return;
    let i = n.dragSnapshot;
    tl((e) => mc(t.layoutBox[e], r.layoutBox[e].min - i.layoutBox[e].min));
}
function Al(e) {
    ((e.shouldResetTransform = !0),
        gl(e),
        (typeof e.latestValues.x == `string` ||
            typeof e.latestValues.y == `string`) &&
            (e.isLayoutDirty = !0),
        e.updateScroll(`snapshot`));
}
function jl(e) {
    e.isAnimationBlocked &&
        e.layout &&
        (e.path.forEach(Al), gl(e), (e.dragSnapshot = e.measure()));
}
function Ml(e) {
    e.isAnimationBlocked &&
        e.layout &&
        !e.isLayoutDirty &&
        ((e.snapshot = e.dragSnapshot || e.layout), (e.isLayoutDirty = !0));
}
function Nl(e) {
    e.relativeTarget &&
        e.relativeParent?.isLayoutDirty &&
        (e.currentAnimation
            ? (e.isLayoutDirty = !0)
            : ((e.targetDelta = void 0), e.removeRelativeTarget()));
}
function Pl(e) {
    let { visualElement: t } = e.options;
    (t?.getProps().onBeforeLayoutMeasure && t.notify(`BeforeLayoutMeasure`),
        e.resetTransform());
}
function Fl(e) {
    (e.finishAnimation(),
        (e.targetDelta = e.relativeTarget = e.target = void 0),
        (e.isProjectionDirty = !0));
}
function Il(e) {
    e.resolveTargetDelta();
}
function Ll(e) {
    e.calcProjection();
}
function Rl(e) {
    e.resetSkewAndRotation();
}
function zl(e, t, n, r, i) {
    let a = n.max - n.min,
        o = a ? Math.max(0, (a + i - r) / a) : 1,
        s = (e.originPoint = t.originPoint);
    ((e.origin = t.origin),
        (e.scale = o),
        (e.translate = n.min + r - (s + (n.min - s) * o)));
}
function Bl(e, t, n) {
    ((e.translate = Y(t.translate, 0, n)),
        (e.scale = Y(t.scale, 1, n)),
        (e.origin = t.origin),
        (e.originPoint = t.originPoint));
}
function Vl(e, t, n, r) {
    ((e.min = Y(t.min, n.min, r)), (e.max = Y(t.max, n.max, r)));
}
function Hl(e, t, n, r) {
    (Vl(e.x, t.x, n.x, r), Vl(e.y, t.y, n.y, r));
}
var Ul = (e) =>
        Oi.has(e) ||
        !!Fs[e] ||
        /^(transform|origin|opacity|visibility|pointerEvents)/.test(e),
    Wl;
function Gl(e) {
    Wl || ((Wl = new Map()), U.update(Kl, !1, !0));
    let t = Wl.get(e);
    return (t || Wl.set(e, (t = {})), t);
}
function Kl() {
    let e = Wl;
    ((Wl = void 0), e.forEach((e) => e.animation?.start()));
}
function ql(e) {
    return e.animationValues?.opacityExit !== void 0;
}
var Jl = { duration: 0.45, ease: [0.4, 0, 0.1, 1] };
function Yl(e, t, n) {
    e.max = $(n) + (e.min = t.min);
}
function Xl(e, t, n) {
    return (
        e === `position` || (e === `preserve-aspect` && !Sc(Gc(t), Gc(n), 0.2))
    );
}
function Zl(e) {
    return e !== e.root && e.scroll?.wasRoot;
}
function Ql(e, t, n, r = { passive: !0 }) {
    return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r));
}
function $l(e, t, n) {
    let r = Ms(e, n),
        { scroll: i } = t;
    return (i && (mc(r.x, i.offset.x), mc(r.y, i.offset.y)), r);
}
var eu = () => ({
        x:
            document.documentElement.scrollLeft ||
            document.body?.scrollLeft ||
            0,
        y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    tu = yl({
        attachResizeListener: (e, t) => Ql(e, `resize`, t),
        measureScroll: () => {
            let e = eu(),
                { body: t } = document,
                n = t && getComputedStyle(t);
            if (n?.position === `fixed`) {
                let { left: r, top: i } = t.getBoundingClientRect();
                ((e.x ||= Math.max(0, parseFloat(n.marginLeft) - r)),
                    (e.y ||= Math.max(0, parseFloat(n.marginTop) - i)));
            }
            return e;
        },
        checkIsScrollRoot: () => !0,
    }),
    nu = { current: void 0 },
    ru = yl({
        measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
        defaultParent: () => {
            if (!nu.current) {
                let e = new tu({});
                (e.mount(window),
                    e.setOptions({ layoutScroll: !0 }),
                    (nu.current = e));
            }
            return nu.current;
        },
        resetTransform: (e, t) => {
            e.style.transform = t === void 0 ? `none` : t;
        },
        checkIsScrollRoot: (e) =>
            window.getComputedStyle(e).position === `fixed`,
    }),
    iu = { current: null },
    au = { current: !1 },
    ou = typeof window < `u`;
function su() {
    if (((au.current = !0), ou)) {
        if (window.matchMedia) {
            let e = window.matchMedia(`(prefers-reduced-motion)`),
                t = () => (iu.current = e.matches);
            (e.addEventListener(`change`, t), t());
        } else iu.current = !1;
    }
}
var cu = (e) =>
    e.pointerType === `mouse`
        ? typeof e.button != `number` || e.button <= 0
        : e.isPrimary !== !1;
function lu(e) {
    return { point: { x: e.pageX, y: e.pageY } };
}
var uu = (e) => (t) => cu(t) && e(t, lu(t));
function du(e, t, n, r) {
    return Ql(e, t, uu(n), r);
}
var fu = new Set([`auto`, `scroll`]),
    pu = class {
        constructor(
            e,
            t,
            {
                transformPagePoint: n,
                contextWindow: r,
                dragSnapToOrigin: i = !1,
                distanceThreshold: a = 3,
                element: o,
                immediate: s,
            } = {},
        ) {
            if (
                ((this.handlers = {}),
                (this.scrollPositions = new Map()),
                (this.isOtherPointer = ({ pointerId: e }) =>
                    this.pointerId != null &&
                    e != null &&
                    e !== this.pointerId),
                (this.updatePoint = () => {
                    if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                    ((this.hasPendingMove = !1),
                        this.lastRawMoveEventInfo &&
                            (this.lastMoveEventInfo = hu(
                                this.lastRawMoveEventInfo,
                                this.transformPagePoint,
                            )));
                    let e = _u(this.lastMoveEventInfo, this.history),
                        t = !!this.startEvent,
                        { point: n, offset: r } = e;
                    if (
                        !t &&
                        !(
                            Math.sqrt(r.x ** 2 + r.y ** 2) >=
                            this.distanceThreshold
                        )
                    )
                        return;
                    this.history.push({ ...n, timestamp: V.now() });
                    let { onStart: i, onMove: a } = this.handlers;
                    (t ||
                        (i?.(this.lastMoveEvent, e),
                        (this.startEvent = this.lastMoveEvent)),
                        a?.(this.lastMoveEvent, e));
                }),
                (this.handlePointerMove = (e, t, n) => {
                    this.isOtherPointer(e) ||
                        (n && e.preventDefault(),
                        this.handleScroll(window),
                        (this.lastMoveEvent = e),
                        (this.lastRawMoveEventInfo = t),
                        (this.lastMoveEventInfo = hu(
                            t,
                            this.transformPagePoint,
                        )),
                        (this.hasPendingMove = !0),
                        U.update(this.updatePoint, !0));
                }),
                (this.handlePointerUp = (e, t) => {
                    if (this.isOtherPointer(e)) return;
                    (this.hasPendingMove && this.updatePoint(), this.end());
                    let {
                        onEnd: n,
                        onSessionEnd: r,
                        resumeAnimation: i,
                    } = this.handlers;
                    if (
                        ((this.dragSnapToOrigin || !this.startEvent) && i?.(),
                        !(this.lastMoveEvent && this.lastMoveEventInfo))
                    )
                        return;
                    let a = _u(
                        e.type === `pointercancel`
                            ? this.lastMoveEventInfo
                            : hu(t, this.transformPagePoint),
                        this.history,
                    );
                    (this.startEvent && n?.(e, a), r?.(e, a));
                }),
                !cu(e))
            )
                return;
            ((this.pointerId = e.pointerId),
                (this.dragSnapToOrigin = i),
                (this.handlers = t),
                (this.transformPagePoint = n),
                (this.distanceThreshold = s ? 0 : a));
            let c = r || window,
                l = lu(e),
                u = hu(l, this.transformPagePoint),
                { point: d } = u;
            this.history = [{ ...d, timestamp: V.now() }];
            let { onSessionStart: f } = t;
            if ((f && f(e, _u(u, this.history)), o)) {
                let e = o.parentElement;
                for (; e;) {
                    let t = getComputedStyle(e);
                    ((fu.has(t.overflowX) || fu.has(t.overflowY)) &&
                        this.scrollPositions.set(e, mu(e)),
                        (e = e.parentElement));
                }
                (this.scrollPositions.set(window, mu(window)),
                    (this.removeScrollListeners = ee(
                        Ql(
                            window,
                            `scroll`,
                            (e) => this.handleScroll(e.target),
                            { capture: !0 },
                        ),
                        Ql(
                            window,
                            `scroll`,
                            () => this.handleScroll(window),
                            {},
                        ),
                    )));
            }
            let p = e.pointerType === `mouse` && this.scrollPositions.size > 1,
                m = { passive: !p, capture: !0 };
            ((this.removeListeners = ee(
                du(
                    c,
                    `pointermove`,
                    (e, t) => this.handlePointerMove(e, t, p),
                    m,
                ),
                du(c, `pointerup`, this.handlePointerUp, m),
                du(c, `pointercancel`, this.handlePointerUp, m),
            )),
                s && (this.handlePointerMove(e, l), this.updatePoint()));
        }
        handleScroll(e) {
            let t = this.scrollPositions.get(e);
            if (!t) return;
            let n = e === window,
                r = mu(e),
                i = { x: r.x - t.x, y: r.y - t.y };
            (i.x !== 0 || i.y !== 0) &&
                (n
                    ? this.lastMoveEventInfo &&
                      ((this.lastMoveEventInfo.point.x += i.x),
                      (this.lastMoveEventInfo.point.y += i.y))
                    : ((this.history[0].x -= i.x), (this.history[0].y -= i.y)),
                this.scrollPositions.set(e, r),
                U.update(this.updatePoint, !0));
        }
        updateHandlers(e) {
            this.handlers = e;
        }
        end() {
            (this.removeListeners?.(),
                this.removeScrollListeners?.(),
                this.scrollPositions.clear(),
                W(this.updatePoint));
        }
    },
    mu = (e) =>
        e === window
            ? { x: window.scrollX, y: window.scrollY }
            : { x: e.scrollLeft, y: e.scrollTop };
function hu(e, t) {
    return t ? { point: t(e.point) } : e;
}
function gu(e, t) {
    return { x: e.x - t.x, y: e.y - t.y };
}
function _u({ point: e }, t) {
    return {
        point: e,
        delta: gu(e, yu(t)),
        offset: gu(e, vu(t)),
        velocity: bu(t, 0.1),
    };
}
function vu(e) {
    return e[0];
}
function yu(e) {
    return e[e.length - 1];
}
function bu(e, t) {
    if (e.length < 2) return { x: 0, y: 0 };
    let n = e.length - 1,
        r,
        i = yu(e);
    for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > M(t)));) n--;
    r === e[0] &&
        e.length > 2 &&
        i.timestamp - r.timestamp > M(t) * 2 &&
        (r = e[1]);
    let a = N(i.timestamp - r.timestamp);
    if (a === 0) return { x: 0, y: 0 };
    let o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
    return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
var xu = new Set([`INPUT`, `SELECT`, `TEXTAREA`]);
function Su(e) {
    return xu.has(e.tagName) || e.isContentEditable === !0;
}
var Cu = new WeakMap(),
    wu = { x: !1, y: !1 };
function Tu() {
    return wu.x || wu.y;
}
function Eu(e) {
    return e === `x` || e === `y`
        ? wu[e]
            ? null
            : ((wu[e] = !0),
              () => {
                  wu[e] = !1;
              })
        : wu.x || wu.y
          ? null
          : ((wu.x = wu.y = !0),
            () => {
                wu.x = wu.y = !1;
            });
}
function Du(e, { min: t, max: n }, r) {
    return (
        t !== void 0 && e < t
            ? (e = r ? Y(t, e, r.min) : Math.max(e, t))
            : n !== void 0 &&
              e > n &&
              (e = r ? Y(n, e, r.max) : Math.min(e, n)),
        e
    );
}
function Ou(e, t) {
    let n = {};
    return (e !== void 0 && (n.min = e), t !== void 0 && (n.max = t), n);
}
function ku(e, t) {
    let n = t.min - e.min,
        r = t.max - e.max;
    return (
        t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r }
    );
}
function Au(e, t) {
    return { x: ku(e.x, t.x), y: ku(e.y, t.y) };
}
function ju(e, t) {
    let n = 0.5,
        r = $(e),
        i = $(t);
    return (
        i > r
            ? (n = te(t.min, t.max - r, e.min))
            : r > i && (n = te(e.min, e.max - i, t.min)),
        T(0, 1, n)
    );
}
var Mu = 0.35;
function Nu(e = Mu) {
    return (
        e === !1 ? (e = 0) : e === !0 && (e = Mu),
        { x: Pu(e, `left`, `right`), y: Pu(e, `top`, `bottom`) }
    );
}
function Pu(e, t, n) {
    return { min: Fu(e, t), max: Fu(e, n) };
}
function Fu(e, t) {
    return typeof e == `number` ? e : e[t] || 0;
}
function Iu(e) {
    let t = ``;
    for (let n of e.path) {
        ((n.scroll = void 0), n.updateScroll());
        let { scroll: r } = n;
        n !== e.root && r && (t += r.offset.x + `,` + r.offset.y + `,`);
    }
    return t;
}
var Lu = class {
    constructor(e, t, n = () => e.getProps()) {
        ((this.releaseAxis = t),
            (this.isDragging = !1),
            (this.currentDirection = null),
            (this.originPoint = { x: 0, y: 0 }),
            (this.constraints = !1),
            (this.elastic = Q()),
            (this.press = (e) => {
                let t = this.visualElement.current,
                    { drag: n, dragListener: r = !0 } = this.getProps(),
                    i = e.target,
                    a = i !== t && Su(i);
                n && r && !a && this.start(e);
            }),
            (this.visualElement = e),
            (this.readProps = n));
    }
    start(e, t = {}) {
        if (this.visualElement.presenceContext?.isPresent === !1) return;
        let n = (e) => {
                (t.snapToCursor && this.snapToCursor(e), this.stopAnimation());
            },
            r = (e, t) => {
                let {
                    drag: n,
                    dragConstraints: r,
                    dragPropagation: i,
                    onDragStart: a,
                } = this.getProps();
                if (
                    n &&
                    !i &&
                    (this.openDragLock?.(),
                    (this.openDragLock = Eu(n)),
                    !this.openDragLock)
                )
                    return;
                ((this.latestPointerEvent = e),
                    (this.latestPanInfo = t),
                    (this.isDragging = !0),
                    (this.currentDirection = null));
                let { projection: o } = this.visualElement;
                (o?.isMeasureOnly && (Iu(o), o.updateLayout()),
                    this.resolveConstraints(),
                    o && ((o.isAnimationBlocked = !0), (o.target = void 0)),
                    tl((e) => {
                        let t = this.getAxisMotionValue(e).get() || 0;
                        if (
                            (ct(t) &&
                                (t = Co(t, this.visualElement.current) || 0),
                            q.test(t))
                        )
                            t = parseFloat(t);
                        else if (Dt.test(t)) {
                            let n = o?.layout?.layoutBox[e];
                            n && (t = $(n) * (parseFloat(t) / 100));
                        }
                        this.originPoint[e] = t;
                    }),
                    (this.point = typeof r == `function` && r(this)),
                    a && U.update(() => a(e, t), !1, !0),
                    Fo(this.visualElement, `transform`),
                    this.visualElement.animationState?.setActive(
                        `whileDrag`,
                        !0,
                    ));
            },
            i = (e, t) => {
                ((this.latestPointerEvent = e), (this.latestPanInfo = t));
                let {
                    dragPropagation: n,
                    dragDirectionLock: r,
                    onDirectionLock: i,
                    onDrag: a,
                } = this.getProps();
                if (!n && !this.openDragLock) return;
                let { offset: o } = t;
                if (r && this.currentDirection === null) {
                    if (
                        ((this.currentDirection = Hu(o)),
                        this.currentDirection === null)
                    )
                        return;
                    i && i(this.currentDirection);
                }
                (this.updateAxis(`x`, o),
                    this.updateAxis(`y`, o),
                    this.point && this.point.move(),
                    this.visualElement.render(),
                    a && U.update(() => a(e, t), !1, !0));
            },
            a = (e, t) => {
                (this.stop(e, t),
                    (this.latestPointerEvent = this.latestPanInfo = null));
            },
            o = () => {
                let { dragSnapToOrigin: e } = this.getProps();
                (e || this.constraints || this.point) &&
                    this.startAnimation({ x: 0, y: 0 });
            },
            { dragSnapToOrigin: s } = this.getProps();
        (this.panSession && this.stop(),
            (this.panSession = new pu(
                e,
                {
                    onSessionStart: n,
                    onStart: r,
                    onMove: i,
                    onSessionEnd: a,
                    resumeAnimation: o,
                },
                {
                    ...t,
                    transformPagePoint:
                        this.visualElement.getTransformPagePoint(),
                    dragSnapToOrigin: s,
                    contextWindow:
                        this.visualElement.current?.ownerDocument.defaultView,
                    element: this.visualElement.current,
                },
            )));
    }
    stop(e, t, n) {
        let r = e || this.latestPointerEvent,
            i = t || this.latestPanInfo,
            a = this.isDragging;
        if ((this.cancel(), !a || !i || !r)) return;
        let { velocity: o } = i;
        this.startAnimation(o, n);
        let { onDragEnd: s } = this.getProps();
        s && U.postRender(() => s(r, i));
    }
    cancel() {
        this.isDragging = !1;
        let { projection: e, animationState: t } = this.visualElement;
        (e && (e.isAnimationBlocked = !1),
            this.endPanSession(),
            !this.getProps().dragPropagation &&
                this.openDragLock &&
                (this.openDragLock(), (this.openDragLock = null)),
            t?.setActive(`whileDrag`, !1));
    }
    endPanSession() {
        (this.panSession?.end(), (this.panSession = void 0));
    }
    updateAxis(e, t) {
        let { drag: n } = this.readProps();
        if (!t || !Vu(e, n, this.currentDirection)) return;
        let r = this.getAxisMotionValue(e),
            i = this.originPoint[e] + t[e],
            a = this.constraints && this.constraints[e];
        (a && (i = Du(i, a, this.elastic[e])),
            this.point ? (this.point[e] = i) : r.set(i));
    }
    resolveConstraints() {
        let { dragConstraints: e, dragElastic: t } = this.getProps();
        if (Ru(e))
            (this.constraints &&
                this.scroll === Iu(this.visualElement.projection)) ||
                (this.constraints = this.resolveRefConstraints());
        else if (e && typeof e == `object`) {
            let { top: t, left: n, bottom: r, right: i } = e;
            this.constraints = { x: Ou(n, i), y: Ou(t, r) };
        } else this.constraints = !1;
        this.elastic = Nu(t);
    }
    resolveRefConstraints() {
        let { dragConstraints: e, onMeasureDragConstraints: t } =
            this.getProps();
        if (!Ru(e)) return !1;
        let n = zu(e),
            { projection: r } = this.visualElement;
        if (!r || !r.layout) return !1;
        this.scroll = Iu(r);
        let i = $l(n, r.root, this.visualElement.getTransformPagePoint()),
            a = Au(r.layout.layoutBox, r.removeElementScroll(i));
        if (t) {
            let e = t(As(a));
            e && (a = ks(e));
        }
        return a;
    }
    startAnimation(e, t) {
        let {
                drag: n,
                dragMomentum: r,
                dragElastic: i,
                dragTransition: a,
                dragSnapToOrigin: o,
                onDragTransitionEnd: s,
            } = this.getProps(),
            c = {
                bounceStiffness: i ? 200 : 1e6,
                bounceDamping: i ? 40 : 1e7,
                timeConstant: 750,
                restDelta: 1,
                restSpeed: 10,
                ...a,
            },
            l = (i) =>
                r && !(this.point && o) && Vu(i, t || n, this.currentDirection)
                    ? e[i]
                    : 0;
        if (this.point && !o)
            return this.point.release({ x: l(`x`), y: l(`y`) }, c).then(s);
        let u = this.constraints || {},
            d = tl((e) => {
                if (!Vu(e, t || n, this.currentDirection)) return;
                let r = u[e] || {};
                (o === !0 || o === e) && (r = { min: 0, max: 0 });
                let i = { type: `inertia`, velocity: l(e), ...c, ...r },
                    a = this.getAxisMotionValue(e);
                return (
                    Fo(this.visualElement, e),
                    this.releaseAxis(e, a, i, this.visualElement)
                );
            });
        return Promise.all(d).then(s);
    }
    stopAnimation() {
        tl((e) => this.getAxisMotionValue(e).stop());
    }
    getAxisMotionValue(e) {
        let t = `_drag${e.toUpperCase()}`;
        return (
            this.readProps()[t] ||
            this.visualElement.getValue(
                e,
                this.visualElement.latestValues[e] ?? 0,
            )
        );
    }
    snapToCursor({ clientX: e, clientY: t }) {
        let { drag: n } = this.getProps(),
            r = { x: e, y: t },
            i = this.visualElement.getTransformPagePoint()?.(r) || r,
            a = this.visualElement.measureViewportBox();
        tl((e) => {
            if (!Vu(e, n, this.currentDirection)) return;
            let t = this.getAxisMotionValue(e),
                { min: r, max: o } = a[e];
            t.set((t.get() || 0) + i[e] - Y(r, o, 0.5));
        });
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        let { drag: e, dragConstraints: t } = this.getProps(),
            { projection: n } = this.visualElement;
        if (!Ru(t) || !n || !this.constraints) return;
        this.stopAnimation();
        let r = this.constraints,
            i = { x: 0, y: 0 };
        tl((e) => {
            let t = this.getAxisMotionValue(e).get();
            i[e] = ju({ min: t, max: t }, r[e]);
        });
        let { transformTemplate: a } = this.visualElement.getProps();
        ((this.visualElement.current.style.transform = a ? a({}, ``) : `none`),
            n.root?.updateScroll(),
            n.updateLayout(),
            (this.constraints = !1),
            this.resolveConstraints(),
            tl((t) => {
                let n = this.getAxisMotionValue(t);
                if (!Vu(t, e, null) || !n.get()) return;
                let { min: r, max: a } = this.constraints[t];
                n.set(Y(r, a, i[t]));
            }),
            this.visualElement.render());
    }
    addListeners() {
        if (!this.visualElement.current) return;
        Cu.set(this.visualElement, this);
        let e = this.visualElement.current,
            t = du(e, `pointerdown`, this.press),
            n,
            r = () => {
                let { dragConstraints: t } = this.getProps(),
                    r = Ru(t) && zu(t);
                r &&
                    ((this.constraints = this.resolveRefConstraints()),
                    (n ||= Bu(e, r, () =>
                        this.scalePositionWithinConstraints(),
                    )));
            },
            { projection: i } = this.visualElement,
            a = i.addEventListener(`measure`, r);
        (i.layout || (i.root?.updateScroll(), i.updateLayout()), U.read(r));
        let o = Ql(window, `resize`, () =>
                this.scalePositionWithinConstraints(),
            ),
            s = i.addEventListener(
                `didUpdate`,
                ({ delta: e, hasLayoutChanged: t }) => {
                    this.isDragging &&
                        t &&
                        (tl((t) => {
                            if (
                                !Vu(
                                    t,
                                    this.getProps().drag,
                                    this.currentDirection,
                                )
                            )
                                return;
                            let n = this.getAxisMotionValue(t);
                            ((this.originPoint[t] += e[t].translate),
                                n.set(n.get() + e[t].translate));
                        }),
                        this.visualElement.render());
                },
            );
        return () => {
            (o(), t(), a(), s(), n?.());
        };
    }
    getProps() {
        let e = this.readProps(),
            { dragElastic: t = Mu, dragMomentum: n = !0 } = e;
        return { ...e, dragElastic: t, dragMomentum: n };
    }
};
function Ru(e) {
    return !!e && typeof e == `object` && (`current` in e || `nodeType` in e);
}
var zu = (e) => (`current` in e ? e.current : e);
function Bu(e, t, n) {
    if (typeof ResizeObserver > `u`) return j;
    let r = new Set([e, t]),
        i = new ResizeObserver((e) =>
            e.forEach(({ target: e }) => r.delete(e) || n()),
        );
    return (r.forEach((e) => i.observe(e)), ts(() => i.disconnect()));
}
function Vu(e, t, n) {
    return (t === !0 || t === e) && (n === null || n === e);
}
var Hu = (e, t = 10) =>
        Math.abs(e.y) > t ? `y` : Math.abs(e.x) > t ? `x` : null,
    Uu = (e, t, n, r) => t.start(wo(e, t, 0, n, r, !1)),
    Wu = class extends Lu {
        constructor(e, t) {
            super(e, Uu, t);
        }
    };
function Gu(e, t) {
    let n = rs(e),
        r = new AbortController();
    return [n, { passive: !0, ...t, signal: r.signal }, ts(() => r.abort())];
}
function Ku(e) {
    return !(e.pointerType === `touch` || Tu());
}
function qu(e, t, n = {}) {
    t = ns(t);
    let [r, i, a] = Gu(e, n);
    return (
        r.forEach((e) => {
            let n = !1,
                r = !1,
                a,
                o = () => {
                    e.removeEventListener(`pointerleave`, u);
                },
                s = (e) => {
                    ((a &&= (a(e), void 0)), o());
                },
                c = (e) => {
                    ((n = !1),
                        window.removeEventListener(`pointerup`, c),
                        window.removeEventListener(`pointercancel`, c),
                        r && ((r = !1), s(e)));
                },
                l = () => {
                    ((n = !0),
                        window.addEventListener(`pointerup`, c, i),
                        window.addEventListener(`pointercancel`, c, i));
                },
                u = (e) => {
                    e.pointerType !== `touch` && (n ? (r = !0) : s(e));
                };
            (e.addEventListener(
                `pointerenter`,
                (n) => {
                    if (!Ku(n)) return;
                    r = !1;
                    let o = t(e, n);
                    typeof o == `function` &&
                        ((a = o), e.addEventListener(`pointerleave`, u, i));
                },
                i,
            ),
                e.addEventListener(`pointerdown`, l, i));
        }),
        a
    );
}
var Ju = (e, t) => (t ? e === t || Ju(e, t.parentElement) : !1),
    Yu = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
function Xu(e) {
    return Yu.has(e.tagName) || e.isContentEditable === !0;
}
var Zu = new WeakSet();
function Qu(e) {
    return (t) => {
        t.key === `Enter` && e(t);
    };
}
function $u(e, t) {
    e.dispatchEvent(
        new PointerEvent(`pointer` + t, { isPrimary: !0, bubbles: !0 }),
    );
}
var ed = (e, t) => {
    let n = !1,
        r = Qu(() => {
            n || Zu.has(e) || ((n = !0), $u(e, `down`));
        }),
        i = Qu(() => {
            n && ((n = !1), $u(e, `up`));
        });
    (e.addEventListener(`keydown`, r, t),
        e.addEventListener(`keyup`, i, t),
        e.addEventListener(
            `blur`,
            () => {
                (e.removeEventListener(`keydown`, r),
                    e.removeEventListener(`keyup`, i),
                    n && $u(e, `cancel`));
            },
            { ...t, once: !0 },
        ));
};
function td(e) {
    return cu(e) && !Tu();
}
var nd = new WeakSet(),
    rd = 100,
    id = 8,
    ad = (e, t, n) =>
        Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY) > n,
    od = (e) => e.preventDefault();
function sd(e, t, n = {}) {
    t = ns(t);
    let [r, i, a] = Gu(e, n),
        o = new WeakMap(),
        s = (e) => {
            let r = e.currentTarget;
            if (!td(e) || nd.has(e)) return;
            n.stopPropagation && nd.add(e);
            let {
                    count: a = 1,
                    countTimeout: s = 0.3,
                    hold: c = 0,
                    repeat: l,
                } = n,
                u = V.now(),
                d = M(c),
                f = M(s),
                p = o.get(r);
            p?.expire(ad(p.event, e, rd))
                ? (p = void 0)
                : p && (W(p.expire), o.delete(r));
            let m = p ? p.count + 1 : 1,
                h = m >= a,
                g = h && (c || l),
                _ = !c,
                v = 0,
                y;
            if ((Zu.add(r), p)) y = p.handlers;
            else {
                let n = t(r, e);
                y = typeof n == `function` ? { onComplete: n } : n || {};
            }
            h && _ && y.onActive?.();
            let b = M(l),
                x = d || b,
                S = u + x,
                C = !0,
                w = () => {
                    if (i.signal.aborted) return W(w);
                    let e = Math.min(1 - (S - V.now()) / x, 1);
                    (C && e < 1 && (e = 0),
                        (C = !1),
                        y.onHold?.(e),
                        e < 1 ||
                            (_ ? y.onRepeat?.(++v) : ((_ = !0), y.onActive?.()),
                            l ? ((C = !0), (S += x = b)) : W(w)));
                },
                T = { ...i, capture: !0 },
                E = (t, n) => {
                    if (cu(t)) {
                        if (
                            (window.removeEventListener(`pointerup`, D, T),
                            window.removeEventListener(`pointercancel`, O, T),
                            window.removeEventListener(`pointermove`, k, T),
                            r.removeEventListener(`contextmenu`, od),
                            W(w),
                            Zu.delete(r),
                            Tu() && (n = !1),
                            n && !h)
                        ) {
                            let n = V.now(),
                                a = (e) => {
                                    let s = i.signal.aborted;
                                    if (s || e === !0 || V.now() - n > f)
                                        return (
                                            W(a),
                                            o.delete(r),
                                            s ||
                                                y.onComplete?.(t, {
                                                    success: !1,
                                                }),
                                            !0
                                        );
                                };
                            (o.set(r, {
                                count: m,
                                event: e,
                                handlers: y,
                                expire: a,
                            }),
                                U.update(a, !0));
                        } else y.onComplete?.(t, { success: n && _ });
                    }
                },
                D = (e) => {
                    E(
                        e,
                        r === window ||
                            r === document ||
                            n.useGlobalTarget ||
                            Ju(r, e.target),
                    );
                },
                O = (e) => {
                    E(e, !1);
                },
                k = (t) => {
                    cu(t) &&
                        (((l || !_) && ad(e, t, id)) || (a > 1 && Tu())) &&
                        O(t);
                };
            (window.addEventListener(`pointerup`, D, T),
                window.addEventListener(`pointercancel`, O, T),
                (g || a > 1) && window.addEventListener(`pointermove`, k, T),
                g &&
                    (U.update(w, !0),
                    r.addEventListener(`contextmenu`, od, {
                        ...i,
                        passive: !1,
                    })));
        };
    return (
        r.forEach((e) => {
            ((n.useGlobalTarget ? window : e).addEventListener(
                `pointerdown`,
                s,
                i,
            ),
                Qo(e) &&
                    (e.addEventListener(`focus`, () => ed(e, i), i),
                    !Xu(e) && !e.hasAttribute(`tabindex`) && (e.tabIndex = 0)));
        }),
        a
    );
}
var cd = {};
function ld(e) {
    cd = e;
}
function ud() {
    return cd;
}
function dd(e) {
    return typeof e == `object` && !!e && typeof e.start == `function`;
}
function fd(e) {
    return typeof e == `string` || Array.isArray(e);
}
var pd = [
        `animate`,
        `whileInView`,
        `whileFocus`,
        `whileHover`,
        `whileTap`,
        `whileDrag`,
        `whilePinch`,
        `exit`,
    ],
    md = [`initial`].concat(pd);
function hd(e) {
    if (dd(e.animate)) return !0;
    for (let t = 0; t < md.length; t++) if (fd(e[md[t]])) return !0;
    return !1;
}
function gd(e) {
    return !!(hd(e) || e.variants);
}
function _d(e, t, n) {
    for (let r in t) {
        let i = t[r],
            a = n[r];
        if (Z(i)) e.addValue(r, i);
        else if (Z(a)) e.addValue(r, Ya(i, { owner: e }));
        else if (a !== i) {
            if (e.hasValue(r)) {
                let t = e.getValue(r);
                t.liveStyle === !0 ? t.jump(i) : t.hasAnimated || t.set(i);
            } else {
                let t = e.getStaticValue(r);
                e.addValue(r, Ya(t === void 0 ? i : t, { owner: e }));
            }
        }
    }
    for (let r in n) t[r] === void 0 && e.removeValue(r);
    return t;
}
var vd = [
        `AnimationStart`,
        `AnimationComplete`,
        `Update`,
        `BeforeLayoutMeasure`,
        `LayoutMeasure`,
        `LayoutAnimationStart`,
        `LayoutAnimationComplete`,
    ],
    yd = class extends us {
        scrapeMotionValuesFromProps(e, t, n) {
            return {};
        }
        constructor(
            {
                parent: e,
                props: t,
                presenceContext: n,
                reducedMotionConfig: r,
                skipAnimations: i,
                blockInitialAnimation: a,
                visualState: o,
            },
            s = {},
        ) {
            (super(),
                (this.children = new Set()),
                (this.shouldReduceMotion = null),
                (this.shouldSkipAnimations = !1),
                (this.features = {}),
                (this.prevMotionValues = {}),
                (this.events = {}),
                (this.propEventSubscriptions = {}),
                (this.scheduleRender = () => {
                    this.current &&
                        (this.requestFlush(), (this.isAllPending = !0));
                }),
                (this.notifyUpdate = () =>
                    this.notify(`Update`, this.latestValues)),
                (this.renderNow = () => this.render()));
            let { latestValues: c, motionValues: l } = o;
            ((this.latestValues = c),
                (this.baseTarget = { ...c }),
                (this.initialValues = t.initial ? { ...c } : {}),
                (this.parent = e),
                (this.props = t),
                (this.presenceContext = n),
                (this.depth = e ? e.depth + 1 : 0),
                (this.reducedMotionConfig = r),
                (this.skipAnimationsConfig = i),
                (this.options = s),
                (this.blockInitialAnimation = !!a),
                (this.isControllingVariants = hd(t)),
                (this.isVariantNode = gd(t)),
                this.isVariantNode && (this.variantChildren = new Set()),
                (this.manuallyAnimateOnMount = !!(e && e.current)));
            let u = this.scrapeMotionValuesFromProps(t, {}, this);
            for (let e in u) {
                let t = u[e];
                e !== `willChange` &&
                    c[e] !== void 0 &&
                    Z(t) &&
                    (l && t.get() !== l[e] ? (c[e] = t.get()) : t.set(c[e]));
            }
        }
        mount(e) {
            let t = this.presenceContext;
            if (
                this.hasBeenMounted &&
                t?.isPresent !== !1 &&
                !t?.keepValuesOnRemount
            )
                for (let e in this.initialValues)
                    (this.values.get(e)?.jump(this.initialValues[e]),
                        (this.latestValues[e] = this.initialValues[e]));
            if (
                ((this.current = e),
                Zo.set(e, this),
                this.projection?.instance || this.projection?.mount(e),
                this.isVariantNode && !this.isControllingVariants)
            ) {
                let e = this;
                do e = e.props.inherit !== !1 && e.parent;
                while (e && !e.isVariantNode);
                if (e) {
                    let { variantChildren: t } = e;
                    (t.add(this),
                        (this.removeFromVariantTree = () => t.delete(this)));
                }
            }
            (this.values.forEach((e, t) => this.bindValue(t, e)),
                this.hasBeenMounted && this.scheduleRender());
            let { reducedMotionConfig: n } = this;
            ((this.shouldReduceMotion =
                n !== `never` &&
                (n === `always` || (au.current || su(), iu.current))),
                (this.shouldSkipAnimations = this.skipAnimationsConfig ?? !1),
                this.parent?.addChild(this),
                this.update(this.props, this.presenceContext),
                (this.hasBeenMounted = !0));
        }
        unmount() {
            (this.projection?.unmount(), W(this.notifyUpdate));
            for (let e in this.bindings) {
                let t = this.bindings[e];
                t && this.stop(t);
            }
            ((this.bindings = {}),
                (this.shared = void 0),
                (this.numPending = 0),
                (this.isAllPending = !1),
                this.removeFromVariantTree?.(),
                this.parent?.removeChild(this));
            for (let e in this.events) this.events[e].clear();
            for (let e in this.features) {
                let t = this.features[e];
                t && (t.unmount(), (t.isMounted = !1));
            }
            this.current = null;
        }
        addChild(e) {
            (this.children.add(e),
                (this.enteringChildren ||= new Set()).add(e));
        }
        removeChild(e) {
            (this.children.delete(e), this.enteringChildren?.delete(e));
        }
        bindValue(e, t) {
            let n = t?.accelerate;
            if (n?.bind && ia.has(e) && this.current instanceof HTMLElement) {
                (this.unbind(e), this.values.set(e, t));
                let r = t.get();
                (r !== void 0 && (this.latestValues[e] = r),
                    (this.bindings[e] = { stop: n.bind(this.current, e, n) }));
            } else if (
                ((this.isSilent = !0),
                super.bindValue(e, t),
                (this.isSilent = !1),
                t && typeof window < `u` && window.MotionCheckAppearSync)
            ) {
                let n = this.bindings[e];
                if (n) {
                    let { stop: r } = n,
                        i = window.MotionCheckAppearSync(this, e, t);
                    n.stop = () => {
                        (r?.(), i?.());
                    };
                }
            }
        }
        hasValue(e) {
            return this.values.has(e);
        }
        getStaticValue(e) {
            return this.latestValues[e];
        }
        setStaticValue(e, t) {
            this.latestValues[e] = t;
        }
        queueAll(e) {
            if (!e)
                for (let e in this.latestValues)
                    this.bindings[e] || this.bindValue(e);
            super.queueAll(e);
        }
        onChange(e) {
            (this.props.onUpdate && U.preRender(this.notifyUpdate),
                this.projection &&
                    Oi.has(e) &&
                    (this.projection.isTransformDirty = !0));
        }
        sortNodePosition(e) {
            return !this.current ||
                !e.current ||
                !this.sortInstanceNodePosition ||
                this.type !== e.type
                ? 0
                : this.sortInstanceNodePosition(this.current, e.current);
        }
        updateFeatures() {
            let e = `animation`;
            for (e in cd) {
                let t = cd[e];
                if (!t) continue;
                let { isEnabled: n, Feature: r } = t;
                if (
                    (!this.features[e] &&
                        r &&
                        n(this.props) &&
                        (this.features[e] = new r(this)),
                    this.features[e])
                ) {
                    let t = this.features[e];
                    t.isMounted ? t.update() : (t.mount(), (t.isMounted = !0));
                }
            }
        }
        measureViewportBox() {
            return this.current
                ? this.measureInstanceViewportBox(this.current, this.props)
                : Q();
        }
        update(e, t) {
            let { transformTemplate: n, onUpdate: r } = this.props;
            ((e.transformTemplate || n) &&
                this.current &&
                (this.requestFlush(), this.queueAll()),
                ((e.transformTemplate && !n) || (e.onUpdate && !r)) &&
                    Mn.get(this.current)?.demote(),
                (this.prevProps = this.props),
                (this.props = e),
                (this.prevPresenceContext = this.presenceContext),
                (this.presenceContext = t));
            for (let t = 0; t < vd.length; t++) {
                let n = vd[t],
                    r = e[`on` + n];
                (this.propEventSubscriptions[n]?.(),
                    (this.propEventSubscriptions[n] = r
                        ? this.on(n, r)
                        : void 0));
            }
            ((this.prevMotionValues = _d(
                this,
                this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this),
                this.prevMotionValues,
            )),
                this.handleChildMotionValue?.());
        }
        getProps() {
            return this.props;
        }
        getVariant(e) {
            return this.props.variants?.[e];
        }
        getDefaultTransition() {
            return this.props.transition;
        }
        getTransformPagePoint() {
            return this.props.transformPagePoint;
        }
        getValue(e, t) {
            return this.props.values?.[e] || super.getValue(e, t);
        }
        readValue(e, t) {
            let n =
                this.latestValues[e] !== void 0 || !this.current
                    ? this.latestValues[e]
                    : (this.getBaseTargetFromProps(this.props, e) ??
                      this.readValueFromInstance(
                          this.current,
                          e,
                          this.options,
                      ));
            return (
                n != null &&
                    (typeof n == `string` && (D(n) || k(n))
                        ? (n = parseFloat(n))
                        : typeof n != `number` &&
                          !Jt.test(n) &&
                          Jt.test(t) &&
                          (n = Ti(e, t)),
                    this.setBaseTarget(e, Z(n) ? n.get() : n)),
                Z(n) ? n.get() : n
            );
        }
        setBaseTarget(e, t) {
            this.baseTarget[e] = t;
        }
        on(e, t) {
            return (this.events[e] || (this.events[e] = new ne())).add(t);
        }
        notify(e, ...t) {
            this.events[e]?.notify(...t);
        }
        scheduleRenderMicrotask() {
            Ns.render(this.renderNow);
        }
    },
    bd = class extends yd {
        constructor(e, t) {
            (super(e, t), (this.KeyframeResolver = Xo));
        }
        sortInstanceNodePosition(e, t) {
            return e.compareDocumentPosition(t) & 2 ? 1 : -1;
        }
        getBaseTargetFromProps(e, t) {
            let n = e.style;
            return n ? n[t] : void 0;
        }
        queueAll(e) {
            (super.queueAll(e),
                this.props.transformTemplate &&
                    this.queue(hs(this.current, this)));
        }
        flush() {
            (this.projection?.prepareFlush(this),
                super.flush(),
                this.current &&
                    this.projection?.applyProjectionStyles(
                        this.current.style,
                        this.props.style,
                    ));
        }
        handleChildMotionValue() {
            this.childSubscription &&
                (this.childSubscription(), delete this.childSubscription);
            let { children: e } = this.props;
            Z(e) &&
                (this.childSubscription = e.on(`change`, (e) => {
                    this.current && (this.current.textContent = `${e}`);
                }));
        }
    },
    xd = class {
        constructor(e) {
            ((this.isMounted = !1), (this.node = e));
        }
        update() {}
    };
function Sd(e, { layout: t, layoutId: n }) {
    return (
        Oi.has(e) ||
        e.startsWith(`origin`) ||
        ((t || n !== void 0) && (!!Fs[e] || e === `opacity`))
    );
}
function Cd(e, t, n) {
    let r = e.style,
        i = t?.style,
        a = {};
    if (!r) return a;
    for (let t in r)
        (Z(r[t]) ||
            (i && Z(i[t])) ||
            Sd(t, e) ||
            n?.getValue(t)?.liveStyle !== void 0) &&
            (a[t] = r[t]);
    return a;
}
function wd(e) {
    return window.getComputedStyle(e);
}
var Td = class extends bd {
    constructor(e, t) {
        (super(e, t), (this.type = `html`), (this.bind = vs));
    }
    mount(e) {
        super.mount(e);
    }
    readValueFromInstance(e, t) {
        if (Oi.has(t)) return this.projection?.isProjecting ? ui(t) : gi(e, t);
        {
            let n = wd(e),
                r = (ot(t) ? n.getPropertyValue(t) : n[t]) || 0;
            return typeof r == `string` ? r.trim() : r;
        }
    }
    measureInstanceViewportBox(e, { transformPagePoint: t }) {
        return Ms(e, t);
    }
    scrapeMotionValuesFromProps(e, t, n) {
        return Cd(e, t, n);
    }
};
function Ed(e, t, n) {
    let r = Cd(e, t, n);
    for (let n in e)
        if (n !== `children` && (Z(e[n]) || Z(t[n]))) {
            let t =
                Di.indexOf(n) === -1
                    ? n
                    : `attr` + n.charAt(0).toUpperCase() + n.substring(1);
            r[t] = e[n];
        }
    return r;
}
var Dd = class extends bd {
    constructor(e, t) {
        (super(e, t),
            (this.type = `svg`),
            (this.measureInstanceViewportBox = Q),
            (this.bind = Es));
    }
    getBaseTargetFromProps(e, t) {
        return Oi.has(t) ? (super.getBaseTargetFromProps(e, t) ?? ui(t)) : e[t];
    }
    getDefaultValue(e) {
        return Oi.has(e) ? (this.latestValues[e] ?? ui(e)) : void 0;
    }
    readValueFromInstance(e, t) {
        return Ds(e, t);
    }
    scrapeMotionValuesFromProps(e, t, n) {
        return Ed(e, t, n);
    }
};
function Od(e, t) {
    if (!Array.isArray(t)) return !1;
    let n = t.length;
    if (n !== e.length) return !1;
    for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
    return !0;
}
var kd = [...pd].reverse(),
    Ad = {},
    jd = (e) => (e?.out === !0 ? e : e?.out);
function Md(e) {
    let t = (t) =>
            Promise.all(t.map(({ animation: t, options: n }) => Ho(e, t, n))),
        n = Pd(),
        r = !0,
        i = !1;
    function a(a) {
        let { props: o, parent: s, manuallyAnimateOnMount: c } = e,
            { initial: l } = o,
            u = r || i,
            d = [],
            f = (t = l) =>
                (typeof t != `boolean` &&
                    Oo(
                        e,
                        Array.isArray(t) ? t[0] : t,
                        e.presenceContext?.custom,
                    )) ||
                void 0,
            p,
            m = {},
            h = 1 / 0,
            g = e;
        do g = g.props.inherit !== !1 && g.parent;
        while (g && !g.isControllingVariants);
        let _ = u && jd(f(l ?? (g && g.props.initial))?.transition);
        if (
            (kd.forEach((t, r) => {
                let i = n[t],
                    l = o[t],
                    f = g && g.props[t],
                    v = l === void 0 ? (fd(f) || f === !1 ? f : void 0) : l,
                    y = fd(v),
                    b = t === a ? i.isActive : null,
                    x = y && l === void 0 && !(u && c);
                if (
                    ((i.protectedKeys = m),
                    (!i.isActive && b === null) ||
                        (!v && !i.prevProp) ||
                        dd(v) ||
                        typeof v == `boolean`)
                )
                    return;
                if (
                    (b === !1 && (h = r),
                    t === `exit` && i.isActive && b !== !0)
                ) {
                    m = { ...m, ...i.prevResolvedValues };
                    return;
                }
                let S = Nd(i.prevProp, v),
                    C = S || (y && ((b && !x) || r > h)),
                    w = !1,
                    T = Array.isArray(v) ? v : [v],
                    E = {},
                    D;
                if (b !== !1)
                    for (let n of T) {
                        let {
                            transition: r,
                            transitionEnd: i,
                            ...a
                        } = Oo(e, n, ko(e, t)) || {};
                        (Object.assign(E, a, i), (D = jd(r) || D));
                    }
                let { prevResolvedValues: O } = i;
                i.protectedKeys = { ...m };
                for (let t in { ...O, ...E }) {
                    if (t in m) continue;
                    let n = E[t],
                        r = O[t],
                        a =
                            Array.isArray(n) && Array.isArray(r)
                                ? !Od(n, r) || S
                                : n !== r,
                        o;
                    if (a && n == null)
                        ((p ||= new Map()), p.has(t) || p.set(t, i.prevOut));
                    else if (a || (n !== void 0 && p?.has(t))) {
                        ((C = !0),
                            (o = p?.get(t) || _),
                            p?.delete(t) && (w = !0),
                            (i.needsAnimating[t] = !0));
                        let n = e.getValue(t);
                        n && (n.liveStyle = !1);
                    } else i.protectedKeys[t] = !0;
                    i.out[t] = o;
                }
                if (
                    ((i.prevProp = v),
                    (i.prevResolvedValues = E),
                    (i.prevOut = D),
                    i.isActive && (m = { ...m, ...E }),
                    C && (!(x && S) || w))
                )
                    for (let n of T) {
                        let r = { type: t };
                        if (
                            typeof n == `string` &&
                            u &&
                            c &&
                            s?.enteringChildren
                        ) {
                            let t = Oo(s, n)?.transition?.delayChildren;
                            r.delay = Wa(s.enteringChildren, e, t);
                        }
                        d.push({ animation: n, options: r });
                    }
            }),
            p?.size)
        ) {
            let t = {},
                n = f(),
                r = n?.transition;
            (p.forEach((i, a) => {
                i && (r = { ...(r || e.getDefaultTransition()), [a]: i });
                let s = e.getValue(a);
                s && (s.liveStyle = !0);
                let c = n && !Array.isArray(l) ? n[a] : void 0,
                    u = e.getBaseTargetFromProps(o, a);
                t[a] =
                    (c === void 0
                        ? u !== void 0 && !Z(u)
                            ? u
                            : e.initialValues[a] === void 0
                              ? e.baseTarget[a]
                              : void 0
                        : c) ?? null;
            }),
                r && (t.transition = r),
                d.push({ animation: t }));
        }
        let v =
            (u && e.blockInitialAnimation) ||
            (r && !c && (o.initial === !1 || o.initial === o.animate));
        return ((r = i = !1), !v && d.length ? t(d) : Promise.resolve());
    }
    function o(t, r) {
        if (n[t].isActive === r) return Promise.resolve();
        (e.variantChildren?.forEach((e) => e.animationState?.setActive(t, r)),
            (n[t].isActive = r));
        let i = a(t);
        for (let e in n) n[e].protectedKeys = Ad;
        return i;
    }
    return {
        animateVisualElement: Ho,
        setTarget: No,
        animateChanges: a,
        setActive: o,
        setAnimateFunction: (n) => {
            t = n(e);
        },
        getState: () => n,
        reset: () => {
            ((n = Pd()), (i = !0));
        },
    };
}
function Nd(e, t) {
    return typeof t == `string` ? t !== e : Array.isArray(t) ? !Od(t, e) : !1;
}
function Pd() {
    let e = {};
    for (let t of pd)
        e[t] = {
            isActive: t === `animate`,
            protectedKeys: Ad,
            needsAnimating: {},
            prevResolvedValues: Ad,
            out: {},
        };
    return e;
}
var Fd = {
    setProperty(e, t) {
        this[e] = t;
    },
};
function Id(e, t, n, r) {
    let i = {},
        a = {
            style: Object.create(Fd),
            attrs: i,
            tagName: r,
            ownerSVGElement: r && null,
            setAttribute: (e, t) => (i[e.replace(/^stroke-d/, `strokeD`)] = t),
            removeAttribute: (e) => delete i[e],
        },
        o = { latestValues: t, getProps: () => n };
    for (let n in t) {
        let t = e(a, o, n);
        t.shared || t();
    }
    n.transformTemplate && hs(a, o);
    for (let e in o.shared) o.shared[e]();
    return a;
}
var Ld = (e, t, n) =>
        (e.tagName === `svg` ? n !== `viewBox` : xs.includes(n))
            ? gs(e, t, n)
            : Ts(e, t, n),
    Rd = !1;
function zd(e) {
    return !!this[e];
}
function Bd() {
    if (Rd) return ud();
    let e = {
            animation: [`variants`, ...pd],
            exit: [`exit`],
            drag: [`drag`, `dragControls`],
            focus: [`whileFocus`],
            hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
            tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
            pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
            inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
            layout: [`layout`, `layoutId`],
        },
        t = {};
    for (let n in e) {
        let r = e[n];
        t[n] = { isEnabled: (e) => r.some(zd, e) };
    }
    return (ld(t), (Rd = !0), t);
}
function Vd(e) {
    let t = Bd();
    for (let n in e) t[n] = { ...t[n], ...e[n] };
}
var Hd = 0,
    Ud = class extends xd {
        constructor() {
            (super(...arguments), (this.id = Hd++));
        }
        update() {
            let { presenceContext: e, animationState: t } = this.node;
            if (!e || !t) return;
            this.stop ||= e.register?.(this.id, this.node);
            let { isPresent: n, onExitComplete: r } = e;
            if (n === !this.exit) return;
            if (n) {
                if (this.exit === !0) {
                    let { initial: e } = this.node.getProps();
                    if (e && !Array.isArray(e)) {
                        let {
                            transition: t,
                            transitionEnd: n,
                            ...r
                        } = Oo(this.node, e) || {};
                        for (let e in r) this.node.getValue(e)?.jump(r[e]);
                    }
                    ((this.node.blockInitialAnimation = !1),
                        t.reset(),
                        t.animateChanges());
                } else t.setActive(`exit`, !1);
                this.exit = void 0;
                return;
            }
            let i = (this.exit = t.setActive(`exit`, !0));
            r &&
                i.then(() => {
                    this.exit === i && ((this.exit = !0), r(this.id));
                });
        }
        mount() {
            this.update();
        }
        unmount() {
            (this.stop?.(), (this.stop = void 0));
        }
    },
    Wd = !1,
    Gd = () => {
        Wd || ((Wd = !0), Vd({ exit: { Feature: Ud } }));
    },
    Kd = (0, v.createContext)({
        transformPagePoint: (e) => e,
        isStatic: !1,
        reducedMotion: `never`,
    });
function qd(e, t) {
    if (typeof e == `function`) return e(t);
    e != null && (e.current = t);
}
function Jd(...e) {
    return (t) => {
        let n = !1,
            r = e.map((e) => {
                let r = qd(e, t);
                return (!n && typeof r == `function` && (n = !0), r);
            });
        if (n)
            return () => {
                for (let t = 0; t < r.length; t++) {
                    let n = r[t];
                    typeof n == `function` ? n() : qd(e[t], null);
                }
            };
    };
}
function Yd(...e) {
    return v.useCallback(Jd(...e), e);
}
var Xd = (e) => {
        let { width: t, height: n } = e?.getBoundingClientRect() || {};
        return [t / e?.offsetWidth || 1, n / e?.offsetHeight || 1];
    },
    Zd = (e) => {
        let { left: t, top: n } = e.getBoundingClientRect(),
            r = e;
        for (; (r = r.parentElement || r.parentNode?.host);) {
            let { scrollLeft: e, scrollTop: i } = r;
            if (e || i) {
                let [a, o] = Xd(r);
                ((t += e * a), (n += i * o));
            }
            if (getComputedStyle(r).position === `fixed`) break;
        }
        let [i, a] = Xd(e.offsetParent);
        return [t / i, n / a];
    },
    Qd = class extends v.Component {
        getSnapshotBeforeUpdate(e) {
            let t = this.props.getElement();
            if (
                Qo(t) &&
                e.isPresent &&
                !this.props.isPresent &&
                this.props.pop !== !1
            ) {
                let e = t.offsetParent,
                    n = (Qo(e) && e.offsetWidth) || 0,
                    r = (Qo(e) && e.offsetHeight) || 0,
                    i = getComputedStyle(t),
                    a = this.props.sizeRef.current;
                ((a.height = parseFloat(i.height)),
                    (a.width = parseFloat(i.width)),
                    (a.top = t.offsetTop),
                    (a.left = t.offsetLeft),
                    (a.right = n - a.width - a.left),
                    (a.bottom = r - a.height - a.top),
                    (a.direction = i.direction),
                    (a.point = Zd(t)));
            }
            return null;
        }
        componentDidUpdate() {}
        render() {
            return this.props.children;
        }
    };
function $d({
    children: e,
    isPresent: t,
    anchorX: n,
    anchorY: r,
    root: i,
    pop: a,
    popNode: o,
}) {
    let s = (0, v.useId)(),
        c = (0, v.useRef)(null),
        l = (0, v.useRef)({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            direction: `ltr`,
        }),
        { nonce: u } = (0, v.useContext)(Kd),
        d = Yd(c, a === !1 ? void 0 : (e.props?.ref ?? e?.ref)),
        f = () => c.current || o?.current?.current,
        p = (e) => {
            let {
                    width: t,
                    height: i,
                    top: a,
                    left: o,
                    right: c,
                    bottom: u,
                    direction: d,
                } = l.current,
                f = d === `rtl`,
                p =
                    n === `left`
                        ? f
                            ? `right:${c}`
                            : `left:${o}`
                        : f
                          ? `left:${o}`
                          : `right:${c}`,
                m = r === `bottom` ? `bottom:${u}` : `top:${a}`;
            e?.insertRule(
                `[data-motion-pop-id="${s}"]{position:absolute!important;width:${t}px!important;height:${i}px!important;${p}px!important;${m}px!important}`,
            );
        };
    return (
        (0, v.useInsertionEffect)(() => {
            let { width: e, height: n } = l.current,
                r = f();
            if (t || !r) return;
            let o = r.hasAttribute(`inert`),
                c = () => {
                    o || r.removeAttribute(`inert`);
                };
            if ((r.setAttribute(`inert`, ``), a === !1 || !e || !n)) return c;
            r.dataset.motionPopId = s;
            let d = r.ownerDocument,
                m = d.createElement(`style`);
            u && (m.nonce = u);
            let h = i ?? d.head;
            (h.appendChild(m), p(m.sheet));
            let g = 0,
                _ = 0;
            return (
                Ns.setup(() => {
                    let [e, t] = Zd(r);
                    ((g = l.current.point[0] - e),
                        (_ = l.current.point[1] - t));
                }),
                Ns.read(() => {
                    let { sheet: e } = m;
                    if (!e || (!g && !_)) return;
                    let t = l.current;
                    ((t.left += g),
                        (t.right -= g),
                        (t.top += _),
                        (t.bottom -= _),
                        e.deleteRule(0),
                        p(e));
                }),
                () => {
                    (c(),
                        r.removeAttribute(`data-motion-pop-id`),
                        h.contains(m) && h.removeChild(m));
                }
            );
        }, [t]),
        (0, _.jsx)(Qd, {
            isPresent: t,
            getElement: f,
            sizeRef: l,
            pop: a,
            children: a === !1 ? e : v.cloneElement(e, { ref: d }),
        })
    );
}
var ef = ({
    children: e,
    initial: t,
    isPresent: n,
    onExitComplete: r,
    custom: i,
    presenceAffectsLayout: a,
    mode: o,
    anchorX: s,
    anchorY: c,
    root: l,
}) => {
    Gd();
    let u = b(tf),
        d = (0, v.useId)(),
        f = (0, v.useRef)(),
        p = (0, v.useRef)(n),
        m = (0, v.useRef)(r);
    x(() => {
        ((p.current = n), (m.current = r));
    });
    let h = !0,
        g = (0, v.useMemo)(
            () => (
                (h = !1),
                {
                    id: d,
                    initial: t,
                    isPresent: n,
                    custom: i,
                    onExitComplete: (e) => {
                        u.set(e, !0);
                        for (let e of u.values()) if (!e) return;
                        r && r();
                    },
                    register: (e, t) => (
                        u.set(e, !1),
                        t &&
                            t.parent?.presenceContext?.id !== d &&
                            (f.current = t),
                        () => {
                            (u.delete(e),
                                !p.current && !u.size && m.current?.());
                        }
                    ),
                }
            ),
            [n, u, r],
        );
    return (
        a && h && (g = { ...g }),
        (0, v.useMemo)(() => {
            u.forEach((e, t) => u.set(t, !1));
        }, [n]),
        v.useEffect(() => {
            !n && !u.size && r && r();
        }, [n]),
        (e = (0, _.jsx)($d, {
            pop: o === `popLayout`,
            isPresent: n,
            anchorX: s,
            anchorY: c,
            root: l,
            popNode: f,
            children: e,
        })),
        (0, _.jsx)(S.Provider, { value: g, children: e })
    );
};
function tf() {
    return new Map();
}
function nf(e = !0) {
    let t = (0, v.useContext)(S);
    if (t === null) return [!0, null];
    let { isPresent: n, onExitComplete: r, register: i } = t,
        a = (0, v.useId)();
    (0, v.useEffect)(() => {
        if (e) return i(a);
    }, [e]);
    let o = (0, v.useCallback)(() => e && r && r(a), [a, r, e]);
    return !n && r ? [!1, o] : [!0];
}
var rf = (e) => e.key || ``;
function af(e) {
    let t = [];
    return (
        v.Children.forEach(e, (e) => {
            (0, v.isValidElement)(e) && t.push(e);
        }),
        t
    );
}
var of = ({
        children: e,
        custom: t,
        initial: n = !0,
        onExitComplete: r,
        presenceAffectsLayout: i = !0,
        mode: a = `sync`,
        propagate: o = !1,
        anchorX: s = `left`,
        anchorY: c = `top`,
        root: l,
    }) => {
        let [u, d] = nf(o),
            f = (0, v.useMemo)(() => af(e), [e]),
            p = o && !u ? [] : f.map(rf),
            m = (0, v.useRef)(!0),
            h = b(() => new Map()),
            g = (0, v.useRef)(new Set()),
            [S, C] = (0, v.useState)(f),
            [w, T] = (0, v.useState)(f);
        x(() => {
            o && !u && !w.length && d?.();
        }, [u, o, w.length, d]);
        let E = (0, v.useRef)();
        ((0, v.useEffect)(
            () => () => {
                let e = E.current;
                ((E.current = void 0), e?.());
            },
            [w],
        ),
            x(() => {
                m.current = !1;
                for (let e = 0; e < w.length; e++) {
                    let t = rf(w[e]);
                    p.includes(t)
                        ? (h.delete(t), g.current.delete(t))
                        : h.get(t) !== !0 && h.set(t, !1);
                }
            }, [w, p.length, p.join(`-`)]));
        let D = [];
        if (f !== S) {
            let e = [...f],
                t = 0;
            for (let n of w) {
                let r = p.indexOf(rf(n));
                r === -1
                    ? (e.splice(t++, 0, n), D.push(n))
                    : (t = r + D.length + 1);
            }
            return (
                D.every((e) => h.get(rf(e)))
                    ? (e = f)
                    : a === `wait` && (e = D),
                T(af(e)),
                C(f),
                null
            );
        }
        let { forceRender: O } = (0, v.useContext)(y);
        return (0, _.jsx)(_.Fragment, {
            children: w.map((e) => {
                let v = rf(e),
                    y = o && !u ? !1 : f === w || p.includes(v);
                return (0, _.jsx)(
                    ef,
                    {
                        isPresent: y,
                        initial: !m.current || n ? void 0 : !1,
                        custom: t,
                        presenceAffectsLayout: i,
                        mode: a,
                        root: l,
                        onExitComplete: y
                            ? void 0
                            : () => {
                                  if (g.current.has(v)) return;
                                  if (h.has(v))
                                      (g.current.add(v), h.set(v, !0));
                                  else return;
                                  let e = !0;
                                  (h.forEach((t) => {
                                      t || (e = !1);
                                  }),
                                      e &&
                                          (O?.(),
                                          C([]),
                                          o && d?.(),
                                          (E.current = r)));
                              },
                        anchorX: s,
                        anchorY: c,
                        children: e,
                    },
                    v,
                );
            }),
        });
    },
    sf = (0, v.createContext)({ strict: !1 });
function cf({ children: e, ...t }) {
    let n = (0, v.useContext)(Kd);
    ((t = { ...n, ...t }),
        (t.transition = io(t.transition, n.transition)),
        (t.isStatic = b(() => t.isStatic)));
    let r = (0, v.useMemo)(
        () => t,
        [
            JSON.stringify(t.transition),
            t.transformPagePoint,
            t.reducedMotion,
            t.skipAnimations,
            t.isValidProp,
        ],
    );
    return (0, _.jsx)(Kd.Provider, { value: r, children: e });
}
var lf = (0, v.createContext)({});
function uf(e, t) {
    if (hd(e)) {
        let { initial: t, animate: n } = e;
        return {
            initial: t === !1 || fd(t) ? t : void 0,
            animate: fd(n) ? n : void 0,
        };
    }
    return e.inherit === !1 ? {} : t;
}
function df(e) {
    let { initial: t, animate: n } = uf(e, (0, v.useContext)(lf));
    return (0, v.useMemo)(() => ({ initial: t, animate: n }), [ff(t), ff(n)]);
}
function ff(e) {
    return Array.isArray(e) ? e.join(` `) : e;
}
function pf(e, t, n) {
    for (let r in t) !Z(t[r]) && !Sd(r, n) && (e[r] = t[r]);
}
function mf(e, t) {
    return (0, v.useMemo)(() => ({ ...Id(gs, t, e).style }), [t]);
}
function hf(e, t) {
    let n = e.style || {},
        r = {};
    return (pf(r, n, e), Object.assign(r, mf(e, t)), r);
}
function gf(e, t) {
    let n = {},
        r = hf(e, t);
    return (
        e.drag &&
            e.dragListener !== !1 &&
            ((n.draggable = !1),
            (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`),
            (r.touchAction =
                e.drag === !0 ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`)),
        e.tabIndex === void 0 &&
            (e.onTap || e.onTapStart || e.whileTap) &&
            (n.tabIndex = 0),
        (n.style = r),
        n
    );
}
function _f(e, t, n, r) {
    let i = (0, v.useMemo)(() => {
        let { attrs: n, style: i } = Id(Ld, t, e, r);
        return { ...n, style: { ...i } };
    }, [t]);
    if (e.style) {
        let t = {};
        return (pf(t, e.style, e), { ...i, style: { ...t, ...i.style } });
    }
    return i;
}
var vf = new Set(
    `animate.exit.variants.initial.style.values.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.tap.propagate.ignoreStrict.viewport.pinch`.split(
        `.`,
    ),
);
function yf(e) {
    return (
        e.startsWith(`while`) ||
        (e.startsWith(`drag`) && e !== `draggable`) ||
        e.startsWith(`layout`) ||
        e.startsWith(`onTap`) ||
        e.startsWith(`onPan`) ||
        e.startsWith(`onLayout`) ||
        vf.has(e)
    );
}
function bf(e, t) {
    return e.startsWith(`on`) ? !yf(e) : (t?.(e) ?? !yf(e));
}
function xf(e, t, n, r) {
    let i = {};
    for (let a in e)
        (a === `values` && typeof e.values == `object`) ||
            Z(e[a]) ||
            (a === `fx`
                ? e.fx && (i.fx = ``)
                : (bf(a, r) ||
                      (n === !0 && yf(a)) ||
                      (!t && !yf(a)) ||
                      (e.draggable && a.startsWith(`onDrag`))) &&
                  (i[a] = e[a]));
    return i;
}
var Sf = [
    `animate`,
    `circle`,
    `defs`,
    `desc`,
    `ellipse`,
    `g`,
    `image`,
    `line`,
    `filter`,
    `marker`,
    `mask`,
    `metadata`,
    `path`,
    `pattern`,
    `polygon`,
    `polyline`,
    `rect`,
    `stop`,
    `switch`,
    `symbol`,
    `svg`,
    `text`,
    `tspan`,
    `use`,
    `view`,
];
function Cf(e) {
    return typeof e != `string` || e.includes(`-`)
        ? !1
        : !!(Sf.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function wf(e, t, n, { latestValues: r }, i, a = !1, o, s) {
    let c = ((o ?? Cf(e)) ? _f : gf)(t, r, i, e),
        l = xf(t, typeof e == `string`, a, s),
        { children: u } = t,
        d = (0, v.useMemo)(() => (Z(u) ? u.get() : u), [u]);
    return (0, v.createElement)(
        e,
        e === v.Fragment
            ? { children: d }
            : { ...l, ...c, ref: n, children: d },
    );
}
function Tf({ scrapeMotionValuesFromProps: e }, t, n, r) {
    let i = {};
    return { latestValues: Ef(t, n, r, e, i), motionValues: i };
}
function Ef(e, t, n, r, i) {
    let a = {},
        o = r(e, {});
    for (let e in o) a[e] = i[e] = Bs(o[e]);
    let { initial: s, animate: c } = e,
        l = hd(e),
        u = gd(e);
    t &&
        u &&
        !l &&
        e.inherit !== !1 &&
        (s === void 0 && (s = t.initial), c === void 0 && (c = t.animate));
    let d = n ? n.initial === !1 : !1;
    d ||= s === !1;
    let f = d ? c : s;
    if (f && typeof f != `boolean` && !dd(f)) {
        let t = Array.isArray(f) ? f : [f];
        for (let n = 0; n < t.length; n++) {
            let r = Do(e, t[n]);
            if (r) {
                let { transitionEnd: e, transition: t, ...n } = r;
                for (let e in n) {
                    let t = n[e];
                    if (Array.isArray(t)) {
                        let e = d ? t.length - 1 : 0;
                        t = t[e];
                    }
                    t !== null &&
                        (a[e] =
                            e === `opacity` && t === 0 && !d && !o.opacity
                                ? 0.001
                                : t);
                }
                for (let t in e) a[t] = e[t];
            }
        }
    }
    return a;
}
var Df = (e) => (t, n) => {
        let r = (0, v.useContext)(lf),
            i = (0, v.useContext)(S),
            a = () => Tf(e, t, r, i);
        return n ? a() : b(a);
    },
    Of = Df({ scrapeMotionValuesFromProps: Cd }),
    kf = Df({ scrapeMotionValuesFromProps: Ed });
function Af(e, t, n = (e, t) => e === t) {
    if (e === t) return !0;
    let r = e?.constructor;
    if (!t || r !== t.constructor || (r !== Object && r !== Array)) return !1;
    let i = 0;
    for (let r in t) if ((i++, !n(e[r], t[r]))) return !1;
    for (let t in e) i--;
    return !i;
}
var jf = Symbol.for(`motionComponentSymbol`);
function Mf(e, t, n) {
    let r = (0, v.useRef)(n);
    (0, v.useInsertionEffect)(() => {
        r.current = n;
    });
    let i = (0, v.useRef)(null);
    return (0, v.useCallback)(
        (n) => {
            (n && e.onMount?.(n), t && (n ? t.mount(n) : t.unmount()));
            let a = r.current;
            if (typeof a == `function`) {
                if (n) {
                    let e = a(n);
                    typeof e == `function` && (i.current = e);
                } else i.current ? (i.current(), (i.current = null)) : a(n);
            } else a && (a.current = n);
        },
        [t],
    );
}
var Nf = (0, v.createContext)({});
function Pf(e, t, n, r, i, a) {
    let { visualElement: o, project: s } = (0, v.useContext)(lf),
        c = (0, v.useContext)(sf),
        l = (0, v.useContext)(S),
        u = (0, v.useContext)(Kd),
        d = u.reducedMotion,
        f = u.skipAnimations,
        p = (0, v.useRef)(null),
        m = (0, v.useRef)(!1);
    ((r ||= c.renderer),
        !p.current &&
            r &&
            ((p.current = r(e, {
                visualState: t,
                parent: o,
                props: n,
                presenceContext: l,
                blockInitialAnimation: l ? l.initial === !1 : !1,
                reducedMotionConfig: d,
                skipAnimations: f,
                isSVG: a,
            })),
            m.current && p.current && (p.current.manuallyAnimateOnMount = !0)));
    let h = p.current,
        g = (0, v.useContext)(Nf);
    (h &&
        i &&
        (h.type === `html` || h.type === `svg`) &&
        (s?.(), i.create(h, n, g)),
        (0, v.useInsertionEffect)(() => {
            h && h.props !== n && h.update(n, l);
        }));
    let _ = n[Io],
        y = (0, v.useRef)(
            !!_ &&
                typeof window < `u` &&
                !window.MotionHandoffIsComplete?.(_) &&
                window.MotionHasOptimisedAnimation?.(_),
        );
    return (
        x(() => {
            m.current &&
                h &&
                (h.animationState?.animateChanges(),
                (h.enteringChildren = void 0));
        }, []),
        x(() => {
            ((m.current = !0),
                h &&
                    ((window.MotionIsMounted = !0),
                    h.updateFeatures(),
                    h.scheduleRenderMicrotask(),
                    y.current && h.animationState?.animateChanges()));
        }),
        (0, v.useEffect)(() => {
            h &&
                (y.current || h.animationState?.animateChanges(),
                (y.current &&=
                    (queueMicrotask(() => {
                        window.MotionHandoffMarkAsComplete?.(_);
                    }),
                    !1)),
                (h.enteringChildren = void 0));
        }),
        h
    );
}
function Ff(e, { forwardMotionProps: t = !1, type: n } = {}, r, i, a) {
    r && Vd(r);
    let o = n ? n === `svg` : Cf(e),
        s = o ? kf : Of;
    function c(n, r) {
        let c,
            l = Rf(n);
        b(() => !!nu.current?.sharedNodes.get(l)?.lead && n.initial) &&
            (n = { ...n, initial: !1 });
        let u = { ...(0, v.useContext)(Kd), ...n, layoutId: l },
            { isStatic: d, isValidProp: f } = u,
            p = df(n),
            m = s(n, d);
        if ((d && If(n), !d && typeof window < `u`)) {
            let t = a?.(u, p),
                n = (0, v.useRef)(void 0),
                r = zf(u);
            ((p.visualElement = Pf(e, m, u, i, r.ProjectionNode, o)),
                (r.isEnabled ||
                    p.visualElement?.projection?.options.layoutId) &&
                    (c = n.current ||= t || r.MeasureLayout));
        }
        return (0, _.jsxs)(lf.Provider, {
            value: p,
            children: [
                c && p.visualElement
                    ? (0, _.jsx)(c, { visualElement: p.visualElement, ...u })
                    : null,
                wf(e, n, Mf(m, p.visualElement, r), m, d, t, o, f),
            ],
        });
    }
    c.displayName = `motion.${typeof e == `string` ? e : `create(${e.displayName ?? e.name ?? ``})`}`;
    let l = (0, v.forwardRef)(c),
        u = typeof e == `string` ? (0, v.memo)(l, Lf) : l;
    return ((u[jf] = e), u);
}
function If(e) {
    let [, t] = (0, v.useReducer)((e) => e + 1, 0);
    (0, v.useEffect)(() => {
        let n = [],
            r = () => queueMicrotask(t),
            i = (e = {}) => {
                for (let t in e) {
                    let i = e[t];
                    Z(i) && n.push(i.on(`change`, r));
                }
            };
        return (i(e), i(e.style), () => n.forEach((e) => e()));
    });
}
var Lf = (e, t) =>
    !t.layout && t.layoutId === void 0 && !t.drag && Af(e, t, Af);
function Rf({ layoutId: e }) {
    let t = (0, v.useContext)(y).id;
    return t && e !== void 0 ? t + `-` + e : e;
}
function zf(e) {
    let { drag: t, layout: n } = Bd();
    return { ...t, ...n, isEnabled: t?.isEnabled(e) || n?.isEnabled(e) };
}
function Bf(e, t, n) {
    if (typeof Proxy > `u`) return Ff;
    let r = new Map(),
        i = (r, i) => Ff(r, i, e, t, n);
    return new Proxy(i, {
        get: (e, t) =>
            t === `create` ? i : (r.has(t) || r.set(t, i(t)), r.get(t)),
    });
}
var Vf = (e, t) =>
        (t.isSVG ?? Cf(e))
            ? new Dd(t)
            : new Td(t, { allowProjection: e !== v.Fragment }),
    Hf = {
        animation: {
            Feature: class extends xd {
                constructor(e) {
                    (super(e), (e.animationState ||= Md(e)));
                }
                updateAnimationControlsSubscription() {
                    let { animate: e } = this.node.getProps();
                    dd(e) && (this.unmountControls = e.subscribe(this.node));
                }
                mount() {
                    this.updateAnimationControlsSubscription();
                }
                update() {
                    this.node.getProps().animate !==
                        this.node.prevProps?.animate &&
                        this.updateAnimationControlsSubscription();
                }
                unmount() {
                    (this.node.animationState.reset(),
                        this.unmountControls?.());
                }
            },
        },
        exit: { Feature: Ud },
    },
    Uf = class extends xd {
        constructor(e) {
            (super(e),
                (this.removeGroupControls = j),
                (this.removeListeners = j),
                (this.controls = new Wu(e)));
        }
        mount() {
            let { dragControls: e } = this.node.getProps();
            (e && (this.removeGroupControls = e.subscribe(this.controls)),
                (this.removeListeners = this.controls.addListeners() || j));
            let { current: t } = this.node;
        }
        update() {
            let { dragControls: e, drag: t } = this.node.getProps(),
                { dragControls: n, drag: r } = this.node.prevProps || {};
            (e !== n &&
                (this.removeGroupControls(),
                e && (this.removeGroupControls = e.subscribe(this.controls))),
                r && !t && this.controls.stop(void 0, void 0, r));
        }
        unmount() {
            (this.removeGroupControls(),
                this.removeListeners(),
                this.controls.isDragging || this.controls.endPanSession());
        }
    },
    Wf = (e) => (t, n) => {
        e && U.update(() => e(t, n), !1, !0);
    },
    Gf = {
        pan: {
            Feature: class extends xd {
                onPointerDown(e) {
                    this.session = new pu(e, this.createPanHandlers(), {
                        transformPagePoint: this.node.getTransformPagePoint(),
                        contextWindow:
                            this.node.current?.ownerDocument.defaultView,
                    });
                }
                createPanHandlers() {
                    let {
                        onPanSessionStart: e,
                        onPanStart: t,
                        onPan: n,
                        onPanEnd: r,
                    } = this.node.getProps();
                    return {
                        onSessionStart: Wf(e),
                        onStart: Wf(t),
                        onMove: Wf(n),
                        onEnd: (e, t) => {
                            (delete this.session,
                                r && U.postRender(() => r(e, t)));
                        },
                    };
                }
                mount() {
                    this.removePointerDownListener = du(
                        this.node.current,
                        `pointerdown`,
                        (e) => this.onPointerDown(e),
                    );
                }
                update() {
                    this.session?.updateHandlers(this.createPanHandlers());
                }
                unmount() {
                    (this.removePointerDownListener(), this.session?.end());
                }
            },
        },
        drag: { Feature: Uf },
    };
function Kf(e, t, n, r, i) {
    let { props: a } = e,
        o = `while` + n;
    !i &&
        e.animationState &&
        a[o] &&
        e.animationState.setActive(o, r === `Start`);
    let s = a[`on` + n + r];
    s && U.postRender(() => s(t, lu(t)));
}
var qf = class extends xd {
        mount() {
            let { current: e } = this.node;
            e &&
                (this.unmount = qu(
                    e,
                    (e, t) => (
                        Kf(this.node, t, `Hover`, `Start`),
                        (e) => Kf(this.node, e, `Hover`, `End`)
                    ),
                ));
        }
        unmount() {}
    },
    Jf = class extends xd {
        onFocus() {
            let e = !1;
            try {
                e = this.node.current.matches(`:focus-visible`);
            } catch {
                e = !0;
            }
            e &&
                this.node.animationState &&
                (this.node.animationState.setActive(`whileFocus`, !0),
                (this.isActive = !0));
        }
        onBlur() {
            this.isActive &&
                this.node.animationState &&
                (this.node.animationState.setActive(`whileFocus`, !1),
                (this.isActive = !1));
        }
        mount() {
            this.unmount = ee(
                Ql(this.node.current, `focus`, () => this.onFocus()),
                Ql(this.node.current, `blur`, () => this.onBlur()),
            );
        }
        unmount() {}
    };
function Yf(e, t, n, r) {
    (e.current instanceof HTMLButtonElement && e.current.disabled) ||
        Kf(e, t, `Tap`, n, r);
}
var Xf = class extends xd {
        constructor() {
            (super(...arguments), (this.options = {}));
        }
        mount() {
            let { current: e } = this.node;
            e &&
                (this.update(),
                (this.unmount = sd(
                    e,
                    (e, t) => (
                        Yf(this.node, t, `Start`),
                        {
                            onComplete: (e, { success: t }) =>
                                Yf(this.node, e, t ? `` : `Cancel`),
                            onRepeat: () => Yf(this.node, t, ``, !0),
                        }
                    ),
                    this.options,
                )));
        }
        update() {
            let { options: e, node: t } = this,
                { globalTapTarget: n, propagate: r, tap: i } = t.props;
            for (let t in e) delete e[t];
            Object.assign(e, i, {
                useGlobalTarget: n,
                stopPropagation: r?.tap === !1,
            });
        }
        unmount() {}
    },
    Zf = new WeakMap();
function Qf({ root: e, ...t }) {
    let n = e || document,
        r = Zf.get(n);
    r || Zf.set(n, (r = {}));
    let i = JSON.stringify(t);
    if (!r[i]) {
        let n = new WeakMap();
        r[i] = {
            handlers: n,
            observer: new IntersectionObserver(
                (e) => {
                    for (let t = 0; t < e.length; t++) {
                        let r = e[t],
                            i = n.get(r.target);
                        typeof i == `function` ? i(r) : i?.forEach((e) => e(r));
                    }
                },
                { root: e, ...t },
            ),
        };
    }
    return r[i];
}
function $f({ observer: e, handlers: t }, n, r) {
    let i = t.get(n);
    (i
        ? (e.unobserve(n),
          typeof i == `function` ? t.set(n, new Set([i, r])) : i.add(r))
        : t.set(n, r),
        e.observe(n));
}
function ep({ observer: e, handlers: t }, n, r) {
    let i = t.get(n);
    if (i) {
        if (typeof i == `function`) {
            if (i !== r) return;
        } else if (!i.delete(r) || i.size) return;
        (t.delete(n), e.unobserve(n));
    }
}
function tp(e, t, n) {
    let r = Qf(t);
    return ($f(r, e, n), () => ep(r, e, n));
}
var np = { some: 0, all: 1 },
    rp = class extends xd {
        startObserver() {
            this.stopObserver?.();
            let { viewport: e = {} } = this.node.getProps(),
                { root: t, margin: n, amount: r = `some`, once: i } = e;
            if (i && this.hasEnteredView) return;
            let a = {
                    root: t ? t.current : void 0,
                    rootMargin: n,
                    threshold: typeof r == `number` ? r : np[r],
                },
                o = (e) => {
                    let { isIntersecting: t } = e;
                    if (
                        !this.isInView == !t ||
                        ((this.isInView = t), i && !t && this.hasEnteredView)
                    )
                        return;
                    (t &&
                        ((this.hasEnteredView = !0),
                        i && this.stopObserver?.()),
                        this.node.animationState?.setActive(`whileInView`, t));
                    let { onViewportEnter: n, onViewportLeave: r } =
                        this.node.getProps();
                    (t ? n : r)?.(e);
                };
            this.stopObserver = tp(this.node.current, a, o);
        }
        mount() {
            this.startObserver();
        }
        update() {
            if (typeof IntersectionObserver > `u`) return;
            let { props: e, prevProps: t } = this.node;
            [`amount`, `margin`, `root`].some(ip(e, t)) && this.startObserver();
        }
        unmount() {
            (this.stopObserver?.(),
                (this.hasEnteredView = !1),
                (this.isInView = !1));
        }
    };
function ip({ viewport: e = {} }, { viewport: t = {} } = {}) {
    return (n) => e[n] !== t[n];
}
var ap = {
        inView: { Feature: rp },
        tap: { Feature: Xf },
        focus: { Feature: Jf },
        hover: { Feature: qf },
    },
    op = !1,
    sp = ({ layout: e, layoutDependency: t, layoutAnchor: n }) => ({
        layout: e,
        layoutDependency: t,
        layoutAnchor: n,
        animationType: typeof e == `string` ? e : `both`,
    }),
    cp = (e, t) => {
        let { snapshot: n } = e,
            r = e.getStack();
        r?.remove(e);
        let i = r?.lead;
        if (
            (r?.prevLead === e &&
                i.resumeFrom === e &&
                (i.resumeFrom = i.currentAnimation = e.resumingFrom = void 0),
            (e.options.layoutId = t),
            !t)
        )
            e.needsShow = !0;
        else
            return (
                e.root.registerSharedNode(t, e),
                () => {
                    let { resumeFrom: t } = e;
                    t?.isPresent !== !1 &&
                        e.getStack().members.includes(t) &&
                        (t.hide(), (e.resumeFrom = void 0), (e.snapshot = n));
                }
            );
    },
    lp = ({ projection: e }) => (e?.isMeasureOnly ? void 0 : e),
    up = class extends v.Component {
        componentDidMount() {
            this.attach();
        }
        attach() {
            let {
                    visualElement: e,
                    layoutGroup: t,
                    switchLayoutGroup: n,
                    layoutId: r,
                } = this.props,
                i = lp(e);
            ((il.hasEverUpdated = !0),
                i &&
                    i !== this.node &&
                    ((this.node = i),
                    t.group?.add(i),
                    r && n?.register?.(i),
                    op && i.root.didUpdate(),
                    i.options.layoutId !== r && cp(i, r)?.(),
                    i.addEventListener(`animationComplete`, () =>
                        this.safeToRemove(),
                    ),
                    i.setOptions({
                        ...sp(this.props),
                        onExitComplete: () => this.safeToRemove(),
                    })));
        }
        getSnapshotBeforeUpdate(e) {
            let {
                layoutDependency: t,
                layoutId: n,
                drag: r,
                isPresent: i,
            } = this.props;
            this.attach();
            let a = this.node;
            return (
                a &&
                    ((a.isPresent = i),
                    (this.takeOver =
                        e.layoutId === n ? void 0 : (a.willUpdate(), cp(a, n))),
                    a.setOptions(sp(this.props)),
                    (op = !0),
                    r ||
                    e.layoutDependency !== t ||
                    t === void 0 ||
                    e.isPresent !== i
                        ? a.willUpdate()
                        : this.safeToRemove(),
                    e.isPresent !== i &&
                        (i
                            ? a.promote()
                            : a.relegate() ||
                              U.postRender(() => {
                                  a.getStack()?.members.length ||
                                      this.safeToRemove();
                              }))),
                null
            );
        }
        componentDidUpdate() {
            let e = this.node;
            e &&
                (this.takeOver?.(),
                e.root.didUpdate(),
                Ns.postRender(() => {
                    !e.currentAnimation && e.isLead() && this.safeToRemove();
                }));
        }
        componentWillUnmount() {
            let { layoutGroup: e, switchLayoutGroup: t } = this.props,
                n = this.node;
            ((op = !0),
                n &&
                    (n.scheduleCheckAfterUnmount(),
                    e.group?.remove(n),
                    t?.deregister?.(n),
                    (this.node = void 0)));
        }
        safeToRemove() {
            this.props.safeToRemove?.();
        }
        render() {
            return null;
        }
    };
function dp(e) {
    let [t, n] = nf(),
        r = (0, v.useContext)(y);
    return (0, _.jsx)(up, {
        ...e,
        layoutGroup: r,
        switchLayoutGroup: (0, v.useContext)(Nf),
        isPresent: t,
        safeToRemove: n,
    });
}
var fp = Bf(
    Object.assign({}, Hf, ap, Gf, {
        layout: { ProjectionNode: ru, MeasureLayout: dp, Lifecycle: up },
    }),
    Vf,
);
function pp() {
    !au.current && su();
    let [e] = (0, v.useState)(iu.current);
    return e;
}
var mp = t(),
    hp = (e) => ({ url: hp.url(e), method: `get` });
((hp.definition = { methods: [`get`, `head`], url: `/admin/rbac` }),
    (hp.url = (e) => hp.definition.url + i(e)),
    (hp.get = (e) => ({ url: hp.url(e), method: `get` })),
    (hp.head = (e) => ({ url: hp.url(e), method: `head` })));
var gp = (e) => ({ action: hp.url(e), method: `get` });
((gp.get = (e) => ({ action: hp.url(e), method: `get` })),
    (gp.head = (e) => ({
        action: hp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (hp.form = gp));
var _p = (e, t) => ({ url: _p.url(e, t), method: `post` });
((_p.definition = { methods: [`post`], url: `/admin/rbac/{feature}/users` }),
    (_p.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { feature: e }),
            Array.isArray(e) && (e = { feature: e[0] }),
            (e = a(e)));
        let n = { feature: e.feature };
        return (
            _p.definition.url
                .replace(`{feature}`, n.feature.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (_p.post = (e, t) => ({ url: _p.url(e, t), method: `post` })));
var vp = (e, t) => ({ action: _p.url(e, t), method: `post` });
((vp.post = (e, t) => ({ action: _p.url(e, t), method: `post` })),
    (_p.form = vp));
var yp = (e, t) => ({ url: yp.url(e, t), method: `delete` });
((yp.definition = {
    methods: [`delete`],
    url: `/admin/rbac/{feature}/users/{user}`,
}),
    (yp.url = (e, t) => {
        (Array.isArray(e) && (e = { feature: e[0], user: e[1] }), (e = a(e)));
        let n = {
            feature: e.feature,
            user: typeof e.user == `object` ? e.user.id : e.user,
        };
        return (
            yp.definition.url
                .replace(`{feature}`, n.feature.toString())
                .replace(`{user}`, n.user.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (yp.delete = (e, t) => ({ url: yp.url(e, t), method: `delete` })));
var bp = (e, t) => ({
    action: yp.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((bp.delete = (e, t) => ({
    action: yp.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (yp.form = bp));
var xp = (e) => ({ url: xp.url(e), method: `post` });
((xp.definition = { methods: [`post`], url: `/logout` }),
    (xp.url = (e) => xp.definition.url + i(e)),
    (xp.post = (e) => ({ url: xp.url(e), method: `post` })));
var Sp = (e) => ({ action: xp.url(e), method: `post` });
((Sp.post = (e) => ({ action: xp.url(e), method: `post` })), (xp.form = Sp));
var Cp = (e) => ({ url: Cp.url(e), method: `get` });
((Cp.definition = { methods: [`get`, `head`], url: `/calendar` }),
    (Cp.url = (e) => Cp.definition.url + i(e)),
    (Cp.get = (e) => ({ url: Cp.url(e), method: `get` })),
    (Cp.head = (e) => ({ url: Cp.url(e), method: `head` })));
var wp = (e) => ({ action: Cp.url(e), method: `get` });
((wp.get = (e) => ({ action: Cp.url(e), method: `get` })),
    (wp.head = (e) => ({
        action: Cp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Cp.form = wp));
var Tp = (e) => ({ url: Tp.url(e), method: `post` });
((Tp.definition = { methods: [`post`], url: `/calendar` }),
    (Tp.url = (e) => Tp.definition.url + i(e)),
    (Tp.post = (e) => ({ url: Tp.url(e), method: `post` })));
var Ep = (e) => ({ action: Tp.url(e), method: `post` });
((Ep.post = (e) => ({ action: Tp.url(e), method: `post` })), (Tp.form = Ep));
var Dp = (e, t) => ({ url: Dp.url(e, t), method: `delete` });
((Dp.definition = { methods: [`delete`], url: `/calendar/{calendarNote}` }),
    (Dp.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) &&
            (e = { calendarNote: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { calendarNote: e.id }),
            Array.isArray(e) && (e = { calendarNote: e[0] }),
            (e = a(e)));
        let n = {
            calendarNote:
                typeof e.calendarNote == `object`
                    ? e.calendarNote.id
                    : e.calendarNote,
        };
        return (
            Dp.definition.url
                .replace(`{calendarNote}`, n.calendarNote.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (Dp.delete = (e, t) => ({ url: Dp.url(e, t), method: `delete` })));
var Op = (e, t) => ({
    action: Dp.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Op.delete = (e, t) => ({
    action: Dp.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (Dp.form = Op));
var kp = (e) => ({ url: kp.url(e), method: `get` });
((kp.definition = { methods: [`get`, `head`], url: `/admin/users` }),
    (kp.url = (e) => kp.definition.url + i(e)),
    (kp.get = (e) => ({ url: kp.url(e), method: `get` })),
    (kp.head = (e) => ({ url: kp.url(e), method: `head` })));
var Ap = (e) => ({ action: kp.url(e), method: `get` });
((Ap.get = (e) => ({ action: kp.url(e), method: `get` })),
    (Ap.head = (e) => ({
        action: kp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (kp.form = Ap));
var jp = (e) => ({ url: jp.url(e), method: `post` });
((jp.definition = { methods: [`post`], url: `/admin/users` }),
    (jp.url = (e) => jp.definition.url + i(e)),
    (jp.post = (e) => ({ url: jp.url(e), method: `post` })));
var Mp = (e) => ({ action: jp.url(e), method: `post` });
((Mp.post = (e) => ({ action: jp.url(e), method: `post` })), (jp.form = Mp));
var Np = (e, t) => ({ url: Np.url(e, t), method: `delete` });
((Np.definition = { methods: [`delete`], url: `/admin/users/{user}` }),
    (Np.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { user: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { user: e.id }),
            Array.isArray(e) && (e = { user: e[0] }),
            (e = a(e)));
        let n = { user: typeof e.user == `object` ? e.user.id : e.user };
        return (
            Np.definition.url
                .replace(`{user}`, n.user.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (Np.delete = (e, t) => ({ url: Np.url(e, t), method: `delete` })));
var Pp = (e, t) => ({
    action: Np.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Pp.delete = (e, t) => ({
    action: Np.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (Np.form = Pp));
var Fp = (e) => ({ url: Fp.url(e), method: `get` });
((Fp.definition = { methods: [`get`, `head`], url: `/profile` }),
    (Fp.url = (e) => Fp.definition.url + i(e)),
    (Fp.get = (e) => ({ url: Fp.url(e), method: `get` })),
    (Fp.head = (e) => ({ url: Fp.url(e), method: `head` })));
var Ip = (e) => ({ action: Fp.url(e), method: `get` });
((Ip.get = (e) => ({ action: Fp.url(e), method: `get` })),
    (Ip.head = (e) => ({
        action: Fp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Fp.form = Ip));
var Lp = (e) => ({ url: Lp.url(e), method: `patch` });
((Lp.definition = { methods: [`patch`], url: `/profile` }),
    (Lp.url = (e) => Lp.definition.url + i(e)),
    (Lp.patch = (e) => ({ url: Lp.url(e), method: `patch` })));
var Rp = (e) => ({
    action: Lp.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Rp.patch = (e) => ({
    action: Lp.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PATCH`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (Lp.form = Rp));
var zp = (e) => ({ url: zp.url(e), method: `get` });
((zp.definition = { methods: [`get`, `head`], url: `/savings` }),
    (zp.url = (e) => zp.definition.url + i(e)),
    (zp.get = (e) => ({ url: zp.url(e), method: `get` })),
    (zp.head = (e) => ({ url: zp.url(e), method: `head` })));
var Bp = (e) => ({ action: zp.url(e), method: `get` });
((Bp.get = (e) => ({ action: zp.url(e), method: `get` })),
    (Bp.head = (e) => ({
        action: zp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (zp.form = Bp));
var Vp = (e) => ({ url: Vp.url(e), method: `post` });
((Vp.definition = { methods: [`post`], url: `/savings` }),
    (Vp.url = (e) => Vp.definition.url + i(e)),
    (Vp.post = (e) => ({ url: Vp.url(e), method: `post` })));
var Hp = (e) => ({ action: Vp.url(e), method: `post` });
((Hp.post = (e) => ({ action: Vp.url(e), method: `post` })), (Vp.form = Hp));
var Up = (e, t) => ({ url: Up.url(e, t), method: `put` });
((Up.definition = { methods: [`put`], url: `/savings/{saving}` }),
    (Up.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { saving: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { saving: e.id }),
            Array.isArray(e) && (e = { saving: e[0] }),
            (e = a(e)));
        let n = {
            saving: typeof e.saving == `object` ? e.saving.id : e.saving,
        };
        return (
            Up.definition.url
                .replace(`{saving}`, n.saving.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (Up.put = (e, t) => ({ url: Up.url(e, t), method: `put` })));
var Wp = (e, t) => ({
    action: Up.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Wp.put = (e, t) => ({
    action: Up.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (Up.form = Wp));
var Gp = (e, t) => ({ url: Gp.url(e, t), method: `delete` });
((Gp.definition = { methods: [`delete`], url: `/savings/{saving}` }),
    (Gp.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) && (e = { saving: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { saving: e.id }),
            Array.isArray(e) && (e = { saving: e[0] }),
            (e = a(e)));
        let n = {
            saving: typeof e.saving == `object` ? e.saving.id : e.saving,
        };
        return (
            Gp.definition.url
                .replace(`{saving}`, n.saving.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (Gp.delete = (e, t) => ({ url: Gp.url(e, t), method: `delete` })));
var Kp = (e, t) => ({
    action: Gp.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Kp.delete = (e, t) => ({
    action: Gp.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (Gp.form = Kp));
var qp = (e) => ({ url: qp.url(e), method: `get` });
((qp.definition = { methods: [`get`, `head`], url: `/transactions` }),
    (qp.url = (e) => qp.definition.url + i(e)),
    (qp.get = (e) => ({ url: qp.url(e), method: `get` })),
    (qp.head = (e) => ({ url: qp.url(e), method: `head` })));
var Jp = (e) => ({ action: qp.url(e), method: `get` });
((Jp.get = (e) => ({ action: qp.url(e), method: `get` })),
    (Jp.head = (e) => ({
        action: qp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (qp.form = Jp));
var Yp = (e) => ({ url: Yp.url(e), method: `get` });
((Yp.definition = { methods: [`get`, `head`], url: `/transactions/daily` }),
    (Yp.url = (e) => Yp.definition.url + i(e)),
    (Yp.get = (e) => ({ url: Yp.url(e), method: `get` })),
    (Yp.head = (e) => ({ url: Yp.url(e), method: `head` })));
var Xp = (e) => ({ action: Yp.url(e), method: `get` });
((Xp.get = (e) => ({ action: Yp.url(e), method: `get` })),
    (Xp.head = (e) => ({
        action: Yp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Yp.form = Xp));
var Zp = (e) => ({ url: Zp.url(e), method: `get` });
((Zp.definition = { methods: [`get`, `head`], url: `/transactions/monthly` }),
    (Zp.url = (e) => Zp.definition.url + i(e)),
    (Zp.get = (e) => ({ url: Zp.url(e), method: `get` })),
    (Zp.head = (e) => ({ url: Zp.url(e), method: `head` })));
var Qp = (e) => ({ action: Zp.url(e), method: `get` });
((Qp.get = (e) => ({ action: Zp.url(e), method: `get` })),
    (Qp.head = (e) => ({
        action: Zp.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    (Zp.form = Qp));
var $p = (e) => ({ url: $p.url(e), method: `get` });
(($p.definition = { methods: [`get`, `head`], url: `/transactions/routine` }),
    ($p.url = (e) => $p.definition.url + i(e)),
    ($p.get = (e) => ({ url: $p.url(e), method: `get` })),
    ($p.head = (e) => ({ url: $p.url(e), method: `head` })));
var em = (e) => ({ action: $p.url(e), method: `get` });
((em.get = (e) => ({ action: $p.url(e), method: `get` })),
    (em.head = (e) => ({
        action: $p.url({
            [e?.mergeQuery ? `mergeQuery` : `query`]: {
                _method: `HEAD`,
                ...(e?.query ?? e?.mergeQuery ?? {}),
            },
        }),
        method: `get`,
    })),
    ($p.form = em));
var tm = (e) => ({ url: tm.url(e), method: `post` });
((tm.definition = { methods: [`post`], url: `/transactions` }),
    (tm.url = (e) => tm.definition.url + i(e)),
    (tm.post = (e) => ({ url: tm.url(e), method: `post` })));
var nm = (e) => ({ action: tm.url(e), method: `post` });
((nm.post = (e) => ({ action: tm.url(e), method: `post` })), (tm.form = nm));
var rm = (e, t) => ({ url: rm.url(e, t), method: `put` });
((rm.definition = { methods: [`put`], url: `/transactions/{transaction}` }),
    (rm.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) &&
            (e = { transaction: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { transaction: e.id }),
            Array.isArray(e) && (e = { transaction: e[0] }),
            (e = a(e)));
        let n = {
            transaction:
                typeof e.transaction == `object`
                    ? e.transaction.id
                    : e.transaction,
        };
        return (
            rm.definition.url
                .replace(`{transaction}`, n.transaction.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (rm.put = (e, t) => ({ url: rm.url(e, t), method: `put` })));
var im = (e, t) => ({
    action: rm.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((im.put = (e, t) => ({
    action: rm.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `PUT`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (rm.form = im));
var am = (e, t) => ({ url: am.url(e, t), method: `delete` });
((am.definition = { methods: [`delete`], url: `/transactions/{transaction}` }),
    (am.url = (e, t) => {
        ((typeof e == `string` || typeof e == `number`) &&
            (e = { transaction: e }),
            typeof e == `object` &&
                !Array.isArray(e) &&
                `id` in e &&
                (e = { transaction: e.id }),
            Array.isArray(e) && (e = { transaction: e[0] }),
            (e = a(e)));
        let n = {
            transaction:
                typeof e.transaction == `object`
                    ? e.transaction.id
                    : e.transaction,
        };
        return (
            am.definition.url
                .replace(`{transaction}`, n.transaction.toString())
                .replace(/\/+$/, ``) + i(t)
        );
    }),
    (am.delete = (e, t) => ({ url: am.url(e, t), method: `delete` })));
var om = (e, t) => ({
    action: am.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((om.delete = (e, t) => ({
    action: am.url(e, {
        [t?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(t?.query ?? t?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (am.form = om));
var sm = (e) => ({ url: sm.url(e), method: `post` });
((sm.definition = { methods: [`post`], url: `/ai-chat/actions` }),
    (sm.url = (e) => sm.definition.url + i(e)),
    (sm.post = (e) => ({ url: sm.url(e), method: `post` })));
var cm = (e) => ({ action: sm.url(e), method: `post` });
((cm.post = (e) => ({ action: sm.url(e), method: `post` })),
    (sm.form = cm),
    Object.assign(sm, sm));
var lm = null;
function um() {
    let e = window;
    return !!(e.SpeechRecognition ?? e.webkitSpeechRecognition);
}
function dm() {
    return typeof window > `u` || !window.matchMedia
        ? !1
        : window.matchMedia(`(pointer: fine)`).matches;
}
function fm() {
    return typeof window < `u` && `speechSynthesis` in window;
}
function pm(e = !1) {
    let t = window,
        n = t.SpeechRecognition ?? t.webkitSpeechRecognition;
    if (!n) return null;
    let r = new n();
    return ((r.lang = `id-ID`), (r.continuous = e), (r.interimResults = !0), r);
}
function mm() {
    if (typeof window > `u`) return null;
    let e = window.AudioContext ?? window.webkitAudioContext;
    return e
        ? ((lm ??= new e()), lm.state === `suspended` && lm.resume(), lm)
        : null;
}
function hm(e = 880, t = 90, n = 0.06) {
    let r = mm();
    if (!r) return;
    let i = r.createOscillator(),
        a = r.createGain(),
        o = r.currentTime;
    ((i.type = `sine`),
        (i.frequency.value = e),
        a.gain.setValueAtTime(0, o),
        a.gain.linearRampToValueAtTime(n, o + 0.012),
        a.gain.exponentialRampToValueAtTime(1e-4, o + t / 1e3),
        i.connect(a),
        a.connect(r.destination),
        i.start(o),
        i.stop(o + t / 1e3 + 0.02));
}
async function gm(e) {
    if (typeof navigator > `u` || !navigator.mediaDevices) return () => {};
    let t;
    try {
        t = await navigator.mediaDevices.getUserMedia({ audio: !0 });
    } catch {
        return () => {};
    }
    let n = mm();
    if (!n) return (t.getTracks().forEach((e) => e.stop()), () => {});
    let r = n.createMediaStreamSource(t),
        i = n.createAnalyser();
    ((i.fftSize = 512), (i.smoothingTimeConstant = 0.7), r.connect(i));
    let a = new Uint8Array(i.fftSize),
        o = 0,
        s = !1;
    function c() {
        if (s) return;
        i.getByteTimeDomainData(a);
        let t = 0;
        for (let e of a) {
            let n = (e - 128) / 128;
            t += n * n;
        }
        let n = Math.sqrt(t / a.length);
        (e(Math.min(1, n * 3.2)), (o = requestAnimationFrame(c)));
    }
    return (
        (o = requestAnimationFrame(c)),
        () => {
            ((s = !0),
                cancelAnimationFrame(o),
                r.disconnect(),
                i.disconnect(),
                t.getTracks().forEach((e) => e.stop()),
                e(0));
        }
    );
}
var _m = 0,
    vm = null;
function ym() {
    vm !== null && (clearInterval(vm), (vm = null));
}
function bm() {
    ((_m += 1), ym(), fm() && window.speechSynthesis.cancel());
}
function xm(e) {
    let t = e.split(/(?<=[.!?])\s+/),
        n = [],
        r = ``;
    for (let e of t)
        (r + ` ` + e).trim().length > 180
            ? (r !== `` && n.push(r.trim()), (r = e))
            : (r = `${r} ${e}`);
    return (r.trim() !== `` && n.push(r.trim()), n);
}
function Sm(e, t = {}) {
    if (!fm()) return;
    let n = e
        .replace(/[*_#`]/g, ``)
        .replace(/\s+/g, ` `)
        .trim();
    if (n === ``) return;
    let r = window.speechSynthesis;
    bm();
    let i = _m,
        a = xm(n),
        o = 0,
        s = !1;
    t.onStart?.();
    function c() {
        s || ((s = !0), ym(), t.onEnd?.());
    }
    function l() {
        if (s || i !== _m) return;
        if (o >= a.length) {
            c();
            return;
        }
        let e = new SpeechSynthesisUtterance(a[o]);
        ((o += 1),
            (e.lang = `id-ID`),
            (e.rate = 1.3),
            (e.pitch = 1),
            (e.volume = 1),
            (e.onend = () => l()),
            (e.onerror = () => {
                i === _m && l();
            }),
            r.speak(e));
    }
    (ym(),
        (vm = setInterval(() => {
            i !== _m || s
                ? ym()
                : r.paused
                  ? r.resume()
                  : !r.speaking && !r.pending && (o >= a.length ? c() : l());
        }, 1e3)),
        l());
}
var Cm = `tabunganku:ai-chat`,
    wm = [
        `Bagaimana kondisi keuanganku bulan ini?`,
        `Bagian mana yang bisa aku hemat?`,
        `Beri saran mengatur gaji bulan ini.`,
        `Apakah pengeluaran rutinku wajar?`,
    ];
function Tm(e) {
    if (!Array.isArray(e) || e.length === 0) return;
    let t = e.filter(
        (e) =>
            typeof e == `object` &&
            !!e &&
            `kind` in e &&
            (e.kind === `transaction` ||
                e.kind === `note` ||
                e.kind === `saving` ||
                e.kind === `delete_transaction` ||
                e.kind === `restore_transaction`),
    );
    return t.length > 0 ? t : void 0;
}
function Em() {
    try {
        let e = localStorage.getItem(Cm);
        if (!e) return [];
        let t = JSON.parse(e);
        return Array.isArray(t)
            ? t
                  .filter(
                      (e) =>
                          typeof e == `object` &&
                          !!e &&
                          `role` in e &&
                          `content` in e &&
                          (e.role === `user` || e.role === `assistant`) &&
                          typeof e.content == `string`,
                  )
                  .map((e) => ({
                      role: e.role,
                      content: e.content,
                      actions: Tm(e.actions),
                      saved: e.saved === !0,
                  }))
                  .slice(-30)
            : [];
    } catch {
        return [];
    }
}
function Dm(e) {
    try {
        localStorage.setItem(Cm, JSON.stringify(e.slice(-30)));
    } catch {
        return;
    }
}
function Om(e) {
    let t = new Date(`${e}T00:00:00`);
    return Number.isNaN(t.getTime())
        ? e
        : t.toLocaleDateString(`id-ID`, {
              day: `numeric`,
              month: `long`,
              year: `numeric`,
          });
}
function km(e) {
    if (e.kind === `note`) return `Catatan: ${e.title} · ${Om(e.date)}`;
    if (e.kind === `saving`) {
        let t = new Intl.NumberFormat(`id-ID`).format(e.amount);
        return `Tabungan: ${e.name || `Data`} · Rp ${t}`;
    }
    if (e.kind === `restore_transaction`)
        return `Kembalikan data yang terakhir dihapus`;
    let t = new Intl.NumberFormat(`id-ID`).format(e.amount),
        n = `${e.name || `Data`} · Rp ${t} · ${Om(e.date)}`;
    return e.kind === `delete_transaction`
        ? `Hapus ${e.type === `income` ? `pemasukan` : `pengeluaran`}: ${n}`
        : `${e.type === `income` ? `Pemasukan` : `Pengeluaran`}: ${n}`;
}
function Am(e) {
    return e.kind === `note`
        ? `fa-calendar-days text-amber-500`
        : e.kind === `saving`
          ? `fa-piggy-bank text-brand-600`
          : e.kind === `delete_transaction`
            ? `fa-trash-can text-red-500`
            : e.kind === `restore_transaction`
              ? `fa-rotate-left text-brand-600`
              : `fa-receipt text-brand-600`;
}
function jm() {
    let [e, t] = (0, v.useState)(!1),
        [n, r] = (0, v.useState)(Em),
        [i, a] = (0, v.useState)(``),
        [o, s] = (0, v.useState)(!1),
        [c, l] = (0, v.useState)(null),
        [u, d] = (0, v.useState)(null),
        [p, y] = (0, v.useState)(!1),
        [b] = (0, v.useState)(() => um()),
        [x] = (0, v.useState)(() => dm()),
        [S] = (0, v.useState)(() => fm()),
        [C, w] = (0, v.useState)(0),
        [T, E] = (0, v.useState)(null),
        D = (0, v.useRef)(null),
        O = (0, v.useRef)(null),
        k = (0, v.useRef)(null),
        A = (0, v.useRef)(null);
    ((0, v.useEffect)(() => {
        Dm(n);
    }, [n]),
        (0, v.useEffect)(() => {
            let e = O.current;
            if (!e) return;
            let t = Math.round(window.innerHeight * 0.4);
            ((e.style.height = `auto`),
                (e.style.height = `${Math.min(e.scrollHeight, t)}px`));
        }, [i, e]),
        (0, v.useEffect)(() => {
            if (!e) {
                (bm(), E(null), w(0));
                return;
            }
            O.current?.focus();
            function n(e) {
                e.key === `Escape` && t(!1);
            }
            return (
                document.addEventListener(`keydown`, n),
                () => document.removeEventListener(`keydown`, n)
            );
        }, [e]),
        (0, v.useEffect)(() => {
            let e = D.current;
            e && (e.scrollTop = e.scrollHeight);
        }, [n, o, e]),
        (0, v.useEffect)(
            () => () => {
                (k.current?.stop(), A.current?.(), bm());
            },
            [],
        ));
    function j() {
        (A.current?.(), (A.current = null), w(0));
    }
    function ee(e = !0) {
        (k.current?.stop(), (k.current = null), y(!1), j(), e && hm(620, 70));
    }
    function te() {
        if (p || o) return;
        if (!window.isSecureContext) {
            d(`Suara hanya jalan lewat HTTPS. Buka aplikasi dengan https://.`);
            return;
        }
        let e = pm(!0);
        if (!e) {
            d(`Browser ini belum mendukung suara. Pakai Chrome.`);
            return;
        }
        (bm(), E(null), d(null), (k.current = e), hm(920, 90));
        let t = ``;
        ((e.onresult = (e) => {
            let n = ``;
            for (let r = e.resultIndex; r < e.results.length; r += 1) {
                let i = e.results[r];
                i.isFinal ? (t += i[0].transcript) : (n += i[0].transcript);
            }
            a(`${t}${n}`.trimStart());
        }),
            (e.onerror = (e) => {
                ((k.current = null), y(!1), j());
                let t = e?.error ?? ``;
                t !== `aborted` &&
                    t !== `no-speech` &&
                    d(
                        t === `not-allowed` || t === `service-not-allowed`
                            ? `Izin mikrofon ditolak. Beri izin mikrofon untuk situs ini, lalu coba lagi.`
                            : `Suara tidak tertangkap. Coba lagi atau ketik manual.`,
                    );
            }),
            (e.onend = () => {
                (k.current === e && (k.current = null),
                    y(!1),
                    j(),
                    O.current?.focus());
            }));
        try {
            (e.start(),
                y(!0),
                x &&
                    gm(w).then((t) => {
                        k.current === e ? (A.current = t) : t();
                    }));
        } catch {
            ((k.current = null),
                y(!1),
                d(
                    `Mikrofon tidak bisa dipakai. Beri izin mikrofon di browser.`,
                ));
        }
    }
    function ne() {
        p ? ee() : te();
    }
    function M(e, t) {
        T === e
            ? (bm(), E(null))
            : (bm(),
              hm(900, 60),
              Sm(t, {
                  onStart: () => E(e),
                  onEnd: () => E((t) => (t === e ? null : t)),
              }));
    }
    async function N(e) {
        let t = e.trim();
        if (t === `` || o) return;
        (k.current?.stop(), bm(), E(null));
        let i = [...n, { role: `user`, content: t }];
        (r(i), a(``), d(null), s(!0));
        try {
            let e = await h(m.url(), {
                    messages: i.slice(-10).map(({ role: e, content: t }) => ({
                        role: e,
                        content: t,
                    })),
                }),
                t = e.reply?.trim();
            if (!t) throw Error(`Asisten AI tidak mengirim jawaban.`);
            let n = Array.isArray(e.actions) ? e.actions : void 0;
            r([...i, { role: `assistant`, content: t, actions: n }]);
        } catch (e) {
            d(g(e, `Asisten AI sedang tidak bisa dihubungi. Coba lagi.`));
        } finally {
            s(!1);
        }
    }
    async function re(e) {
        let t = n[e];
        if (t?.actions?.length && c === null) {
            (l(e), d(null));
            try {
                let n = await h(sm.url(), { actions: t.actions });
                (r((t) =>
                    t.map((t, r) =>
                        r === e
                            ? {
                                  ...t,
                                  actions: void 0,
                                  saved: !0,
                                  content: `${t.content}\n\n${n.message ?? `Data tersimpan.`}`,
                              }
                            : t,
                    ),
                ),
                    f.reload());
            } catch (e) {
                d(g(e, `Gagal menyimpan. Coba lagi.`));
            } finally {
                l(null);
            }
        }
    }
    function P(e) {
        r((t) =>
            t.map((t, n) =>
                n === e
                    ? {
                          ...t,
                          actions: void 0,
                          saved: !0,
                          content: `${t.content}\n\nBaik, tidak ada yang disimpan.`,
                      }
                    : t,
            ),
        );
    }
    function F(e) {
        (e.preventDefault(), N(i));
    }
    function I() {
        (k.current?.stop(), bm(), E(null), r([]), d(null));
    }
    return (0, _.jsxs)(_.Fragment, {
        children: [
            (0, _.jsx)(`div`, {
                className: `fixed right-4 bottom-4 z-50 sm:right-6 sm:bottom-6 ${e ? `hidden sm:block` : ``}`,
                children: (0, _.jsx)(`button`, {
                    type: `button`,
                    onClick: () => t((e) => !e),
                    title: e ? `Tutup asisten AI` : `Buka asisten AI`,
                    'aria-label': e ? `Tutup asisten AI` : `Buka asisten AI`,
                    'aria-expanded': e,
                    className: `flex h-14 w-14 cursor-pointer items-center justify-center rounded-full bg-brand-600 text-xl text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                    children: (0, _.jsx)(`i`, {
                        className: `fa-solid ${e ? `fa-xmark` : `fa-comment-dots`}`,
                        'aria-hidden': `true`,
                    }),
                }),
            }),
            (0, _.jsxs)(of, {
                children: [
                    e
                        ? (0, _.jsx)(
                              fp.div,
                              {
                                  initial: { opacity: 0 },
                                  animate: { opacity: 1 },
                                  exit: { opacity: 0 },
                                  transition: {
                                      duration: 0.18,
                                      ease: `easeOut`,
                                  },
                                  onClick: () => t(!1),
                                  'aria-hidden': `true`,
                                  className: `fixed inset-0 z-40 bg-navy-900/30 backdrop-blur-sm sm:hidden`,
                              },
                              `backdrop`,
                          )
                        : null,
                    e
                        ? (0, _.jsxs)(fp.section, {
                              initial: { opacity: 0, y: 16, scale: 0.97 },
                              animate: { opacity: 1, y: 0, scale: 1 },
                              exit: { opacity: 0, y: 12, scale: 0.98 },
                              transition: { duration: 0.18, ease: `easeOut` },
                              style: { transformOrigin: `bottom right` },
                              'aria-label': `Asisten AI keuangan`,
                              className: `fixed inset-0 z-50 flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-2xl sm:inset-auto sm:right-6 sm:bottom-24 sm:h-auto sm:max-h-[min(34rem,calc(100vh-7rem))] sm:w-[min(23rem,calc(100vw-2rem))] sm:rounded-2xl sm:border sm:border-brand-100`,
                              children: [
                                  (0, _.jsxs)(`header`, {
                                      className: `flex items-center justify-between gap-2 border-b border-brand-100 bg-white px-4 py-3`,
                                      children: [
                                          (0, _.jsxs)(`div`, {
                                              className: `flex min-w-0 items-center gap-2`,
                                              children: [
                                                  (0, _.jsx)(`span`, {
                                                      className: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-700`,
                                                      children: (0, _.jsx)(
                                                          `i`,
                                                          {
                                                              className: `fa-solid fa-wand-magic-sparkles`,
                                                              'aria-hidden': `true`,
                                                          },
                                                      ),
                                                  }),
                                                  (0, _.jsx)(`div`, {
                                                      className: `min-w-0`,
                                                      children: (0, _.jsx)(
                                                          `p`,
                                                          {
                                                              className: `truncate text-sm font-semibold text-navy-900`,
                                                              children: `Asisten AI`,
                                                          },
                                                      ),
                                                  }),
                                              ],
                                          }),
                                          (0, _.jsxs)(`div`, {
                                              className: `flex shrink-0 items-center gap-1`,
                                              children: [
                                                  (0, _.jsx)(`button`, {
                                                      type: `button`,
                                                      onClick: () => t(!1),
                                                      'aria-label': `Tutup asisten AI`,
                                                      className: `flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 sm:hidden`,
                                                      children: (0, _.jsx)(
                                                          `i`,
                                                          {
                                                              className: `fa-solid fa-xmark`,
                                                              'aria-hidden': `true`,
                                                          },
                                                      ),
                                                  }),
                                                  (0, _.jsx)(`button`, {
                                                      type: `button`,
                                                      onClick: I,
                                                      disabled:
                                                          n.length === 0 && !u,
                                                      title: `Mulai percakapan baru`,
                                                      'aria-label': `Mulai percakapan baru`,
                                                      className: `flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40`,
                                                      children: (0, _.jsx)(
                                                          `i`,
                                                          {
                                                              className: `fa-solid fa-trash-can`,
                                                              'aria-hidden': `true`,
                                                          },
                                                      ),
                                                  }),
                                              ],
                                          }),
                                      ],
                                  }),
                                  (0, _.jsxs)(`div`, {
                                      ref: D,
                                      className: `no-scrollbar flex-1 space-y-3 overflow-y-auto bg-[#f7faff] px-4 py-4`,
                                      'aria-live': `polite`,
                                      children: [
                                          n.length === 0
                                              ? (0, _.jsxs)(`div`, {
                                                    className: `space-y-3`,
                                                    children: [
                                                        (0, _.jsx)(`p`, {
                                                            className: `text-sm text-slate-600`,
                                                            children: `Halo! Tanya apa saja soal keuanganmu. Contoh:`,
                                                        }),
                                                        (0, _.jsx)(`div`, {
                                                            className: `flex flex-col gap-2`,
                                                            children: wm.map(
                                                                (e) =>
                                                                    (0, _.jsx)(
                                                                        `button`,
                                                                        {
                                                                            type: `button`,
                                                                            onClick:
                                                                                () =>
                                                                                    void N(
                                                                                        e,
                                                                                    ),
                                                                            className: `cursor-pointer rounded-xl border border-brand-100 bg-white px-3 py-2 text-left text-sm text-navy-900 transition hover:border-brand-300 hover:bg-brand-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                                                                            children:
                                                                                e,
                                                                        },
                                                                        e,
                                                                    ),
                                                            ),
                                                        }),
                                                        (0, _.jsx)(`p`, {
                                                            className: `text-xs text-slate-500`,
                                                            children: `Kamu juga bisa minta: "catat makan siang 25 ribu hari ini", "hapus transaksi yang salah catat", atau "kembalikan data yang baru dihapus".`,
                                                        }),
                                                    ],
                                                })
                                              : n.map((e, t) => {
                                                    let n = e.role === `user`,
                                                        r =
                                                            e.actions?.length &&
                                                            !e.saved
                                                                ? e.actions
                                                                : null,
                                                        i = r
                                                            ? r.some(
                                                                  (e) =>
                                                                      e.kind ===
                                                                      `delete_transaction`,
                                                              )
                                                                ? `Hapus data ini?`
                                                                : r.some(
                                                                        (e) =>
                                                                            e.kind ===
                                                                            `restore_transaction`,
                                                                    )
                                                                  ? `Kembalikan data ini?`
                                                                  : `Simpan data ini?`
                                                            : ``,
                                                        a = r
                                                            ? r.some(
                                                                  (e) =>
                                                                      e.kind ===
                                                                      `delete_transaction`,
                                                              )
                                                                ? `Hapus`
                                                                : r.some(
                                                                        (e) =>
                                                                            e.kind ===
                                                                            `restore_transaction`,
                                                                    )
                                                                  ? `Kembalikan`
                                                                  : `Simpan`
                                                            : ``;
                                                    return (0, _.jsxs)(
                                                        `div`,
                                                        {
                                                            className: `flex flex-col ${n ? `items-end` : `items-start`}`,
                                                            children: [
                                                                (0, _.jsx)(
                                                                    `div`,
                                                                    {
                                                                        className: `max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm whitespace-pre-wrap ${n ? `rounded-br-sm bg-brand-600 text-white` : `rounded-bl-sm border border-brand-100 bg-white text-navy-900`}`,
                                                                        children:
                                                                            e.content,
                                                                    },
                                                                ),
                                                                S && !n
                                                                    ? (0,
                                                                      _.jsxs)(
                                                                          `div`,
                                                                          {
                                                                              className: `mt-1 flex items-center gap-1`,
                                                                              children:
                                                                                  [
                                                                                      (0,
                                                                                      _.jsx)(
                                                                                          `button`,
                                                                                          {
                                                                                              type: `button`,
                                                                                              onClick:
                                                                                                  () =>
                                                                                                      M(
                                                                                                          t,
                                                                                                          e.content,
                                                                                                      ),
                                                                                              title:
                                                                                                  T ===
                                                                                                  t
                                                                                                      ? `Berhenti membaca`
                                                                                                      : `Bacakan jawaban ini`,
                                                                                              'aria-label':
                                                                                                  T ===
                                                                                                  t
                                                                                                      ? `Berhenti membaca jawaban ini`
                                                                                                      : `Bacakan jawaban ini dengan suara`,
                                                                                              'aria-pressed':
                                                                                                  T ===
                                                                                                  t,
                                                                                              className: `flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg text-xs transition hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${T === t ? `text-brand-700` : `text-slate-400 hover:text-navy-900`}`,
                                                                                              children:
                                                                                                  (0,
                                                                                                  _.jsx)(
                                                                                                      `i`,
                                                                                                      {
                                                                                                          className: `fa-solid ${T === t ? `fa-stop` : `fa-volume-high`}`,
                                                                                                          'aria-hidden': `true`,
                                                                                                      },
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                      T ===
                                                                                      t
                                                                                          ? (0,
                                                                                            _.jsx)(
                                                                                                Mm,
                                                                                                {
                                                                                                    active: !0,
                                                                                                },
                                                                                            )
                                                                                          : null,
                                                                                  ],
                                                                          },
                                                                      )
                                                                    : null,
                                                                r
                                                                    ? (0,
                                                                      _.jsxs)(
                                                                          `div`,
                                                                          {
                                                                              className: `mt-2 w-full max-w-[92%] rounded-xl border border-brand-200 bg-white p-3 shadow-sm`,
                                                                              children:
                                                                                  [
                                                                                      (0,
                                                                                      _.jsx)(
                                                                                          `p`,
                                                                                          {
                                                                                              className: `text-xs font-semibold text-navy-900`,
                                                                                              children:
                                                                                                  i,
                                                                                          },
                                                                                      ),
                                                                                      (0,
                                                                                      _.jsx)(
                                                                                          `ul`,
                                                                                          {
                                                                                              className: `mt-2 space-y-1.5`,
                                                                                              children:
                                                                                                  r.map(
                                                                                                      (
                                                                                                          e,
                                                                                                          t,
                                                                                                      ) =>
                                                                                                          (0,
                                                                                                          _.jsxs)(
                                                                                                              `li`,
                                                                                                              {
                                                                                                                  className: `flex gap-1.5 text-xs text-slate-600`,
                                                                                                                  children:
                                                                                                                      [
                                                                                                                          (0,
                                                                                                                          _.jsx)(
                                                                                                                              `i`,
                                                                                                                              {
                                                                                                                                  className: `fa-solid mt-0.5 ${Am(e)}`,
                                                                                                                                  'aria-hidden': `true`,
                                                                                                                              },
                                                                                                                          ),
                                                                                                                          (0,
                                                                                                                          _.jsx)(
                                                                                                                              `span`,
                                                                                                                              {
                                                                                                                                  children:
                                                                                                                                      km(
                                                                                                                                          e,
                                                                                                                                      ),
                                                                                                                              },
                                                                                                                          ),
                                                                                                                      ],
                                                                                                              },
                                                                                                              t,
                                                                                                          ),
                                                                                                  ),
                                                                                          },
                                                                                      ),
                                                                                      (0,
                                                                                      _.jsxs)(
                                                                                          `div`,
                                                                                          {
                                                                                              className: `mt-3 flex gap-2`,
                                                                                              children:
                                                                                                  [
                                                                                                      (0,
                                                                                                      _.jsx)(
                                                                                                          `button`,
                                                                                                          {
                                                                                                              type: `button`,
                                                                                                              onClick:
                                                                                                                  () =>
                                                                                                                      void re(
                                                                                                                          t,
                                                                                                                      ),
                                                                                                              disabled:
                                                                                                                  c !==
                                                                                                                  null,
                                                                                                              className: `flex-1 cursor-pointer rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50`,
                                                                                                              children:
                                                                                                                  c ===
                                                                                                                  t
                                                                                                                      ? `Memproses...`
                                                                                                                      : a,
                                                                                                          },
                                                                                                      ),
                                                                                                      (0,
                                                                                                      _.jsx)(
                                                                                                          `button`,
                                                                                                          {
                                                                                                              type: `button`,
                                                                                                              onClick:
                                                                                                                  () =>
                                                                                                                      P(
                                                                                                                          t,
                                                                                                                      ),
                                                                                                              disabled:
                                                                                                                  c !==
                                                                                                                  null,
                                                                                                              className: `cursor-pointer rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-50`,
                                                                                                              children: `Batal`,
                                                                                                          },
                                                                                                      ),
                                                                                                  ],
                                                                                          },
                                                                                      ),
                                                                                  ],
                                                                          },
                                                                      )
                                                                    : null,
                                                            ],
                                                        },
                                                        `${e.role}-${t}`,
                                                    );
                                                }),
                                          o
                                              ? (0, _.jsx)(`div`, {
                                                    className: `flex justify-start`,
                                                    children: (0, _.jsxs)(
                                                        `div`,
                                                        {
                                                            className: `flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-brand-100 bg-white px-3.5 py-3 text-slate-400`,
                                                            children: [
                                                                (0, _.jsx)(
                                                                    `span`,
                                                                    {
                                                                        className: `h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.2s]`,
                                                                    },
                                                                ),
                                                                (0, _.jsx)(
                                                                    `span`,
                                                                    {
                                                                        className: `h-1.5 w-1.5 animate-bounce rounded-full bg-current [animation-delay:-0.1s]`,
                                                                    },
                                                                ),
                                                                (0, _.jsx)(
                                                                    `span`,
                                                                    {
                                                                        className: `h-1.5 w-1.5 animate-bounce rounded-full bg-current`,
                                                                    },
                                                                ),
                                                            ],
                                                        },
                                                    ),
                                                })
                                              : null,
                                          u
                                              ? (0, _.jsx)(`p`, {
                                                    className: `rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs text-red-700`,
                                                    children: u,
                                                })
                                              : null,
                                      ],
                                  }),
                                  (0, _.jsxs)(`form`, {
                                      onSubmit: F,
                                      className: `flex items-end gap-2 border-t border-brand-100 bg-white px-3 py-3`,
                                      children: [
                                          p
                                              ? (0, _.jsx)(Mm, {
                                                    active: !0,
                                                    level: C,
                                                })
                                              : null,
                                          b
                                              ? (0, _.jsx)(`button`, {
                                                    type: `button`,
                                                    onClick: ne,
                                                    title: p
                                                        ? `Klik untuk berhenti`
                                                        : `Klik untuk bicara`,
                                                    'aria-label': p
                                                        ? `Berhenti merekam`
                                                        : `Bicara ke asisten`,
                                                    'aria-pressed': p,
                                                    className: `flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${p ? `animate-pulse bg-red-500 text-white` : `border border-slate-200 text-slate-500 hover:bg-slate-50 hover:text-navy-900`}`,
                                                    children: (0, _.jsx)(`i`, {
                                                        className: `fa-solid ${p ? `fa-stop` : `fa-microphone`}`,
                                                        'aria-hidden': `true`,
                                                    }),
                                                })
                                              : null,
                                          (0, _.jsx)(`textarea`, {
                                              ref: O,
                                              value: i,
                                              rows: 1,
                                              onChange: (e) => {
                                                  a(e.target.value);
                                              },
                                              onKeyDown: (e) => {
                                                  e.key === `Enter` &&
                                                      !e.shiftKey &&
                                                      (e.preventDefault(),
                                                      e.currentTarget.form?.requestSubmit());
                                              },
                                              maxLength: 2e3,
                                              placeholder: p
                                                  ? `Silakan bicara...`
                                                  : `Tanya soal keuanganmu...`,
                                              'aria-label': `Pertanyaan untuk asisten AI`,
                                              className: `no-scrollbar max-h-[40vh] min-h-10 min-w-0 flex-1 resize-none overflow-y-auto rounded-xl border border-slate-200 px-3 py-2.5 text-sm leading-5 text-navy-900 transition outline-none placeholder:text-slate-400 focus:border-brand-400 focus:ring-2 focus:ring-brand-100`,
                                          }),
                                          (0, _.jsx)(`button`, {
                                              type: `submit`,
                                              disabled: o || i.trim() === ``,
                                              'aria-label': `Kirim pertanyaan`,
                                              className: `flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-brand-600 text-white transition hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-40`,
                                              children: (0, _.jsx)(`i`, {
                                                  className: `fa-solid fa-paper-plane`,
                                                  'aria-hidden': `true`,
                                              }),
                                          }),
                                      ],
                                  }),
                              ],
                          })
                        : null,
                ],
            }),
        ],
    });
}
function Mm(e) {
    let t = (0, mp.c)(4),
        { active: n, level: r } = e,
        i = n !== void 0 && n,
        a = r === void 0 ? 0 : r,
        o = i && a === 0,
        s;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((s = [0.45, 0.75, 1, 0.65]), (t[0] = s))
        : (s = t[0]);
    let c;
    return (
        t[1] !== o || t[2] !== a
            ? ((c = (0, _.jsx)(`div`, {
                  className: `flex h-4 shrink-0 items-end gap-[3px]`,
                  'aria-hidden': `true`,
                  children: s.map((e, t) =>
                      (0, _.jsx)(
                          fp.span,
                          {
                              className: `w-1 rounded-full bg-brand-600`,
                              animate: o
                                  ? { height: [5, 13, 7, 15, 5] }
                                  : {
                                        height: Math.max(
                                            4,
                                            Math.round(a * 16 * e),
                                        ),
                                    },
                              transition: o
                                  ? {
                                        duration: 1,
                                        repeat: 1 / 0,
                                        delay: t * 0.1,
                                        ease: `easeInOut`,
                                    }
                                  : { duration: 0.08 },
                          },
                          t,
                      ),
                  ),
              })),
              (t[1] = o),
              (t[2] = a),
              (t[3] = c))
            : (c = t[3]),
        c
    );
}
var Nm = `button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])`;
function Pm(t) {
    let n = (0, mp.c)(22),
        {
            open: r,
            title: i,
            description: a,
            confirmLabel: o,
            cancelLabel: s,
            tone: c,
            loading: l,
            onConfirm: u,
            onCancel: d,
        } = t,
        f = o === void 0 ? `Ya, lanjutkan` : o,
        p = s === void 0 ? `Batal` : s,
        m = c === void 0 ? `danger` : c,
        h = l !== void 0 && l,
        g = (0, v.useId)(),
        y = (0, v.useId)(),
        b = (0, v.useRef)(null),
        x = (0, v.useRef)(null),
        S = (0, v.useRef)(d),
        C = (0, v.useRef)(h),
        w = pp(),
        T = m === `danger`,
        E,
        D;
    (n[0] !== h || n[1] !== d
        ? ((E = () => {
              ((S.current = d), (C.current = h));
          }),
          (D = [d, h]),
          (n[0] = h),
          (n[1] = d),
          (n[2] = E),
          (n[3] = D))
        : ((E = n[2]), (D = n[3])),
        (0, v.useEffect)(E, D));
    let O, k;
    (n[4] === r
        ? ((O = n[5]), (k = n[6]))
        : ((O = () => {
              if (!r) return;
              let e = document.activeElement,
                  t = document.body.style.overflow;
              document.body.style.overflow = `hidden`;
              let n = window.requestAnimationFrame(() => {
                      x.current?.focus();
                  }),
                  i = function (e) {
                      if (e.key === `Escape` && !C.current) {
                          (e.preventDefault(), S.current());
                          return;
                      }
                      if (e.key !== `Tab` || !b.current) return;
                      let t = Array.from(b.current.querySelectorAll(Nm));
                      if (t.length === 0) {
                          e.preventDefault();
                          return;
                      }
                      let n = t[0],
                          r = t[t.length - 1];
                      e.shiftKey && document.activeElement === n
                          ? (e.preventDefault(), r.focus())
                          : !e.shiftKey &&
                            document.activeElement === r &&
                            (e.preventDefault(), n.focus());
                  };
              return (
                  document.addEventListener(`keydown`, i),
                  () => {
                      (window.cancelAnimationFrame(n),
                          document.removeEventListener(`keydown`, i),
                          (document.body.style.overflow = t),
                          e?.focus());
                  }
              );
          }),
          (k = [r]),
          (n[4] = r),
          (n[5] = O),
          (n[6] = k)),
        (0, v.useEffect)(O, k));
    let A;
    n[7] !== p ||
    n[8] !== f ||
    n[9] !== a ||
    n[10] !== y ||
    n[11] !== T ||
    n[12] !== h ||
    n[13] !== d ||
    n[14] !== u ||
    n[15] !== r ||
    n[16] !== w ||
    n[17] !== i ||
    n[18] !== g
        ? ((A = r
              ? (0, _.jsxs)(`div`, {
                    className: `fixed inset-0 z-[70] flex items-end justify-center p-4 sm:items-center`,
                    children: [
                        (0, _.jsx)(fp.div, {
                            className: `absolute inset-0 bg-slate-900/50 backdrop-blur-sm`,
                            initial: { opacity: 0 },
                            animate: { opacity: 1 },
                            exit: { opacity: 0 },
                            transition: { duration: 0.18 },
                            onClick: () => {
                                h || d();
                            },
                            'aria-hidden': `true`,
                        }),
                        (0, _.jsxs)(fp.div, {
                            ref: b,
                            role: `alertdialog`,
                            'aria-modal': `true`,
                            'aria-labelledby': g,
                            'aria-describedby': y,
                            tabIndex: -1,
                            className: `relative w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 shadow-xl focus:outline-none`,
                            initial: w
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.94, y: 16 },
                            animate: { opacity: 1, scale: 1, y: 0 },
                            exit: w
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.96, y: 8 },
                            transition: { duration: 0.22, ease: `easeOut` },
                            children: [
                                (0, _.jsx)(`h2`, {
                                    id: g,
                                    className: `text-base font-semibold text-navy-900`,
                                    children: i,
                                }),
                                (0, _.jsx)(`div`, {
                                    id: y,
                                    className: `mt-2 text-sm leading-relaxed text-slate-600`,
                                    children: a,
                                }),
                                (0, _.jsxs)(`div`, {
                                    className: `mt-6 flex justify-end gap-2`,
                                    children: [
                                        (0, _.jsx)(`button`, {
                                            ref: x,
                                            type: `button`,
                                            onClick: d,
                                            disabled: h,
                                            className: `h-10 cursor-pointer rounded-lg border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 transition hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-60`,
                                            children: p,
                                        }),
                                        (0, _.jsxs)(`button`, {
                                            type: `button`,
                                            onClick: u,
                                            disabled: h,
                                            className: e(
                                                `flex h-10 cursor-pointer items-center gap-2 rounded-lg px-4 text-sm font-semibold text-white transition focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-60`,
                                                T
                                                    ? `bg-red-600 hover:bg-red-700 focus-visible:outline-red-600`
                                                    : `bg-brand-600 hover:bg-brand-700 focus-visible:outline-brand-600`,
                                            ),
                                            children: [
                                                h
                                                    ? (0, _.jsx)(`i`, {
                                                          className: `fa-solid fa-spinner fa-spin`,
                                                          'aria-hidden': `true`,
                                                      })
                                                    : null,
                                                f,
                                            ],
                                        }),
                                    ],
                                }),
                            ],
                        }),
                    ],
                })
              : null),
          (n[7] = p),
          (n[8] = f),
          (n[9] = a),
          (n[10] = y),
          (n[11] = T),
          (n[12] = h),
          (n[13] = d),
          (n[14] = u),
          (n[15] = r),
          (n[16] = w),
          (n[17] = i),
          (n[18] = g),
          (n[19] = A))
        : (A = n[19]);
    let j;
    return (
        n[20] === A
            ? (j = n[21])
            : ((j = (0, _.jsx)(of, { children: A })), (n[20] = A), (n[21] = j)),
        j
    );
}
function Fm() {
    let e = new Date(),
        t = e.getTimezoneOffset();
    return new Date(e.getTime() - t * 6e4).toISOString().slice(0, 10);
}
function Im(e) {
    return new Intl.NumberFormat(`id-ID`, {
        style: `currency`,
        currency: `IDR`,
        maximumFractionDigits: 0,
    }).format(e);
}
function Lm(e) {
    return new Intl.DateTimeFormat(`id-ID`, {
        day: `numeric`,
        month: `short`,
        year: `numeric`,
    }).format(new Date(`${e}T00:00:00`));
}
function Rm(e) {
    return e
        ? new Intl.DateTimeFormat(`id-ID`, {
              dateStyle: `medium`,
              timeStyle: `short`,
          }).format(new Date(e))
        : `Belum pernah dipakai`;
}
var zm = (e) => ({ url: zm.url(e), method: `post` });
((zm.definition = { methods: [`post`], url: `/push/subscriptions` }),
    (zm.url = (e) => zm.definition.url + i(e)),
    (zm.post = (e) => ({ url: zm.url(e), method: `post` })));
var Bm = (e) => ({ action: zm.url(e), method: `post` });
((Bm.post = (e) => ({ action: zm.url(e), method: `post` })), (zm.form = Bm));
var Vm = (e) => ({ url: Vm.url(e), method: `delete` });
((Vm.definition = { methods: [`delete`], url: `/push/subscriptions` }),
    (Vm.url = (e) => Vm.definition.url + i(e)),
    (Vm.delete = (e) => ({ url: Vm.url(e), method: `delete` })));
var Hm = (e) => ({
    action: Vm.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
});
((Hm.delete = (e) => ({
    action: Vm.url({
        [e?.mergeQuery ? `mergeQuery` : `query`]: {
            _method: `DELETE`,
            ...(e?.query ?? e?.mergeQuery ?? {}),
        },
    }),
    method: `post`,
})),
    (Vm.form = Hm));
function Um(e) {
    let t = (e + `=`.repeat((4 - (e.length % 4)) % 4))
            .replace(/-/g, `+`)
            .replace(/_/g, `/`),
        n = window.atob(t),
        r = new Uint8Array(n.length);
    for (let e = 0; e < n.length; e += 1) r[e] = n.charCodeAt(e);
    return r;
}
function Wm() {
    return document.querySelector(`meta[name="csrf-token"]`)?.content ?? ``;
}
function Gm() {
    return (
        typeof window < `u` &&
        `serviceWorker` in navigator &&
        `PushManager` in window &&
        `Notification` in window
    );
}
async function Km() {
    if (!Gm()) return `unsupported`;
    if (Notification.permission === `denied`) return `blocked`;
    try {
        let e = await navigator.serviceWorker.getRegistration();
        return e && (await e.pushManager.getSubscription()) ? `on` : `off`;
    } catch {
        return `off`;
    }
}
async function qm(e) {
    if (!Gm()) return `unsupported`;
    let t = await Notification.requestPermission();
    if (t !== `granted`) return t === `denied` ? `blocked` : `off`;
    let n = await navigator.serviceWorker.register(`/sw.js`),
        r = (
            (await n.pushManager.getSubscription()) ??
            (await n.pushManager.subscribe({
                userVisibleOnly: !0,
                applicationServerKey: Um(e),
            }))
        ).toJSON();
    return (
        await fetch(zm.url(), {
            method: `POST`,
            headers: {
                'Content-Type': `application/json`,
                Accept: `application/json`,
                'X-CSRF-TOKEN': Wm(),
            },
            body: JSON.stringify({
                endpoint: r.endpoint,
                keys: r.keys,
                contentEncoding: `aes128gcm`,
            }),
        }),
        `on`
    );
}
async function Jm() {
    if (!Gm()) return;
    let e = await (
        await navigator.serviceWorker.getRegistration()
    )?.pushManager.getSubscription();
    e &&
        (await fetch(Vm.url(), {
            method: `DELETE`,
            headers: {
                'Content-Type': `application/json`,
                Accept: `application/json`,
                'X-CSRF-TOKEN': Wm(),
            },
            body: JSON.stringify({ endpoint: e.endpoint }),
        }),
        await e.unsubscribe());
}
var Ym = `tabunganku:notifications-read-ids`,
    Xm = `tabunganku:notifications-dismissed`,
    Zm = 6048e5;
function Qm(e) {
    try {
        let t = localStorage.getItem(e);
        if (!t) return [];
        let n = JSON.parse(t);
        if (Array.isArray(n)) return n.filter((e) => typeof e == `string`);
        if (!n || typeof n != `object`) return [];
        let r = n,
            i = Number(r.updatedAt ?? 0);
        return !Array.isArray(r.ids) ||
            !Number.isFinite(i) ||
            Date.now() - i > Zm
            ? (localStorage.removeItem(e), [])
            : r.ids.filter((e) => typeof e == `string`);
    } catch {
        return [];
    }
}
function $m(e, t) {
    try {
        let n = { ids: t.slice(-300), updatedAt: Date.now() };
        localStorage.setItem(e, JSON.stringify(n));
    } catch {
        return;
    }
}
function eh() {
    return Qm(Ym);
}
function th(e) {
    $m(Ym, e);
}
function nh() {
    return Qm(Xm);
}
function rh(e) {
    return e === 0
        ? `Catatan kalender hari ini (Hari H)`
        : e !== null && e > 0
          ? `Catatan kalender sudah dekat (H-${e})`
          : `Catatan kalender`;
}
function ih({ notifications: e }) {
    let [t, n] = (0, v.useState)(!1),
        [r, i] = (0, v.useState)(eh),
        [a, o] = (0, v.useState)(nh),
        [s, c] = (0, v.useState)(`off`),
        [u, d] = (0, v.useState)(!1),
        f = (0, v.useRef)(null),
        p = l().props.push?.publicKey ?? null;
    (0, v.useEffect)(() => {
        Km().then(c);
    }, []);
    async function m() {
        if (p && !u) {
            d(!0);
            try {
                if (s === `on`) {
                    (await Jm(), c(`off`));
                    return;
                }
                c(await qm(p));
            } catch {
                c(`off`);
            } finally {
                d(!1);
            }
        }
    }
    (0, v.useEffect)(() => {
        if (!t) return;
        function e(e) {
            f.current && !f.current.contains(e.target) && n(!1);
        }
        function r(e) {
            e.key === `Escape` && n(!1);
        }
        return (
            document.addEventListener(`mousedown`, e),
            document.addEventListener(`keydown`, r),
            () => {
                (document.removeEventListener(`mousedown`, e),
                    document.removeEventListener(`keydown`, r));
            }
        );
    }, [t]);
    let h = e.filter((e) => !a.includes(e.id)),
        g = h.filter((e) => !r.includes(e.id)).length;
    function y(e) {
        if (a.includes(e)) return;
        let t = [...a, e].slice(-200);
        (o(t), $m(Xm, t));
    }
    function b() {
        if (t) {
            n(!1);
            return;
        }
        n(!0);
        let e = [...r, ...h.map((e) => e.id)].filter(
            (e, t, n) => n.indexOf(e) === t,
        );
        (i(e), th(e));
    }
    return (0, _.jsxs)(`div`, {
        ref: f,
        className: `relative`,
        children: [
            (0, _.jsxs)(`button`, {
                type: `button`,
                onClick: b,
                title: `Notifikasi`,
                'aria-label': `Notifikasi, ${g} belum dibaca`,
                'aria-expanded': t,
                className: `icon-button relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600`,
                children: [
                    (0, _.jsx)(`i`, {
                        className: `fa-solid fa-bell`,
                        'aria-hidden': `true`,
                    }),
                    g > 0
                        ? (0, _.jsx)(
                              fp.span,
                              {
                                  initial: { scale: 0.6, opacity: 0 },
                                  animate: { scale: 1, opacity: 1 },
                                  transition: {
                                      duration: 0.2,
                                      ease: `easeOut`,
                                  },
                                  className: `absolute -top-1.5 -right-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-semibold text-white`,
                                  children: g > 9 ? `9+` : g,
                              },
                              g > 9 ? `9+` : g,
                          )
                        : null,
                ],
            }),
            (0, _.jsx)(of, {
                children: t
                    ? (0, _.jsxs)(fp.div, {
                          initial: { opacity: 0, y: -8, scale: 0.96 },
                          animate: { opacity: 1, y: 0, scale: 1 },
                          exit: { opacity: 0, y: -6, scale: 0.97 },
                          transition: { duration: 0.18, ease: `easeOut` },
                          style: { transformOrigin: `top right` },
                          className: `absolute top-12 right-0 z-50 w-80 max-w-[calc(100vw-2rem)] overflow-hidden rounded-2xl border border-brand-100 bg-white shadow-xl`,
                          children: [
                              (0, _.jsxs)(`div`, {
                                  className: `flex items-center justify-between gap-2 border-b border-brand-100 px-4 py-3`,
                                  children: [
                                      (0, _.jsx)(`p`, {
                                          className: `text-sm font-semibold text-navy-900`,
                                          children: `Notifikasi`,
                                      }),
                                      (0, _.jsxs)(`span`, {
                                          className: `text-xs text-slate-500`,
                                          children: [h.length, ` catatan`],
                                      }),
                                  ],
                              }),
                              h.length === 0
                                  ? (0, _.jsxs)(`div`, {
                                        className: `px-4 py-8 text-center`,
                                        children: [
                                            (0, _.jsx)(`i`, {
                                                className: `fa-solid fa-bell-slash text-xl text-slate-400`,
                                                'aria-hidden': `true`,
                                            }),
                                            (0, _.jsx)(`p`, {
                                                className: `mt-2 text-sm text-slate-600`,
                                                children: `Belum ada notifikasi pemasukan, pengeluaran, atau kalender.`,
                                            }),
                                        ],
                                    })
                                  : (0, _.jsx)(`ul`, {
                                        className: `max-h-80 divide-y divide-slate-100 overflow-y-auto`,
                                        children: h.map((e) => {
                                            let t = e.kind === `income`,
                                                n = e.kind === `calendar`,
                                                i = e.days_left,
                                                a = n
                                                    ? i === 0
                                                        ? `Hari H · ${Lm(e.date)}`
                                                        : `H-${i} · ${Lm(e.date)}`
                                                    : `${t ? `+` : `-`} ${Im(e.amount ?? 0)} · ${Lm(e.date)}`;
                                            return (0, _.jsxs)(
                                                `li`,
                                                {
                                                    className: `flex items-start gap-3 px-4 py-3`,
                                                    children: [
                                                        (0, _.jsx)(`span`, {
                                                            className: `mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm ${n ? `bg-brand-50 text-brand-700` : t ? `bg-emerald-50 text-emerald-700` : `bg-red-50 text-red-600`}`,
                                                            children: (0,
                                                            _.jsx)(`i`, {
                                                                className: `fa-solid ${n ? `fa-calendar-day` : t ? `fa-arrow-trend-up` : `fa-arrow-trend-down`}`,
                                                                'aria-hidden': `true`,
                                                            }),
                                                        }),
                                                        (0, _.jsxs)(`div`, {
                                                            className: `min-w-0 flex-1`,
                                                            children: [
                                                                (0, _.jsxs)(
                                                                    `p`,
                                                                    {
                                                                        className: `flex items-center gap-1.5 text-sm font-medium text-navy-900`,
                                                                        children:
                                                                            [
                                                                                (0,
                                                                                _.jsx)(
                                                                                    `span`,
                                                                                    {
                                                                                        className: `truncate`,
                                                                                        children:
                                                                                            n
                                                                                                ? rh(
                                                                                                      i,
                                                                                                  )
                                                                                                : e.is_routine
                                                                                                  ? t
                                                                                                      ? `Pemasukan rutin diterima`
                                                                                                      : `Pengeluaran rutin dicatat`
                                                                                                  : t
                                                                                                    ? `Pemasukan masuk`
                                                                                                    : `Pengeluaran dicatat`,
                                                                                    },
                                                                                ),
                                                                                r.includes(
                                                                                    e.id,
                                                                                )
                                                                                    ? (0,
                                                                                      _.jsx)(
                                                                                          `i`,
                                                                                          {
                                                                                              className: `fa-solid fa-check text-[10px] text-emerald-600`,
                                                                                              title: `Sudah dibaca`,
                                                                                              'aria-label': `Sudah dibaca`,
                                                                                          },
                                                                                      )
                                                                                    : null,
                                                                            ],
                                                                    },
                                                                ),
                                                                (0, _.jsx)(
                                                                    `p`,
                                                                    {
                                                                        className: `truncate text-xs text-slate-500`,
                                                                        children:
                                                                            e.name,
                                                                    },
                                                                ),
                                                                (0, _.jsx)(
                                                                    `p`,
                                                                    {
                                                                        className: `mt-1 text-xs font-semibold ${n ? `text-brand-700` : t ? `text-emerald-700` : `text-red-600`}`,
                                                                        children:
                                                                            a,
                                                                    },
                                                                ),
                                                            ],
                                                        }),
                                                        (0, _.jsx)(`button`, {
                                                            type: `button`,
                                                            onClick: () =>
                                                                y(e.id),
                                                            title: `Hapus notifikasi`,
                                                            'aria-label': `Hapus notifikasi ${e.name}`,
                                                            className: `flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600`,
                                                            children: (0,
                                                            _.jsx)(`i`, {
                                                                className: `fa-solid fa-trash-can`,
                                                                'aria-hidden': `true`,
                                                            }),
                                                        }),
                                                    ],
                                                },
                                                e.id,
                                            );
                                        }),
                                    }),
                              (0, _.jsx)(`div`, {
                                  className: `border-t border-brand-100 px-4 py-3`,
                                  children:
                                      s === `unsupported`
                                          ? (0, _.jsx)(`p`, {
                                                className: `text-xs leading-relaxed text-slate-500`,
                                                children: `Perangkat ini belum mendukung notifikasi browser.`,
                                            })
                                          : s === `blocked`
                                            ? (0, _.jsx)(`p`, {
                                                  className: `text-xs leading-relaxed text-slate-500`,
                                                  children: `Izin notifikasi diblokir. Buka pengaturan situs di browser untuk mengizinkan.`,
                                              })
                                            : (0, _.jsxs)(`button`, {
                                                  type: `button`,
                                                  onClick: () => void m(),
                                                  disabled: u || !p,
                                                  className: `flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50`,
                                                  children: [
                                                      (0, _.jsx)(`i`, {
                                                          className: `fa-solid ${s === `on` ? `fa-bell-slash` : `fa-bell`}`,
                                                          'aria-hidden': `true`,
                                                      }),
                                                      s === `on`
                                                          ? `Matikan notifikasi perangkat`
                                                          : `Aktifkan notifikasi di perangkat ini`,
                                                  ],
                                              }),
                              }),
                          ],
                      })
                    : null,
            }),
        ],
    });
}
var ah = class {
        constructor() {
            this.notificationCreatedEvent = `.Illuminate\\Notifications\\Events\\BroadcastNotificationCreated`;
        }
        listenForWhisper(e, t) {
            return this.listen(`.client-` + e, t);
        }
        notification(e) {
            return this.listen(this.notificationCreatedEvent, e);
        }
        stopListeningForNotification(e) {
            return this.stopListening(this.notificationCreatedEvent, e);
        }
        stopListeningForWhisper(e, t) {
            return this.stopListening(`.client-` + e, t);
        }
    },
    oh = class {
        constructor(e) {
            this.namespace = e;
        }
        format(e) {
            return [`.`, `\\`].includes(e.charAt(0))
                ? e.substring(1)
                : (this.namespace && (e = this.namespace + `.` + e),
                  e.replace(/\./g, `\\`));
        }
        setNamespace(e) {
            this.namespace = e;
        }
    };
function sh(e) {
    try {
        return (Reflect.construct(String, [], e), !0);
    } catch {
        return !1;
    }
}
var ch = class extends ah {
        constructor(e, t, n) {
            (super(),
                (this.listeners = new Map()),
                (this.subscribedCallbacks = []),
                (this.errorCallbacks = []),
                (this.name = e),
                (this.options = t),
                (this.whisperer = n),
                (this.eventFormatter = new oh(this.options.namespace)));
        }
        listen(e, t) {
            let n = this.eventFormatter.format(e);
            return (
                this.listeners.set(n, [...(this.listeners.get(n) ?? []), t]),
                this
            );
        }
        stopListening(e, t) {
            let n = this.eventFormatter.format(e);
            if (!t) this.listeners.delete(n);
            else {
                let e = (this.listeners.get(n) ?? []).filter((e) => e !== t);
                e.length === 0
                    ? this.listeners.delete(n)
                    : this.listeners.set(n, e);
            }
            return this;
        }
        subscribed(e) {
            return (this.subscribedCallbacks.push(e), this);
        }
        error(e) {
            return (this.errorCallbacks.push(e), this);
        }
        whisper(e, t) {
            throw Error(
                `Public Mercure channels do not support whisper(): use a private or presence channel, whose members are granted a whisper topic.`,
            );
        }
        listenForWhisper(e, t) {
            return (
                console.warn(
                    `listenForWhisper("${e}"): public Mercure channels cannot receive whispers, so this listener will never fire.`,
                ),
                super.listenForWhisper(e, t)
            );
        }
        dispatch(e, t) {
            (this.listeners.get(e) ?? []).forEach((e) => e(t));
        }
        notifySubscribed() {
            this.subscribedCallbacks.forEach((e) => e());
        }
        notifyError(e) {
            this.errorCallbacks.forEach((t) => t(e));
        }
    },
    lh = class extends ch {
        whisper(e, t) {
            if (!this.whisperer)
                throw Error(
                    `whisper("${e}"): this channel was constructed without a connector to publish through.`,
                );
            return (this.whisperer.whisper(this.name, e, t), this);
        }
        listenForWhisper(e, t) {
            return (
                this.whisperer?.listenForWhispers(this.name),
                this.listen(`.client-` + e, t)
            );
        }
    },
    uh = class extends lh {},
    dh = class extends lh {
        constructor(...e) {
            (super(...e),
                (this.hereCallbacks = []),
                (this.joiningCallbacks = []),
                (this.leavingCallbacks = []),
                (this.members = new Map()),
                (this.memberCounts = new Map()),
                (this.seeded = !1));
        }
        here(e) {
            return (
                this.hereCallbacks.push(e),
                this.seeded && this.invoke(e, this.uniqueMembers()),
                this
            );
        }
        joining(e) {
            return (this.joiningCallbacks.push(e), this);
        }
        leaving(e) {
            return (this.leavingCallbacks.push(e), this);
        }
        setInitialMembers(e) {
            ((this.members = new Map(e.map(([e, t]) => [e, fh(t)]))),
                (this.memberCounts = new Map()));
            for (let e of this.members.values())
                this.memberCounts.set(
                    e.key,
                    (this.memberCounts.get(e.key) ?? 0) + 1,
                );
            ((this.seeded = !0),
                this.hereCallbacks.forEach((e) =>
                    this.invoke(e, this.uniqueMembers()),
                ));
        }
        applySubscriptionEvent(e, t, n) {
            if (t) {
                if (this.members.has(e)) return;
                let t = fh(n ?? {}),
                    r = (this.memberCounts.get(t.key) ?? 0) + 1;
                (this.members.set(e, t),
                    this.memberCounts.set(t.key, r),
                    r === 1 &&
                        this.joiningCallbacks.forEach((e) =>
                            this.invoke(e, t.info),
                        ));
            } else {
                let t = this.members.get(e);
                if (!t) return;
                let n = (this.memberCounts.get(t.key) ?? 1) - 1;
                (this.members.delete(e),
                    n <= 0
                        ? (this.memberCounts.delete(t.key),
                          this.leavingCallbacks.forEach((e) =>
                              this.invoke(e, t.info),
                          ))
                        : this.memberCounts.set(t.key, n));
            }
        }
        uniqueMembers() {
            let e = new Set(),
                t = [];
            for (let n of this.members.values())
                e.has(n.key) || (e.add(n.key), t.push(n.info));
            return t;
        }
        invoke(e, t) {
            try {
                e(t);
            } catch (e) {
                console.error(`A "${this.name}" presence callback threw:`, e);
            }
        }
    };
function fh(e) {
    if (
        typeof e == `object` &&
        e &&
        `user_id` in e &&
        typeof e.user_id == `string`
    ) {
        let t = e;
        return { key: `user:` + t.user_id, info: t.user_info };
    }
    return { key: `payload:` + (JSON.stringify(e) ?? `undefined`), info: e };
}
var ph = class extends ah {
        constructor(e, t, n) {
            (super(),
                (this.name = t),
                (this.pusher = e),
                (this.options = n),
                (this.eventFormatter = new oh(this.options.namespace)),
                this.subscribe());
        }
        subscribe() {
            this.subscription = this.pusher.subscribe(this.name);
        }
        unsubscribe() {
            this.pusher.unsubscribe(this.name);
        }
        listen(e, t) {
            return (this.on(this.eventFormatter.format(e), t), this);
        }
        listenToAll(e) {
            return (
                this.subscription.bind_global((t, n) => {
                    if (t.startsWith(`pusher:`)) return;
                    let r = String(this.options.namespace ?? ``).replace(
                        /\./g,
                        `\\`,
                    );
                    e(t.startsWith(r) ? t.substring(r.length + 1) : `.` + t, n);
                }),
                this
            );
        }
        stopListening(e, t) {
            return (
                t
                    ? this.subscription.unbind(this.eventFormatter.format(e), t)
                    : this.subscription.unbind(this.eventFormatter.format(e)),
                this
            );
        }
        stopListeningToAll(e) {
            return (
                e
                    ? this.subscription.unbind_global(e)
                    : this.subscription.unbind_global(),
                this
            );
        }
        subscribed(e) {
            return (
                this.on(`pusher:subscription_succeeded`, () => {
                    e();
                }),
                this
            );
        }
        error(e) {
            return (
                this.on(`pusher:subscription_error`, (t) => {
                    e(t);
                }),
                this
            );
        }
        on(e, t) {
            return (this.subscription.bind(e, t), this);
        }
    },
    mh = class extends ph {
        whisper(e, t) {
            return (
                this.pusher.channels.channels[this.name].trigger(
                    `client-${e}`,
                    t,
                ),
                this
            );
        }
    },
    hh = class extends ph {
        whisper(e, t) {
            return (
                this.pusher.channels.channels[this.name].trigger(
                    `client-${e}`,
                    t,
                ),
                this
            );
        }
    },
    gh = class extends mh {
        here(e) {
            return (
                this.on(`pusher:subscription_succeeded`, (t) => {
                    e(Object.keys(t.members).map((e) => t.members[e]));
                }),
                this
            );
        }
        joining(e) {
            return (
                this.on(`pusher:member_added`, (t) => {
                    e(t.info);
                }),
                this
            );
        }
        whisper(e, t) {
            return (
                this.pusher.channels.channels[this.name].trigger(
                    `client-${e}`,
                    t,
                ),
                this
            );
        }
        leaving(e) {
            return (
                this.on(`pusher:member_removed`, (t) => {
                    e(t.info);
                }),
                this
            );
        }
    },
    _h = class extends ah {
        constructor(e, t, n) {
            (super(),
                (this.events = {}),
                (this.listeners = {}),
                (this.name = t),
                (this.socket = e),
                (this.options = n),
                (this.eventFormatter = new oh(this.options.namespace)),
                this.subscribe());
        }
        subscribe() {
            this.socket.emit(`subscribe`, {
                channel: this.name,
                auth: this.options.auth || {},
            });
        }
        unsubscribe() {
            (this.unbind(),
                this.socket.emit(`unsubscribe`, {
                    channel: this.name,
                    auth: this.options.auth || {},
                }));
        }
        listen(e, t) {
            return (this.on(this.eventFormatter.format(e), t), this);
        }
        stopListening(e, t) {
            return (this.unbindEvent(this.eventFormatter.format(e), t), this);
        }
        subscribed(e) {
            return (
                this.on(`connect`, (t) => {
                    e(t);
                }),
                this
            );
        }
        error(e) {
            return this;
        }
        on(e, t) {
            return (
                (this.listeners[e] = this.listeners[e] || []),
                this.events[e] ||
                    ((this.events[e] = (t, n) => {
                        this.name === t &&
                            this.listeners[e] &&
                            this.listeners[e].forEach((e) => e(n));
                    }),
                    this.socket.on(e, this.events[e])),
                this.listeners[e].push(t),
                this
            );
        }
        unbind() {
            Object.keys(this.events).forEach((e) => {
                this.unbindEvent(e);
            });
        }
        unbindEvent(e, t) {
            ((this.listeners[e] = this.listeners[e] || []),
                t &&
                    (this.listeners[e] = this.listeners[e].filter(
                        (e) => e !== t,
                    )),
                (t && this.listeners[e].length !== 0) ||
                    (this.events[e] &&
                        (this.socket.removeListener(e, this.events[e]),
                        delete this.events[e]),
                    delete this.listeners[e]));
        }
    },
    vh = class extends _h {
        whisper(e, t) {
            return (
                this.socket.emit(`client event`, {
                    channel: this.name,
                    event: `client-${e}`,
                    data: t,
                }),
                this
            );
        }
    },
    yh = class extends vh {
        here(e) {
            return (
                this.on(`presence:subscribed`, (t) => {
                    e(t.map((e) => e.user_info));
                }),
                this
            );
        }
        joining(e) {
            return (this.on(`presence:joining`, (t) => e(t.user_info)), this);
        }
        whisper(e, t) {
            return (
                this.socket.emit(`client event`, {
                    channel: this.name,
                    event: `client-${e}`,
                    data: t,
                }),
                this
            );
        }
        leaving(e) {
            return (this.on(`presence:leaving`, (t) => e(t.user_info)), this);
        }
    },
    bh = class extends ah {
        subscribe() {}
        unsubscribe() {}
        listen(e, t) {
            return this;
        }
        listenToAll(e) {
            return this;
        }
        stopListening(e, t) {
            return this;
        }
        subscribed(e) {
            return this;
        }
        error(e) {
            return this;
        }
        on(e, t) {
            return this;
        }
    },
    xh = class extends bh {
        whisper(e, t) {
            return this;
        }
    },
    Sh = class extends bh {
        whisper(e, t) {
            return this;
        }
    },
    Ch = class extends xh {
        here(e) {
            return this;
        }
        joining(e) {
            return this;
        }
        whisper(e, t) {
            return this;
        }
        leaving(e) {
            return this;
        }
    },
    wh = class e {
        static {
            this._defaultOptions = {
                auth: { headers: {} },
                authEndpoint: `/broadcasting/auth`,
                userAuthentication: {
                    endpoint: `/broadcasting/user-auth`,
                    headers: {},
                },
                csrfToken: null,
                bearerToken: null,
                host: null,
                key: null,
                namespace: `App.Events`,
            };
        }
        constructor(e) {
            (this.setOptions(e), this.connect());
        }
        setOptions(t) {
            this.options = {
                ...e._defaultOptions,
                ...t,
                broadcaster: t.broadcaster,
            };
            let n = this.csrfToken();
            (n &&
                ((this.options.auth.headers[`X-CSRF-TOKEN`] = n),
                (this.options.userAuthentication.headers[`X-CSRF-TOKEN`] = n)),
                (n = this.options.bearerToken),
                n &&
                    ((this.options.auth.headers.Authorization = `Bearer ` + n),
                    (this.options.userAuthentication.headers.Authorization =
                        `Bearer ` + n)));
        }
        csrfToken() {
            return typeof window < `u` && window.Laravel?.csrfToken
                ? window.Laravel.csrfToken
                : this.options.csrfToken
                  ? this.options.csrfToken
                  : typeof document < `u` &&
                      typeof document.querySelector == `function`
                    ? (document
                          .querySelector(`meta[name="csrf-token"]`)
                          ?.getAttribute(`content`) ?? null)
                    : null;
        }
    },
    Th = `/.well-known/mercure`,
    Eh = 3e4,
    Dh = 100,
    Oh = `mercure`,
    kh = `private-encrypted-`,
    Ah = `client-`,
    jh = class extends wh {
        constructor(...e) {
            (super(...e),
                (this.channels = Object.create(null)),
                (this.eventSource = null),
                (this.lastEventId = ``),
                (this.whisperEventSources = new Map()),
                (this.whisperLastEventIds = new Map()),
                (this.whisperListening = new Set()),
                (this.clientEventsEnabled = !1),
                (this.topicPrefix = ``),
                (this.whisperQueue = Promise.resolve()),
                (this.id = Vh()),
                (this.status = `disconnected`),
                (this.statusListeners = []),
                (this.refreshing = !1),
                (this.refreshPending = !1),
                (this.authorizedChannels = new Set()),
                (this.subscribedNotified = new Set()),
                (this.seededPresenceChannels = new Set()),
                (this.pendingSubscriptionEvents = new Map()),
                (this.channelJwks = new Map()),
                (this.importedKeys = new Map()),
                (this.dispatchQueue = Promise.resolve()),
                (this.epoch = 0),
                (this.reconnectDelay = 1e3),
                (this.reconnectTimer = null),
                (this.tokenTtl = null),
                (this.lastAuthAt = 0),
                (this.tokenRefreshTimer = null));
        }
        connect() {
            let e = typeof window < `u`;
            if (this.options.host == null && !e)
                throw Error(
                    `Mercure connector: the "host" option (the hub URL) is required outside a browser.`,
                );
            try {
                this.url = new URL(
                    this.options.host ?? Th,
                    e ? window.location.origin : void 0,
                );
            } catch {
                throw Error(
                    `Mercure connector: the "host" option ("${String(this.options.host)}") is not a valid hub URL.`,
                );
            }
        }
        eventSourceClass() {
            let e = this.options.eventSource ?? globalThis.EventSource;
            if (e === void 0)
                throw Error(
                    `Mercure connector: EventSource is not available globally; pass an implementation via the "eventSource" option.`,
                );
            return e;
        }
        subscriptionsPath() {
            return `${this.url.pathname.replace(/\/$/, ``)}/subscriptions`;
        }
        channelTopic(e) {
            return this.topicPrefix === ``
                ? e
                : `${this.topicPrefix}channel/${Bh(e)}`;
        }
        whisperTopic(e) {
            return `${this.topicPrefix}whisper/${Bh(e)}`;
        }
        channelNameFromTopic(e) {
            if (this.topicPrefix === ``) return e;
            let t = `${this.topicPrefix}channel/`;
            if (!e.startsWith(t)) return null;
            try {
                return decodeURIComponent(e.slice(t.length));
            } catch {
                return null;
            }
        }
        listen(e, t, n) {
            return this.channel(e).listen(t, n);
        }
        channel(e) {
            return (
                this.channels[e] ||
                    ((this.channels[e] = new ch(e, this.options, this)),
                    this.refresh()),
                this.channels[e]
            );
        }
        privateChannel(e) {
            let t = `private-` + e;
            return (
                this.channels[t] ||
                    ((this.channels[t] = new lh(t, this.options, this)),
                    this.refresh()),
                this.channels[t]
            );
        }
        encryptedPrivateChannel(e) {
            let t = kh + e;
            return (
                this.channels[t] ||
                    ((this.channels[t] = new uh(t, this.options, this)),
                    this.refresh()),
                this.channels[t]
            );
        }
        presenceChannel(e) {
            let t = `presence-` + e;
            return (
                this.channels[t] ||
                    ((this.channels[t] = new dh(t, this.options, this)),
                    this.refresh()),
                this.channels[t]
            );
        }
        leave(e) {
            [``, `private-`, kh, `presence-`].forEach((t) =>
                this.leaveChannel(t + e),
            );
        }
        leaveChannel(e) {
            this.channels[e] &&
                (delete this.channels[e],
                this.forgetChannelState(e),
                this.refresh());
        }
        socketId() {
            return this.id;
        }
        whisper(e, t, n) {
            let r = this.channels[e];
            r &&
                (this.clientEventsEnabled
                    ? (this.whisperQueue = this.whisperQueue.then(() =>
                          this.publishWhisper(e, Ah + t, n).catch((t) => {
                              this.channels[e]?.notifyError(t);
                          }),
                      ))
                    : r.notifyError(
                          Error(
                              `whisper("${t}"): the server did not grant client events; enable the "client_events" option of the Mercure broadcasting connection.`,
                          ),
                      ));
        }
        listenForWhispers(e) {
            !this.whisperListening.has(e) &&
                this.channels[e] &&
                (this.whisperListening.add(e), this.syncWhisperEventSources());
        }
        async publishWhisper(e, t, n) {
            let r;
            r = e.startsWith(kh)
                ? JSON.stringify({
                      channels: [e],
                      data: await this.encrypt(
                          e,
                          JSON.stringify({
                              event: t,
                              payload: n,
                              socket: this.id,
                          }),
                      ),
                  })
                : JSON.stringify({
                      channels: [e],
                      event: t,
                      payload: n,
                      socket: this.id,
                  });
            let i = () =>
                    fetch(`${this.url.origin}${this.url.pathname}`, {
                        method: `POST`,
                        credentials: `include`,
                        body: new URLSearchParams({
                            topic: this.whisperTopic(e),
                            data: r,
                            private: `on`,
                        }),
                    }),
                a = await i();
            if (a.status === 401 && this.channels[e]) {
                let t = await this.authenticate(Object.keys(this.channels));
                t.ok &&
                    (t.denied.length > 0 &&
                        (this.evict(
                            t.denied,
                            Error(
                                `The broadcasting auth request denied access to [${t.denied.join(`, `)}].`,
                            ),
                        ),
                        this.refresh()),
                    this.channels[e] && (a = await i()));
            }
            if (!a.ok)
                throw Error(
                    `The whisper publish on "${e}" failed with HTTP ${a.status}.`,
                );
        }
        connectionStatus() {
            return this.status;
        }
        onConnectionChange(e) {
            return (
                this.statusListeners.push(e),
                () => {
                    this.statusListeners = this.statusListeners.filter(
                        (t) => t !== e,
                    );
                }
            );
        }
        disconnect() {
            (this.epoch++,
                (this.channels = Object.create(null)),
                this.authorizedChannels.clear(),
                this.subscribedNotified.clear(),
                this.seededPresenceChannels.clear(),
                this.pendingSubscriptionEvents.clear(),
                this.channelJwks.clear(),
                this.importedKeys.clear(),
                (this.lastEventId = ``),
                this.whisperLastEventIds.clear(),
                this.whisperListening.clear(),
                (this.clientEventsEnabled = !1),
                (this.topicPrefix = ``),
                (this.reconnectTimer &&=
                    (clearTimeout(this.reconnectTimer), null)),
                (this.reconnectDelay = 1e3),
                (this.tokenRefreshTimer &&=
                    (clearTimeout(this.tokenRefreshTimer), null)),
                this.eventSource?.close(),
                (this.eventSource = null),
                this.closeWhisperEventSources(),
                this.setStatus(`disconnected`));
        }
        setStatus(e) {
            ((this.status = e), this.statusListeners.forEach((t) => t(e)));
        }
        forgetChannelState(e) {
            (this.authorizedChannels.delete(e),
                this.subscribedNotified.delete(e),
                this.seededPresenceChannels.delete(e),
                this.pendingSubscriptionEvents.delete(e),
                this.channelJwks.delete(e),
                this.importedKeys.delete(e),
                this.whisperEventSources.get(e)?.close(),
                this.whisperEventSources.delete(e),
                this.whisperLastEventIds.delete(e),
                this.whisperListening.delete(e));
        }
        evict(e, t) {
            e.forEach((e) => {
                let n = this.channels[e];
                n &&
                    (delete this.channels[e],
                    this.forgetChannelState(e),
                    n.notifyError(t));
            });
        }
        notifyAllError(e) {
            Object.values(this.channels).forEach((t) => t.notifyError(e));
        }
        guardedChannelNames() {
            return Object.keys(this.channels).filter(
                (e) => e.startsWith(`private-`) || e.startsWith(`presence-`),
            );
        }
        refresh() {
            this.runExclusive(() => this.doRefresh());
        }
        runExclusive(e) {
            this.refreshing
                ? (this.refreshPending = !0)
                : ((this.refreshing = !0),
                  e()
                      .catch((e) => {
                          (this.notifyAllError(e),
                              Object.keys(this.channels).length > 0 &&
                                  (this.setStatus(`reconnecting`),
                                  this.scheduleReconnect()));
                      })
                      .finally(() => {
                          ((this.refreshing = !1),
                              this.refreshPending &&
                                  ((this.refreshPending = !1), this.refresh()));
                      }));
        }
        scheduleTokenRefresh() {
            if (this.tokenTtl === null) return;
            this.tokenRefreshTimer && clearTimeout(this.tokenRefreshTimer);
            let e = this.epoch;
            this.tokenRefreshTimer = setTimeout(
                () => {
                    ((this.tokenRefreshTimer = null),
                        e === this.epoch &&
                            Object.keys(this.channels).length !== 0 &&
                            (this.tokenTtl !== null &&
                            Date.now() - this.lastAuthAt >= this.tokenTtl * 1e3
                                ? this.refresh()
                                : this.runExclusive(async () => {
                                      let t = await this.authenticate(
                                          Object.keys(this.channels),
                                      );
                                      e === this.epoch &&
                                          (t.ok
                                              ? (t.denied.length > 0 &&
                                                    (this.evict(
                                                        t.denied,
                                                        Error(
                                                            `The broadcasting auth request denied access to [${t.denied.join(`, `)}].`,
                                                        ),
                                                    ),
                                                    this.refresh()),
                                                this.scheduleTokenRefresh())
                                              : (this.notifyAllError(t.error),
                                                this.scheduleReconnect()));
                                  })));
                },
                Math.max(this.tokenTtl * 0.8 * 1e3, 5e3),
            );
        }
        scheduleReconnect() {
            if (this.reconnectTimer) return;
            let e = this.epoch;
            ((this.reconnectTimer = setTimeout(() => {
                ((this.reconnectTimer = null),
                    e === this.epoch &&
                        Object.keys(this.channels).length !== 0 &&
                        this.refresh());
            }, this.reconnectDelay)),
                (this.reconnectDelay = Math.min(this.reconnectDelay * 2, Eh)));
        }
        async doRefresh() {
            let e = this.epoch;
            if ((await Promise.resolve(), e !== this.epoch)) return;
            this.refreshPending = !1;
            let t = Object.keys(this.channels);
            if (t.length === 0) {
                (this.eventSource?.close(),
                    (this.eventSource = null),
                    this.closeWhisperEventSources(),
                    this.authorizedChannels.clear(),
                    this.setStatus(`disconnected`));
                return;
            }
            (t.length > Dh &&
                (this.evict(
                    t.slice(Dh),
                    Error(
                        `Mercure broadcasting authorizes at most ${Dh} channels per connection.`,
                    ),
                ),
                (t = t.slice(0, Dh))),
                this.eventSource || this.setStatus(`connecting`));
            let n = await this.authenticate(t);
            if (e !== this.epoch) return;
            if (!n.ok) {
                let e = t.filter(
                    (e) => !this.authorizedChannels.has(e) && this.channels[e],
                );
                if (n.rejected && e.length > 0) {
                    (this.evict(
                        e,
                        Error(
                            `The broadcasting auth request was denied (HTTP ${String(n.status)}) after joining [${e.join(`, `)}].`,
                        ),
                    ),
                        (this.refreshPending = !0));
                    return;
                }
                (this.notifyAllError(n.error),
                    this.setStatus(`reconnecting`),
                    this.scheduleReconnect());
                return;
            }
            if (
                ((this.reconnectTimer &&=
                    (clearTimeout(this.reconnectTimer), null)),
                n.denied.length > 0 &&
                    (this.evict(
                        n.denied,
                        Error(
                            `The broadcasting auth request denied access to [${n.denied.join(`, `)}].`,
                        ),
                    ),
                    (t = t.filter((e) => this.channels[e])),
                    t.length === 0))
            ) {
                (this.eventSource?.close(),
                    (this.eventSource = null),
                    this.closeWhisperEventSources(),
                    this.authorizedChannels.clear(),
                    this.setStatus(`disconnected`));
                return;
            }
            ((this.authorizedChannels = new Set(t)),
                this.scheduleTokenRefresh(),
                t
                    .filter(
                        (e) =>
                            this.channels[e] instanceof dh &&
                            !this.seededPresenceChannels.has(e) &&
                            !this.pendingSubscriptionEvents.has(e),
                    )
                    .forEach((e) => this.pendingSubscriptionEvents.set(e, [])));
            let r = this.buildSubscribeUrl(
                    t.map((e) => this.channelTopic(e)),
                    t
                        .filter((e) => this.channels[e] instanceof dh)
                        .map((e) => this.subscriptionEventsPattern(e)),
                    this.lastEventId,
                ),
                i = this.eventSourceClass();
            this.eventSource?.close();
            let a = new i(r.toString(), { withCredentials: !0 });
            ((this.eventSource = a),
                (a.onopen = () => {
                    this.eventSource === a &&
                        ((this.reconnectDelay = 1e3),
                        this.setStatus(`connected`),
                        t.forEach((e) => {
                            let t = this.channels[e];
                            t &&
                                !this.subscribedNotified.has(e) &&
                                (this.subscribedNotified.add(e),
                                t.notifySubscribed());
                        }),
                        this.seedPresenceChannels(e));
                }),
                (a.onerror = (e) => {
                    this.eventSource === a &&
                        (this.notifyAllError(e),
                        this.setStatus(`reconnecting`),
                        a.readyState === i.CLOSED &&
                            (this.subscribedNotified.clear(),
                            this.seededPresenceChannels.clear(),
                            this.pendingSubscriptionEvents.clear(),
                            this.scheduleReconnect()));
                }),
                (a.onmessage = (e) => {
                    this.eventSource === a && this.handleMessage(e);
                }),
                a.addEventListener(Oh, (e) => {
                    this.eventSource === a && this.handleSubscriptionEvent(e);
                }),
                this.syncWhisperEventSources());
        }
        buildSubscribeUrl(e, t, n) {
            let r = new URL(this.url);
            return (
                (r.search = ``),
                e.forEach((e) => r.searchParams.append(`match`, e)),
                t.forEach((e) => r.searchParams.append(`match_urlpattern`, e)),
                n && r.searchParams.set(`last_event_id`, n),
                r
            );
        }
        closeWhisperEventSources() {
            (this.whisperEventSources.forEach((e) => e.close()),
                this.whisperEventSources.clear());
        }
        syncWhisperEventSources() {
            let e = this.eventSourceClass().CLOSED,
                t = new Set(
                    this.clientEventsEnabled
                        ? this.guardedChannelNames().filter(
                              (e) =>
                                  this.authorizedChannels.has(e) &&
                                  this.whisperListening.has(e),
                          )
                        : [],
                );
            (this.whisperEventSources.forEach((n, r) => {
                (t.has(r) && n.readyState !== e) ||
                    (n.close(), this.whisperEventSources.delete(r));
            }),
                this.clientEventsEnabled
                    ? t.forEach((e) => {
                          this.whisperEventSources.has(e) ||
                              this.openWhisperEventSource(e);
                      })
                    : this.whisperLastEventIds.clear());
        }
        openWhisperEventSource(e) {
            let t = this.eventSourceClass(),
                n = new t(
                    this.buildSubscribeUrl(
                        [this.whisperTopic(e)],
                        [],
                        this.whisperLastEventIds.get(e) ?? ``,
                    ).toString(),
                    { withCredentials: !0 },
                );
            (this.whisperEventSources.set(e, n),
                (n.onmessage = (t) => {
                    this.whisperEventSources.get(e) === n &&
                        (this.whisperLastEventIds.set(e, t.lastEventId),
                        this.handleWhisperMessage(t, e));
                }),
                (n.onerror = () => {
                    this.whisperEventSources.get(e) === n &&
                        n.readyState === t.CLOSED &&
                        this.scheduleReconnect();
                }));
        }
        async seedPresenceChannels(e) {
            await Promise.all(
                [...this.pendingSubscriptionEvents.keys()].map(async (t) => {
                    let n = this.channels[t];
                    if (!(n instanceof dh))
                        this.pendingSubscriptionEvents.delete(t);
                    else
                        try {
                            let r = await this.fetchPresenceSnapshot(t);
                            if (e !== this.epoch) return;
                            (this.seededPresenceChannels.add(t),
                                n.setInitialMembers(r),
                                (
                                    this.pendingSubscriptionEvents.get(t) ?? []
                                ).forEach(([e, t, r]) =>
                                    n.applySubscriptionEvent(e, t, r),
                                ));
                        } catch (e) {
                            n.notifyError(e);
                        } finally {
                            this.pendingSubscriptionEvents.delete(t);
                        }
                }),
            );
        }
        handleMessage(e) {
            this.lastEventId = e.lastEventId;
            let t = Nh(e.data);
            if (!t || !Array.isArray(t.channels)) return;
            let n = t.channels.filter((e) => typeof e == `string`);
            if (typeof t.data == `string`) {
                let e = t.data;
                n.filter(
                    (e) => e.startsWith(kh) && Mh(this.channels, e),
                ).forEach((t) => {
                    this.dispatchQueue = this.dispatchQueue.then(() =>
                        this.dispatchEncrypted(t, e),
                    );
                });
            } else
                (t.socket && t.socket === this.id) ||
                    (typeof t.event == `string` &&
                        n.forEach((e) => {
                            !e.startsWith(kh) &&
                                Mh(this.channels, e) &&
                                this.channels[e].dispatch(t.event, t.payload);
                        }));
        }
        handleWhisperMessage(e, t) {
            let n = Nh(e.data);
            if (
                n &&
                Array.isArray(n.channels) &&
                n.channels.length === 1 &&
                n.channels[0] === t &&
                Mh(this.channels, t)
            ) {
                if (typeof n.data == `string`) {
                    let e = n.data;
                    t.startsWith(kh) &&
                        (this.dispatchQueue = this.dispatchQueue.then(() =>
                            this.dispatchEncrypted(t, e, !0),
                        ));
                } else
                    (n.socket && n.socket === this.id) ||
                        (typeof n.event == `string` &&
                            n.event.startsWith(Ah) &&
                            !t.startsWith(kh) &&
                            this.channels[t].dispatch(n.event, n.payload));
            }
        }
        async dispatchEncrypted(e, t, n = !1) {
            let r = this.channels[e];
            if (r)
                try {
                    let i = Nh(await this.decrypt(e, t));
                    if (!i || typeof i.event != `string`)
                        throw Error(
                            `The decrypted update on "${e}" carries no broadcast envelope.`,
                        );
                    if (
                        (n && !i.event.startsWith(Ah)) ||
                        (i.socket && i.socket === this.id)
                    )
                        return;
                    r.dispatch(i.event, i.payload);
                } catch (e) {
                    r.notifyError(e);
                }
        }
        async decrypt(e, t) {
            let n = t.split(`.`);
            if (n.length !== 5 || n[1] !== ``)
                throw Error(
                    `The update on "${e}" is not a direct-encryption compact JWE.`,
                );
            let [r, , i, a, o] = n,
                s = Nh(Ih.decode(Rh(r)));
            if (s?.alg !== `dir` || s?.enc !== `A256GCM`)
                throw Error(
                    `The update on "${e}" uses an unsupported JWE algorithm.`,
                );
            let c = Rh(a),
                l = Rh(o),
                u = new Uint8Array(c.length + l.length);
            (u.set(c), u.set(l, c.length));
            let d = await crypto.subtle.decrypt(
                {
                    name: `AES-GCM`,
                    iv: Rh(i),
                    additionalData: Fh.encode(r),
                    tagLength: 128,
                },
                await this.channelKey(e),
                u,
            );
            return Ih.decode(d);
        }
        async encrypt(e, t) {
            let n = Lh,
                r = crypto.getRandomValues(new Uint8Array(12)),
                i = new Uint8Array(
                    await crypto.subtle.encrypt(
                        {
                            name: `AES-GCM`,
                            iv: r,
                            additionalData: Fh.encode(n),
                            tagLength: 128,
                        },
                        await this.channelKey(e),
                        Fh.encode(t),
                    ),
                ),
                a = i.slice(0, -16),
                o = i.slice(-16);
            return [n, ``, zh(r), zh(a), zh(o)].join(`.`);
        }
        channelKey(e) {
            let t = this.channelJwks.get(e);
            if (!t || typeof t.k != `string`)
                return Promise.reject(
                    Error(
                        `No decryption key is known for "${e}": the auth endpoint returned none. Is "encryption_key" configured server-side?`,
                    ),
                );
            let n = this.importedKeys.get(e);
            if (n && n.k === t.k) return n.key;
            let r = crypto.subtle.importKey(`jwk`, t, { name: `AES-GCM` }, !1, [
                `encrypt`,
                `decrypt`,
            ]);
            return (this.importedKeys.set(e, { k: t.k, key: r }), r);
        }
        handleSubscriptionEvent(e) {
            this.lastEventId = e.lastEventId;
            let t = Nh(e.data);
            if (
                !t ||
                typeof t.match != `string` ||
                typeof t.subscriber != `string` ||
                typeof t.active != `boolean` ||
                t.match_type !== `exact` ||
                (t.active && t.payload == null)
            )
                return;
            let n = this.channelNameFromTopic(t.match);
            if (n === null) return;
            let r = this.pendingSubscriptionEvents.get(n);
            if (r) {
                r.push([t.subscriber, t.active, t.payload]);
                return;
            }
            if (!Mh(this.channels, n)) return;
            let i = this.channels[n];
            i instanceof dh &&
                i.applySubscriptionEvent(t.subscriber, t.active, t.payload);
        }
        async fetchPresenceSnapshot(e) {
            let t = await fetch(
                `${this.url.origin}${this.subscriptionsPath()}/exact/${Bh(this.channelTopic(e))}`,
                { credentials: `include` },
            );
            if (!t.ok)
                throw Error(
                    `The subscription snapshot request failed with HTTP ${t.status}.`,
                );
            return ((await t.json()).subscriptions ?? [])
                .filter((e) => e.active && e.payload != null)
                .map((e) => [e.subscriber, e.payload]);
        }
        async authenticate(e) {
            let t,
                n = null;
            try {
                let r = await fetch(this.options.authEndpoint, {
                    method: `POST`,
                    credentials: `include`,
                    headers: {
                        'Content-Type': `application/json`,
                        Accept: `application/json`,
                        ...this.options.auth.headers,
                    },
                    body: JSON.stringify({ channel_names: e }),
                });
                if (r.ok)
                    return (
                        (this.lastAuthAt = Date.now()),
                        {
                            ok: !0,
                            rejected: !1,
                            status: r.status,
                            denied: this.readAuthResponse(await Ph(r)),
                        }
                    );
                ((n = r.status),
                    (t = Error(
                        `The broadcasting auth request to "${this.options.authEndpoint}" failed with HTTP ${r.status}.`,
                    )));
            } catch (e) {
                t = Error(
                    `The broadcasting auth request to "${this.options.authEndpoint}" failed: ${e instanceof Error ? e.message : String(e)}.`,
                );
            }
            return {
                ok: !1,
                rejected: n !== null && n < 500,
                status: n,
                denied: [],
                error: t,
            };
        }
        readAuthResponse(e) {
            let t = e ?? {},
                n = Number(t.expires_in);
            ((this.tokenTtl = Number.isFinite(n) && n > 0 ? n : null),
                (this.topicPrefix =
                    typeof t.topic_prefix == `string` ? t.topic_prefix : ``),
                (this.clientEventsEnabled = t.client_events === !0),
                this.channelJwks.clear());
            let r = [];
            return (
                Array.isArray(t.channel_names) &&
                    t.channel_names.forEach((e) => {
                        let t = e ?? {};
                        typeof t.name == `string` &&
                            (t.denied === !0
                                ? r.push(t.name)
                                : t.jwk !== null &&
                                  typeof t.jwk == `object` &&
                                  this.channelJwks.set(t.name, t.jwk));
                    }),
                r
            );
        }
        subscriptionEventsPattern(e) {
            return `${this.subscriptionsPath()}/:match_type/${Bh(this.channelTopic(e))}/:subscriber`;
        }
    };
function Mh(e, t) {
    return Object.prototype.hasOwnProperty.call(e, t);
}
function Nh(e) {
    try {
        return JSON.parse(e);
    } catch {
        return null;
    }
}
async function Ph(e) {
    try {
        return await e.json();
    } catch {
        return null;
    }
}
var Fh = new TextEncoder(),
    Ih = new TextDecoder(),
    Lh = zh(Fh.encode(JSON.stringify({ alg: `dir`, enc: `A256GCM` })));
function Rh(e) {
    let t =
        e.replace(/-/g, `+`).replace(/_/g, `/`) +
        `=`.repeat((4 - (e.length % 4)) % 4);
    return Uint8Array.from(atob(t), (e) => e.charCodeAt(0));
}
function zh(e) {
    return btoa(String.fromCharCode(...e))
        .replace(/\+/g, `-`)
        .replace(/\//g, `_`)
        .replace(/=+$/, ``);
}
function Bh(e) {
    return encodeURIComponent(e).replace(
        /[!'()*]/g,
        (e) => `%` + e.charCodeAt(0).toString(16).toUpperCase(),
    );
}
function Vh() {
    return typeof crypto < `u` && typeof crypto.randomUUID == `function`
        ? crypto.randomUUID()
        : Math.random().toString(36).slice(2) + Date.now().toString(36);
}
var Hh = class extends wh {
        constructor(...e) {
            (super(...e), (this.channels = {}));
        }
        connect() {
            if (this.options.client !== void 0)
                this.pusher = this.options.client;
            else if (this.options.Pusher)
                this.pusher = new this.options.Pusher(
                    this.options.key,
                    this.options,
                );
            else if (typeof window < `u` && window.Pusher !== void 0)
                this.pusher = new window.Pusher(this.options.key, this.options);
            else
                throw Error(
                    `Pusher client not found. Should be globally available or passed via options.client`,
                );
        }
        signin() {
            this.pusher.signin();
        }
        listen(e, t, n) {
            return this.channel(e).listen(t, n);
        }
        channel(e) {
            return (
                this.channels[e] ||
                    (this.channels[e] = new ph(this.pusher, e, this.options)),
                this.channels[e]
            );
        }
        privateChannel(e) {
            return (
                this.channels[`private-` + e] ||
                    (this.channels[`private-` + e] = new mh(
                        this.pusher,
                        `private-` + e,
                        this.options,
                    )),
                this.channels[`private-` + e]
            );
        }
        encryptedPrivateChannel(e) {
            return (
                this.channels[`private-encrypted-` + e] ||
                    (this.channels[`private-encrypted-` + e] = new hh(
                        this.pusher,
                        `private-encrypted-` + e,
                        this.options,
                    )),
                this.channels[`private-encrypted-` + e]
            );
        }
        presenceChannel(e) {
            return (
                this.channels[`presence-` + e] ||
                    (this.channels[`presence-` + e] = new gh(
                        this.pusher,
                        `presence-` + e,
                        this.options,
                    )),
                this.channels[`presence-` + e]
            );
        }
        leave(e) {
            [
                e,
                `private-` + e,
                `private-encrypted-` + e,
                `presence-` + e,
            ].forEach((e) => {
                this.leaveChannel(e);
            });
        }
        leaveChannel(e) {
            this.channels[e] &&
                (this.channels[e].unsubscribe(), delete this.channels[e]);
        }
        socketId() {
            return this.pusher.connection.socket_id;
        }
        connectionStatus() {
            let e = this.pusher.connection.state;
            switch (e) {
                case `connected`:
                case `connecting`:
                    return e;
                case `failed`:
                case `unavailable`:
                    return `failed`;
                default:
                    return `disconnected`;
            }
        }
        onConnectionChange(e) {
            let t = () => {
                    e(this.connectionStatus());
                },
                n = [`state_change`, `connected`, `disconnected`];
            return (
                n.forEach((e) => {
                    this.pusher.connection.bind(e, t);
                }),
                () => {
                    n.forEach((e) => {
                        this.pusher.connection.unbind(e, t);
                    });
                }
            );
        }
        disconnect() {
            this.pusher.disconnect();
        }
    },
    Uh = class extends wh {
        constructor(...e) {
            (super(...e), (this.channels = {}));
        }
        connect() {
            let e = this.getSocketIO();
            ((this.socket = e(this.options.host ?? void 0, this.options)),
                this.socket.io.on(`reconnect`, () => {
                    Object.values(this.channels).forEach((e) => {
                        e.subscribe();
                    });
                }));
        }
        getSocketIO() {
            if (this.options.client !== void 0) return this.options.client;
            if (typeof window < `u` && window.io !== void 0) return window.io;
            throw Error(
                `Socket.io client not found. Should be globally available or passed via options.client`,
            );
        }
        listen(e, t, n) {
            return this.channel(e).listen(t, n);
        }
        channel(e) {
            return (
                this.channels[e] ||
                    (this.channels[e] = new _h(this.socket, e, this.options)),
                this.channels[e]
            );
        }
        privateChannel(e) {
            return (
                this.channels[`private-` + e] ||
                    (this.channels[`private-` + e] = new vh(
                        this.socket,
                        `private-` + e,
                        this.options,
                    )),
                this.channels[`private-` + e]
            );
        }
        presenceChannel(e) {
            return (
                this.channels[`presence-` + e] ||
                    (this.channels[`presence-` + e] = new yh(
                        this.socket,
                        `presence-` + e,
                        this.options,
                    )),
                this.channels[`presence-` + e]
            );
        }
        leave(e) {
            [e, `private-` + e, `presence-` + e].forEach((e) => {
                this.leaveChannel(e);
            });
        }
        leaveChannel(e) {
            this.channels[e] &&
                (this.channels[e].unsubscribe(), delete this.channels[e]);
        }
        socketId() {
            return this.socket.id;
        }
        connectionStatus() {
            return this.socket.connected
                ? `connected`
                : this.socket.io._reconnecting
                  ? `reconnecting`
                  : this.socket.id === void 0
                    ? `connecting`
                    : `disconnected`;
        }
        onConnectionChange(e) {
            let t = () => {
                    e(this.connectionStatus());
                },
                n = [
                    `connect`,
                    `disconnect`,
                    `connect_error`,
                    `reconnect_attempt`,
                    `reconnect`,
                    `reconnect_error`,
                    `reconnect_failed`,
                ];
            return (
                n.forEach((e) => {
                    this.socket.on(e, t);
                }),
                () => {
                    n.forEach((e) => {
                        this.socket.off(e, t);
                    });
                }
            );
        }
        disconnect() {
            this.socket.disconnect();
        }
    },
    Wh = class extends wh {
        constructor(...e) {
            (super(...e), (this.channels = {}));
        }
        connect() {}
        listen(e, t, n) {
            return new bh();
        }
        channel(e) {
            return new bh();
        }
        privateChannel(e) {
            return new xh();
        }
        encryptedPrivateChannel(e) {
            return new Sh();
        }
        presenceChannel(e) {
            return new Ch();
        }
        leave(e) {}
        leaveChannel(e) {}
        socketId() {
            return `fake-socket-id`;
        }
        connectionStatus() {
            return `connected`;
        }
        onConnectionChange(e) {
            return () => {};
        }
        disconnect() {}
    },
    Gh = class {
        constructor(e) {
            ((this.options = e),
                this.connect(),
                this.options.withoutInterceptors ||
                    this.registerInterceptors());
        }
        channel(e) {
            return this.connector.channel(e);
        }
        connect() {
            if (this.options.broadcaster === `reverb`)
                this.connector = new Hh({ ...this.options, cluster: `` });
            else if (this.options.broadcaster === `pusher`)
                this.connector = new Hh(this.options);
            else if (this.options.broadcaster === `ably`)
                this.connector = new Hh({
                    ...this.options,
                    cluster: ``,
                    broadcaster: `pusher`,
                });
            else if (this.options.broadcaster === `socket.io`)
                this.connector = new Uh(this.options);
            else if (this.options.broadcaster === `mercure`)
                this.connector = new jh(this.options);
            else if (this.options.broadcaster === `null`)
                this.connector = new Wh(this.options);
            else if (
                typeof this.options.broadcaster == `function` &&
                sh(this.options.broadcaster)
            )
                this.connector = new this.options.broadcaster(this.options);
            else
                throw Error(
                    `Broadcaster ${typeof this.options.broadcaster} ${String(this.options.broadcaster)} is not supported.`,
                );
        }
        disconnect() {
            this.connector.disconnect();
        }
        join(e) {
            return this.connector.presenceChannel(e);
        }
        leave(e) {
            this.connector.leave(e);
        }
        leaveChannel(e) {
            this.connector.leaveChannel(e);
        }
        leaveAllChannels() {
            for (let e in this.connector.channels) this.leaveChannel(e);
        }
        listen(e, t, n) {
            return this.connector.listen(e, t, n);
        }
        private(e) {
            return this.connector.privateChannel(e);
        }
        encryptedPrivate(e) {
            if (this.connectorSupportsEncryptedPrivateChannels(this.connector))
                return this.connector.encryptedPrivateChannel(e);
            throw Error(
                `Broadcaster ${typeof this.options.broadcaster} ${String(this.options.broadcaster)} does not support encrypted private channels.`,
            );
        }
        connectorSupportsEncryptedPrivateChannels(e) {
            return e instanceof Hh || e instanceof jh || e instanceof Wh;
        }
        socketId() {
            return this.connector.socketId();
        }
        connectionStatus() {
            return this.connector.connectionStatus();
        }
        registerInterceptors() {
            (typeof Vue < `u` &&
                Vue?.http &&
                this.registerVueRequestInterceptor(),
                typeof axios == `function` &&
                    this.registerAxiosRequestInterceptor(),
                typeof jQuery == `function` && this.registerjQueryAjaxSetup(),
                typeof Turbo == `object` &&
                    this.registerTurboRequestInterceptor());
        }
        registerVueRequestInterceptor() {
            Vue.http.interceptors.push((e, t) => {
                (this.socketId() &&
                    e.headers.set(`X-Socket-ID`, this.socketId()),
                    t());
            });
        }
        registerAxiosRequestInterceptor() {
            axios.interceptors.request.use(
                (e) => (
                    this.socketId() &&
                        (e.headers[`X-Socket-Id`] = this.socketId()),
                    e
                ),
            );
        }
        registerjQueryAjaxSetup() {
            jQuery.ajax !== void 0 &&
                jQuery.ajaxPrefilter((e, t, n) => {
                    this.socketId() &&
                        n.setRequestHeader(`X-Socket-Id`, this.socketId());
                });
        }
        registerTurboRequestInterceptor() {
            document.addEventListener(`turbo:before-fetch-request`, (e) => {
                e.detail.fetchOptions.headers[`X-Socket-Id`] = this.socketId();
            });
        }
    },
    Kh = u(
        c((e, t) => {
            (function (n, r) {
                typeof e == `object` && typeof t == `object`
                    ? (t.exports = r())
                    : typeof define == `function` && define.amd
                      ? define([], r)
                      : typeof e == `object`
                        ? (e.Pusher = r())
                        : (n.Pusher = r());
            })(self, () =>
                (() => {
                    var e = {
                            594(e, t) {
                                var n =
                                    (this && this.__extends) ||
                                    (function () {
                                        var e = function (t, n) {
                                            return (
                                                (e =
                                                    Object.setPrototypeOf ||
                                                    ({
                                                        __proto__: [],
                                                    } instanceof Array &&
                                                        function (e, t) {
                                                            e.__proto__ = t;
                                                        }) ||
                                                    function (e, t) {
                                                        for (var n in t)
                                                            t.hasOwnProperty(
                                                                n,
                                                            ) && (e[n] = t[n]);
                                                    }),
                                                e(t, n)
                                            );
                                        };
                                        return function (t, n) {
                                            e(t, n);
                                            function r() {
                                                this.constructor = t;
                                            }
                                            t.prototype =
                                                n === null
                                                    ? Object.create(n)
                                                    : ((r.prototype =
                                                          n.prototype),
                                                      new r());
                                        };
                                    })();
                                Object.defineProperty(t, '__esModule', {
                                    value: !0,
                                });
                                var r = 256,
                                    i = (function () {
                                        function e(e) {
                                            (e === void 0 && (e = `=`),
                                                (this._paddingCharacter = e));
                                        }
                                        return (
                                            (e.prototype.encodedLength =
                                                function (e) {
                                                    return this._paddingCharacter
                                                        ? (((e + 2) / 3) * 4) |
                                                              0
                                                        : ((e * 8 + 5) / 6) | 0;
                                                }),
                                            (e.prototype.encode = function (e) {
                                                for (
                                                    var t = ``, n = 0;
                                                    n < e.length - 2;
                                                    n += 3
                                                ) {
                                                    var r =
                                                        (e[n] << 16) |
                                                        (e[n + 1] << 8) |
                                                        e[n + 2];
                                                    ((t += this._encodeByte(
                                                        (r >>> 18) & 63,
                                                    )),
                                                        (t += this._encodeByte(
                                                            (r >>> 12) & 63,
                                                        )),
                                                        (t += this._encodeByte(
                                                            (r >>> 6) & 63,
                                                        )),
                                                        (t += this._encodeByte(
                                                            (r >>> 0) & 63,
                                                        )));
                                                }
                                                var i = e.length - n;
                                                if (i > 0) {
                                                    var r =
                                                        (e[n] << 16) |
                                                        (i === 2
                                                            ? e[n + 1] << 8
                                                            : 0);
                                                    ((t += this._encodeByte(
                                                        (r >>> 18) & 63,
                                                    )),
                                                        (t += this._encodeByte(
                                                            (r >>> 12) & 63,
                                                        )),
                                                        (t +=
                                                            i === 2
                                                                ? this._encodeByte(
                                                                      (r >>>
                                                                          6) &
                                                                          63,
                                                                  )
                                                                : this._paddingCharacter ||
                                                                  ``),
                                                        (t +=
                                                            this._paddingCharacter ||
                                                            ``));
                                                }
                                                return t;
                                            }),
                                            (e.prototype.maxDecodedLength =
                                                function (e) {
                                                    return this._paddingCharacter
                                                        ? ((e / 4) * 3) | 0
                                                        : ((e * 6 + 7) / 8) | 0;
                                                }),
                                            (e.prototype.decodedLength =
                                                function (e) {
                                                    return this.maxDecodedLength(
                                                        e.length -
                                                            this._getPaddingLength(
                                                                e,
                                                            ),
                                                    );
                                                }),
                                            (e.prototype.decode = function (e) {
                                                if (e.length === 0)
                                                    return new Uint8Array();
                                                for (
                                                    var t =
                                                            this._getPaddingLength(
                                                                e,
                                                            ),
                                                        n = e.length - t,
                                                        i = new Uint8Array(
                                                            this.maxDecodedLength(
                                                                n,
                                                            ),
                                                        ),
                                                        a = 0,
                                                        o = 0,
                                                        s = 0,
                                                        c = 0,
                                                        l = 0,
                                                        u = 0,
                                                        d = 0;
                                                    o < n - 4;
                                                    o += 4
                                                )
                                                    ((c = this._decodeChar(
                                                        e.charCodeAt(o + 0),
                                                    )),
                                                        (l = this._decodeChar(
                                                            e.charCodeAt(o + 1),
                                                        )),
                                                        (u = this._decodeChar(
                                                            e.charCodeAt(o + 2),
                                                        )),
                                                        (d = this._decodeChar(
                                                            e.charCodeAt(o + 3),
                                                        )),
                                                        (i[a++] =
                                                            (c << 2) |
                                                            (l >>> 4)),
                                                        (i[a++] =
                                                            (l << 4) |
                                                            (u >>> 2)),
                                                        (i[a++] = (u << 6) | d),
                                                        (s |= c & r),
                                                        (s |= l & r),
                                                        (s |= u & r),
                                                        (s |= d & r));
                                                if (
                                                    (o < n - 1 &&
                                                        ((c = this._decodeChar(
                                                            e.charCodeAt(o),
                                                        )),
                                                        (l = this._decodeChar(
                                                            e.charCodeAt(o + 1),
                                                        )),
                                                        (i[a++] =
                                                            (c << 2) |
                                                            (l >>> 4)),
                                                        (s |= c & r),
                                                        (s |= l & r)),
                                                    o < n - 2 &&
                                                        ((u = this._decodeChar(
                                                            e.charCodeAt(o + 2),
                                                        )),
                                                        (i[a++] =
                                                            (l << 4) |
                                                            (u >>> 2)),
                                                        (s |= u & r)),
                                                    o < n - 3 &&
                                                        ((d = this._decodeChar(
                                                            e.charCodeAt(o + 3),
                                                        )),
                                                        (i[a++] = (u << 6) | d),
                                                        (s |= d & r)),
                                                    s !== 0)
                                                )
                                                    throw Error(
                                                        `Base64Coder: incorrect characters for decoding`,
                                                    );
                                                return i;
                                            }),
                                            (e.prototype._encodeByte =
                                                function (e) {
                                                    var t = e;
                                                    return (
                                                        (t += 65),
                                                        (t +=
                                                            ((25 - e) >>> 8) &
                                                            6),
                                                        (t +=
                                                            ((51 - e) >>> 8) &
                                                            -75),
                                                        (t +=
                                                            ((61 - e) >>> 8) &
                                                            -15),
                                                        (t +=
                                                            ((62 - e) >>> 8) &
                                                            3),
                                                        String.fromCharCode(t)
                                                    );
                                                }),
                                            (e.prototype._decodeChar =
                                                function (e) {
                                                    var t = r;
                                                    return (
                                                        (t +=
                                                            (((42 - e) &
                                                                (e - 44)) >>>
                                                                8) &
                                                            (-r + e - 43 + 62)),
                                                        (t +=
                                                            (((46 - e) &
                                                                (e - 48)) >>>
                                                                8) &
                                                            (-r + e - 47 + 63)),
                                                        (t +=
                                                            (((47 - e) &
                                                                (e - 58)) >>>
                                                                8) &
                                                            (-r + e - 48 + 52)),
                                                        (t +=
                                                            (((64 - e) &
                                                                (e - 91)) >>>
                                                                8) &
                                                            (-r + e - 65 + 0)),
                                                        (t +=
                                                            (((96 - e) &
                                                                (e - 123)) >>>
                                                                8) &
                                                            (-r + e - 97 + 26)),
                                                        t
                                                    );
                                                }),
                                            (e.prototype._getPaddingLength =
                                                function (e) {
                                                    var t = 0;
                                                    if (
                                                        this._paddingCharacter
                                                    ) {
                                                        for (
                                                            var n =
                                                                e.length - 1;
                                                            n >= 0 &&
                                                            e[n] ===
                                                                this._paddingCharacter;
                                                            n--
                                                        )
                                                            t++;
                                                        if (
                                                            e.length < 4 ||
                                                            t > 2
                                                        )
                                                            throw Error(
                                                                `Base64Coder: incorrect padding`,
                                                            );
                                                    }
                                                    return t;
                                                }),
                                            e
                                        );
                                    })();
                                t.Coder = i;
                                var a = new i();
                                function o(e) {
                                    return a.encode(e);
                                }
                                t.encode = o;
                                function s(e) {
                                    return a.decode(e);
                                }
                                t.decode = s;
                                var c = (function (e) {
                                    n(t, e);
                                    function t() {
                                        return (
                                            (e !== null &&
                                                e.apply(this, arguments)) ||
                                            this
                                        );
                                    }
                                    return (
                                        (t.prototype._encodeByte = function (
                                            e,
                                        ) {
                                            var t = e;
                                            return (
                                                (t += 65),
                                                (t += ((25 - e) >>> 8) & 6),
                                                (t += ((51 - e) >>> 8) & -75),
                                                (t += ((61 - e) >>> 8) & -13),
                                                (t += ((62 - e) >>> 8) & 49),
                                                String.fromCharCode(t)
                                            );
                                        }),
                                        (t.prototype._decodeChar = function (
                                            e,
                                        ) {
                                            var t = r;
                                            return (
                                                (t +=
                                                    (((44 - e) & (e - 46)) >>>
                                                        8) &
                                                    (-r + e - 45 + 62)),
                                                (t +=
                                                    (((94 - e) & (e - 96)) >>>
                                                        8) &
                                                    (-r + e - 95 + 63)),
                                                (t +=
                                                    (((47 - e) & (e - 58)) >>>
                                                        8) &
                                                    (-r + e - 48 + 52)),
                                                (t +=
                                                    (((64 - e) & (e - 91)) >>>
                                                        8) &
                                                    (-r + e - 65 + 0)),
                                                (t +=
                                                    (((96 - e) & (e - 123)) >>>
                                                        8) &
                                                    (-r + e - 97 + 26)),
                                                t
                                            );
                                        }),
                                        t
                                    );
                                })(i);
                                t.URLSafeCoder = c;
                                var l = new c();
                                function u(e) {
                                    return l.encode(e);
                                }
                                t.encodeURLSafe = u;
                                function d(e) {
                                    return l.decode(e);
                                }
                                ((t.decodeURLSafe = d),
                                    (t.encodedLength = function (e) {
                                        return a.encodedLength(e);
                                    }),
                                    (t.maxDecodedLength = function (e) {
                                        return a.maxDecodedLength(e);
                                    }),
                                    (t.decodedLength = function (e) {
                                        return a.decodedLength(e);
                                    }));
                            },
                            978(e, t) {
                                var n = `utf8: invalid source encoding`;
                                function r(e) {
                                    for (var t = [], r = 0; r < e.length; r++) {
                                        var i = e[r];
                                        if (i & 128) {
                                            var a = void 0;
                                            if (i < 224) {
                                                if (r >= e.length)
                                                    throw Error(n);
                                                var o = e[++r];
                                                if ((o & 192) != 128)
                                                    throw Error(n);
                                                ((i =
                                                    ((i & 31) << 6) | (o & 63)),
                                                    (a = 128));
                                            } else if (i < 240) {
                                                if (r >= e.length - 1)
                                                    throw Error(n);
                                                var o = e[++r],
                                                    s = e[++r];
                                                if (
                                                    (o & 192) != 128 ||
                                                    (s & 192) != 128
                                                )
                                                    throw Error(n);
                                                ((i =
                                                    ((i & 15) << 12) |
                                                    ((o & 63) << 6) |
                                                    (s & 63)),
                                                    (a = 2048));
                                            } else if (i < 248) {
                                                if (r >= e.length - 2)
                                                    throw Error(n);
                                                var o = e[++r],
                                                    s = e[++r],
                                                    c = e[++r];
                                                if (
                                                    (o & 192) != 128 ||
                                                    (s & 192) != 128 ||
                                                    (c & 192) != 128
                                                )
                                                    throw Error(n);
                                                ((i =
                                                    ((i & 15) << 18) |
                                                    ((o & 63) << 12) |
                                                    ((s & 63) << 6) |
                                                    (c & 63)),
                                                    (a = 65536));
                                            } else throw Error(n);
                                            if (
                                                i < a ||
                                                (i >= 55296 && i <= 57343)
                                            )
                                                throw Error(n);
                                            if (i >= 65536) {
                                                if (i > 1114111) throw Error(n);
                                                ((i -= 65536),
                                                    t.push(
                                                        String.fromCharCode(
                                                            55296 | (i >> 10),
                                                        ),
                                                    ),
                                                    (i = 56320 | (i & 1023)));
                                            }
                                        }
                                        t.push(String.fromCharCode(i));
                                    }
                                    return t.join(``);
                                }
                                t.D4 = r;
                            },
                            721(e, t, n) {
                                e.exports = n(207).default;
                            },
                            207(e, t, n) {
                                n.d(t, { default: () => un });
                                class r {
                                    constructor(e, t) {
                                        ((this.lastId = 0),
                                            (this.prefix = e),
                                            (this.name = t));
                                    }
                                    create(e) {
                                        this.lastId++;
                                        var t = this.lastId,
                                            n = this.prefix + t,
                                            r = this.name + `[` + t + `]`,
                                            i = !1,
                                            a = function () {
                                                i ||=
                                                    (e.apply(null, arguments),
                                                    !0);
                                            };
                                        return (
                                            (this[t] = a),
                                            {
                                                number: t,
                                                id: n,
                                                name: r,
                                                callback: a,
                                            }
                                        );
                                    }
                                    remove(e) {
                                        delete this[e.number];
                                    }
                                }
                                var i = new r(
                                    `_pusher_script_`,
                                    `Pusher.ScriptReceivers`,
                                );
                                let a = {
                                    VERSION: `8.6.0`,
                                    PROTOCOL: 7,
                                    wsPort: 80,
                                    wssPort: 443,
                                    wsPath: ``,
                                    httpHost: `sockjs.pusher.com`,
                                    httpPort: 80,
                                    httpsPort: 443,
                                    httpPath: `/pusher`,
                                    stats_host: `stats.pusher.com`,
                                    authEndpoint: `/pusher/auth`,
                                    authTransport: `ajax`,
                                    activityTimeout: 12e4,
                                    pongTimeout: 3e4,
                                    unavailableTimeout: 1e4,
                                    userAuthentication: {
                                        endpoint: `/pusher/user-auth`,
                                        transport: `ajax`,
                                    },
                                    channelAuthorization: {
                                        endpoint: `/pusher/auth`,
                                        transport: `ajax`,
                                    },
                                    cdn_http: `http://js.pusher.com`,
                                    cdn_https: `https://js.pusher.com`,
                                    dependency_suffix: ``,
                                };
                                class o {
                                    constructor(e) {
                                        ((this.options = e),
                                            (this.receivers = e.receivers || i),
                                            (this.loading = {}));
                                    }
                                    load(e, t, n) {
                                        var r = this;
                                        if (
                                            r.loading[e] &&
                                            r.loading[e].length > 0
                                        )
                                            r.loading[e].push(n);
                                        else {
                                            r.loading[e] = [n];
                                            var i = J.createScriptRequest(
                                                    r.getPath(e, t),
                                                ),
                                                a = r.receivers.create(
                                                    function (t) {
                                                        if (
                                                            (r.receivers.remove(
                                                                a,
                                                            ),
                                                            r.loading[e])
                                                        ) {
                                                            var n =
                                                                r.loading[e];
                                                            delete r.loading[e];
                                                            for (
                                                                var o =
                                                                        function (
                                                                            e,
                                                                        ) {
                                                                            e ||
                                                                                i.cleanup();
                                                                        },
                                                                    s = 0;
                                                                s < n.length;
                                                                s++
                                                            )
                                                                n[s](t, o);
                                                        }
                                                    },
                                                );
                                            i.send(a);
                                        }
                                    }
                                    getRoot(e) {
                                        var t,
                                            n =
                                                J.getDocument().location
                                                    .protocol;
                                        return (
                                            (t =
                                                (e && e.useTLS) ||
                                                n === `https:`
                                                    ? this.options.cdn_https
                                                    : this.options.cdn_http),
                                            t.replace(/\/*$/, ``) +
                                                `/` +
                                                this.options.version
                                        );
                                    }
                                    getPath(e, t) {
                                        return (
                                            this.getRoot(t) +
                                            `/` +
                                            e +
                                            this.options.suffix +
                                            `.js`
                                        );
                                    }
                                }
                                var s = new r(
                                        `_pusher_dependencies`,
                                        `Pusher.DependenciesReceivers`,
                                    ),
                                    c = new o({
                                        cdn_http: a.cdn_http,
                                        cdn_https: a.cdn_https,
                                        version: a.VERSION,
                                        suffix: a.dependency_suffix,
                                        receivers: s,
                                    });
                                let l = {
                                        baseUrl: `https://pusher.com`,
                                        urls: {
                                            authenticationEndpoint: {
                                                path: `/docs/channels/server_api/authenticating_users`,
                                            },
                                            authorizationEndpoint: {
                                                path: `/docs/channels/server_api/authorizing-users/`,
                                            },
                                            javascriptQuickStart: {
                                                path: `/docs/javascript_quick_start`,
                                            },
                                            triggeringClientEvents: {
                                                path: `/docs/client_api_guide/client_events#trigger-events`,
                                            },
                                            encryptedChannelSupport: {
                                                fullUrl: `https://github.com/pusher/pusher-js/tree/cc491015371a4bde5743d1c87a0fbac0feb53195#encrypted-channel-support`,
                                            },
                                        },
                                    },
                                    u = {
                                        buildLogSuffix: function (e) {
                                            let t = l.urls[e];
                                            if (!t) return ``;
                                            let n;
                                            return (
                                                t.fullUrl
                                                    ? (n = t.fullUrl)
                                                    : t.path &&
                                                      (n = l.baseUrl + t.path),
                                                n ? `See: ${n}` : ``
                                            );
                                        },
                                    };
                                var d;
                                (function (e) {
                                    ((e.UserAuthentication = `user-authentication`),
                                        (e.ChannelAuthorization = `channel-authorization`));
                                })((d ||= {}));
                                class f extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class p extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class m extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class h extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class g extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class _ extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class v extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class y extends Error {
                                    constructor(e) {
                                        (super(e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                class b extends Error {
                                    constructor(e, t) {
                                        (super(t),
                                            (this.status = e),
                                            Object.setPrototypeOf(
                                                this,
                                                new.target.prototype,
                                            ));
                                    }
                                }
                                let x = function (e, t, n, r, i) {
                                    let a = J.createXHR();
                                    for (var o in (a.open(
                                        `POST`,
                                        n.endpoint,
                                        !0,
                                    ),
                                    a.setRequestHeader(
                                        `Content-Type`,
                                        `application/x-www-form-urlencoded`,
                                    ),
                                    n.headers))
                                        a.setRequestHeader(o, n.headers[o]);
                                    if (n.headersProvider != null) {
                                        let e = n.headersProvider();
                                        for (var o in e)
                                            a.setRequestHeader(o, e[o]);
                                    }
                                    return (
                                        (a.onreadystatechange = function () {
                                            if (a.readyState === 4) {
                                                if (a.status === 200) {
                                                    let e,
                                                        t = !1;
                                                    try {
                                                        ((e = JSON.parse(
                                                            a.responseText,
                                                        )),
                                                            (t = !0));
                                                    } catch {
                                                        i(
                                                            new b(
                                                                200,
                                                                `JSON returned from ${r.toString()} endpoint was invalid, yet status code was 200. Data was: ${a.responseText}`,
                                                            ),
                                                            null,
                                                        );
                                                    }
                                                    t && i(null, e);
                                                } else {
                                                    let e = ``;
                                                    switch (r) {
                                                        case d.UserAuthentication:
                                                            e =
                                                                u.buildLogSuffix(
                                                                    `authenticationEndpoint`,
                                                                );
                                                            break;
                                                        case d.ChannelAuthorization:
                                                            e = `Clients must be authorized to join private or presence channels. ${u.buildLogSuffix(`authorizationEndpoint`)}`;
                                                    }
                                                    i(
                                                        new b(
                                                            a.status,
                                                            `Unable to retrieve auth string from ${r.toString()} endpoint - received status: ${a.status} from ${n.endpoint}. ${e}`,
                                                        ),
                                                        null,
                                                    );
                                                }
                                            }
                                        }),
                                        a.send(t),
                                        a
                                    );
                                };
                                function S(e) {
                                    return j(k(e));
                                }
                                for (
                                    var C = String.fromCharCode,
                                        w = `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/`,
                                        T = {},
                                        E = 0,
                                        D = w.length;
                                    E < D;
                                    E++
                                )
                                    T[w.charAt(E)] = E;
                                var O = function (e) {
                                        var t = e.charCodeAt(0);
                                        return t < 128
                                            ? e
                                            : t < 2048
                                              ? C(192 | (t >>> 6)) +
                                                C(128 | (t & 63))
                                              : C(224 | ((t >>> 12) & 15)) +
                                                C(128 | ((t >>> 6) & 63)) +
                                                C(128 | (t & 63));
                                    },
                                    k = function (e) {
                                        return e.replace(/[^\x00-\x7F]/g, O);
                                    },
                                    A = function (e) {
                                        var t = [0, 2, 1][e.length % 3],
                                            n =
                                                (e.charCodeAt(0) << 16) |
                                                ((e.length > 1
                                                    ? e.charCodeAt(1)
                                                    : 0) <<
                                                    8) |
                                                (e.length > 2
                                                    ? e.charCodeAt(2)
                                                    : 0);
                                        return [
                                            w.charAt(n >>> 18),
                                            w.charAt((n >>> 12) & 63),
                                            t >= 2
                                                ? `=`
                                                : w.charAt((n >>> 6) & 63),
                                            t >= 1 ? `=` : w.charAt(n & 63),
                                        ].join(``);
                                    },
                                    j =
                                        (typeof window < `u` && window.btoa) ||
                                        function (e) {
                                            return e.replace(/[\s\S]{1,3}/g, A);
                                        };
                                class ee {
                                    constructor(e, t, n, r) {
                                        ((this.clear = t),
                                            (this.timer = e(() => {
                                                this.timer &&= r(this.timer);
                                            }, n)));
                                    }
                                    isRunning() {
                                        return this.timer !== null;
                                    }
                                    ensureAborted() {
                                        this.timer &&=
                                            (this.clear(this.timer), null);
                                    }
                                }
                                let te = ee;
                                function ne(e) {
                                    window.clearTimeout(e);
                                }
                                function M(e) {
                                    window.clearInterval(e);
                                }
                                class N extends te {
                                    constructor(e, t) {
                                        super(setTimeout, ne, e, function (e) {
                                            return (t(), null);
                                        });
                                    }
                                }
                                class re extends te {
                                    constructor(e, t) {
                                        super(setInterval, M, e, function (e) {
                                            return (t(), e);
                                        });
                                    }
                                }
                                let P = {
                                    now() {
                                        return Date.now
                                            ? Date.now()
                                            : new Date().valueOf();
                                    },
                                    defer(e) {
                                        return new N(0, e);
                                    },
                                    method(e, ...t) {
                                        var n = Array.prototype.slice.call(
                                            arguments,
                                            1,
                                        );
                                        return function (t) {
                                            return t[e].apply(
                                                t,
                                                n.concat(arguments),
                                            );
                                        };
                                    },
                                };
                                function F(e, ...t) {
                                    for (var n = 0; n < t.length; n++) {
                                        var r = t[n];
                                        for (var i in r)
                                            i !== `__proto__` &&
                                                i !== `constructor` &&
                                                i !== `prototype` &&
                                                (e[i] =
                                                    r[i] &&
                                                    r[i].constructor &&
                                                    r[i].constructor === Object
                                                        ? F(e[i] || {}, r[i])
                                                        : r[i]);
                                    }
                                    return e;
                                }
                                function I() {
                                    for (
                                        var e = [`Pusher`], t = 0;
                                        t < arguments.length;
                                        t++
                                    )
                                        typeof arguments[t] == `string`
                                            ? e.push(arguments[t])
                                            : e.push(_e(arguments[t]));
                                    return e.join(` : `);
                                }
                                function L(e, t) {
                                    var n = Array.prototype.indexOf;
                                    if (e === null) return -1;
                                    if (n && e.indexOf === n)
                                        return e.indexOf(t);
                                    for (var r = 0, i = e.length; r < i; r++)
                                        if (e[r] === t) return r;
                                    return -1;
                                }
                                function R(e, t) {
                                    for (var n in e)
                                        Object.prototype.hasOwnProperty.call(
                                            e,
                                            n,
                                        ) && t(e[n], n, e);
                                }
                                function ie(e) {
                                    var t = [];
                                    return (
                                        R(e, function (e, n) {
                                            t.push(n);
                                        }),
                                        t
                                    );
                                }
                                function ae(e) {
                                    var t = [];
                                    return (
                                        R(e, function (e) {
                                            t.push(e);
                                        }),
                                        t
                                    );
                                }
                                function oe(e, t, n) {
                                    for (var r = 0; r < e.length; r++)
                                        t.call(n || window, e[r], r, e);
                                }
                                function se(e, t) {
                                    for (var n = [], r = 0; r < e.length; r++)
                                        n.push(t(e[r], r, e, n));
                                    return n;
                                }
                                function ce(e, t) {
                                    var n = {};
                                    return (
                                        R(e, function (e, r) {
                                            n[r] = t(e);
                                        }),
                                        n
                                    );
                                }
                                function le(e, t) {
                                    t ||= function (e) {
                                        return !!e;
                                    };
                                    for (var n = [], r = 0; r < e.length; r++)
                                        t(e[r], r, e, n) && n.push(e[r]);
                                    return n;
                                }
                                function ue(e, t) {
                                    var n = {};
                                    return (
                                        R(e, function (r, i) {
                                            ((t && t(r, i, e, n)) || r) &&
                                                (n[i] = r);
                                        }),
                                        n
                                    );
                                }
                                function de(e) {
                                    var t = [];
                                    return (
                                        R(e, function (e, n) {
                                            t.push([n, e]);
                                        }),
                                        t
                                    );
                                }
                                function fe(e, t) {
                                    for (var n = 0; n < e.length; n++)
                                        if (t(e[n], n, e)) return !0;
                                    return !1;
                                }
                                function pe(e, t) {
                                    for (var n = 0; n < e.length; n++)
                                        if (!t(e[n], n, e)) return !1;
                                    return !0;
                                }
                                function me(e) {
                                    return ce(e, function (e) {
                                        return e === null
                                            ? ``
                                            : (typeof e == `object` &&
                                                  (e = _e(e)),
                                              encodeURIComponent(
                                                  S(e.toString()),
                                              ));
                                    });
                                }
                                function he(e) {
                                    return se(
                                        de(
                                            me(
                                                ue(e, function (e) {
                                                    return e !== void 0;
                                                }),
                                            ),
                                        ),
                                        P.method(`join`, `=`),
                                    ).join(`&`);
                                }
                                function ge(e) {
                                    var t = [],
                                        n = [];
                                    return (function e(r, i) {
                                        var a, o, s;
                                        switch (typeof r) {
                                            case `object`:
                                                if (!r) return null;
                                                for (
                                                    a = 0;
                                                    a < t.length;
                                                    a += 1
                                                )
                                                    if (t[a] === r)
                                                        return { $ref: n[a] };
                                                if (
                                                    (t.push(r),
                                                    n.push(i),
                                                    Object.prototype.toString.apply(
                                                        r,
                                                    ) === `[object Array]`)
                                                )
                                                    for (
                                                        s = [], a = 0;
                                                        a < r.length;
                                                        a += 1
                                                    )
                                                        s[a] = e(
                                                            r[a],
                                                            i + `[` + a + `]`,
                                                        );
                                                else
                                                    for (o in ((s = {}), r))
                                                        Object.prototype.hasOwnProperty.call(
                                                            r,
                                                            o,
                                                        ) &&
                                                            (s[o] = e(
                                                                r[o],
                                                                i +
                                                                    `[` +
                                                                    JSON.stringify(
                                                                        o,
                                                                    ) +
                                                                    `]`,
                                                            ));
                                                return s;
                                            case `number`:
                                            case `string`:
                                            case `boolean`:
                                                return r;
                                        }
                                    })(e, `$`);
                                }
                                function _e(e) {
                                    try {
                                        return JSON.stringify(e);
                                    } catch {
                                        return JSON.stringify(ge(e));
                                    }
                                }
                                class z {
                                    constructor() {
                                        this.globalLog = (e) => {
                                            window.console &&
                                                window.console.log &&
                                                window.console.log(e);
                                        };
                                    }
                                    debug(...e) {
                                        this.log(this.globalLog, e);
                                    }
                                    warn(...e) {
                                        this.log(this.globalLogWarn, e);
                                    }
                                    error(...e) {
                                        this.log(this.globalLogError, e);
                                    }
                                    globalLogWarn(e) {
                                        window.console && window.console.warn
                                            ? window.console.warn(e)
                                            : this.globalLog(e);
                                    }
                                    globalLogError(e) {
                                        window.console && window.console.error
                                            ? window.console.error(e)
                                            : this.globalLogWarn(e);
                                    }
                                    log(e, ...t) {
                                        var n = I.apply(this, arguments);
                                        un.log
                                            ? un.log(n)
                                            : un.logToConsole &&
                                              e.bind(this)(n);
                                    }
                                }
                                let B = new z(),
                                    ve = function (e, t, n, r, i) {
                                        (n.headers !== void 0 ||
                                            n.headersProvider != null) &&
                                            B.warn(
                                                `To send headers with the ${r.toString()} request, you must use AJAX, rather than JSONP.`,
                                            );
                                        var a = e.nextAuthCallbackID.toString();
                                        e.nextAuthCallbackID++;
                                        var o = e.getDocument(),
                                            s = o.createElement(`script`);
                                        e.auth_callbacks[a] = function (e) {
                                            i(null, e);
                                        };
                                        var c =
                                            `Pusher.auth_callbacks['` +
                                            a +
                                            `']`;
                                        s.src =
                                            n.endpoint +
                                            `?callback=` +
                                            encodeURIComponent(c) +
                                            `&` +
                                            t;
                                        var l =
                                            o.getElementsByTagName(`head`)[0] ||
                                            o.documentElement;
                                        l.insertBefore(s, l.firstChild);
                                    };
                                class V {
                                    constructor(e) {
                                        this.src = e;
                                    }
                                    send(e) {
                                        var t = this,
                                            n = `Error loading ` + t.src;
                                        ((t.script =
                                            document.createElement(`script`)),
                                            (t.script.id = e.id),
                                            (t.script.src = t.src),
                                            (t.script.type = `text/javascript`),
                                            (t.script.charset = `UTF-8`),
                                            t.script.addEventListener
                                                ? ((t.script.onerror =
                                                      function () {
                                                          e.callback(n);
                                                      }),
                                                  (t.script.onload =
                                                      function () {
                                                          e.callback(null);
                                                      }))
                                                : (t.script.onreadystatechange =
                                                      function () {
                                                          (t.script
                                                              .readyState ===
                                                              `loaded` ||
                                                              t.script
                                                                  .readyState ===
                                                                  `complete`) &&
                                                              e.callback(null);
                                                      }),
                                            t.script.async === void 0 &&
                                            document.attachEvent &&
                                            /opera/i.test(navigator.userAgent)
                                                ? ((t.errorScript =
                                                      document.createElement(
                                                          `script`,
                                                      )),
                                                  (t.errorScript.id =
                                                      e.id + `_error`),
                                                  (t.errorScript.text =
                                                      e.name +
                                                      `('` +
                                                      n +
                                                      `');`),
                                                  (t.script.async =
                                                      t.errorScript.async =
                                                          !1))
                                                : (t.script.async = !0));
                                        var r =
                                            document.getElementsByTagName(
                                                `head`,
                                            )[0];
                                        (r.insertBefore(t.script, r.firstChild),
                                            t.errorScript &&
                                                r.insertBefore(
                                                    t.errorScript,
                                                    t.script.nextSibling,
                                                ));
                                    }
                                    cleanup() {
                                        (this.script &&
                                            ((this.script.onload =
                                                this.script.onerror =
                                                    null),
                                            (this.script.onreadystatechange =
                                                null)),
                                            this.script &&
                                                this.script.parentNode &&
                                                this.script.parentNode.removeChild(
                                                    this.script,
                                                ),
                                            this.errorScript &&
                                                this.errorScript.parentNode &&
                                                this.errorScript.parentNode.removeChild(
                                                    this.errorScript,
                                                ),
                                            (this.script = null),
                                            (this.errorScript = null));
                                    }
                                }
                                class ye {
                                    constructor(e, t) {
                                        ((this.url = e), (this.data = t));
                                    }
                                    send(e) {
                                        if (!this.request) {
                                            var t = he(this.data),
                                                n =
                                                    this.url +
                                                    `/` +
                                                    e.number +
                                                    `?` +
                                                    t;
                                            ((this.request =
                                                J.createScriptRequest(n)),
                                                this.request.send(e));
                                        }
                                    }
                                    cleanup() {
                                        this.request && this.request.cleanup();
                                    }
                                }
                                let be = {
                                    name: `jsonp`,
                                    getAgent: function (e, t) {
                                        return function (n, r) {
                                            var a =
                                                    `http` +
                                                    (t ? `s` : ``) +
                                                    `://` +
                                                    (e.host || e.options.host) +
                                                    e.options.path,
                                                o = J.createJSONPRequest(a, n),
                                                s = J.ScriptReceivers.create(
                                                    function (t, n) {
                                                        (i.remove(s),
                                                            o.cleanup(),
                                                            n &&
                                                                n.host &&
                                                                (e.host =
                                                                    n.host),
                                                            r && r(t, n));
                                                    },
                                                );
                                            o.send(s);
                                        };
                                    },
                                };
                                function xe(e, t, n) {
                                    var r = e + (t.useTLS ? `s` : ``),
                                        i = t.useTLS ? t.hostTLS : t.hostNonTLS;
                                    return r + `://` + i + n;
                                }
                                function Se(e, t) {
                                    return (
                                        `/app/` +
                                        e +
                                        (`?protocol=` +
                                            a.PROTOCOL +
                                            `&client=js&version=` +
                                            a.VERSION +
                                            (t ? `&` + t : ``))
                                    );
                                }
                                var Ce = {
                                        getInitial: function (e, t) {
                                            return xe(
                                                `ws`,
                                                t,
                                                (t.httpPath || ``) +
                                                    Se(e, `flash=false`),
                                            );
                                        },
                                    },
                                    we = {
                                        getInitial: function (e, t) {
                                            return xe(
                                                `http`,
                                                t,
                                                (t.httpPath || `/pusher`) +
                                                    Se(e),
                                            );
                                        },
                                    },
                                    Te = {
                                        getInitial: function (e, t) {
                                            return xe(
                                                `http`,
                                                t,
                                                t.httpPath || `/pusher`,
                                            );
                                        },
                                        getPath: function (e, t) {
                                            return Se(e);
                                        },
                                    };
                                class Ee {
                                    constructor() {
                                        this._callbacks = {};
                                    }
                                    get(e) {
                                        return this._callbacks[De(e)];
                                    }
                                    add(e, t, n) {
                                        var r = De(e);
                                        ((this._callbacks[r] =
                                            this._callbacks[r] || []),
                                            this._callbacks[r].push({
                                                fn: t,
                                                context: n,
                                            }));
                                    }
                                    remove(e, t, n) {
                                        if (!e && !t && !n)
                                            this._callbacks = {};
                                        else {
                                            var r = e
                                                ? [De(e)]
                                                : ie(this._callbacks);
                                            t || n
                                                ? this.removeCallback(r, t, n)
                                                : this.removeAllCallbacks(r);
                                        }
                                    }
                                    removeCallback(e, t, n) {
                                        oe(
                                            e,
                                            function (e) {
                                                ((this._callbacks[e] = le(
                                                    this._callbacks[e] || [],
                                                    function (e) {
                                                        return (
                                                            (t && t !== e.fn) ||
                                                            (n &&
                                                                n !== e.context)
                                                        );
                                                    },
                                                )),
                                                    this._callbacks[e]
                                                        .length === 0 &&
                                                        delete this._callbacks[
                                                            e
                                                        ]);
                                            },
                                            this,
                                        );
                                    }
                                    removeAllCallbacks(e) {
                                        oe(
                                            e,
                                            function (e) {
                                                delete this._callbacks[e];
                                            },
                                            this,
                                        );
                                    }
                                }
                                function De(e) {
                                    return `_` + e;
                                }
                                class Oe {
                                    constructor(e) {
                                        ((this.callbacks = new Ee()),
                                            (this.global_callbacks = []),
                                            (this.failThrough = e));
                                    }
                                    bind(e, t, n) {
                                        return (
                                            this.callbacks.add(e, t, n), this
                                        );
                                    }
                                    bind_global(e) {
                                        return (
                                            this.global_callbacks.push(e), this
                                        );
                                    }
                                    unbind(e, t, n) {
                                        return (
                                            this.callbacks.remove(e, t, n), this
                                        );
                                    }
                                    unbind_global(e) {
                                        return e
                                            ? ((this.global_callbacks = le(
                                                  this.global_callbacks || [],
                                                  (t) => t !== e,
                                              )),
                                              this)
                                            : ((this.global_callbacks = []),
                                              this);
                                    }
                                    unbind_all() {
                                        return (
                                            this.unbind(),
                                            this.unbind_global(),
                                            this
                                        );
                                    }
                                    emit(e, t, n) {
                                        for (
                                            var r = 0;
                                            r < this.global_callbacks.length;
                                            r++
                                        )
                                            this.global_callbacks[r](e, t);
                                        var i = this.callbacks.get(e),
                                            a = [];
                                        if (
                                            (n ? a.push(t, n) : t && a.push(t),
                                            i && i.length > 0)
                                        )
                                            for (var r = 0; r < i.length; r++)
                                                i[r].fn.apply(
                                                    i[r].context || window,
                                                    a,
                                                );
                                        else
                                            this.failThrough &&
                                                this.failThrough(e, t);
                                        return this;
                                    }
                                }
                                class ke extends Oe {
                                    constructor(e, t, n, r, i) {
                                        (super(),
                                            (this.initialize =
                                                J.transportConnectionInitializer),
                                            (this.hooks = e),
                                            (this.name = t),
                                            (this.priority = n),
                                            (this.key = r),
                                            (this.options = i),
                                            (this.state = `new`),
                                            (this.timeline = i.timeline),
                                            (this.activityTimeout =
                                                i.activityTimeout),
                                            (this.id =
                                                this.timeline.generateUniqueID()));
                                    }
                                    handlesActivityChecks() {
                                        return !!this.hooks
                                            .handlesActivityChecks;
                                    }
                                    supportsPing() {
                                        return !!this.hooks.supportsPing;
                                    }
                                    connect() {
                                        if (
                                            this.socket ||
                                            this.state !== `initialized`
                                        )
                                            return !1;
                                        var e = this.hooks.urls.getInitial(
                                            this.key,
                                            this.options,
                                        );
                                        try {
                                            this.socket = this.hooks.getSocket(
                                                e,
                                                this.options,
                                            );
                                        } catch (e) {
                                            return (
                                                P.defer(() => {
                                                    (this.onError(e),
                                                        this.changeState(
                                                            `closed`,
                                                        ));
                                                }),
                                                !1
                                            );
                                        }
                                        return (
                                            this.bindListeners(),
                                            B.debug(`Connecting`, {
                                                transport: this.name,
                                                url: e,
                                            }),
                                            this.changeState(`connecting`),
                                            !0
                                        );
                                    }
                                    close() {
                                        return this.socket
                                            ? (this.socket.close(), !0)
                                            : !1;
                                    }
                                    send(e) {
                                        return (
                                            this.state === `open` &&
                                            (P.defer(() => {
                                                this.socket &&
                                                    this.socket.send(e);
                                            }),
                                            !0)
                                        );
                                    }
                                    ping() {
                                        this.state === `open` &&
                                            this.supportsPing() &&
                                            this.socket.ping();
                                    }
                                    onOpen() {
                                        (this.hooks.beforeOpen &&
                                            this.hooks.beforeOpen(
                                                this.socket,
                                                this.hooks.urls.getPath(
                                                    this.key,
                                                    this.options,
                                                ),
                                            ),
                                            this.changeState(`open`),
                                            (this.socket.onopen = void 0));
                                    }
                                    onError(e) {
                                        (this.emit(`error`, {
                                            type: `WebSocketError`,
                                            error: e,
                                        }),
                                            this.timeline.error(
                                                this.buildTimelineMessage({
                                                    error: e.toString(),
                                                }),
                                            ));
                                    }
                                    onClose(e) {
                                        (e
                                            ? this.changeState(`closed`, {
                                                  code: e.code,
                                                  reason: e.reason,
                                                  wasClean: e.wasClean,
                                              })
                                            : this.changeState(`closed`),
                                            this.unbindListeners(),
                                            (this.socket = void 0));
                                    }
                                    onMessage(e) {
                                        this.emit(`message`, e);
                                    }
                                    onActivity() {
                                        this.emit(`activity`);
                                    }
                                    bindListeners() {
                                        ((this.socket.onopen = () => {
                                            this.onOpen();
                                        }),
                                            (this.socket.onerror = (e) => {
                                                this.onError(e);
                                            }),
                                            (this.socket.onclose = (e) => {
                                                this.onClose(e);
                                            }),
                                            (this.socket.onmessage = (e) => {
                                                this.onMessage(e);
                                            }),
                                            this.supportsPing() &&
                                                (this.socket.onactivity =
                                                    () => {
                                                        this.onActivity();
                                                    }));
                                    }
                                    unbindListeners() {
                                        this.socket &&
                                            ((this.socket.onopen = void 0),
                                            (this.socket.onerror = void 0),
                                            (this.socket.onclose = void 0),
                                            (this.socket.onmessage = void 0),
                                            this.supportsPing() &&
                                                (this.socket.onactivity =
                                                    void 0));
                                    }
                                    changeState(e, t) {
                                        ((this.state = e),
                                            this.timeline.info(
                                                this.buildTimelineMessage({
                                                    state: e,
                                                    params: t,
                                                }),
                                            ),
                                            this.emit(e, t));
                                    }
                                    buildTimelineMessage(e) {
                                        return F({ cid: this.id }, e);
                                    }
                                }
                                class Ae {
                                    constructor(e) {
                                        this.hooks = e;
                                    }
                                    isSupported(e) {
                                        return this.hooks.isSupported(e);
                                    }
                                    createConnection(e, t, n, r) {
                                        return new ke(this.hooks, e, t, n, r);
                                    }
                                }
                                var je = new Ae({
                                        urls: Ce,
                                        handlesActivityChecks: !1,
                                        supportsPing: !1,
                                        isInitialized: function () {
                                            return !!J.getWebSocketAPI();
                                        },
                                        isSupported: function () {
                                            return !!J.getWebSocketAPI();
                                        },
                                        getSocket: function (e) {
                                            return J.createWebSocket(e);
                                        },
                                    }),
                                    Me = {
                                        urls: we,
                                        handlesActivityChecks: !1,
                                        supportsPing: !0,
                                        isInitialized: function () {
                                            return !0;
                                        },
                                    },
                                    Ne = F(
                                        {
                                            getSocket: function (e) {
                                                return J.HTTPFactory.createStreamingSocket(
                                                    e,
                                                );
                                            },
                                        },
                                        Me,
                                    ),
                                    Pe = F(
                                        {
                                            getSocket: function (e) {
                                                return J.HTTPFactory.createPollingSocket(
                                                    e,
                                                );
                                            },
                                        },
                                        Me,
                                    ),
                                    Fe = {
                                        isSupported: function () {
                                            return J.isXHRSupported();
                                        },
                                    };
                                let Ie = {
                                    ws: je,
                                    xhr_streaming: new Ae(F({}, Ne, Fe)),
                                    xhr_polling: new Ae(F({}, Pe, Fe)),
                                };
                                var Le = new Ae({
                                        file: `sockjs`,
                                        urls: Te,
                                        handlesActivityChecks: !0,
                                        supportsPing: !1,
                                        isSupported: function () {
                                            return !0;
                                        },
                                        isInitialized: function () {
                                            return window.SockJS !== void 0;
                                        },
                                        getSocket: function (e, t) {
                                            return new window.SockJS(e, null, {
                                                js_path: c.getPath(`sockjs`, {
                                                    useTLS: t.useTLS,
                                                }),
                                                ignore_null_origin:
                                                    t.ignoreNullOrigin,
                                            });
                                        },
                                        beforeOpen: function (e, t) {
                                            e.send(JSON.stringify({ path: t }));
                                        },
                                    }),
                                    Re = {
                                        isSupported: function (e) {
                                            return J.isXDRSupported(e.useTLS);
                                        },
                                    },
                                    ze = new Ae(F({}, Ne, Re)),
                                    Be = new Ae(F({}, Pe, Re));
                                ((Ie.xdr_streaming = ze),
                                    (Ie.xdr_polling = Be),
                                    (Ie.sockjs = Le));
                                let Ve = Ie;
                                class He extends Oe {
                                    constructor() {
                                        super();
                                        var e = this;
                                        typeof window < `u` &&
                                            window.addEventListener !==
                                                void 0 &&
                                            (window.addEventListener(
                                                `online`,
                                                function () {
                                                    e.emit(`online`);
                                                },
                                                !1,
                                            ),
                                            window.addEventListener(
                                                `offline`,
                                                function () {
                                                    e.emit(`offline`);
                                                },
                                                !1,
                                            ));
                                    }
                                    isOnline() {
                                        return (
                                            window.navigator.onLine ===
                                                void 0 ||
                                            window.navigator.onLine
                                        );
                                    }
                                }
                                var Ue = new He();
                                class We {
                                    constructor(e, t, n) {
                                        ((this.manager = e),
                                            (this.transport = t),
                                            (this.minPingDelay =
                                                n.minPingDelay),
                                            (this.maxPingDelay =
                                                n.maxPingDelay),
                                            (this.pingDelay = void 0));
                                    }
                                    createConnection(e, t, n, r) {
                                        r = F({}, r, {
                                            activityTimeout: this.pingDelay,
                                        });
                                        var i = this.transport.createConnection(
                                                e,
                                                t,
                                                n,
                                                r,
                                            ),
                                            a = null,
                                            o = function () {
                                                (i.unbind(`open`, o),
                                                    i.bind(`closed`, s),
                                                    (a = P.now()));
                                            },
                                            s = (e) => {
                                                if (
                                                    (i.unbind(`closed`, s),
                                                    e.code === 1002 ||
                                                        e.code === 1003)
                                                )
                                                    this.manager.reportDeath();
                                                else if (!e.wasClean && a) {
                                                    var t = P.now() - a;
                                                    t < 2 * this.maxPingDelay &&
                                                        (this.manager.reportDeath(),
                                                        (this.pingDelay =
                                                            Math.max(
                                                                t / 2,
                                                                this.minPingDelay,
                                                            )));
                                                }
                                            };
                                        return (i.bind(`open`, o), i);
                                    }
                                    isSupported(e) {
                                        return (
                                            this.manager.isAlive() &&
                                            this.transport.isSupported(e)
                                        );
                                    }
                                }
                                let Ge = {
                                        decodeMessage: function (e) {
                                            try {
                                                var t = JSON.parse(e.data),
                                                    n = t.data;
                                                if (typeof n == `string`)
                                                    try {
                                                        n = JSON.parse(t.data);
                                                    } catch {}
                                                var r = {
                                                    event: t.event,
                                                    channel: t.channel,
                                                    data: n,
                                                };
                                                return (
                                                    t.user_id &&
                                                        (r.user_id = t.user_id),
                                                    r
                                                );
                                            } catch (t) {
                                                throw {
                                                    type: `MessageParseError`,
                                                    error: t,
                                                    data: e.data,
                                                };
                                            }
                                        },
                                        encodeMessage: function (e) {
                                            return JSON.stringify(e);
                                        },
                                        processHandshake: function (e) {
                                            var t = Ge.decodeMessage(e);
                                            if (
                                                t.event ===
                                                `pusher:connection_established`
                                            ) {
                                                if (!t.data.activity_timeout)
                                                    throw `No activity timeout specified in handshake`;
                                                return {
                                                    action: `connected`,
                                                    id: t.data.socket_id,
                                                    activityTimeout:
                                                        t.data
                                                            .activity_timeout *
                                                        1e3,
                                                };
                                            }
                                            if (t.event === `pusher:error`)
                                                return {
                                                    action: this.getCloseAction(
                                                        t.data,
                                                    ),
                                                    error: this.getCloseError(
                                                        t.data,
                                                    ),
                                                };
                                            throw `Invalid handshake`;
                                        },
                                        getCloseAction: function (e) {
                                            return e.code < 4e3
                                                ? e.code >= 1002 &&
                                                  e.code <= 1004
                                                    ? `backoff`
                                                    : null
                                                : e.code === 4e3
                                                  ? `tls_only`
                                                  : e.code < 4100
                                                    ? `refused`
                                                    : e.code < 4200
                                                      ? `backoff`
                                                      : e.code < 4300
                                                        ? `retry`
                                                        : `refused`;
                                        },
                                        getCloseError: function (e) {
                                            return e.code !== 1e3 &&
                                                e.code !== 1001
                                                ? {
                                                      type: `PusherError`,
                                                      data: {
                                                          code: e.code,
                                                          message:
                                                              e.reason ||
                                                              e.message,
                                                      },
                                                  }
                                                : null;
                                        },
                                    },
                                    H = Ge;
                                class Ke extends Oe {
                                    constructor(e, t) {
                                        (super(),
                                            (this.id = e),
                                            (this.transport = t),
                                            (this.activityTimeout =
                                                t.activityTimeout),
                                            this.bindListeners());
                                    }
                                    handlesActivityChecks() {
                                        return this.transport.handlesActivityChecks();
                                    }
                                    send(e) {
                                        return this.transport.send(e);
                                    }
                                    send_event(e, t, n) {
                                        var r = { event: e, data: t };
                                        return (
                                            n && (r.channel = n),
                                            B.debug(`Event sent`, r),
                                            this.send(H.encodeMessage(r))
                                        );
                                    }
                                    ping() {
                                        this.transport.supportsPing()
                                            ? this.transport.ping()
                                            : this.send_event(
                                                  `pusher:ping`,
                                                  {},
                                              );
                                    }
                                    close() {
                                        this.transport.close();
                                    }
                                    bindListeners() {
                                        var e = {
                                                message: (e) => {
                                                    var t;
                                                    try {
                                                        t = H.decodeMessage(e);
                                                    } catch (t) {
                                                        this.emit(`error`, {
                                                            type: `MessageParseError`,
                                                            error: t,
                                                            data: e.data,
                                                        });
                                                    }
                                                    if (t !== void 0) {
                                                        switch (
                                                            (B.debug(
                                                                `Event recd`,
                                                                t,
                                                            ),
                                                            t.event)
                                                        ) {
                                                            case `pusher:error`:
                                                                this.emit(
                                                                    `error`,
                                                                    {
                                                                        type: `PusherError`,
                                                                        data: t.data,
                                                                    },
                                                                );
                                                                break;
                                                            case `pusher:ping`:
                                                                this.emit(
                                                                    `ping`,
                                                                );
                                                                break;
                                                            case `pusher:pong`:
                                                                this.emit(
                                                                    `pong`,
                                                                );
                                                        }
                                                        this.emit(`message`, t);
                                                    }
                                                },
                                                activity: () => {
                                                    this.emit(`activity`);
                                                },
                                                error: (e) => {
                                                    this.emit(`error`, e);
                                                },
                                                closed: (e) => {
                                                    (t(),
                                                        e &&
                                                            e.code &&
                                                            this.handleCloseEvent(
                                                                e,
                                                            ),
                                                        (this.transport = null),
                                                        this.emit(`closed`));
                                                },
                                            },
                                            t = () => {
                                                R(e, (e, t) => {
                                                    this.transport.unbind(t, e);
                                                });
                                            };
                                        R(e, (e, t) => {
                                            this.transport.bind(t, e);
                                        });
                                    }
                                    handleCloseEvent(e) {
                                        var t = H.getCloseAction(e),
                                            n = H.getCloseError(e);
                                        (n && this.emit(`error`, n),
                                            t &&
                                                this.emit(t, {
                                                    action: t,
                                                    error: n,
                                                }));
                                    }
                                }
                                class qe {
                                    constructor(e, t) {
                                        ((this.transport = e),
                                            (this.callback = t),
                                            this.bindListeners());
                                    }
                                    close() {
                                        (this.unbindListeners(),
                                            this.transport.close());
                                    }
                                    bindListeners() {
                                        ((this.onMessage = (e) => {
                                            this.unbindListeners();
                                            var t;
                                            try {
                                                t = H.processHandshake(e);
                                            } catch (e) {
                                                (this.finish(`error`, {
                                                    error: e,
                                                }),
                                                    this.transport.close());
                                                return;
                                            }
                                            t.action === `connected`
                                                ? this.finish(`connected`, {
                                                      connection: new Ke(
                                                          t.id,
                                                          this.transport,
                                                      ),
                                                      activityTimeout:
                                                          t.activityTimeout,
                                                  })
                                                : (this.finish(t.action, {
                                                      error: t.error,
                                                  }),
                                                  this.transport.close());
                                        }),
                                            (this.onClosed = (e) => {
                                                this.unbindListeners();
                                                var t =
                                                        H.getCloseAction(e) ||
                                                        `backoff`,
                                                    n = H.getCloseError(e);
                                                this.finish(t, { error: n });
                                            }),
                                            this.transport.bind(
                                                `message`,
                                                this.onMessage,
                                            ),
                                            this.transport.bind(
                                                `closed`,
                                                this.onClosed,
                                            ));
                                    }
                                    unbindListeners() {
                                        (this.transport.unbind(
                                            `message`,
                                            this.onMessage,
                                        ),
                                            this.transport.unbind(
                                                `closed`,
                                                this.onClosed,
                                            ));
                                    }
                                    finish(e, t) {
                                        this.callback(
                                            F(
                                                {
                                                    transport: this.transport,
                                                    action: e,
                                                },
                                                t,
                                            ),
                                        );
                                    }
                                }
                                class Je {
                                    constructor(e, t) {
                                        ((this.timeline = e),
                                            (this.options = t || {}));
                                    }
                                    send(e, t) {
                                        this.timeline.isEmpty() ||
                                            this.timeline.send(
                                                J.TimelineTransport.getAgent(
                                                    this,
                                                    e,
                                                ),
                                                t,
                                            );
                                    }
                                }
                                class Ye extends Oe {
                                    constructor(e, t) {
                                        (super(function (t, n) {
                                            B.debug(
                                                `No callbacks on ` +
                                                    e +
                                                    ` for ` +
                                                    t,
                                            );
                                        }),
                                            (this.name = e),
                                            (this.pusher = t),
                                            (this.subscribed = !1),
                                            (this.subscriptionPending = !1),
                                            (this.subscriptionCancelled = !1));
                                    }
                                    authorize(e, t) {
                                        return t(null, { auth: `` });
                                    }
                                    trigger(e, t) {
                                        if (e.indexOf(`client-`) !== 0)
                                            throw new f(
                                                `Event '` +
                                                    e +
                                                    `' does not start with 'client-'`,
                                            );
                                        if (!this.subscribed) {
                                            var n = u.buildLogSuffix(
                                                `triggeringClientEvents`,
                                            );
                                            B.warn(
                                                `Client event triggered before channel 'subscription_succeeded' event . ${n}`,
                                            );
                                        }
                                        return this.pusher.send_event(
                                            e,
                                            t,
                                            this.name,
                                        );
                                    }
                                    disconnect() {
                                        ((this.subscribed = !1),
                                            (this.subscriptionPending = !1));
                                    }
                                    handleEvent(e) {
                                        var t = e.event,
                                            n = e.data;
                                        t ===
                                        `pusher_internal:subscription_succeeded`
                                            ? this.handleSubscriptionSucceededEvent(
                                                  e,
                                              )
                                            : t ===
                                                `pusher_internal:subscription_count`
                                              ? this.handleSubscriptionCountEvent(
                                                    e,
                                                )
                                              : t.indexOf(
                                                    `pusher_internal:`,
                                                ) !== 0 && this.emit(t, n, {});
                                    }
                                    handleSubscriptionSucceededEvent(e) {
                                        ((this.subscriptionPending = !1),
                                            (this.subscribed = !0),
                                            this.subscriptionCancelled
                                                ? this.pusher.unsubscribe(
                                                      this.name,
                                                  )
                                                : this.emit(
                                                      `pusher:subscription_succeeded`,
                                                      e.data,
                                                  ));
                                    }
                                    handleSubscriptionCountEvent(e) {
                                        (e.data.subscription_count &&
                                            (this.subscriptionCount =
                                                e.data.subscription_count),
                                            this.emit(
                                                `pusher:subscription_count`,
                                                e.data,
                                            ));
                                    }
                                    subscribe() {
                                        this.subscribed ||
                                            ((this.subscriptionPending = !0),
                                            (this.subscriptionCancelled = !1),
                                            this.authorize(
                                                this.pusher.connection
                                                    .socket_id,
                                                (e, t) => {
                                                    e
                                                        ? ((this.subscriptionPending =
                                                              !1),
                                                          B.error(e.toString()),
                                                          this.emit(
                                                              `pusher:subscription_error`,
                                                              Object.assign(
                                                                  {},
                                                                  {
                                                                      type: `AuthError`,
                                                                      error: e.message,
                                                                  },
                                                                  e instanceof b
                                                                      ? {
                                                                            status: e.status,
                                                                        }
                                                                      : {},
                                                              ),
                                                          ))
                                                        : this.pusher.send_event(
                                                              `pusher:subscribe`,
                                                              {
                                                                  auth: t.auth,
                                                                  channel_data:
                                                                      t.channel_data,
                                                                  channel:
                                                                      this.name,
                                                              },
                                                          );
                                                },
                                            ));
                                    }
                                    unsubscribe() {
                                        ((this.subscribed = !1),
                                            this.pusher.send_event(
                                                `pusher:unsubscribe`,
                                                { channel: this.name },
                                            ));
                                    }
                                    cancelSubscription() {
                                        this.subscriptionCancelled = !0;
                                    }
                                    reinstateSubscription() {
                                        this.subscriptionCancelled = !1;
                                    }
                                }
                                class Xe extends Ye {
                                    authorize(e, t) {
                                        return this.pusher.config.channelAuthorizer(
                                            {
                                                channelName: this.name,
                                                socketId: e,
                                            },
                                            t,
                                        );
                                    }
                                }
                                class Ze {
                                    constructor() {
                                        this.reset();
                                    }
                                    get(e) {
                                        return Object.prototype.hasOwnProperty.call(
                                            this.members,
                                            e,
                                        )
                                            ? { id: e, info: this.members[e] }
                                            : null;
                                    }
                                    each(e) {
                                        R(this.members, (t, n) => {
                                            e(this.get(n));
                                        });
                                    }
                                    setMyID(e) {
                                        this.myID = e;
                                    }
                                    onSubscription(e) {
                                        ((this.members = e.presence.hash),
                                            (this.count = e.presence.count),
                                            (this.me = this.get(this.myID)));
                                    }
                                    addMember(e) {
                                        return (
                                            this.get(e.user_id) === null &&
                                                this.count++,
                                            (this.members[e.user_id] =
                                                e.user_info),
                                            this.get(e.user_id)
                                        );
                                    }
                                    removeMember(e) {
                                        var t = this.get(e.user_id);
                                        return (
                                            t &&
                                                (delete this.members[e.user_id],
                                                this.count--),
                                            t
                                        );
                                    }
                                    reset() {
                                        ((this.members = {}),
                                            (this.count = 0),
                                            (this.myID = null),
                                            (this.me = null));
                                    }
                                }
                                var Qe = function (e, t, n, r) {
                                    function i(e) {
                                        return e instanceof n
                                            ? e
                                            : new n(function (t) {
                                                  t(e);
                                              });
                                    }
                                    return new (n ||= Promise)(function (n, a) {
                                        function o(e) {
                                            try {
                                                c(r.next(e));
                                            } catch (e) {
                                                a(e);
                                            }
                                        }
                                        function s(e) {
                                            try {
                                                c(r.throw(e));
                                            } catch (e) {
                                                a(e);
                                            }
                                        }
                                        function c(e) {
                                            e.done
                                                ? n(e.value)
                                                : i(e.value).then(o, s);
                                        }
                                        c((r = r.apply(e, t || [])).next());
                                    });
                                };
                                class $e extends Xe {
                                    constructor(e, t) {
                                        (super(e, t),
                                            (this.members = new Ze()));
                                    }
                                    authorize(e, t) {
                                        super.authorize(e, (e, n) =>
                                            Qe(
                                                this,
                                                void 0,
                                                void 0,
                                                function* () {
                                                    if (!e) {
                                                        if (
                                                            ((n = n),
                                                            n.channel_data !=
                                                                null)
                                                        ) {
                                                            var r = JSON.parse(
                                                                n.channel_data,
                                                            );
                                                            this.members.setMyID(
                                                                r.user_id,
                                                            );
                                                        } else if (
                                                            (yield this.pusher
                                                                .user
                                                                .signinDonePromise,
                                                            this.pusher.user
                                                                .user_data !=
                                                                null)
                                                        )
                                                            this.members.setMyID(
                                                                this.pusher.user
                                                                    .user_data
                                                                    .id,
                                                            );
                                                        else {
                                                            let e =
                                                                u.buildLogSuffix(
                                                                    `authorizationEndpoint`,
                                                                );
                                                            (B.error(
                                                                `Invalid auth response for channel '${this.name}', expected 'channel_data' field. ${e}, or the user should be signed in.`,
                                                            ),
                                                                t(
                                                                    `Invalid auth response`,
                                                                ));
                                                            return;
                                                        }
                                                    }
                                                    t(e, n);
                                                },
                                            ),
                                        );
                                    }
                                    handleEvent(e) {
                                        var t = e.event;
                                        if (t.indexOf(`pusher_internal:`) === 0)
                                            this.handleInternalEvent(e);
                                        else {
                                            var n = e.data,
                                                r = {};
                                            (e.user_id &&
                                                (r.user_id = e.user_id),
                                                this.emit(t, n, r));
                                        }
                                    }
                                    handleInternalEvent(e) {
                                        var t = e.event,
                                            n = e.data;
                                        switch (t) {
                                            case `pusher_internal:subscription_succeeded`:
                                                this.handleSubscriptionSucceededEvent(
                                                    e,
                                                );
                                                break;
                                            case `pusher_internal:subscription_count`:
                                                this.handleSubscriptionCountEvent(
                                                    e,
                                                );
                                                break;
                                            case `pusher_internal:member_added`:
                                                var r =
                                                    this.members.addMember(n);
                                                this.emit(
                                                    `pusher:member_added`,
                                                    r,
                                                );
                                                break;
                                            case `pusher_internal:member_removed`:
                                                var i =
                                                    this.members.removeMember(
                                                        n,
                                                    );
                                                i &&
                                                    this.emit(
                                                        `pusher:member_removed`,
                                                        i,
                                                    );
                                        }
                                    }
                                    handleSubscriptionSucceededEvent(e) {
                                        ((this.subscriptionPending = !1),
                                            (this.subscribed = !0),
                                            this.subscriptionCancelled
                                                ? this.pusher.unsubscribe(
                                                      this.name,
                                                  )
                                                : (this.members.onSubscription(
                                                      e.data,
                                                  ),
                                                  this.emit(
                                                      `pusher:subscription_succeeded`,
                                                      this.members,
                                                  )));
                                    }
                                    disconnect() {
                                        (this.members.reset(),
                                            super.disconnect());
                                    }
                                }
                                var et = n(978),
                                    tt = n(594);
                                class nt extends Xe {
                                    constructor(e, t, n) {
                                        (super(e, t),
                                            (this.key = null),
                                            (this.nacl = n));
                                    }
                                    authorize(e, t) {
                                        super.authorize(e, (e, n) => {
                                            if (e) {
                                                t(e, n);
                                                return;
                                            }
                                            let r = n.shared_secret;
                                            r
                                                ? ((this.key = (0, tt.decode)(
                                                      r,
                                                  )),
                                                  delete n.shared_secret,
                                                  t(null, n))
                                                : t(
                                                      Error(
                                                          `No shared_secret key in auth payload for encrypted channel: ${this.name}`,
                                                      ),
                                                      null,
                                                  );
                                        });
                                    }
                                    trigger(e, t) {
                                        throw new _(
                                            `Client events are not currently supported for encrypted channels`,
                                        );
                                    }
                                    handleEvent(e) {
                                        var t = e.event,
                                            n = e.data;
                                        t.indexOf(`pusher_internal:`) === 0 ||
                                        t.indexOf(`pusher:`) === 0
                                            ? super.handleEvent(e)
                                            : this.handleEncryptedEvent(t, n);
                                    }
                                    handleEncryptedEvent(e, t) {
                                        if (!this.key) {
                                            B.debug(
                                                `Received encrypted event before key has been retrieved from the authEndpoint`,
                                            );
                                            return;
                                        }
                                        if (!t.ciphertext || !t.nonce) {
                                            B.error(
                                                'Unexpected format for encrypted event, expected object with `ciphertext` and `nonce` fields, got: ' +
                                                    t,
                                            );
                                            return;
                                        }
                                        let n = (0, tt.decode)(t.ciphertext);
                                        if (
                                            n.length <
                                            this.nacl.secretbox.overheadLength
                                        ) {
                                            B.error(
                                                `Expected encrypted event ciphertext length to be ${this.nacl.secretbox.overheadLength}, got: ${n.length}`,
                                            );
                                            return;
                                        }
                                        let r = (0, tt.decode)(t.nonce);
                                        if (
                                            r.length <
                                            this.nacl.secretbox.nonceLength
                                        ) {
                                            B.error(
                                                `Expected encrypted event nonce length to be ${this.nacl.secretbox.nonceLength}, got: ${r.length}`,
                                            );
                                            return;
                                        }
                                        let i = this.nacl.secretbox.open(
                                            n,
                                            r,
                                            this.key,
                                        );
                                        i === null
                                            ? (B.debug(
                                                  `Failed to decrypt an event, probably because it was encrypted with a different key. Fetching a new key from the authEndpoint...`,
                                              ),
                                              this.authorize(
                                                  this.pusher.connection
                                                      .socket_id,
                                                  (t, a) => {
                                                      t
                                                          ? B.error(
                                                                `Failed to make a request to the authEndpoint: ${a}. Unable to fetch new key, so dropping encrypted event`,
                                                            )
                                                          : ((i =
                                                                this.nacl.secretbox.open(
                                                                    n,
                                                                    r,
                                                                    this.key,
                                                                )),
                                                            i === null
                                                                ? B.error(
                                                                      `Failed to decrypt event with new key. Dropping encrypted event`,
                                                                  )
                                                                : this.emit(
                                                                      e,
                                                                      this.getDataToEmit(
                                                                          i,
                                                                      ),
                                                                  ));
                                                  },
                                              ))
                                            : this.emit(
                                                  e,
                                                  this.getDataToEmit(i),
                                              );
                                    }
                                    getDataToEmit(e) {
                                        let t = (0, et.D4)(e);
                                        try {
                                            return JSON.parse(t);
                                        } catch {
                                            return t;
                                        }
                                    }
                                }
                                class rt extends Oe {
                                    constructor(e, t) {
                                        (super(),
                                            (this.state = `initialized`),
                                            (this.connection = null),
                                            (this.key = e),
                                            (this.options = t),
                                            (this.timeline =
                                                this.options.timeline),
                                            (this.usingTLS =
                                                this.options.useTLS),
                                            (this.errorCallbacks =
                                                this.buildErrorCallbacks()),
                                            (this.connectionCallbacks =
                                                this.buildConnectionCallbacks(
                                                    this.errorCallbacks,
                                                )),
                                            (this.handshakeCallbacks =
                                                this.buildHandshakeCallbacks(
                                                    this.errorCallbacks,
                                                )));
                                        var n = J.getNetwork();
                                        (n.bind(`online`, () => {
                                            (this.timeline.info({
                                                netinfo: `online`,
                                            }),
                                                (this.state === `connecting` ||
                                                    this.state ===
                                                        `unavailable`) &&
                                                    this.retryIn(0));
                                        }),
                                            n.bind(`offline`, () => {
                                                (this.timeline.info({
                                                    netinfo: `offline`,
                                                }),
                                                    this.connection &&
                                                        this.sendActivityCheck());
                                            }),
                                            this.updateStrategy());
                                    }
                                    switchCluster(e) {
                                        ((this.key = e),
                                            this.updateStrategy(),
                                            this.retryIn(0));
                                    }
                                    connect() {
                                        this.connection ||
                                            this.runner ||
                                            (this.strategy.isSupported()
                                                ? (this.updateState(
                                                      `connecting`,
                                                  ),
                                                  this.startConnecting(),
                                                  this.setUnavailableTimer())
                                                : this.updateState(`failed`));
                                    }
                                    send(e) {
                                        return this.connection
                                            ? this.connection.send(e)
                                            : !1;
                                    }
                                    send_event(e, t, n) {
                                        return this.connection
                                            ? this.connection.send_event(
                                                  e,
                                                  t,
                                                  n,
                                              )
                                            : !1;
                                    }
                                    disconnect() {
                                        (this.disconnectInternally(),
                                            this.updateState(`disconnected`));
                                    }
                                    isUsingTLS() {
                                        return this.usingTLS;
                                    }
                                    startConnecting() {
                                        var e = (t, n) => {
                                            t
                                                ? (this.runner =
                                                      this.strategy.connect(
                                                          0,
                                                          e,
                                                      ))
                                                : n.action === `error`
                                                  ? (this.emit(`error`, {
                                                        type: `HandshakeError`,
                                                        error: n.error,
                                                    }),
                                                    this.timeline.error({
                                                        handshakeError: n.error,
                                                    }))
                                                  : (this.abortConnecting(),
                                                    this.handshakeCallbacks[
                                                        n.action
                                                    ](n));
                                        };
                                        this.runner = this.strategy.connect(
                                            0,
                                            e,
                                        );
                                    }
                                    abortConnecting() {
                                        this.runner &&=
                                            (this.runner.abort(), null);
                                    }
                                    disconnectInternally() {
                                        (this.abortConnecting(),
                                            this.clearRetryTimer(),
                                            this.clearUnavailableTimer(),
                                            this.connection &&
                                                this.abandonConnection().close());
                                    }
                                    updateStrategy() {
                                        this.strategy =
                                            this.options.getStrategy({
                                                key: this.key,
                                                timeline: this.timeline,
                                                useTLS: this.usingTLS,
                                            });
                                    }
                                    retryIn(e) {
                                        (this.timeline.info({
                                            action: `retry`,
                                            delay: e,
                                        }),
                                            e > 0 &&
                                                this.emit(
                                                    `connecting_in`,
                                                    Math.round(e / 1e3),
                                                ),
                                            (this.retryTimer = new N(
                                                e || 0,
                                                () => {
                                                    (this.disconnectInternally(),
                                                        this.connect());
                                                },
                                            )));
                                    }
                                    clearRetryTimer() {
                                        this.retryTimer &&=
                                            (this.retryTimer.ensureAborted(),
                                            null);
                                    }
                                    setUnavailableTimer() {
                                        this.unavailableTimer = new N(
                                            this.options.unavailableTimeout,
                                            () => {
                                                this.updateState(`unavailable`);
                                            },
                                        );
                                    }
                                    clearUnavailableTimer() {
                                        this.unavailableTimer &&
                                            this.unavailableTimer.ensureAborted();
                                    }
                                    sendActivityCheck() {
                                        (this.stopActivityCheck(),
                                            this.connection.ping(),
                                            (this.activityTimer = new N(
                                                this.options.pongTimeout,
                                                () => {
                                                    (this.timeline.error({
                                                        pong_timed_out:
                                                            this.options
                                                                .pongTimeout,
                                                    }),
                                                        this.retryIn(0));
                                                },
                                            )));
                                    }
                                    resetActivityCheck() {
                                        (this.stopActivityCheck(),
                                            this.connection &&
                                                !this.connection.handlesActivityChecks() &&
                                                (this.activityTimer = new N(
                                                    this.activityTimeout,
                                                    () => {
                                                        this.sendActivityCheck();
                                                    },
                                                )));
                                    }
                                    stopActivityCheck() {
                                        this.activityTimer &&
                                            this.activityTimer.ensureAborted();
                                    }
                                    buildConnectionCallbacks(e) {
                                        return F({}, e, {
                                            message: (e) => {
                                                (this.resetActivityCheck(),
                                                    this.emit(`message`, e));
                                            },
                                            ping: () => {
                                                this.send_event(
                                                    `pusher:pong`,
                                                    {},
                                                );
                                            },
                                            activity: () => {
                                                this.resetActivityCheck();
                                            },
                                            error: (e) => {
                                                this.emit(`error`, e);
                                            },
                                            closed: () => {
                                                (this.abandonConnection(),
                                                    this.shouldRetry() &&
                                                        this.retryIn(1e3));
                                            },
                                        });
                                    }
                                    buildHandshakeCallbacks(e) {
                                        return F({}, e, {
                                            connected: (e) => {
                                                ((this.activityTimeout =
                                                    Math.min(
                                                        this.options
                                                            .activityTimeout,
                                                        e.activityTimeout,
                                                        e.connection
                                                            .activityTimeout ||
                                                            1 / 0,
                                                    )),
                                                    this.clearUnavailableTimer(),
                                                    this.setConnection(
                                                        e.connection,
                                                    ),
                                                    (this.socket_id =
                                                        this.connection.id),
                                                    this.updateState(
                                                        `connected`,
                                                        {
                                                            socket_id:
                                                                this.socket_id,
                                                        },
                                                    ));
                                            },
                                        });
                                    }
                                    buildErrorCallbacks() {
                                        let e = (e) => (t) => {
                                            (t.error &&
                                                this.emit(`error`, {
                                                    type: `WebSocketError`,
                                                    error: t.error,
                                                }),
                                                e(t));
                                        };
                                        return {
                                            tls_only: e(() => {
                                                ((this.usingTLS = !0),
                                                    this.updateStrategy(),
                                                    this.retryIn(0));
                                            }),
                                            refused: e(() => {
                                                this.disconnect();
                                            }),
                                            backoff: e(() => {
                                                this.retryIn(1e3);
                                            }),
                                            retry: e(() => {
                                                this.retryIn(0);
                                            }),
                                        };
                                    }
                                    setConnection(e) {
                                        for (var t in ((this.connection = e),
                                        this.connectionCallbacks))
                                            this.connection.bind(
                                                t,
                                                this.connectionCallbacks[t],
                                            );
                                        this.resetActivityCheck();
                                    }
                                    abandonConnection() {
                                        if (this.connection) {
                                            for (var e in (this.stopActivityCheck(),
                                            this.connectionCallbacks))
                                                this.connection.unbind(
                                                    e,
                                                    this.connectionCallbacks[e],
                                                );
                                            var t = this.connection;
                                            return (
                                                (this.connection = null), t
                                            );
                                        }
                                    }
                                    updateState(e, t) {
                                        var n = this.state;
                                        if (((this.state = e), n !== e)) {
                                            var r = e;
                                            (r === `connected` &&
                                                (r +=
                                                    ` with new socket ID ` +
                                                    t.socket_id),
                                                B.debug(
                                                    `State changed`,
                                                    n + ` -> ` + r,
                                                ),
                                                this.timeline.info({
                                                    state: e,
                                                    params: t,
                                                }),
                                                this.emit(`state_change`, {
                                                    previous: n,
                                                    current: e,
                                                }),
                                                this.emit(e, t));
                                        }
                                    }
                                    shouldRetry() {
                                        return (
                                            this.state === `connecting` ||
                                            this.state === `connected`
                                        );
                                    }
                                }
                                class U {
                                    constructor() {
                                        this.channels = {};
                                    }
                                    add(e, t) {
                                        return (
                                            this.channels[e] ||
                                                (this.channels[e] = W(e, t)),
                                            this.channels[e]
                                        );
                                    }
                                    all() {
                                        return ae(this.channels);
                                    }
                                    find(e) {
                                        return this.channels[e];
                                    }
                                    remove(e) {
                                        var t = this.channels[e];
                                        return (delete this.channels[e], t);
                                    }
                                    disconnect() {
                                        R(this.channels, function (e) {
                                            e.disconnect();
                                        });
                                    }
                                }
                                function W(e, t) {
                                    if (e.indexOf(`private-encrypted-`) === 0) {
                                        if (t.config.nacl)
                                            return G.createEncryptedChannel(
                                                e,
                                                t,
                                                t.config.nacl,
                                            );
                                        let n = u.buildLogSuffix(
                                            `encryptedChannelSupport`,
                                        );
                                        throw new _(
                                            `Tried to subscribe to a private-encrypted- channel but no nacl implementation available. ${n}`,
                                        );
                                    }
                                    if (e.indexOf(`private-`) === 0)
                                        return G.createPrivateChannel(e, t);
                                    if (e.indexOf(`presence-`) === 0)
                                        return G.createPresenceChannel(e, t);
                                    if (e.indexOf(`#`) === 0)
                                        throw new p(
                                            `Cannot create a channel with name "` +
                                                e +
                                                `".`,
                                        );
                                    return G.createChannel(e, t);
                                }
                                let G = {
                                    createChannels() {
                                        return new U();
                                    },
                                    createConnectionManager(e, t) {
                                        return new rt(e, t);
                                    },
                                    createChannel(e, t) {
                                        return new Ye(e, t);
                                    },
                                    createPrivateChannel(e, t) {
                                        return new Xe(e, t);
                                    },
                                    createPresenceChannel(e, t) {
                                        return new $e(e, t);
                                    },
                                    createEncryptedChannel(e, t, n) {
                                        return new nt(e, t, n);
                                    },
                                    createTimelineSender(e, t) {
                                        return new Je(e, t);
                                    },
                                    createHandshake(e, t) {
                                        return new qe(e, t);
                                    },
                                    createAssistantToTheTransportManager(
                                        e,
                                        t,
                                        n,
                                    ) {
                                        return new We(e, t, n);
                                    },
                                };
                                class it {
                                    constructor(e) {
                                        ((this.options = e || {}),
                                            (this.livesLeft =
                                                this.options.lives || 1 / 0));
                                    }
                                    getAssistant(e) {
                                        return G.createAssistantToTheTransportManager(
                                            this,
                                            e,
                                            {
                                                minPingDelay:
                                                    this.options.minPingDelay,
                                                maxPingDelay:
                                                    this.options.maxPingDelay,
                                            },
                                        );
                                    }
                                    isAlive() {
                                        return this.livesLeft > 0;
                                    }
                                    reportDeath() {
                                        --this.livesLeft;
                                    }
                                }
                                class K {
                                    constructor(e, t) {
                                        ((this.strategies = e),
                                            (this.loop = !!t.loop),
                                            (this.failFast = !!t.failFast),
                                            (this.timeout = t.timeout),
                                            (this.timeoutLimit =
                                                t.timeoutLimit));
                                    }
                                    isSupported() {
                                        return fe(
                                            this.strategies,
                                            P.method(`isSupported`),
                                        );
                                    }
                                    connect(e, t) {
                                        var n = this.strategies,
                                            r = 0,
                                            i = this.timeout,
                                            a = null,
                                            o = (s, c) => {
                                                c
                                                    ? t(null, c)
                                                    : ((r += 1),
                                                      this.loop &&
                                                          (r %= n.length),
                                                      r < n.length
                                                          ? (i &&
                                                                ((i *= 2),
                                                                this.timeoutLimit &&
                                                                    (i =
                                                                        Math.min(
                                                                            i,
                                                                            this.timeoutLimit,
                                                                        ))),
                                                            (a =
                                                                this.tryStrategy(
                                                                    n[r],
                                                                    e,
                                                                    {
                                                                        timeout:
                                                                            i,
                                                                        failFast:
                                                                            this.failFast,
                                                                    },
                                                                    o,
                                                                )))
                                                          : t(!0));
                                            };
                                        return (
                                            (a = this.tryStrategy(
                                                n[r],
                                                e,
                                                {
                                                    timeout: i,
                                                    failFast: this.failFast,
                                                },
                                                o,
                                            )),
                                            {
                                                abort: function () {
                                                    a.abort();
                                                },
                                                forceMinPriority: function (t) {
                                                    ((e = t),
                                                        a &&
                                                            a.forceMinPriority(
                                                                t,
                                                            ));
                                                },
                                            }
                                        );
                                    }
                                    tryStrategy(e, t, n, r) {
                                        var i = null,
                                            a = null;
                                        return (
                                            n.timeout > 0 &&
                                                (i = new N(
                                                    n.timeout,
                                                    function () {
                                                        (a.abort(), r(!0));
                                                    },
                                                )),
                                            (a = e.connect(t, function (e, t) {
                                                (e &&
                                                    i &&
                                                    i.isRunning() &&
                                                    !n.failFast) ||
                                                    (i && i.ensureAborted(),
                                                    r(e, t));
                                            })),
                                            {
                                                abort: function () {
                                                    (i && i.ensureAborted(),
                                                        a.abort());
                                                },
                                                forceMinPriority: function (e) {
                                                    a.forceMinPriority(e);
                                                },
                                            }
                                        );
                                    }
                                }
                                class at {
                                    constructor(e) {
                                        this.strategies = e;
                                    }
                                    isSupported() {
                                        return fe(
                                            this.strategies,
                                            P.method(`isSupported`),
                                        );
                                    }
                                    connect(e, t) {
                                        return ot(
                                            this.strategies,
                                            e,
                                            function (e, n) {
                                                return function (r, i) {
                                                    ((n[e].error = r),
                                                        r
                                                            ? st(n) && t(!0)
                                                            : (oe(
                                                                  n,
                                                                  function (e) {
                                                                      e.forceMinPriority(
                                                                          i
                                                                              .transport
                                                                              .priority,
                                                                      );
                                                                  },
                                                              ),
                                                              t(null, i)));
                                                };
                                            },
                                        );
                                    }
                                }
                                function ot(e, t, n) {
                                    var r = se(e, function (e, r, i, a) {
                                        return e.connect(t, n(r, a));
                                    });
                                    return {
                                        abort: function () {
                                            oe(r, ct);
                                        },
                                        forceMinPriority: function (e) {
                                            oe(r, function (t) {
                                                t.forceMinPriority(e);
                                            });
                                        },
                                    };
                                }
                                function st(e) {
                                    return pe(e, function (e) {
                                        return !!e.error;
                                    });
                                }
                                function ct(e) {
                                    !e.error &&
                                        !e.aborted &&
                                        (e.abort(), (e.aborted = !0));
                                }
                                class lt {
                                    constructor(e, t, n) {
                                        ((this.strategy = e),
                                            (this.transports = t),
                                            (this.ttl = n.ttl || 18e5),
                                            (this.usingTLS = n.useTLS),
                                            (this.timeline = n.timeline));
                                    }
                                    isSupported() {
                                        return this.strategy.isSupported();
                                    }
                                    connect(e, t) {
                                        var n = this.usingTLS,
                                            r = dt(n),
                                            i =
                                                r && r.cacheSkipCount
                                                    ? r.cacheSkipCount
                                                    : 0,
                                            a = [this.strategy];
                                        if (
                                            r &&
                                            r.timestamp + this.ttl >= P.now()
                                        ) {
                                            var o =
                                                this.transports[r.transport];
                                            o &&
                                                ([`ws`, `wss`].includes(
                                                    r.transport,
                                                ) || i > 3
                                                    ? (this.timeline.info({
                                                          cached: !0,
                                                          transport:
                                                              r.transport,
                                                          latency: r.latency,
                                                      }),
                                                      a.push(
                                                          new K([o], {
                                                              timeout:
                                                                  r.latency *
                                                                      2 +
                                                                  1e3,
                                                              failFast: !0,
                                                          }),
                                                      ))
                                                    : i++);
                                        }
                                        var s = P.now(),
                                            c = a
                                                .pop()
                                                .connect(e, function r(o, l) {
                                                    o
                                                        ? (pt(n),
                                                          a.length > 0
                                                              ? ((s = P.now()),
                                                                (c = a
                                                                    .pop()
                                                                    .connect(
                                                                        e,
                                                                        r,
                                                                    )))
                                                              : t(o))
                                                        : (ft(
                                                              n,
                                                              l.transport.name,
                                                              P.now() - s,
                                                              i,
                                                          ),
                                                          t(null, l));
                                                });
                                        return {
                                            abort: function () {
                                                c.abort();
                                            },
                                            forceMinPriority: function (t) {
                                                ((e = t),
                                                    c && c.forceMinPriority(t));
                                            },
                                        };
                                    }
                                }
                                function ut(e) {
                                    return (
                                        `pusherTransport` +
                                        (e ? `TLS` : `NonTLS`)
                                    );
                                }
                                function dt(e) {
                                    var t = J.getLocalStorage();
                                    if (t)
                                        try {
                                            var n = t[ut(e)];
                                            if (n) return JSON.parse(n);
                                        } catch {
                                            pt(e);
                                        }
                                    return null;
                                }
                                function ft(e, t, n, r) {
                                    var i = J.getLocalStorage();
                                    if (i)
                                        try {
                                            i[ut(e)] = _e({
                                                timestamp: P.now(),
                                                transport: t,
                                                latency: n,
                                                cacheSkipCount: r,
                                            });
                                        } catch {}
                                }
                                function pt(e) {
                                    var t = J.getLocalStorage();
                                    if (t)
                                        try {
                                            delete t[ut(e)];
                                        } catch {}
                                }
                                class mt {
                                    constructor(e, { delay: t }) {
                                        ((this.strategy = e),
                                            (this.options = { delay: t }));
                                    }
                                    isSupported() {
                                        return this.strategy.isSupported();
                                    }
                                    connect(e, t) {
                                        var n = this.strategy,
                                            r,
                                            i = new N(
                                                this.options.delay,
                                                function () {
                                                    r = n.connect(e, t);
                                                },
                                            );
                                        return {
                                            abort: function () {
                                                (i.ensureAborted(),
                                                    r && r.abort());
                                            },
                                            forceMinPriority: function (t) {
                                                ((e = t),
                                                    r && r.forceMinPriority(t));
                                            },
                                        };
                                    }
                                }
                                class ht {
                                    constructor(e, t, n) {
                                        ((this.test = e),
                                            (this.trueBranch = t),
                                            (this.falseBranch = n));
                                    }
                                    isSupported() {
                                        return (
                                            this.test()
                                                ? this.trueBranch
                                                : this.falseBranch
                                        ).isSupported();
                                    }
                                    connect(e, t) {
                                        return (
                                            this.test()
                                                ? this.trueBranch
                                                : this.falseBranch
                                        ).connect(e, t);
                                    }
                                }
                                class gt {
                                    constructor(e) {
                                        this.strategy = e;
                                    }
                                    isSupported() {
                                        return this.strategy.isSupported();
                                    }
                                    connect(e, t) {
                                        var n = this.strategy.connect(
                                            e,
                                            function (e, r) {
                                                (r && n.abort(), t(e, r));
                                            },
                                        );
                                        return n;
                                    }
                                }
                                function _t(e) {
                                    return function () {
                                        return e.isSupported();
                                    };
                                }
                                let vt = function (e, t, n) {
                                    var r = {};
                                    function i(t, i, a, o, s) {
                                        var c = n(e, t, i, a, o, s);
                                        return ((r[t] = c), c);
                                    }
                                    var a = Object.assign({}, t, {
                                            hostNonTLS:
                                                e.wsHost + `:` + e.wsPort,
                                            hostTLS: e.wsHost + `:` + e.wssPort,
                                            httpPath: e.wsPath,
                                        }),
                                        o = Object.assign({}, a, {
                                            useTLS: !0,
                                        }),
                                        s = Object.assign({}, t, {
                                            hostNonTLS:
                                                e.httpHost + `:` + e.httpPort,
                                            hostTLS:
                                                e.httpHost + `:` + e.httpsPort,
                                            httpPath: e.httpPath,
                                        }),
                                        c = {
                                            loop: !0,
                                            timeout: 15e3,
                                            timeoutLimit: 6e4,
                                        },
                                        l = new it({
                                            minPingDelay: 1e4,
                                            maxPingDelay: e.activityTimeout,
                                        }),
                                        u = new it({
                                            lives: 2,
                                            minPingDelay: 1e4,
                                            maxPingDelay: e.activityTimeout,
                                        }),
                                        d = i(`ws`, `ws`, 3, a, l),
                                        f = i(`wss`, `ws`, 3, o, l),
                                        p = i(`sockjs`, `sockjs`, 1, s),
                                        m = i(
                                            `xhr_streaming`,
                                            `xhr_streaming`,
                                            1,
                                            s,
                                            u,
                                        ),
                                        h = i(
                                            `xdr_streaming`,
                                            `xdr_streaming`,
                                            1,
                                            s,
                                            u,
                                        ),
                                        g = i(
                                            `xhr_polling`,
                                            `xhr_polling`,
                                            1,
                                            s,
                                        ),
                                        _ = i(
                                            `xdr_polling`,
                                            `xdr_polling`,
                                            1,
                                            s,
                                        ),
                                        v = new K([d], c),
                                        y = new K([f], c),
                                        b = new K([p], c),
                                        x = new K([new ht(_t(m), m, h)], c),
                                        S = new K([new ht(_t(g), g, _)], c),
                                        C = new K(
                                            [
                                                new ht(
                                                    _t(x),
                                                    new at([
                                                        x,
                                                        new mt(S, {
                                                            delay: 4e3,
                                                        }),
                                                    ]),
                                                    S,
                                                ),
                                            ],
                                            c,
                                        ),
                                        w = new ht(_t(C), C, b),
                                        T = t.useTLS
                                            ? new at([
                                                  v,
                                                  new mt(w, { delay: 2e3 }),
                                              ])
                                            : new at([
                                                  v,
                                                  new mt(y, { delay: 2e3 }),
                                                  new mt(w, { delay: 5e3 }),
                                              ]);
                                    return new lt(
                                        new gt(new ht(_t(d), T, w)),
                                        r,
                                        {
                                            ttl: 18e5,
                                            timeline: t.timeline,
                                            useTLS: t.useTLS,
                                        },
                                    );
                                };
                                function yt() {
                                    var e = this;
                                    (e.timeline.info(
                                        e.buildTimelineMessage({
                                            transport:
                                                e.name +
                                                (e.options.useTLS ? `s` : ``),
                                        }),
                                    ),
                                        e.hooks.isInitialized()
                                            ? e.changeState(`initialized`)
                                            : e.hooks.file
                                              ? (e.changeState(`initializing`),
                                                c.load(
                                                    e.hooks.file,
                                                    {
                                                        useTLS: e.options
                                                            .useTLS,
                                                    },
                                                    function (t, n) {
                                                        e.hooks.isInitialized()
                                                            ? (e.changeState(
                                                                  `initialized`,
                                                              ),
                                                              n(!0))
                                                            : (t &&
                                                                  e.onError(t),
                                                              e.onClose(),
                                                              n(!1));
                                                    },
                                                ))
                                              : e.onClose());
                                }
                                let bt = {
                                    getRequest: function (e) {
                                        var t = new window.XDomainRequest();
                                        return (
                                            (t.ontimeout = function () {
                                                (e.emit(`error`, new m()),
                                                    e.close());
                                            }),
                                            (t.onerror = function (t) {
                                                (e.emit(`error`, t), e.close());
                                            }),
                                            (t.onprogress = function () {
                                                t.responseText &&
                                                    t.responseText.length > 0 &&
                                                    e.onChunk(
                                                        200,
                                                        t.responseText,
                                                    );
                                            }),
                                            (t.onload = function () {
                                                (t.responseText &&
                                                    t.responseText.length > 0 &&
                                                    e.onChunk(
                                                        200,
                                                        t.responseText,
                                                    ),
                                                    e.emit(`finished`, 200),
                                                    e.close());
                                            }),
                                            t
                                        );
                                    },
                                    abortRequest: function (e) {
                                        ((e.ontimeout =
                                            e.onerror =
                                            e.onprogress =
                                            e.onload =
                                                null),
                                            e.abort());
                                    },
                                };
                                class xt extends Oe {
                                    constructor(e, t, n) {
                                        (super(),
                                            (this.hooks = e),
                                            (this.method = t),
                                            (this.url = n));
                                    }
                                    start(e) {
                                        ((this.position = 0),
                                            (this.xhr =
                                                this.hooks.getRequest(this)),
                                            (this.unloader = () => {
                                                this.close();
                                            }),
                                            J.addUnloadListener(this.unloader),
                                            this.xhr.open(
                                                this.method,
                                                this.url,
                                                !0,
                                            ),
                                            this.xhr.setRequestHeader &&
                                                this.xhr.setRequestHeader(
                                                    `Content-Type`,
                                                    `application/json`,
                                                ),
                                            this.xhr.send(e));
                                    }
                                    close() {
                                        ((this.unloader &&=
                                            (J.removeUnloadListener(
                                                this.unloader,
                                            ),
                                            null)),
                                            (this.xhr &&=
                                                (this.hooks.abortRequest(
                                                    this.xhr,
                                                ),
                                                null)));
                                    }
                                    onChunk(e, t) {
                                        for (;;) {
                                            var n = this.advanceBuffer(t);
                                            if (n)
                                                this.emit(`chunk`, {
                                                    status: e,
                                                    data: n,
                                                });
                                            else break;
                                        }
                                        this.isBufferTooLong(t) &&
                                            this.emit(`buffer_too_long`);
                                    }
                                    advanceBuffer(e) {
                                        var t = e.slice(this.position),
                                            n = t.indexOf(`
`);
                                        return n === -1
                                            ? null
                                            : ((this.position += n + 1),
                                              t.slice(0, n));
                                    }
                                    isBufferTooLong(e) {
                                        return (
                                            this.position === e.length &&
                                            e.length > 262144
                                        );
                                    }
                                }
                                var St;
                                (function (e) {
                                    ((e[(e.CONNECTING = 0)] = `CONNECTING`),
                                        (e[(e.OPEN = 1)] = `OPEN`),
                                        (e[(e.CLOSED = 3)] = `CLOSED`));
                                })((St ||= {}));
                                let Ct = St;
                                var wt = 1;
                                class Tt {
                                    constructor(e, t) {
                                        ((this.hooks = e),
                                            (this.session =
                                                kt(1e3) + `/` + At(8)),
                                            (this.location = Et(t)),
                                            (this.readyState = Ct.CONNECTING),
                                            this.openStream());
                                    }
                                    send(e) {
                                        return this.sendRaw(
                                            JSON.stringify([e]),
                                        );
                                    }
                                    ping() {
                                        this.hooks.sendHeartbeat(this);
                                    }
                                    close(e, t) {
                                        this.onClose(e, t, !0);
                                    }
                                    sendRaw(e) {
                                        if (this.readyState === Ct.OPEN)
                                            try {
                                                return (
                                                    J.createSocketRequest(
                                                        `POST`,
                                                        q(
                                                            Dt(
                                                                this.location,
                                                                this.session,
                                                            ),
                                                        ),
                                                    ).start(e),
                                                    !0
                                                );
                                            } catch {
                                                return !1;
                                            }
                                        return !1;
                                    }
                                    reconnect() {
                                        (this.closeStream(), this.openStream());
                                    }
                                    onClose(e, t, n) {
                                        (this.closeStream(),
                                            (this.readyState = Ct.CLOSED),
                                            this.onclose &&
                                                this.onclose({
                                                    code: e,
                                                    reason: t,
                                                    wasClean: n,
                                                }));
                                    }
                                    onChunk(e) {
                                        if (e.status === 200) {
                                            this.readyState === Ct.OPEN &&
                                                this.onActivity();
                                            var t;
                                            switch (e.data.slice(0, 1)) {
                                                case `o`:
                                                    ((t = JSON.parse(
                                                        e.data.slice(1) || `{}`,
                                                    )),
                                                        this.onOpen(t));
                                                    break;
                                                case `a`:
                                                    t = JSON.parse(
                                                        e.data.slice(1) || `[]`,
                                                    );
                                                    for (
                                                        var n = 0;
                                                        n < t.length;
                                                        n++
                                                    )
                                                        this.onEvent(t[n]);
                                                    break;
                                                case `m`:
                                                    ((t = JSON.parse(
                                                        e.data.slice(1) ||
                                                            `null`,
                                                    )),
                                                        this.onEvent(t));
                                                    break;
                                                case `h`:
                                                    this.hooks.onHeartbeat(
                                                        this,
                                                    );
                                                    break;
                                                case `c`:
                                                    ((t = JSON.parse(
                                                        e.data.slice(1) || `[]`,
                                                    )),
                                                        this.onClose(
                                                            t[0],
                                                            t[1],
                                                            !0,
                                                        ));
                                            }
                                        }
                                    }
                                    onOpen(e) {
                                        this.readyState === Ct.CONNECTING
                                            ? (e &&
                                                  e.hostname &&
                                                  (this.location.base = Ot(
                                                      this.location.base,
                                                      e.hostname,
                                                  )),
                                              (this.readyState = Ct.OPEN),
                                              this.onopen && this.onopen())
                                            : this.onClose(
                                                  1006,
                                                  `Server lost session`,
                                                  !0,
                                              );
                                    }
                                    onEvent(e) {
                                        this.readyState === Ct.OPEN &&
                                            this.onmessage &&
                                            this.onmessage({ data: e });
                                    }
                                    onActivity() {
                                        this.onactivity && this.onactivity();
                                    }
                                    onError(e) {
                                        this.onerror && this.onerror(e);
                                    }
                                    openStream() {
                                        ((this.stream = J.createSocketRequest(
                                            `POST`,
                                            q(
                                                this.hooks.getReceiveURL(
                                                    this.location,
                                                    this.session,
                                                ),
                                            ),
                                        )),
                                            this.stream.bind(`chunk`, (e) => {
                                                this.onChunk(e);
                                            }),
                                            this.stream.bind(
                                                `finished`,
                                                (e) => {
                                                    this.hooks.onFinished(
                                                        this,
                                                        e,
                                                    );
                                                },
                                            ),
                                            this.stream.bind(
                                                `buffer_too_long`,
                                                () => {
                                                    this.reconnect();
                                                },
                                            ));
                                        try {
                                            this.stream.start();
                                        } catch (e) {
                                            P.defer(() => {
                                                (this.onError(e),
                                                    this.onClose(
                                                        1006,
                                                        `Could not start streaming`,
                                                        !1,
                                                    ));
                                            });
                                        }
                                    }
                                    closeStream() {
                                        this.stream &&=
                                            (this.stream.unbind_all(),
                                            this.stream.close(),
                                            null);
                                    }
                                }
                                function Et(e) {
                                    var t = /([^\?]*)\/*(\??.*)/.exec(e);
                                    return { base: t[1], queryString: t[2] };
                                }
                                function Dt(e, t) {
                                    return e.base + `/` + t + `/xhr_send`;
                                }
                                function q(e) {
                                    return (
                                        e +
                                        (e.indexOf(`?`) === -1 ? `?` : `&`) +
                                        `t=` +
                                        +new Date() +
                                        `&n=` +
                                        wt++
                                    );
                                }
                                function Ot(e, t) {
                                    var n =
                                        /(https?:\/\/)([^\/:]+)((\/|:)?.*)/.exec(
                                            e,
                                        );
                                    return n[1] + t + n[3];
                                }
                                function kt(e) {
                                    return J.randomInt(e);
                                }
                                function At(e) {
                                    for (var t = [], n = 0; n < e; n++)
                                        t.push(kt(32).toString(32));
                                    return t.join(``);
                                }
                                let jt = Tt,
                                    Mt = {
                                        getReceiveURL: function (e, t) {
                                            return (
                                                e.base +
                                                `/` +
                                                t +
                                                `/xhr_streaming` +
                                                e.queryString
                                            );
                                        },
                                        onHeartbeat: function (e) {
                                            e.sendRaw(`[]`);
                                        },
                                        sendHeartbeat: function (e) {
                                            e.sendRaw(`[]`);
                                        },
                                        onFinished: function (e, t) {
                                            e.onClose(
                                                1006,
                                                `Connection interrupted (` +
                                                    t +
                                                    `)`,
                                                !1,
                                            );
                                        },
                                    },
                                    Nt = {
                                        getReceiveURL: function (e, t) {
                                            return (
                                                e.base +
                                                `/` +
                                                t +
                                                `/xhr` +
                                                e.queryString
                                            );
                                        },
                                        onHeartbeat: function () {},
                                        sendHeartbeat: function (e) {
                                            e.sendRaw(`[]`);
                                        },
                                        onFinished: function (e, t) {
                                            t === 200
                                                ? e.reconnect()
                                                : e.onClose(
                                                      1006,
                                                      `Connection interrupted (` +
                                                          t +
                                                          `)`,
                                                      !1,
                                                  );
                                        },
                                    },
                                    Pt = {
                                        getRequest: function (e) {
                                            var t = new (J.getXHRAPI())();
                                            return (
                                                (t.onreadystatechange =
                                                    t.onprogress =
                                                        function () {
                                                            switch (
                                                                t.readyState
                                                            ) {
                                                                case 3:
                                                                    t.responseText &&
                                                                        t
                                                                            .responseText
                                                                            .length >
                                                                            0 &&
                                                                        e.onChunk(
                                                                            t.status,
                                                                            t.responseText,
                                                                        );
                                                                    break;
                                                                case 4:
                                                                    (t.responseText &&
                                                                        t
                                                                            .responseText
                                                                            .length >
                                                                            0 &&
                                                                        e.onChunk(
                                                                            t.status,
                                                                            t.responseText,
                                                                        ),
                                                                        e.emit(
                                                                            `finished`,
                                                                            t.status,
                                                                        ),
                                                                        e.close());
                                                            }
                                                        }),
                                                t
                                            );
                                        },
                                        abortRequest: function (e) {
                                            ((e.onreadystatechange = null),
                                                e.abort());
                                        },
                                    },
                                    Ft = {
                                        createStreamingSocket(e) {
                                            return this.createSocket(Mt, e);
                                        },
                                        createPollingSocket(e) {
                                            return this.createSocket(Nt, e);
                                        },
                                        createSocket(e, t) {
                                            return new jt(e, t);
                                        },
                                        createXHR(e, t) {
                                            return this.createRequest(Pt, e, t);
                                        },
                                        createRequest(e, t, n) {
                                            return new xt(e, t, n);
                                        },
                                    };
                                Ft.createXDR = function (e, t) {
                                    return this.createRequest(bt, e, t);
                                };
                                let J = {
                                    nextAuthCallbackID: 1,
                                    auth_callbacks: {},
                                    ScriptReceivers: i,
                                    DependenciesReceivers: s,
                                    getDefaultStrategy: vt,
                                    Transports: Ve,
                                    transportConnectionInitializer: yt,
                                    HTTPFactory: Ft,
                                    TimelineTransport: be,
                                    getXHRAPI() {
                                        return window.XMLHttpRequest;
                                    },
                                    getWebSocketAPI() {
                                        return (
                                            window.WebSocket ||
                                            window.MozWebSocket
                                        );
                                    },
                                    setup(e) {
                                        if (typeof window < `u`) {
                                            window.Pusher = e;
                                            var t = () => {
                                                this.onDocumentBody(e.ready);
                                            };
                                            window.JSON
                                                ? t()
                                                : c.load(`json2`, {}, t);
                                        }
                                    },
                                    getDocument() {
                                        return document;
                                    },
                                    getProtocol() {
                                        return this.getDocument().location
                                            .protocol;
                                    },
                                    getAuthorizers() {
                                        return { ajax: x, jsonp: ve };
                                    },
                                    onDocumentBody(e) {
                                        document.body
                                            ? e()
                                            : setTimeout(() => {
                                                  this.onDocumentBody(e);
                                              }, 0);
                                    },
                                    createJSONPRequest(e, t) {
                                        return new ye(e, t);
                                    },
                                    createScriptRequest(e) {
                                        return new V(e);
                                    },
                                    getLocalStorage() {
                                        try {
                                            return window.localStorage;
                                        } catch {
                                            return;
                                        }
                                    },
                                    createXHR() {
                                        return this.getXHRAPI()
                                            ? this.createXMLHttpRequest()
                                            : this.createMicrosoftXHR();
                                    },
                                    createXMLHttpRequest() {
                                        return new (this.getXHRAPI())();
                                    },
                                    createMicrosoftXHR() {
                                        return new ActiveXObject(
                                            `Microsoft.XMLHTTP`,
                                        );
                                    },
                                    getNetwork() {
                                        return Ue;
                                    },
                                    createWebSocket(e) {
                                        return new (this.getWebSocketAPI())(e);
                                    },
                                    createSocketRequest(e, t) {
                                        if (this.isXHRSupported())
                                            return this.HTTPFactory.createXHR(
                                                e,
                                                t,
                                            );
                                        if (
                                            this.isXDRSupported(
                                                t.indexOf(`https:`) === 0,
                                            )
                                        )
                                            return this.HTTPFactory.createXDR(
                                                e,
                                                t,
                                            );
                                        throw `Cross-origin HTTP requests are not supported`;
                                    },
                                    isXHRSupported() {
                                        var e = this.getXHRAPI();
                                        return (
                                            !!e &&
                                            new e().withCredentials !== void 0
                                        );
                                    },
                                    isXDRSupported(e) {
                                        var t = e ? `https:` : `http:`,
                                            n = this.getProtocol();
                                        return (
                                            !!window.XDomainRequest && n === t
                                        );
                                    },
                                    addUnloadListener(e) {
                                        window.addEventListener === void 0
                                            ? window.attachEvent !== void 0 &&
                                              window.attachEvent(`onunload`, e)
                                            : window.addEventListener(
                                                  `pagehide`,
                                                  e,
                                                  !1,
                                              );
                                    },
                                    removeUnloadListener(e) {
                                        window.addEventListener === void 0
                                            ? window.detachEvent !== void 0 &&
                                              window.detachEvent(`onunload`, e)
                                            : window.removeEventListener(
                                                  `pagehide`,
                                                  e,
                                                  !1,
                                              );
                                    },
                                    randomInt(e) {
                                        let t =
                                                window.crypto ||
                                                window.msCrypto,
                                            n = Math.floor(2 ** 32 / e) * e,
                                            r;
                                        do
                                            r = t.getRandomValues(
                                                new Uint32Array(1),
                                            )[0];
                                        while (r >= n);
                                        return r % e;
                                    },
                                };
                                var It;
                                (function (e) {
                                    ((e[(e.ERROR = 3)] = `ERROR`),
                                        (e[(e.INFO = 6)] = `INFO`),
                                        (e[(e.DEBUG = 7)] = `DEBUG`));
                                })((It ||= {}));
                                let Lt = It;
                                class Rt {
                                    constructor(e, t, n) {
                                        ((this.key = e),
                                            (this.session = t),
                                            (this.events = []),
                                            (this.options = n || {}),
                                            (this.sent = 0),
                                            (this.uniqueID = 0));
                                    }
                                    log(e, t) {
                                        e <= this.options.level &&
                                            (this.events.push(
                                                F({}, t, {
                                                    timestamp: P.now(),
                                                }),
                                            ),
                                            this.options.limit &&
                                                this.events.length >
                                                    this.options.limit &&
                                                this.events.shift());
                                    }
                                    error(e) {
                                        this.log(Lt.ERROR, e);
                                    }
                                    info(e) {
                                        this.log(Lt.INFO, e);
                                    }
                                    debug(e) {
                                        this.log(Lt.DEBUG, e);
                                    }
                                    isEmpty() {
                                        return this.events.length === 0;
                                    }
                                    send(e, t) {
                                        var n = F(
                                            {
                                                session: this.session,
                                                bundle: this.sent + 1,
                                                key: this.key,
                                                lib: `js`,
                                                version: this.options.version,
                                                cluster: this.options.cluster,
                                                features: this.options.features,
                                                timeline: this.events,
                                            },
                                            this.options.params,
                                        );
                                        return (
                                            (this.events = []),
                                            e(n, (e, n) => {
                                                (e || this.sent++,
                                                    t && t(e, n));
                                            }),
                                            !0
                                        );
                                    }
                                    generateUniqueID() {
                                        return (this.uniqueID++, this.uniqueID);
                                    }
                                }
                                class zt {
                                    constructor(e, t, n, r) {
                                        ((this.name = e),
                                            (this.priority = t),
                                            (this.transport = n),
                                            (this.options = r || {}));
                                    }
                                    isSupported() {
                                        return this.transport.isSupported({
                                            useTLS: this.options.useTLS,
                                        });
                                    }
                                    connect(e, t) {
                                        if (!this.isSupported())
                                            return Bt(new y(), t);
                                        if (this.priority < e)
                                            return Bt(new h(), t);
                                        var n = !1,
                                            r = this.transport.createConnection(
                                                this.name,
                                                this.priority,
                                                this.options.key,
                                                this.options,
                                            ),
                                            i = null,
                                            a = function () {
                                                (r.unbind(`initialized`, a),
                                                    r.connect());
                                            },
                                            o = function () {
                                                i = G.createHandshake(
                                                    r,
                                                    function (e) {
                                                        ((n = !0),
                                                            l(),
                                                            t(null, e));
                                                    },
                                                );
                                            },
                                            s = function (e) {
                                                (l(), t(e));
                                            },
                                            c = function () {
                                                l();
                                                var e = _e(r);
                                                t(new g(e));
                                            },
                                            l = function () {
                                                (r.unbind(`initialized`, a),
                                                    r.unbind(`open`, o),
                                                    r.unbind(`error`, s),
                                                    r.unbind(`closed`, c));
                                            };
                                        return (
                                            r.bind(`initialized`, a),
                                            r.bind(`open`, o),
                                            r.bind(`error`, s),
                                            r.bind(`closed`, c),
                                            r.initialize(),
                                            {
                                                abort: () => {
                                                    n ||
                                                        (l(),
                                                        i
                                                            ? i.close()
                                                            : r.close());
                                                },
                                                forceMinPriority: (e) => {
                                                    n ||
                                                        (this.priority < e &&
                                                            (i
                                                                ? i.close()
                                                                : r.close()));
                                                },
                                            }
                                        );
                                    }
                                }
                                function Bt(e, t) {
                                    return (
                                        P.defer(function () {
                                            t(e);
                                        }),
                                        {
                                            abort: function () {},
                                            forceMinPriority: function () {},
                                        }
                                    );
                                }
                                let { Transports: Vt } = J;
                                var Ht = function (e, t, n, r, i, a) {
                                        var o = Vt[n];
                                        if (!o) throw new v(n);
                                        var s =
                                                (!e.enabledTransports ||
                                                    L(
                                                        e.enabledTransports,
                                                        t,
                                                    ) !== -1) &&
                                                (!e.disabledTransports ||
                                                    L(
                                                        e.disabledTransports,
                                                        t,
                                                    ) === -1),
                                            c;
                                        return (
                                            s
                                                ? ((i = Object.assign(
                                                      {
                                                          ignoreNullOrigin:
                                                              e.ignoreNullOrigin,
                                                      },
                                                      i,
                                                  )),
                                                  (c = new zt(
                                                      t,
                                                      r,
                                                      a ? a.getAssistant(o) : o,
                                                      i,
                                                  )))
                                                : (c = Ut),
                                            c
                                        );
                                    },
                                    Ut = {
                                        isSupported: function () {
                                            return !1;
                                        },
                                        connect: function (e, t) {
                                            var n = P.defer(function () {
                                                t(new y());
                                            });
                                            return {
                                                abort: function () {
                                                    n.ensureAborted();
                                                },
                                                forceMinPriority:
                                                    function () {},
                                            };
                                        },
                                    };
                                function Wt(e) {
                                    if (e == null)
                                        throw `You must pass an options object`;
                                    if (e.cluster == null)
                                        throw `Options object must provide a cluster`;
                                    `disableStats` in e &&
                                        B.warn(
                                            `The disableStats option is deprecated in favor of enableStats`,
                                        );
                                }
                                let Gt = (e, t) => {
                                        var n =
                                            `socket_id=` +
                                            encodeURIComponent(e.socketId);
                                        for (var r in t.params)
                                            n +=
                                                `&` +
                                                encodeURIComponent(r) +
                                                `=` +
                                                encodeURIComponent(t.params[r]);
                                        if (t.paramsProvider != null) {
                                            let e = t.paramsProvider();
                                            for (var r in e)
                                                n +=
                                                    `&` +
                                                    encodeURIComponent(r) +
                                                    `=` +
                                                    encodeURIComponent(e[r]);
                                        }
                                        return n;
                                    },
                                    Kt = (e) => {
                                        if (
                                            J.getAuthorizers()[e.transport] ===
                                            void 0
                                        )
                                            throw `'${e.transport}' is not a recognized auth transport`;
                                        return (t, n) => {
                                            let r = Gt(t, e);
                                            J.getAuthorizers()[e.transport](
                                                J,
                                                r,
                                                e,
                                                d.UserAuthentication,
                                                n,
                                            );
                                        };
                                    },
                                    qt = (e, t) => {
                                        var n =
                                            `socket_id=` +
                                            encodeURIComponent(e.socketId);
                                        for (var r in ((n +=
                                            `&channel_name=` +
                                            encodeURIComponent(e.channelName)),
                                        t.params))
                                            n +=
                                                `&` +
                                                encodeURIComponent(r) +
                                                `=` +
                                                encodeURIComponent(t.params[r]);
                                        if (t.paramsProvider != null) {
                                            let e = t.paramsProvider();
                                            for (var r in e)
                                                n +=
                                                    `&` +
                                                    encodeURIComponent(r) +
                                                    `=` +
                                                    encodeURIComponent(e[r]);
                                        }
                                        return n;
                                    },
                                    Jt = (e) => {
                                        if (
                                            J.getAuthorizers()[e.transport] ===
                                            void 0
                                        )
                                            throw `'${e.transport}' is not a recognized auth transport`;
                                        return (t, n) => {
                                            let r = qt(t, e);
                                            J.getAuthorizers()[e.transport](
                                                J,
                                                r,
                                                e,
                                                d.ChannelAuthorization,
                                                n,
                                            );
                                        };
                                    },
                                    Yt = (e, t, n) => {
                                        let r = {
                                            authTransport: t.transport,
                                            authEndpoint: t.endpoint,
                                            auth: {
                                                params: t.params,
                                                headers: t.headers,
                                            },
                                        };
                                        return (t, i) => {
                                            n(
                                                e.channel(t.channelName),
                                                r,
                                            ).authorize(t.socketId, i);
                                        };
                                    };
                                function Xt(e, t) {
                                    let n = {
                                        activityTimeout:
                                            e.activityTimeout ||
                                            a.activityTimeout,
                                        cluster: e.cluster,
                                        httpPath: e.httpPath || a.httpPath,
                                        httpPort: e.httpPort || a.httpPort,
                                        httpsPort: e.httpsPort || a.httpsPort,
                                        pongTimeout:
                                            e.pongTimeout || a.pongTimeout,
                                        statsHost: e.statsHost || a.stats_host,
                                        unavailableTimeout:
                                            e.unavailableTimeout ||
                                            a.unavailableTimeout,
                                        wsPath: e.wsPath || a.wsPath,
                                        wsPort: e.wsPort || a.wsPort,
                                        wssPort: e.wssPort || a.wssPort,
                                        enableStats: en(e),
                                        httpHost: Zt(e),
                                        useTLS: $t(e),
                                        wsHost: Y(e),
                                        userAuthenticator: nn(e),
                                        channelAuthorizer: an(e, t),
                                    };
                                    return (
                                        `disabledTransports` in e &&
                                            (n.disabledTransports =
                                                e.disabledTransports),
                                        `enabledTransports` in e &&
                                            (n.enabledTransports =
                                                e.enabledTransports),
                                        `ignoreNullOrigin` in e &&
                                            (n.ignoreNullOrigin =
                                                e.ignoreNullOrigin),
                                        `timelineParams` in e &&
                                            (n.timelineParams =
                                                e.timelineParams),
                                        `nacl` in e && (n.nacl = e.nacl),
                                        n
                                    );
                                }
                                function Zt(e) {
                                    return e.httpHost
                                        ? e.httpHost
                                        : e.cluster
                                          ? `sockjs-${e.cluster}.pusher.com`
                                          : a.httpHost;
                                }
                                function Y(e) {
                                    return e.wsHost ? e.wsHost : Qt(e.cluster);
                                }
                                function Qt(e) {
                                    return `ws-${e}.pusher.com`;
                                }
                                function $t(e) {
                                    return (
                                        J.getProtocol() === `https:` ||
                                        e.forceTLS !== !1
                                    );
                                }
                                function en(e) {
                                    return `enableStats` in e
                                        ? e.enableStats
                                        : `disableStats` in e &&
                                              !e.disableStats;
                                }
                                let tn = (e) =>
                                    `customHandler` in e &&
                                    e.customHandler != null;
                                function nn(e) {
                                    let t = Object.assign(
                                        Object.assign({}, a.userAuthentication),
                                        e.userAuthentication,
                                    );
                                    return tn(t) ? t.customHandler : Kt(t);
                                }
                                function rn(e, t) {
                                    let n;
                                    return (
                                        `channelAuthorization` in e
                                            ? (n = Object.assign(
                                                  Object.assign(
                                                      {},
                                                      a.channelAuthorization,
                                                  ),
                                                  e.channelAuthorization,
                                              ))
                                            : ((n = {
                                                  transport:
                                                      e.authTransport ||
                                                      a.authTransport,
                                                  endpoint:
                                                      e.authEndpoint ||
                                                      a.authEndpoint,
                                              }),
                                              `auth` in e &&
                                                  (`params` in e.auth &&
                                                      (n.params =
                                                          e.auth.params),
                                                  `headers` in e.auth &&
                                                      (n.headers =
                                                          e.auth.headers)),
                                              `authorizer` in e &&
                                                  (n.customHandler = Yt(
                                                      t,
                                                      n,
                                                      e.authorizer,
                                                  ))),
                                        n
                                    );
                                }
                                function an(e, t) {
                                    let n = rn(e, t);
                                    return tn(n) ? n.customHandler : Jt(n);
                                }
                                class on extends Oe {
                                    constructor(e) {
                                        (super(function (e, t) {
                                            B.debug(
                                                `No callbacks on watchlist events for ${e}`,
                                            );
                                        }),
                                            (this.pusher = e),
                                            this.bindWatchlistInternalEvent());
                                    }
                                    handleEvent(e) {
                                        e.data.events.forEach((e) => {
                                            this.emit(e.name, e);
                                        });
                                    }
                                    bindWatchlistInternalEvent() {
                                        this.pusher.connection.bind(
                                            `message`,
                                            (e) => {
                                                e.event ===
                                                    `pusher_internal:watchlist_events` &&
                                                    this.handleEvent(e);
                                            },
                                        );
                                    }
                                }
                                function sn() {
                                    let e, t;
                                    return {
                                        promise: new Promise((n, r) => {
                                            ((e = n), (t = r));
                                        }),
                                        resolve: e,
                                        reject: t,
                                    };
                                }
                                let cn = sn;
                                class ln extends Oe {
                                    constructor(e) {
                                        (super(function (e, t) {
                                            B.debug(
                                                `No callbacks on user for ` + e,
                                            );
                                        }),
                                            (this.signin_requested = !1),
                                            (this.user_data = null),
                                            (this.serverToUserChannel = null),
                                            (this.signinDonePromise = null),
                                            (this._signinDoneResolve = null),
                                            (this._onAuthorize = (e, t) => {
                                                e
                                                    ? (B.warn(
                                                          `Error during signin: ${e}`,
                                                      ),
                                                      this.emit(
                                                          `pusher:signin_error`,
                                                          Object.assign(
                                                              {},
                                                              {
                                                                  type: `AuthError`,
                                                                  error: e.message,
                                                              },
                                                              e instanceof b
                                                                  ? {
                                                                        status: e.status,
                                                                    }
                                                                  : {},
                                                          ),
                                                      ),
                                                      this._cleanup())
                                                    : this.pusher.send_event(
                                                          `pusher:signin`,
                                                          {
                                                              auth: t.auth,
                                                              user_data:
                                                                  t.user_data,
                                                          },
                                                      );
                                            }),
                                            (this.pusher = e),
                                            this.pusher.connection.bind(
                                                `state_change`,
                                                ({
                                                    previous: e,
                                                    current: t,
                                                }) => {
                                                    (e !== `connected` &&
                                                        t === `connected` &&
                                                        this._signin(),
                                                        e === `connected` &&
                                                            t !== `connected` &&
                                                            (this._cleanup(),
                                                            this._newSigninPromiseIfNeeded()));
                                                },
                                            ),
                                            (this.watchlist = new on(e)),
                                            this.pusher.connection.bind(
                                                `message`,
                                                (e) => {
                                                    (e.event ===
                                                        `pusher:signin_success` &&
                                                        this._onSigninSuccess(
                                                            e.data,
                                                        ),
                                                        this.serverToUserChannel &&
                                                            this
                                                                .serverToUserChannel
                                                                .name ===
                                                                e.channel &&
                                                            this.serverToUserChannel.handleEvent(
                                                                e,
                                                            ));
                                                },
                                            ));
                                    }
                                    signin() {
                                        this.signin_requested ||
                                            ((this.signin_requested = !0),
                                            this._signin());
                                    }
                                    _signin() {
                                        this.signin_requested &&
                                            (this._newSigninPromiseIfNeeded(),
                                            this.pusher.connection.state ===
                                                `connected` &&
                                                this.pusher.config.userAuthenticator(
                                                    {
                                                        socketId:
                                                            this.pusher
                                                                .connection
                                                                .socket_id,
                                                    },
                                                    this._onAuthorize,
                                                ));
                                    }
                                    _onSigninSuccess(e) {
                                        try {
                                            this.user_data = JSON.parse(
                                                e.user_data,
                                            );
                                        } catch {
                                            (B.error(
                                                `Failed parsing user data after signin: ${e.user_data}`,
                                            ),
                                                this._cleanup());
                                            return;
                                        }
                                        typeof this.user_data.id != `string` ||
                                        this.user_data.id === ``
                                            ? (B.error(
                                                  `user_data doesn't contain an id. user_data: ${this.user_data}`,
                                              ),
                                              this._cleanup())
                                            : (this._signinDoneResolve(),
                                              this._subscribeChannels());
                                    }
                                    _subscribeChannels() {
                                        let e = (e) => {
                                            e.subscriptionPending &&
                                            e.subscriptionCancelled
                                                ? e.reinstateSubscription()
                                                : !e.subscriptionPending &&
                                                  this.pusher.connection
                                                      .state === `connected` &&
                                                  e.subscribe();
                                        };
                                        ((this.serverToUserChannel = new Ye(
                                            `#server-to-user-${this.user_data.id}`,
                                            this.pusher,
                                        )),
                                            this.serverToUserChannel.bind_global(
                                                (e, t) => {
                                                    e.indexOf(
                                                        `pusher_internal:`,
                                                    ) !== 0 &&
                                                        e.indexOf(`pusher:`) !==
                                                            0 &&
                                                        this.emit(e, t);
                                                },
                                            ),
                                            e(this.serverToUserChannel));
                                    }
                                    _cleanup() {
                                        ((this.user_data = null),
                                            (this.serverToUserChannel &&=
                                                (this.serverToUserChannel.unbind_all(),
                                                this.serverToUserChannel.disconnect(),
                                                null)),
                                            this.signin_requested &&
                                                this._signinDoneResolve());
                                    }
                                    _newSigninPromiseIfNeeded() {
                                        if (
                                            !this.signin_requested ||
                                            (this.signinDonePromise &&
                                                !this.signinDonePromise.done)
                                        )
                                            return;
                                        let {
                                            promise: e,
                                            resolve: t,
                                            reject: n,
                                        } = cn();
                                        e.done = !1;
                                        let r = () => {
                                            e.done = !0;
                                        };
                                        (e.then(r).catch(r),
                                            (this.signinDonePromise = e),
                                            (this._signinDoneResolve = t));
                                    }
                                }
                                class X {
                                    static ready() {
                                        X.isReady = !0;
                                        for (
                                            var e = 0, t = X.instances.length;
                                            e < t;
                                            e++
                                        )
                                            X.instances[e].connect();
                                    }
                                    static getClientFeatures() {
                                        return ie(
                                            ue(
                                                { ws: J.Transports.ws },
                                                function (e) {
                                                    return e.isSupported({});
                                                },
                                            ),
                                        );
                                    }
                                    constructor(e, t) {
                                        (dn(e),
                                            Wt(t),
                                            (this.key = e),
                                            (this.options = t),
                                            (this.config = Xt(
                                                this.options,
                                                this,
                                            )),
                                            (this.channels =
                                                G.createChannels()),
                                            (this.global_emitter = new Oe()),
                                            (this.sessionID = J.randomInt(1e9)),
                                            (this.timeline = new Rt(
                                                this.key,
                                                this.sessionID,
                                                {
                                                    cluster:
                                                        this.config.cluster,
                                                    features:
                                                        X.getClientFeatures(),
                                                    params:
                                                        this.config
                                                            .timelineParams ||
                                                        {},
                                                    limit: 50,
                                                    level: Lt.INFO,
                                                    version: a.VERSION,
                                                },
                                            )),
                                            this.config.enableStats &&
                                                (this.timelineSender =
                                                    G.createTimelineSender(
                                                        this.timeline,
                                                        {
                                                            host: this.config
                                                                .statsHost,
                                                            path:
                                                                `/timeline/v2/` +
                                                                J
                                                                    .TimelineTransport
                                                                    .name,
                                                        },
                                                    )));
                                        var n = (e) =>
                                            J.getDefaultStrategy(
                                                this.config,
                                                e,
                                                Ht,
                                            );
                                        ((this.connection =
                                            G.createConnectionManager(
                                                this.key,
                                                {
                                                    getStrategy: n,
                                                    timeline: this.timeline,
                                                    activityTimeout:
                                                        this.config
                                                            .activityTimeout,
                                                    pongTimeout:
                                                        this.config.pongTimeout,
                                                    unavailableTimeout:
                                                        this.config
                                                            .unavailableTimeout,
                                                    useTLS: !!this.config
                                                        .useTLS,
                                                },
                                            )),
                                            this.connection.bind(
                                                `connected`,
                                                () => {
                                                    (this.subscribeAll(),
                                                        this.timelineSender &&
                                                            this.timelineSender.send(
                                                                this.connection.isUsingTLS(),
                                                            ));
                                                },
                                            ),
                                            this.connection.bind(
                                                `message`,
                                                (e) => {
                                                    var t =
                                                        e.event.indexOf(
                                                            `pusher_internal:`,
                                                        ) === 0;
                                                    if (e.channel) {
                                                        var n = this.channel(
                                                            e.channel,
                                                        );
                                                        n && n.handleEvent(e);
                                                    }
                                                    t ||
                                                        this.global_emitter.emit(
                                                            e.event,
                                                            e.data,
                                                        );
                                                },
                                            ),
                                            this.connection.bind(
                                                `connecting`,
                                                () => {
                                                    this.channels.disconnect();
                                                },
                                            ),
                                            this.connection.bind(
                                                `disconnected`,
                                                () => {
                                                    this.channels.disconnect();
                                                },
                                            ),
                                            this.connection.bind(
                                                `error`,
                                                (e) => {
                                                    B.warn(e);
                                                },
                                            ),
                                            X.instances.push(this),
                                            this.timeline.info({
                                                instances: X.instances.length,
                                            }),
                                            (this.user = new ln(this)),
                                            X.isReady && this.connect());
                                    }
                                    switchCluster(e) {
                                        let { appKey: t, cluster: n } = e;
                                        ((this.key = t),
                                            (this.options = Object.assign(
                                                Object.assign({}, this.options),
                                                { cluster: n },
                                            )),
                                            (this.config = Xt(
                                                this.options,
                                                this,
                                            )),
                                            this.connection.switchCluster(
                                                this.key,
                                            ));
                                    }
                                    channel(e) {
                                        return this.channels.find(e);
                                    }
                                    allChannels() {
                                        return this.channels.all();
                                    }
                                    connect() {
                                        if (
                                            (this.connection.connect(),
                                            this.timelineSender &&
                                                !this.timelineSenderTimer)
                                        ) {
                                            var e =
                                                    this.connection.isUsingTLS(),
                                                t = this.timelineSender;
                                            this.timelineSenderTimer = new re(
                                                6e4,
                                                function () {
                                                    t.send(e);
                                                },
                                            );
                                        }
                                    }
                                    disconnect() {
                                        (this.connection.disconnect(),
                                            (this.timelineSenderTimer &&=
                                                (this.timelineSenderTimer.ensureAborted(),
                                                null)));
                                    }
                                    bind(e, t, n) {
                                        return (
                                            this.global_emitter.bind(e, t, n),
                                            this
                                        );
                                    }
                                    unbind(e, t, n) {
                                        return (
                                            this.global_emitter.unbind(e, t, n),
                                            this
                                        );
                                    }
                                    bind_global(e) {
                                        return (
                                            this.global_emitter.bind_global(e),
                                            this
                                        );
                                    }
                                    unbind_global(e) {
                                        return (
                                            this.global_emitter.unbind_global(
                                                e,
                                            ),
                                            this
                                        );
                                    }
                                    unbind_all(e) {
                                        return (
                                            this.global_emitter.unbind_all(),
                                            this
                                        );
                                    }
                                    subscribeAll() {
                                        for (var e in this.channels.channels)
                                            this.channels.channels.hasOwnProperty(
                                                e,
                                            ) && this.subscribe(e);
                                    }
                                    subscribe(e) {
                                        var t = this.channels.add(e, this);
                                        return (
                                            t.subscriptionPending &&
                                            t.subscriptionCancelled
                                                ? t.reinstateSubscription()
                                                : !t.subscriptionPending &&
                                                  this.connection.state ===
                                                      `connected` &&
                                                  t.subscribe(),
                                            t
                                        );
                                    }
                                    unsubscribe(e) {
                                        var t = this.channels.find(e);
                                        t && t.subscriptionPending
                                            ? t.cancelSubscription()
                                            : ((t = this.channels.remove(e)),
                                              t &&
                                                  t.subscribed &&
                                                  t.unsubscribe());
                                    }
                                    send_event(e, t, n) {
                                        return this.connection.send_event(
                                            e,
                                            t,
                                            n,
                                        );
                                    }
                                    shouldUseTLS() {
                                        return this.config.useTLS;
                                    }
                                    signin() {
                                        this.user.signin();
                                    }
                                }
                                ((X.instances = []),
                                    (X.isReady = !1),
                                    (X.logToConsole = !1),
                                    (X.Runtime = J),
                                    (X.ScriptReceivers = J.ScriptReceivers),
                                    (X.DependenciesReceivers =
                                        J.DependenciesReceivers),
                                    (X.auth_callbacks = J.auth_callbacks));
                                let un = X;
                                function dn(e) {
                                    if (e == null)
                                        throw `You must pass your app key when you instantiate Pusher.`;
                                }
                                J.setup(X);
                            },
                        },
                        t = {};
                    function n(r) {
                        var i = t[r];
                        if (i !== void 0) return i.exports;
                        var a = (t[r] = { exports: {} });
                        return (
                            e[r].call(a.exports, a, a.exports, n), a.exports
                        );
                    }
                    return (
                        (n.d = (e, t) => {
                            for (var r in t)
                                n.o(t, r) &&
                                    !n.o(e, r) &&
                                    Object.defineProperty(e, r, {
                                        enumerable: !0,
                                        get: t[r],
                                    });
                        }),
                        (n.o = (e, t) =>
                            Object.prototype.hasOwnProperty.call(e, t)),
                        n(721)
                    );
                })(),
            );
        })(),
        1,
    ),
    qh = `7afaac7e53dfea2452c9`,
    Jh = `ap1`,
    Yh = null;
function Xh() {
    return (
        Yh === null &&
            ((window.Pusher = Kh.default),
            (Yh = new Gh({
                broadcaster: `pusher`,
                key: qh,
                cluster: Jh,
                forceTLS: !0,
            }))),
        Yh
    );
}
function Zh(e) {
    let t = (0, mp.c)(3),
        n,
        r;
    (t[0] === e
        ? ((n = t[1]), (r = t[2]))
        : ((n = () => {
              if (e == null || e === ``) return;
              let t = Xh();
              if (t === null) return;
              let n = `App.Models.User.${e}`,
                  r = null;
              return (
                  t.private(n).listen(`.finance.updated`, () => {
                      (r !== null && clearTimeout(r),
                          (r = setTimeout(() => {
                              ((r = null), f.reload());
                          }, 250)));
                  }),
                  () => {
                      (r !== null && clearTimeout(r), t.leave(n));
                  }
              );
          }),
          (r = [e]),
          (t[0] = e),
          (t[1] = n),
          (t[2] = r)),
        (0, v.useEffect)(n, r));
}
var Qh = { duration: 0.28, ease: `easeOut` },
    $h = {
        hidden: { opacity: 0, y: 14 },
        visible: { opacity: 1, y: 0, transition: Qh },
    },
    eg = {
        hidden: {},
        visible: { transition: { staggerChildren: 0.06, delayChildren: 0.04 } },
    },
    tg = {
        hidden: { opacity: 0, y: 12 },
        visible: { opacity: 1, y: 0, transition: Qh },
    },
    ng = `tabunganku:sidebar-collapsed`,
    rg = `tabunganku:sidebar-width`,
    ig = 76,
    ag = 240,
    og = 420,
    sg = 288;
function cg(e) {
    try {
        return localStorage.getItem(e);
    } catch {
        return null;
    }
}
function lg(e, t) {
    try {
        localStorage.setItem(e, t);
    } catch {
        return;
    }
}
function ug() {
    let e = Number(cg(rg));
    return Number.isFinite(e) && e >= ag && e <= og ? e : sg;
}
function dg(e) {
    let t = (0, mp.c)(138),
        { title: n, children: i } = e,
        { auth: a, notifications: s } = l().props,
        { url: c } = l(),
        [u, m] = (0, v.useState)(!1),
        [h, g] = (0, v.useState)(mg),
        [y, b] = (0, v.useState)(ug),
        [x, S] = (0, v.useState)(!1),
        [C, w] = (0, v.useState)(!1),
        [T, E] = (0, v.useState)(!1),
        D;
    t[0] === c ? (D = t[1]) : ((D = c.split(`?`)), (t[0] = c), (t[1] = D));
    let O = D[0],
        k;
    t[2] === a.user?.features
        ? (k = t[3])
        : ((k = a.user?.features ?? []), (t[2] = a.user?.features), (t[3] = k));
    let A;
    t[4] === k ? (A = t[5]) : ((A = new Set(k)), (t[4] = k), (t[5] = A));
    let j = A;
    Zh(a.user?.id);
    let ee, te;
    (t[6] === h
        ? ((ee = t[7]), (te = t[8]))
        : ((ee = () => {
              lg(ng, h ? `1` : `0`);
          }),
          (te = [h]),
          (t[6] = h),
          (t[7] = ee),
          (t[8] = te)),
        (0, v.useEffect)(ee, te));
    let ne, M;
    (t[9] === y
        ? ((ne = t[10]), (M = t[11]))
        : ((ne = () => {
              lg(rg, String(y));
          }),
          (M = [y]),
          (t[9] = y),
          (t[10] = ne),
          (t[11] = M)),
        (0, v.useEffect)(ne, M));
    let N, re;
    (t[12] === u
        ? ((N = t[13]), (re = t[14]))
        : ((N = () => {
              if (!u) return;
              let e = function (e) {
                  e.key === `Escape` && m(!1);
              };
              return (
                  document.addEventListener(`keydown`, e),
                  () => document.removeEventListener(`keydown`, e)
              );
          }),
          (re = [u]),
          (t[12] = u),
          (t[13] = N),
          (t[14] = re)),
        (0, v.useEffect)(N, re));
    let P;
    t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((P = {
              label: `Dashboard`,
              href: p.url(),
              icon: `fa-chart-pie`,
              feature: `dashboard`,
          }),
          (t[15] = P))
        : (P = t[15]);
    let F;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((F = {
              label: `Pencatatan`,
              href: qp.url(),
              icon: `fa-pen-to-square`,
              feature: `transactions`,
          }),
          (t[16] = F))
        : (F = t[16]);
    let I;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((I = {
              label: `Harian`,
              href: Yp.url(),
              icon: `fa-calendar-day`,
              feature: `daily`,
          }),
          (t[17] = I))
        : (I = t[17]);
    let L;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((L = {
              label: `Bulanan`,
              href: Zp.url(),
              icon: `fa-calendar-days`,
              feature: `monthly`,
          }),
          (t[18] = L))
        : (L = t[18]);
    let R;
    t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = {
              label: `Transaksi Rutin`,
              href: $p.url(),
              icon: `fa-repeat`,
              feature: `routine`,
          }),
          (t[19] = R))
        : (R = t[19]);
    let ie;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ie = {
              label: `Tabungan`,
              href: zp.url(),
              icon: `fa-piggy-bank`,
              feature: `savings`,
          }),
          (t[20] = ie))
        : (ie = t[20]);
    let ae;
    t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ae = { label: `Profil`, href: Fp.url(), icon: `fa-user-gear` }),
          (t[21] = ae))
        : (ae = t[21]);
    let oe;
    t[22] === a.user?.is_admin
        ? (oe = t[23])
        : ((oe = [
              P,
              F,
              I,
              L,
              R,
              ie,
              ae,
              ...(a.user?.is_admin
                  ? [
                        {
                            label: `Kelola User`,
                            href: kp.url(),
                            icon: `fa-users-gear`,
                        },
                        {
                            label: `Akses Fitur`,
                            href: hp.url(),
                            icon: `fa-key`,
                        },
                    ]
                  : []),
          ]),
          (t[22] = a.user?.is_admin),
          (t[23] = oe));
    let se;
    t[24] !== j || t[25] !== a.user?.is_admin || t[26] !== oe
        ? ((se = oe.filter(
              (e) => !e.feature || a.user?.is_admin || j.has(e.feature),
          )),
          (t[24] = j),
          (t[25] = a.user?.is_admin),
          (t[26] = oe),
          (t[27] = se))
        : (se = t[27]);
    let ce = se,
        le = a.user?.name ?? ``,
        ue;
    t[28] === le
        ? (ue = t[29])
        : ((ue = le.split(` `).filter(Boolean).slice(0, 2).map(pg).join(``)),
          (t[28] = le),
          (t[29] = ue));
    let de = ue,
        fe;
    t[30] === y
        ? (fe = t[31])
        : ((fe = function (e) {
              e.preventDefault();
              let t = e.clientX,
                  n = y;
              (S(!0),
                  (document.body.style.userSelect = `none`),
                  (document.body.style.cursor = `col-resize`));
              let r = function (e) {
                  let r = Math.min(og, Math.max(ag, n + e.clientX - t));
                  b(r);
              };
              function i() {
                  (S(!1),
                      (document.body.style.userSelect = ``),
                      (document.body.style.cursor = ``),
                      window.removeEventListener(`pointermove`, r),
                      window.removeEventListener(`pointerup`, i));
              }
              (window.addEventListener(`pointermove`, r),
                  window.addEventListener(`pointerup`, i));
          }),
          (t[30] = y),
          (t[31] = fe));
    let pe = fe,
        me;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((me = function () {
              (E(!0), f.post(xp.url(), {}, { onFinish: () => E(!1) }));
          }),
          (t[32] = me))
        : (me = t[32]);
    let he = me,
        ge = `${h ? ig : y}px`,
        _e;
    t[33] === ge
        ? (_e = t[34])
        : ((_e = { '--sidebar-width': ge }), (t[33] = ge), (t[34] = _e));
    let z = _e,
        B;
    t[35] === u
        ? (B = t[36])
        : ((B = u
              ? (0, _.jsx)(fp.div, {
                    className: `fixed inset-0 z-40 bg-slate-900/40 lg:hidden`,
                    onClick: () => m(!1),
                    initial: { opacity: 0 },
                    animate: { opacity: 1 },
                    exit: { opacity: 0 },
                    transition: { duration: 0.18 },
                    'aria-hidden': `true`,
                })
              : null),
          (t[35] = u),
          (t[36] = B));
    let ve;
    t[37] === B
        ? (ve = t[38])
        : ((ve = (0, _.jsx)(of, { children: B })), (t[37] = B), (t[38] = ve));
    let V = `group fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-brand-100 bg-white lg:w-[var(--sidebar-width)] lg:translate-x-0 ${u ? `translate-x-0` : `-translate-x-full`} ${x ? `transition-none` : `transition-[width,transform] duration-200`}`,
        ye = `flex h-20 shrink-0 items-center justify-between gap-3 border-b border-brand-100 px-5 ${h ? `lg:justify-center lg:px-2` : ``}`,
        be = `brand-logo h-10 w-auto ${h ? `lg:hidden` : ``}`,
        xe;
    t[39] === be
        ? (xe = t[40])
        : ((xe = (0, _.jsx)(`img`, {
              src: `/logo.webp`,
              alt: `Tabunganku Invest`,
              className: be,
              width: 220,
              height: 110,
          })),
          (t[39] = be),
          (t[40] = xe));
    let Se;
    t[41] === h
        ? (Se = t[42])
        : ((Se = h
              ? (0, _.jsx)(`span`, {
                    className: `hidden h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-lg text-brand-700 lg:flex`,
                    children: (0, _.jsx)(`i`, {
                        className: `fa-solid fa-piggy-bank`,
                        'aria-hidden': `true`,
                    }),
                })
              : null),
          (t[41] = h),
          (t[42] = Se));
    let Ce;
    t[43] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ce = () => m(!1)), (t[43] = Ce))
        : (Ce = t[43]);
    let we;
    t[44] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((we = (0, _.jsx)(`button`, {
              type: `button`,
              onClick: Ce,
              className: `flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 lg:hidden`,
              'aria-label': `Tutup menu`,
              children: (0, _.jsx)(`i`, {
                  className: `fa-solid fa-xmark`,
                  'aria-hidden': `true`,
              }),
          })),
          (t[44] = we))
        : (we = t[44]);
    let Te;
    t[45] !== ye || t[46] !== xe || t[47] !== Se
        ? ((Te = (0, _.jsxs)(`div`, { className: ye, children: [xe, Se, we] })),
          (t[45] = ye),
          (t[46] = xe),
          (t[47] = Se),
          (t[48] = Te))
        : (Te = t[48]);
    let Ee;
    t[49] !== h || t[50] !== ce || t[51] !== O
        ? ((Ee = (0, _.jsx)(fp.nav, {
              className: `flex-1 space-y-1 overflow-x-hidden overflow-y-auto p-4`,
              variants: eg,
              initial: `hidden`,
              animate: `visible`,
              children: ce.map((e) => {
                  let t = O === e.href;
                  return (0, _.jsx)(
                      fp.div,
                      {
                          variants: tg,
                          children: (0, _.jsxs)(d, {
                              href: e.href,
                              onClick: () => m(!1),
                              title: h ? e.label : void 0,
                              className: `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition ${h ? `lg:justify-center lg:px-0` : ``} ${t ? `bg-brand-50 text-brand-700` : `text-slate-600 hover:bg-slate-50 hover:text-navy-900`}`,
                              children: [
                                  (0, _.jsx)(`i`, {
                                      className: `fa-solid ${e.icon} w-4 shrink-0 text-center`,
                                      'aria-hidden': `true`,
                                  }),
                                  (0, _.jsx)(`span`, {
                                      className: h ? `lg:hidden` : void 0,
                                      children: e.label,
                                  }),
                              ],
                          }),
                      },
                      e.href,
                  );
              }),
          })),
          (t[49] = h),
          (t[50] = ce),
          (t[51] = O),
          (t[52] = Ee))
        : (Ee = t[52]);
    let De = `shrink-0 border-t border-brand-100 p-4 ${h ? `lg:px-2` : ``}`,
        Oe = `flex items-center gap-3 ${h ? `lg:hidden` : ``}`,
        ke;
    t[53] === de
        ? (ke = t[54])
        : ((ke = (0, _.jsx)(`span`, {
              className: `flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-sm font-semibold text-brand-700`,
              children: de,
          })),
          (t[53] = de),
          (t[54] = ke));
    let Ae = a.user?.name,
        je;
    t[55] === Ae
        ? (je = t[56])
        : ((je = (0, _.jsx)(`p`, {
              className: `truncate text-sm font-semibold text-navy-900`,
              children: Ae,
          })),
          (t[55] = Ae),
          (t[56] = je));
    let Me = a.user?.email,
        Ne;
    t[57] === Me
        ? (Ne = t[58])
        : ((Ne = (0, _.jsx)(`p`, {
              className: `truncate text-xs text-slate-500`,
              children: Me,
          })),
          (t[57] = Me),
          (t[58] = Ne));
    let Pe;
    t[59] !== je || t[60] !== Ne
        ? ((Pe = (0, _.jsxs)(`div`, {
              className: `min-w-0 flex-1`,
              children: [je, Ne],
          })),
          (t[59] = je),
          (t[60] = Ne),
          (t[61] = Pe))
        : (Pe = t[61]);
    let Fe;
    t[62] !== Oe || t[63] !== ke || t[64] !== Pe
        ? ((Fe = (0, _.jsxs)(`div`, { className: Oe, children: [ke, Pe] })),
          (t[62] = Oe),
          (t[63] = ke),
          (t[64] = Pe),
          (t[65] = Fe))
        : (Fe = t[65]);
    let Ie;
    t[66] !== h || t[67] !== de
        ? ((Ie = h
              ? (0, _.jsx)(`span`, {
                    className: `mx-auto hidden h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-sm font-semibold text-brand-700 lg:flex`,
                    children: de,
                })
              : null),
          (t[66] = h),
          (t[67] = de),
          (t[68] = Ie))
        : (Ie = t[68]);
    let Le;
    t[69] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Le = () => w(!0)), (t[69] = Le))
        : (Le = t[69]);
    let Re = h ? `Keluar` : void 0,
        ze = `mt-3 flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600 ${h ? `w-full lg:mx-auto lg:mt-2 lg:w-10 lg:gap-0` : `w-full`}`,
        Be;
    t[70] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Be = (0, _.jsx)(r, {})), (t[70] = Be))
        : (Be = t[70]);
    let Ve = h ? `lg:hidden` : void 0,
        He;
    t[71] === Ve
        ? (He = t[72])
        : ((He = (0, _.jsx)(`span`, { className: Ve, children: `Keluar` })),
          (t[71] = Ve),
          (t[72] = He));
    let Ue;
    t[73] !== Re || t[74] !== ze || t[75] !== He
        ? ((Ue = (0, _.jsxs)(`button`, {
              type: `button`,
              onClick: Le,
              title: Re,
              className: ze,
              children: [Be, He],
          })),
          (t[73] = Re),
          (t[74] = ze),
          (t[75] = He),
          (t[76] = Ue))
        : (Ue = t[76]);
    let We;
    t[77] !== De || t[78] !== Fe || t[79] !== Ie || t[80] !== Ue
        ? ((We = (0, _.jsxs)(`div`, { className: De, children: [Fe, Ie, Ue] })),
          (t[77] = De),
          (t[78] = Fe),
          (t[79] = Ie),
          (t[80] = Ue),
          (t[81] = We))
        : (We = t[81]);
    let Ge;
    t[82] !== h || t[83] !== x || t[84] !== pe
        ? ((Ge = h
              ? null
              : (0, _.jsx)(`div`, {
                    role: `separator`,
                    'aria-orientation': `vertical`,
                    'aria-label': `Geser lebar sidebar`,
                    onPointerDown: pe,
                    onDoubleClick: () => b(sg),
                    className: `absolute inset-y-0 -right-1 hidden w-2 cursor-col-resize touch-none lg:block`,
                    children: (0, _.jsx)(`span`, {
                        className: `absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 rounded-full transition-colors ${x ? `bg-brand-500` : `bg-transparent group-hover:bg-brand-300`}`,
                    }),
                })),
          (t[82] = h),
          (t[83] = x),
          (t[84] = pe),
          (t[85] = Ge))
        : (Ge = t[85]);
    let H;
    t[86] !== V || t[87] !== Te || t[88] !== Ee || t[89] !== We || t[90] !== Ge
        ? ((H = (0, _.jsxs)(`aside`, {
              className: V,
              children: [Te, Ee, We, Ge],
          })),
          (t[86] = V),
          (t[87] = Te),
          (t[88] = Ee),
          (t[89] = We),
          (t[90] = Ge),
          (t[91] = H))
        : (H = t[91]);
    let Ke = `lg:pl-[var(--sidebar-width)] ${x ? `lg:transition-none` : `transition-[padding] duration-200`}`,
        qe;
    t[92] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((qe = () => m(!0)), (t[92] = qe))
        : (qe = t[92]);
    let Je;
    t[93] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Je = (0, _.jsx)(`button`, {
              type: `button`,
              onClick: qe,
              className: `flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:hidden`,
              'aria-label': `Buka menu`,
              children: (0, _.jsx)(`i`, {
                  className: `fa-solid fa-bars`,
                  'aria-hidden': `true`,
              }),
          })),
          (t[93] = Je))
        : (Je = t[93]);
    let Ye;
    t[94] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Ye = () => g(fg)), (t[94] = Ye))
        : (Ye = t[94]);
    let Xe = h ? `Tampilkan sidebar` : `Tutup sidebar jadi ikon`,
        Ze = h ? `Tampilkan sidebar` : `Tutup sidebar jadi ikon`,
        Qe = `fa-solid ${h ? `fa-bars` : `fa-bars-staggered`}`,
        $e;
    t[95] === Qe
        ? ($e = t[96])
        : (($e = (0, _.jsx)(`i`, { className: Qe, 'aria-hidden': `true` })),
          (t[95] = Qe),
          (t[96] = $e));
    let et;
    t[97] !== Xe || t[98] !== Ze || t[99] !== $e
        ? ((et = (0, _.jsx)(`button`, {
              type: `button`,
              onClick: Ye,
              className: `hidden h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 lg:flex`,
              'aria-label': Xe,
              title: Ze,
              children: $e,
          })),
          (t[97] = Xe),
          (t[98] = Ze),
          (t[99] = $e),
          (t[100] = et))
        : (et = t[100]);
    let tt;
    t[101] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((tt = (0, _.jsx)(`img`, {
              src: `/logo.webp`,
              alt: `Tabunganku Invest`,
              className: `brand-logo h-9 w-auto lg:hidden`,
              width: 200,
              height: 100,
          })),
          (t[101] = tt))
        : (tt = t[101]);
    let nt;
    t[102] === et
        ? (nt = t[103])
        : ((nt = (0, _.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-2`,
              children: [Je, et, tt],
          })),
          (t[102] = et),
          (t[103] = nt));
    let rt;
    t[104] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((rt = (0, _.jsx)(o, {})), (t[104] = rt))
        : (rt = t[104]);
    let U;
    t[105] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((U = Cp.url()), (t[105] = U))
        : (U = t[105]);
    let W = `icon-button flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 hover:text-navy-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600 ${O === Cp.url() ? `border-brand-300 text-brand-700` : ``}`,
        G;
    t[106] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((G = (0, _.jsx)(`i`, {
              className: `fa-solid fa-calendar-days`,
              'aria-hidden': `true`,
          })),
          (t[106] = G))
        : (G = t[106]);
    let it;
    t[107] === W
        ? (it = t[108])
        : ((it = (0, _.jsx)(d, {
              href: U,
              title: `Kalender`,
              'aria-label': `Kalender`,
              className: W,
              children: G,
          })),
          (t[107] = W),
          (t[108] = it));
    let K;
    t[109] === s
        ? (K = t[110])
        : ((K = (0, _.jsx)(ih, { notifications: s })),
          (t[109] = s),
          (t[110] = K));
    let at;
    t[111] !== it || t[112] !== K
        ? ((at = (0, _.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [rt, it, K],
          })),
          (t[111] = it),
          (t[112] = K),
          (t[113] = at))
        : (at = t[113]);
    let ot;
    t[114] !== nt || t[115] !== at
        ? ((ot = (0, _.jsxs)(`header`, {
              className: `sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-brand-100 bg-white px-4 sm:px-6 lg:px-8`,
              children: [nt, at],
          })),
          (t[114] = nt),
          (t[115] = at),
          (t[116] = ot))
        : (ot = t[116]);
    let st;
    t[117] === n
        ? (st = t[118])
        : ((st = (0, _.jsx)(`h1`, {
              className: `text-2xl font-semibold tracking-tight text-navy-900 sm:text-3xl`,
              children: n,
          })),
          (t[117] = n),
          (t[118] = st));
    let ct;
    t[119] !== i || t[120] !== O || t[121] !== st
        ? ((ct = (0, _.jsx)(`main`, {
              className: `mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8`,
              children: (0, _.jsxs)(
                  fp.div,
                  {
                      variants: $h,
                      initial: `hidden`,
                      animate: `visible`,
                      className: `space-y-6`,
                      children: [st, i],
                  },
                  O,
              ),
          })),
          (t[119] = i),
          (t[120] = O),
          (t[121] = st),
          (t[122] = ct))
        : (ct = t[122]);
    let lt;
    t[123] !== Ke || t[124] !== ot || t[125] !== ct
        ? ((lt = (0, _.jsxs)(`div`, { className: Ke, children: [ot, ct] })),
          (t[123] = Ke),
          (t[124] = ot),
          (t[125] = ct),
          (t[126] = lt))
        : (lt = t[126]);
    let ut;
    t[127] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((ut = (0, _.jsx)(jm, {})), (t[127] = ut))
        : (ut = t[127]);
    let dt;
    t[128] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((dt = () => w(!1)), (t[128] = dt))
        : (dt = t[128]);
    let ft;
    t[129] !== T || t[130] !== C
        ? ((ft = (0, _.jsx)(Pm, {
              open: C,
              title: `Keluar dari akun?`,
              description: `Anda perlu masuk lagi untuk melihat dan mencatat keuangan.`,
              confirmLabel: `Ya, keluar`,
              cancelLabel: `Tetap di sini`,
              loading: T,
              onConfirm: he,
              onCancel: dt,
          })),
          (t[129] = T),
          (t[130] = C),
          (t[131] = ft))
        : (ft = t[131]);
    let pt;
    return (
        t[132] !== z ||
        t[133] !== ve ||
        t[134] !== H ||
        t[135] !== lt ||
        t[136] !== ft
            ? ((pt = (0, _.jsx)(cf, {
                  reducedMotion: `user`,
                  children: (0, _.jsxs)(`div`, {
                      className: `min-h-screen bg-[#f7faff]`,
                      style: z,
                      children: [ve, H, lt, ut, ft],
                  }),
              })),
              (t[132] = z),
              (t[133] = ve),
              (t[134] = H),
              (t[135] = lt),
              (t[136] = ft),
              (t[137] = pt))
            : (pt = t[137]),
        pt
    );
}
function fg(e) {
    return !e;
}
function pg(e) {
    return e.charAt(0).toUpperCase();
}
function mg() {
    return cg(ng) === `1`;
}
export {
    _p as C,
    yp as S,
    of as T,
    Lp as _,
    Lm as a,
    Dp as b,
    Fm as c,
    qp as d,
    tm as f,
    Up as g,
    Vp as h,
    tg as i,
    Pm as l,
    Gp as m,
    $h as n,
    Rm as o,
    rm as p,
    eg as r,
    Im as s,
    dg as t,
    am as u,
    Np as v,
    fp as w,
    Tp as x,
    jp as y,
};
