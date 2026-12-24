import { g as e } from './theme-toggle-DiO32vsF.js';
import { a as t, l as n } from './app-BFN4gIYf.js';
var r = e(),
    i = n(t(), 1);
function a() {
    let e = (0, r.c)(7),
        [t, n] = (0, i.useState)(0),
        a,
        s;
    (e[0] === t
        ? ((a = e[1]), (s = e[2]))
        : ((a = () => {
              if (t <= 0) return;
              let e = window.setTimeout(() => {
                  n(o);
              }, 1e3);
              return () => window.clearTimeout(e);
          }),
          (s = [t]),
          (e[0] = t),
          (e[1] = a),
          (e[2] = s)),
        (0, i.useEffect)(a, s));
    let c;
    e[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((c = (e) => {
              n(e === void 0 ? 60 : e);
          }),
          (e[3] = c))
        : (c = e[3]);
    let l = c,
        u = t > 0,
        d;
    return (
        e[4] !== t || e[5] !== u
            ? ((d = { seconds: t, active: u, start: l }),
              (e[4] = t),
              (e[5] = u),
              (e[6] = d))
            : (d = e[6]),
        d
    );
}
function o(e) {
    return Math.max(0, e - 1);
}
export { a as t };
