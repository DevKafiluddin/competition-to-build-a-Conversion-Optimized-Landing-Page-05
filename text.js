var _c = e => {
    throw TypeError(e)
}
;
var vl = (e, t, n) => t.has(e) || _c("Cannot " + n);
var N = (e, t, n) => (vl(e, t, "read from private field"),
n ? n.call(e) : t.get(e))
  , Z = (e, t, n) => t.has(e) ? _c("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n)
  , U = (e, t, n, r) => (vl(e, t, "write to private field"),
r ? r.call(e, n) : t.set(e, n),
n)
  , Pe = (e, t, n) => (vl(e, t, "access private method"),
n);
var vi = (e, t, n, r) => ({
    set _(o) {
        U(e, t, o, n)
    },
    get _() {
        return N(e, t, r)
    }
});
function dv(e, t) {
    for (var n = 0; n < t.length; n++) {
        const r = t[n];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const o in r)
                if (o !== "default" && !(o in e)) {
                    const i = Object.getOwnPropertyDescriptor(r, o);
                    i && Object.defineProperty(e, o, i.get ? i : {
                        enumerable: !0,
                        get: () => r[o]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}
(function() {
    const t = document.createElement("link").relList;
    if (t && t.supports && t.supports("modulepreload"))
        return;
    for (const o of document.querySelectorAll('link[rel="modulepreload"]'))
        r(o);
    new MutationObserver(o => {
        for (const i of o)
            if (i.type === "childList")
                for (const s of i.addedNodes)
                    s.tagName === "LINK" && s.rel === "modulepreload" && r(s)
    }
    ).observe(document, {
        childList: !0,
        subtree: !0
    });
    function n(o) {
        const i = {};
        return o.integrity && (i.integrity = o.integrity),
        o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
        o.crossOrigin === "use-credentials" ? i.credentials = "include" : o.crossOrigin === "anonymous" ? i.credentials = "omit" : i.credentials = "same-origin",
        i
    }
    function r(o) {
        if (o.ep)
            return;
        o.ep = !0;
        const i = n(o);
        fetch(o.href, i)
    }
}
)();
function Mf(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var If = {
    exports: {}
}
  , Ms = {}
  , Lf = {
    exports: {}
}
  , Y = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var si = Symbol.for("react.element")
  , fv = Symbol.for("react.portal")
  , pv = Symbol.for("react.fragment")
  , hv = Symbol.for("react.strict_mode")
  , mv = Symbol.for("react.profiler")
  , gv = Symbol.for("react.provider")
  , vv = Symbol.for("react.context")
  , yv = Symbol.for("react.forward_ref")
  , xv = Symbol.for("react.suspense")
  , wv = Symbol.for("react.memo")
  , Sv = Symbol.for("react.lazy")
  , Oc = Symbol.iterator;
function bv(e) {
    return e === null || typeof e != "object" ? null : (e = Oc && e[Oc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var Df = {
    isMounted: function() {
        return !1
    },
    enqueueForceUpdate: function() {},
    enqueueReplaceState: function() {},
    enqueueSetState: function() {}
}
  , Ff = Object.assign
  , zf = {};
function no(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = zf,
    this.updater = n || Df
}
no.prototype.isReactComponent = {};
no.prototype.setState = function(e, t) {
    if (typeof e != "object" && typeof e != "function" && e != null)
        throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, e, t, "setState")
}
;
no.prototype.forceUpdate = function(e) {
    this.updater.enqueueForceUpdate(this, e, "forceUpdate")
}
;
function $f() {}
$f.prototype = no.prototype;
function lu(e, t, n) {
    this.props = e,
    this.context = t,
    this.refs = zf,
    this.updater = n || Df
}
var au = lu.prototype = new $f;
au.constructor = lu;
Ff(au, no.prototype);
au.isPureReactComponent = !0;
var Mc = Array.isArray
  , Bf = Object.prototype.hasOwnProperty
  , uu = {
    current: null
}
  , Uf = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Vf(e, t, n) {
    var r, o = {}, i = null, s = null;
    if (t != null)
        for (r in t.ref !== void 0 && (s = t.ref),
        t.key !== void 0 && (i = "" + t.key),
        t)
            Bf.call(t, r) && !Uf.hasOwnProperty(r) && (o[r] = t[r]);
    var l = arguments.length - 2;
    if (l === 1)
        o.children = n;
    else if (1 < l) {
        for (var a = Array(l), u = 0; u < l; u++)
            a[u] = arguments[u + 2];
        o.children = a
    }
    if (e && e.defaultProps)
        for (r in l = e.defaultProps,
        l)
            o[r] === void 0 && (o[r] = l[r]);
    return {
        $$typeof: si,
        type: e,
        key: i,
        ref: s,
        props: o,
        _owner: uu.current
    }
}
function Cv(e, t) {
    return {
        $$typeof: si,
        type: e.type,
        key: t,
        ref: e.ref,
        props: e.props,
        _owner: e._owner
    }
}
function cu(e) {
    return typeof e == "object" && e !== null && e.$$typeof === si
}
function Ev(e) {
    var t = {
        "=": "=0",
        ":": "=2"
    };
    return "$" + e.replace(/[=:]/g, function(n) {
        return t[n]
    })
}
var Ic = /\/+/g;
function yl(e, t) {
    return typeof e == "object" && e !== null && e.key != null ? Ev("" + e.key) : t.toString(36)
}
function $i(e, t, n, r, o) {
    var i = typeof e;
    (i === "undefined" || i === "boolean") && (e = null);
    var s = !1;
    if (e === null)
        s = !0;
    else
        switch (i) {
        case "string":
        case "number":
            s = !0;
            break;
        case "object":
            switch (e.$$typeof) {
            case si:
            case fv:
                s = !0
            }
        }
    if (s)
        return s = e,
        o = o(s),
        e = r === "" ? "." + yl(s, 0) : r,
        Mc(o) ? (n = "",
        e != null && (n = e.replace(Ic, "$&/") + "/"),
        $i(o, t, n, "", function(u) {
            return u
        })) : o != null && (cu(o) && (o = Cv(o, n + (!o.key || s && s.key === o.key ? "" : ("" + o.key).replace(Ic, "$&/") + "/") + e)),
        t.push(o)),
        1;
    if (s = 0,
    r = r === "" ? "." : r + ":",
    Mc(e))
        for (var l = 0; l < e.length; l++) {
            i = e[l];
            var a = r + yl(i, l);
            s += $i(i, t, n, a, o)
        }
    else if (a = bv(e),
    typeof a == "function")
        for (e = a.call(e),
        l = 0; !(i = e.next()).done; )
            i = i.value,
            a = r + yl(i, l++),
            s += $i(i, t, n, a, o);
    else if (i === "object")
        throw t = String(e),
        Error("Objects are not valid as a React child (found: " + (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) + "). If you meant to render a collection of children, use an array instead.");
    return s
}
function yi(e, t, n) {
    if (e == null)
        return e;
    var r = []
      , o = 0;
    return $i(e, r, "", "", function(i) {
        return t.call(n, i, o++)
    }),
    r
}
function kv(e) {
    if (e._status === -1) {
        var t = e._result;
        t = t(),
        t.then(function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 1,
            e._result = n)
        }, function(n) {
            (e._status === 0 || e._status === -1) && (e._status = 2,
            e._result = n)
        }),
        e._status === -1 && (e._status = 0,
        e._result = t)
    }
    if (e._status === 1)
        return e._result.default;
    throw e._result
}
var De = {
    current: null
}
  , Bi = {
    transition: null
}
  , Nv = {
    ReactCurrentDispatcher: De,
    ReactCurrentBatchConfig: Bi,
    ReactCurrentOwner: uu
};
function Wf() {
    throw Error("act(...) is not supported in production builds of React.")
}
Y.Children = {
    map: yi,
    forEach: function(e, t, n) {
        yi(e, function() {
            t.apply(this, arguments)
        }, n)
    },
    count: function(e) {
        var t = 0;
        return yi(e, function() {
            t++
        }),
        t
    },
    toArray: function(e) {
        return yi(e, function(t) {
            return t
        }) || []
    },
    only: function(e) {
        if (!cu(e))
            throw Error("React.Children.only expected to receive a single React element child.");
        return e
    }
};
Y.Component = no;
Y.Fragment = pv;
Y.Profiler = mv;
Y.PureComponent = lu;
Y.StrictMode = hv;
Y.Suspense = xv;
Y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Nv;
Y.act = Wf;
Y.cloneElement = function(e, t, n) {
    if (e == null)
        throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + e + ".");
    var r = Ff({}, e.props)
      , o = e.key
      , i = e.ref
      , s = e._owner;
    if (t != null) {
        if (t.ref !== void 0 && (i = t.ref,
        s = uu.current),
        t.key !== void 0 && (o = "" + t.key),
        e.type && e.type.defaultProps)
            var l = e.type.defaultProps;
        for (a in t)
            Bf.call(t, a) && !Uf.hasOwnProperty(a) && (r[a] = t[a] === void 0 && l !== void 0 ? l[a] : t[a])
    }
    var a = arguments.length - 2;
    if (a === 1)
        r.children = n;
    else if (1 < a) {
        l = Array(a);
        for (var u = 0; u < a; u++)
            l[u] = arguments[u + 2];
        r.children = l
    }
    return {
        $$typeof: si,
        type: e.type,
        key: o,
        ref: i,
        props: r,
        _owner: s
    }
}
;
Y.createContext = function(e) {
    return e = {
        $$typeof: vv,
        _currentValue: e,
        _currentValue2: e,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null
    },
    e.Provider = {
        $$typeof: gv,
        _context: e
    },
    e.Consumer = e
}
;
Y.createElement = Vf;
Y.createFactory = function(e) {
    var t = Vf.bind(null, e);
    return t.type = e,
    t
}
;
Y.createRef = function() {
    return {
        current: null
    }
}
;
Y.forwardRef = function(e) {
    return {
        $$typeof: yv,
        render: e
    }
}
;
Y.isValidElement = cu;
Y.lazy = function(e) {
    return {
        $$typeof: Sv,
        _payload: {
            _status: -1,
            _result: e
        },
        _init: kv
    }
}
;
Y.memo = function(e, t) {
    return {
        $$typeof: wv,
        type: e,
        compare: t === void 0 ? null : t
    }
}
;
Y.startTransition = function(e) {
    var t = Bi.transition;
    Bi.transition = {};
    try {
        e()
    } finally {
        Bi.transition = t
    }
}
;
Y.unstable_act = Wf;
Y.useCallback = function(e, t) {
    return De.current.useCallback(e, t)
}
;
Y.useContext = function(e) {
    return De.current.useContext(e)
}
;
Y.useDebugValue = function() {}
;
Y.useDeferredValue = function(e) {
    return De.current.useDeferredValue(e)
}
;
Y.useEffect = function(e, t) {
    return De.current.useEffect(e, t)
}
;
Y.useId = function() {
    return De.current.useId()
}
;
Y.useImperativeHandle = function(e, t, n) {
    return De.current.useImperativeHandle(e, t, n)
}
;
Y.useInsertionEffect = function(e, t) {
    return De.current.useInsertionEffect(e, t)
}
;
Y.useLayoutEffect = function(e, t) {
    return De.current.useLayoutEffect(e, t)
}
;
Y.useMemo = function(e, t) {
    return De.current.useMemo(e, t)
}
;
Y.useReducer = function(e, t, n) {
    return De.current.useReducer(e, t, n)
}
;
Y.useRef = function(e) {
    return De.current.useRef(e)
}
;
Y.useState = function(e) {
    return De.current.useState(e)
}
;
Y.useSyncExternalStore = function(e, t, n) {
    return De.current.useSyncExternalStore(e, t, n)
}
;
Y.useTransition = function() {
    return De.current.useTransition()
}
;
Y.version = "18.3.1";
Lf.exports = Y;
var w = Lf.exports;
const R = Mf(w)
  , du = dv({
    __proto__: null,
    default: R
}, [w]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pv = w
  , Tv = Symbol.for("react.element")
  , jv = Symbol.for("react.fragment")
  , Rv = Object.prototype.hasOwnProperty
  , Av = Pv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner
  , _v = {
    key: !0,
    ref: !0,
    __self: !0,
    __source: !0
};
function Hf(e, t, n) {
    var r, o = {}, i = null, s = null;
    n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (s = t.ref);
    for (r in t)
        Rv.call(t, r) && !_v.hasOwnProperty(r) && (o[r] = t[r]);
    if (e && e.defaultProps)
        for (r in t = e.defaultProps,
        t)
            o[r] === void 0 && (o[r] = t[r]);
    return {
        $$typeof: Tv,
        type: e,
        key: i,
        ref: s,
        props: o,
        _owner: Av.current
    }
}
Ms.Fragment = jv;
Ms.jsx = Hf;
Ms.jsxs = Hf;
If.exports = Ms;
var c = If.exports
  , Qf = {
    exports: {}
}
  , Je = {}
  , Kf = {
    exports: {}
}
  , Yf = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
(function(e) {
    function t(P, T) {
        var I = P.length;
        P.push(T);
        e: for (; 0 < I; ) {
            var W = I - 1 >>> 1
              , F = P[W];
            if (0 < o(F, T))
                P[W] = T,
                P[I] = F,
                I = W;
            else
                break e
        }
    }
    function n(P) {
        return P.length === 0 ? null : P[0]
    }
    function r(P) {
        if (P.length === 0)
            return null;
        var T = P[0]
          , I = P.pop();
        if (I !== T) {
            P[0] = I;
            e: for (var W = 0, F = P.length, K = F >>> 1; W < K; ) {
                var q = 2 * (W + 1) - 1
                  , ge = P[q]
                  , Ne = q + 1
                  , J = P[Ne];
                if (0 > o(ge, I))
                    Ne < F && 0 > o(J, ge) ? (P[W] = J,
                    P[Ne] = I,
                    W = Ne) : (P[W] = ge,
                    P[q] = I,
                    W = q);
                else if (Ne < F && 0 > o(J, I))
                    P[W] = J,
                    P[Ne] = I,
                    W = Ne;
                else
                    break e
            }
        }
        return T
    }
    function o(P, T) {
        var I = P.sortIndex - T.sortIndex;
        return I !== 0 ? I : P.id - T.id
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
        var i = performance;
        e.unstable_now = function() {
            return i.now()
        }
    } else {
        var s = Date
          , l = s.now();
        e.unstable_now = function() {
            return s.now() - l
        }
    }
    var a = []
      , u = []
      , d = 1
      , p = null
      , m = 3
      , f = !1
      , S = !1
      , y = !1
      , x = typeof setTimeout == "function" ? setTimeout : null
      , g = typeof clearTimeout == "function" ? clearTimeout : null
      , h = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function v(P) {
        for (var T = n(u); T !== null; ) {
            if (T.callback === null)
                r(u);
            else if (T.startTime <= P)
                r(u),
                T.sortIndex = T.expirationTime,
                t(a, T);
            else
                break;
            T = n(u)
        }
    }
    function b(P) {
        if (y = !1,
        v(P),
        !S)
            if (n(a) !== null)
                S = !0,
                $(C);
            else {
                var T = n(u);
                T !== null && V(b, T.startTime - P)
            }
    }
    function C(P, T) {
        S = !1,
        y && (y = !1,
        g(j),
        j = -1),
        f = !0;
        var I = m;
        try {
            for (v(T),
            p = n(a); p !== null && (!(p.expirationTime > T) || P && !z()); ) {
                var W = p.callback;
                if (typeof W == "function") {
                    p.callback = null,
                    m = p.priorityLevel;
                    var F = W(p.expirationTime <= T);
                    T = e.unstable_now(),
                    typeof F == "function" ? p.callback = F : p === n(a) && r(a),
                    v(T)
                } else
                    r(a);
                p = n(a)
            }
            if (p !== null)
                var K = !0;
            else {
                var q = n(u);
                q !== null && V(b, q.startTime - T),
                K = !1
            }
            return K
        } finally {
            p = null,
            m = I,
            f = !1
        }
    }
    var E = !1
      , k = null
      , j = -1
      , O = 5
      , _ = -1;
    function z() {
        return !(e.unstable_now() - _ < O)
    }
    function D() {
        if (k !== null) {
            var P = e.unstable_now();
            _ = P;
            var T = !0;
            try {
                T = k(!0, P)
            } finally {
                T ? Q() : (E = !1,
                k = null)
            }
        } else
            E = !1
    }
    var Q;
    if (typeof h == "function")
        Q = function() {
            h(D)
        }
        ;
    else if (typeof MessageChannel < "u") {
        var M = new MessageChannel
          , G = M.port2;
        M.port1.onmessage = D,
        Q = function() {
            G.postMessage(null)
        }
    } else
        Q = function() {
            x(D, 0)
        }
        ;
    function $(P) {
        k = P,
        E || (E = !0,
        Q())
    }
    function V(P, T) {
        j = x(function() {
            P(e.unstable_now())
        }, T)
    }
    e.unstable_IdlePriority = 5,
    e.unstable_ImmediatePriority = 1,
    e.unstable_LowPriority = 4,
    e.unstable_NormalPriority = 3,
    e.unstable_Profiling = null,
    e.unstable_UserBlockingPriority = 2,
    e.unstable_cancelCallback = function(P) {
        P.callback = null
    }
    ,
    e.unstable_continueExecution = function() {
        S || f || (S = !0,
        $(C))
    }
    ,
    e.unstable_forceFrameRate = function(P) {
        0 > P || 125 < P ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : O = 0 < P ? Math.floor(1e3 / P) : 5
    }
    ,
    e.unstable_getCurrentPriorityLevel = function() {
        return m
    }
    ,
    e.unstable_getFirstCallbackNode = function() {
        return n(a)
    }
    ,
    e.unstable_next = function(P) {
        switch (m) {
        case 1:
        case 2:
        case 3:
            var T = 3;
            break;
        default:
            T = m
        }
        var I = m;
        m = T;
        try {
            return P()
        } finally {
            m = I
        }
    }
    ,
    e.unstable_pauseExecution = function() {}
    ,
    e.unstable_requestPaint = function() {}
    ,
    e.unstable_runWithPriority = function(P, T) {
        switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
            break;
        default:
            P = 3
        }
        var I = m;
        m = P;
        try {
            return T()
        } finally {
            m = I
        }
    }
    ,
    e.unstable_scheduleCallback = function(P, T, I) {
        var W = e.unstable_now();
        switch (typeof I == "object" && I !== null ? (I = I.delay,
        I = typeof I == "number" && 0 < I ? W + I : W) : I = W,
        P) {
        case 1:
            var F = -1;
            break;
        case 2:
            F = 250;
            break;
        case 5:
            F = 1073741823;
            break;
        case 4:
            F = 1e4;
            break;
        default:
            F = 5e3
        }
        return F = I + F,
        P = {
            id: d++,
            callback: T,
            priorityLevel: P,
            startTime: I,
            expirationTime: F,
            sortIndex: -1
        },
        I > W ? (P.sortIndex = I,
        t(u, P),
        n(a) === null && P === n(u) && (y ? (g(j),
        j = -1) : y = !0,
        V(b, I - W))) : (P.sortIndex = F,
        t(a, P),
        S || f || (S = !0,
        $(C))),
        P
    }
    ,
    e.unstable_shouldYield = z,
    e.unstable_wrapCallback = function(P) {
        var T = m;
        return function() {
            var I = m;
            m = T;
            try {
                return P.apply(this, arguments)
            } finally {
                m = I
            }
        }
    }
}
)(Yf);
Kf.exports = Yf;
var Ov = Kf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Mv = w
  , Xe = Ov;
function A(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
}
var Gf = new Set
  , Do = {};
function ar(e, t) {
    Qr(e, t),
    Qr(e + "Capture", t)
}
function Qr(e, t) {
    for (Do[e] = t,
    e = 0; e < t.length; e++)
        Gf.add(t[e])
}
var Yt = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u")
  , Zl = Object.prototype.hasOwnProperty
  , Iv = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/
  , Lc = {}
  , Dc = {};
function Lv(e) {
    return Zl.call(Dc, e) ? !0 : Zl.call(Lc, e) ? !1 : Iv.test(e) ? Dc[e] = !0 : (Lc[e] = !0,
    !1)
}
function Dv(e, t, n, r) {
    if (n !== null && n.type === 0)
        return !1;
    switch (typeof t) {
    case "function":
    case "symbol":
        return !0;
    case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5),
        e !== "data-" && e !== "aria-");
    default:
        return !1
    }
}
function Fv(e, t, n, r) {
    if (t === null || typeof t > "u" || Dv(e, t, n, r))
        return !0;
    if (r)
        return !1;
    if (n !== null)
        switch (n.type) {
        case 3:
            return !t;
        case 4:
            return t === !1;
        case 5:
            return isNaN(t);
        case 6:
            return isNaN(t) || 1 > t
        }
    return !1
}
function Fe(e, t, n, r, o, i, s) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4,
    this.attributeName = r,
    this.attributeNamespace = o,
    this.mustUseProperty = n,
    this.propertyName = e,
    this.type = t,
    this.sanitizeURL = i,
    this.removeEmptyString = s
}
var ke = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    ke[e] = new Fe(e,0,!1,e,null,!1,!1)
});
[["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    ke[t] = new Fe(t,1,!1,e[1],null,!1,!1)
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    ke[e] = new Fe(e,2,!1,e.toLowerCase(),null,!1,!1)
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    ke[e] = new Fe(e,2,!1,e,null,!1,!1)
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    ke[e] = new Fe(e,3,!1,e.toLowerCase(),null,!1,!1)
});
["checked", "multiple", "muted", "selected"].forEach(function(e) {
    ke[e] = new Fe(e,3,!0,e,null,!1,!1)
});
["capture", "download"].forEach(function(e) {
    ke[e] = new Fe(e,4,!1,e,null,!1,!1)
});
["cols", "rows", "size", "span"].forEach(function(e) {
    ke[e] = new Fe(e,6,!1,e,null,!1,!1)
});
["rowSpan", "start"].forEach(function(e) {
    ke[e] = new Fe(e,5,!1,e.toLowerCase(),null,!1,!1)
});
var fu = /[\-:]([a-z])/g;
function pu(e) {
    return e[1].toUpperCase()
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(fu, pu);
    ke[t] = new Fe(t,1,!1,e,null,!1,!1)
});
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(fu, pu);
    ke[t] = new Fe(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)
});
["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(fu, pu);
    ke[t] = new Fe(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)
});
["tabIndex", "crossOrigin"].forEach(function(e) {
    ke[e] = new Fe(e,1,!1,e.toLowerCase(),null,!1,!1)
});
ke.xlinkHref = new Fe("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);
["src", "href", "action", "formAction"].forEach(function(e) {
    ke[e] = new Fe(e,1,!1,e.toLowerCase(),null,!0,!0)
});
function hu(e, t, n, r) {
    var o = ke.hasOwnProperty(t) ? ke[t] : null;
    (o !== null ? o.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (Fv(t, n, o, r) && (n = null),
    r || o === null ? Lv(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : o.mustUseProperty ? e[o.propertyName] = n === null ? o.type === 3 ? !1 : "" : n : (t = o.attributeName,
    r = o.attributeNamespace,
    n === null ? e.removeAttribute(t) : (o = o.type,
    n = o === 3 || o === 4 && n === !0 ? "" : "" + n,
    r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))))
}
var en = Mv.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED
  , xi = Symbol.for("react.element")
  , vr = Symbol.for("react.portal")
  , yr = Symbol.for("react.fragment")
  , mu = Symbol.for("react.strict_mode")
  , Jl = Symbol.for("react.profiler")
  , qf = Symbol.for("react.provider")
  , Xf = Symbol.for("react.context")
  , gu = Symbol.for("react.forward_ref")
  , ea = Symbol.for("react.suspense")
  , ta = Symbol.for("react.suspense_list")
  , vu = Symbol.for("react.memo")
  , fn = Symbol.for("react.lazy")
  , Zf = Symbol.for("react.offscreen")
  , Fc = Symbol.iterator;
function po(e) {
    return e === null || typeof e != "object" ? null : (e = Fc && e[Fc] || e["@@iterator"],
    typeof e == "function" ? e : null)
}
var ce = Object.assign, xl;
function Co(e) {
    if (xl === void 0)
        try {
            throw Error()
        } catch (n) {
            var t = n.stack.trim().match(/\n( *(at )?)/);
            xl = t && t[1] || ""
        }
    return `
` + xl + e
}
var wl = !1;
function Sl(e, t) {
    if (!e || wl)
        return "";
    wl = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
        if (t)
            if (t = function() {
                throw Error()
            }
            ,
            Object.defineProperty(t.prototype, "props", {
                set: function() {
                    throw Error()
                }
            }),
            typeof Reflect == "object" && Reflect.construct) {
                try {
                    Reflect.construct(t, [])
                } catch (u) {
                    var r = u
                }
                Reflect.construct(e, [], t)
            } else {
                try {
                    t.call()
                } catch (u) {
                    r = u
                }
                e.call(t.prototype)
            }
        else {
            try {
                throw Error()
            } catch (u) {
                r = u
            }
            e()
        }
    } catch (u) {
        if (u && r && typeof u.stack == "string") {
            for (var o = u.stack.split(`
`), i = r.stack.split(`
`), s = o.length - 1, l = i.length - 1; 1 <= s && 0 <= l && o[s] !== i[l]; )
                l--;
            for (; 1 <= s && 0 <= l; s--,
            l--)
                if (o[s] !== i[l]) {
                    if (s !== 1 || l !== 1)
                        do
                            if (s--,
                            l--,
                            0 > l || o[s] !== i[l]) {
                                var a = `
` + o[s].replace(" at new ", " at ");
                                return e.displayName && a.includes("<anonymous>") && (a = a.replace("<anonymous>", e.displayName)),
                                a
                            }
                        while (1 <= s && 0 <= l);
                    break
                }
        }
    } finally {
        wl = !1,
        Error.prepareStackTrace = n
    }
    return (e = e ? e.displayName || e.name : "") ? Co(e) : ""
}
function zv(e) {
    switch (e.tag) {
    case 5:
        return Co(e.type);
    case 16:
        return Co("Lazy");
    case 13:
        return Co("Suspense");
    case 19:
        return Co("SuspenseList");
    case 0:
    case 2:
    case 15:
        return e = Sl(e.type, !1),
        e;
    case 11:
        return e = Sl(e.type.render, !1),
        e;
    case 1:
        return e = Sl(e.type, !0),
        e;
    default:
        return ""
    }
}
function na(e) {
    if (e == null)
        return null;
    if (typeof e == "function")
        return e.displayName || e.name || null;
    if (typeof e == "string")
        return e;
    switch (e) {
    case yr:
        return "Fragment";
    case vr:
        return "Portal";
    case Jl:
        return "Profiler";
    case mu:
        return "StrictMode";
    case ea:
        return "Suspense";
    case ta:
        return "SuspenseList"
    }
    if (typeof e == "object")
        switch (e.$$typeof) {
        case Xf:
            return (e.displayName || "Context") + ".Consumer";
        case qf:
            return (e._context.displayName || "Context") + ".Provider";
        case gu:
            var t = e.render;
            return e = e.displayName,
            e || (e = t.displayName || t.name || "",
            e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"),
            e;
        case vu:
            return t = e.displayName || null,
            t !== null ? t : na(e.type) || "Memo";
        case fn:
            t = e._payload,
            e = e._init;
            try {
                return na(e(t))
            } catch {}
        }
    return null
}
function $v(e) {
    var t = e.type;
    switch (e.tag) {
    case 24:
        return "Cache";
    case 9:
        return (t.displayName || "Context") + ".Consumer";
    case 10:
        return (t._context.displayName || "Context") + ".Provider";
    case 18:
        return "DehydratedFragment";
    case 11:
        return e = t.render,
        e = e.displayName || e.name || "",
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
    case 7:
        return "Fragment";
    case 5:
        return t;
    case 4:
        return "Portal";
    case 3:
        return "Root";
    case 6:
        return "Text";
    case 16:
        return na(t);
    case 8:
        return t === mu ? "StrictMode" : "Mode";
    case 22:
        return "Offscreen";
    case 12:
        return "Profiler";
    case 21:
        return "Scope";
    case 13:
        return "Suspense";
    case 19:
        return "SuspenseList";
    case 25:
        return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
        if (typeof t == "function")
            return t.displayName || t.name || null;
        if (typeof t == "string")
            return t
    }
    return null
}
function _n(e) {
    switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
        return e;
    case "object":
        return e;
    default:
        return ""
    }
}
function Jf(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio")
}
function Bv(e) {
    var t = Jf(e) ? "checked" : "value"
      , n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t)
      , r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
        var o = n.get
          , i = n.set;
        return Object.defineProperty(e, t, {
            configurable: !0,
            get: function() {
                return o.call(this)
            },
            set: function(s) {
                r = "" + s,
                i.call(this, s)
            }
        }),
        Object.defineProperty(e, t, {
            enumerable: n.enumerable
        }),
        {
            getValue: function() {
                return r
            },
            setValue: function(s) {
                r = "" + s
            },
            stopTracking: function() {
                e._valueTracker = null,
                delete e[t]
            }
        }
    }
}
function wi(e) {
    e._valueTracker || (e._valueTracker = Bv(e))
}
function ep(e) {
    if (!e)
        return !1;
    var t = e._valueTracker;
    if (!t)
        return !0;
    var n = t.getValue()
      , r = "";
    return e && (r = Jf(e) ? e.checked ? "true" : "false" : e.value),
    e = r,
    e !== n ? (t.setValue(e),
    !0) : !1
}
function ts(e) {
    if (e = e || (typeof document < "u" ? document : void 0),
    typeof e > "u")
        return null;
    try {
        return e.activeElement || e.body
    } catch {
        return e.body
    }
}
function ra(e, t) {
    var n = t.checked;
    return ce({}, t, {
        defaultChecked: void 0,
        defaultValue: void 0,
        value: void 0,
        checked: n ?? e._wrapperState.initialChecked
    })
}
function zc(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue
      , r = t.checked != null ? t.checked : t.defaultChecked;
    n = _n(t.value != null ? t.value : n),
    e._wrapperState = {
        initialChecked: r,
        initialValue: n,
        controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null
    }
}
function tp(e, t) {
    t = t.checked,
    t != null && hu(e, "checked", t, !1)
}
function oa(e, t) {
    tp(e, t);
    var n = _n(t.value)
      , r = t.type;
    if (n != null)
        r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
        e.removeAttribute("value");
        return
    }
    t.hasOwnProperty("value") ? ia(e, t.type, n) : t.hasOwnProperty("defaultValue") && ia(e, t.type, _n(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked)
}
function $c(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
        var r = t.type;
        if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null))
            return;
        t = "" + e._wrapperState.initialValue,
        n || t === e.value || (e.value = t),
        e.defaultValue = t
    }
    n = e.name,
    n !== "" && (e.name = ""),
    e.defaultChecked = !!e._wrapperState.initialChecked,
    n !== "" && (e.name = n)
}
function ia(e, t, n) {
    (t !== "number" || ts(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n))
}
var Eo = Array.isArray;
function jr(e, t, n, r) {
    if (e = e.options,
    t) {
        t = {};
        for (var o = 0; o < n.length; o++)
            t["$" + n[o]] = !0;
        for (n = 0; n < e.length; n++)
            o = t.hasOwnProperty("$" + e[n].value),
            e[n].selected !== o && (e[n].selected = o),
            o && r && (e[n].defaultSelected = !0)
    } else {
        for (n = "" + _n(n),
        t = null,
        o = 0; o < e.length; o++) {
            if (e[o].value === n) {
                e[o].selected = !0,
                r && (e[o].defaultSelected = !0);
                return
            }
            t !== null || e[o].disabled || (t = e[o])
        }
        t !== null && (t.selected = !0)
    }
}
function sa(e, t) {
    if (t.dangerouslySetInnerHTML != null)
        throw Error(A(91));
    return ce({}, t, {
        value: void 0,
        defaultValue: void 0,
        children: "" + e._wrapperState.initialValue
    })
}
function Bc(e, t) {
    var n = t.value;
    if (n == null) {
        if (n = t.children,
        t = t.defaultValue,
        n != null) {
            if (t != null)
                throw Error(A(92));
            if (Eo(n)) {
                if (1 < n.length)
                    throw Error(A(93));
                n = n[0]
            }
            t = n
        }
        t == null && (t = ""),
        n = t
    }
    e._wrapperState = {
        initialValue: _n(n)
    }
}
function np(e, t) {
    var n = _n(t.value)
      , r = _n(t.defaultValue);
    n != null && (n = "" + n,
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r)
}
function Uc(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t)
}
function rp(e) {
    switch (e) {
    case "svg":
        return "http://www.w3.org/2000/svg";
    case "math":
        return "http://www.w3.org/1998/Math/MathML";
    default:
        return "http://www.w3.org/1999/xhtml"
    }
}
function la(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? rp(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e
}
var Si, op = function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, o) {
        MSApp.execUnsafeLocalFunction(function() {
            return e(t, n, r, o)
        })
    }
    : e
}(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML"in e)
        e.innerHTML = t;
    else {
        for (Si = Si || document.createElement("div"),
        Si.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
        t = Si.firstChild; e.firstChild; )
            e.removeChild(e.firstChild);
        for (; t.firstChild; )
            e.appendChild(t.firstChild)
    }
});
function Fo(e, t) {
    if (t) {
        var n = e.firstChild;
        if (n && n === e.lastChild && n.nodeType === 3) {
            n.nodeValue = t;
            return
        }
    }
    e.textContent = t
}
var Po = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
}
  , Uv = ["Webkit", "ms", "Moz", "O"];
Object.keys(Po).forEach(function(e) {
    Uv.forEach(function(t) {
        t = t + e.charAt(0).toUpperCase() + e.substring(1),
        Po[t] = Po[e]
    })
});
function ip(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Po.hasOwnProperty(e) && Po[e] ? ("" + t).trim() : t + "px"
}
function sp(e, t) {
    e = e.style;
    for (var n in t)
        if (t.hasOwnProperty(n)) {
            var r = n.indexOf("--") === 0
              , o = ip(n, t[n], r);
            n === "float" && (n = "cssFloat"),
            r ? e.setProperty(n, o) : e[n] = o
        }
}
var Vv = ce({
    menuitem: !0
}, {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
});
function aa(e, t) {
    if (t) {
        if (Vv[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
            throw Error(A(137, e));
        if (t.dangerouslySetInnerHTML != null) {
            if (t.children != null)
                throw Error(A(60));
            if (typeof t.dangerouslySetInnerHTML != "object" || !("__html"in t.dangerouslySetInnerHTML))
                throw Error(A(61))
        }
        if (t.style != null && typeof t.style != "object")
            throw Error(A(62))
    }
}
function ua(e, t) {
    if (e.indexOf("-") === -1)
        return typeof t.is == "string";
    switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
        return !1;
    default:
        return !0
    }
}
var ca = null;
function yu(e) {
    return e = e.target || e.srcElement || window,
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
}
var da = null
  , Rr = null
  , Ar = null;
function Vc(e) {
    if (e = ui(e)) {
        if (typeof da != "function")
            throw Error(A(280));
        var t = e.stateNode;
        t && (t = zs(t),
        da(e.stateNode, e.type, t))
    }
}
function lp(e) {
    Rr ? Ar ? Ar.push(e) : Ar = [e] : Rr = e
}
function ap() {
    if (Rr) {
        var e = Rr
          , t = Ar;
        if (Ar = Rr = null,
        Vc(e),
        t)
            for (e = 0; e < t.length; e++)
                Vc(t[e])
    }
}
function up(e, t) {
    return e(t)
}
function cp() {}
var bl = !1;
function dp(e, t, n) {
    if (bl)
        return e(t, n);
    bl = !0;
    try {
        return up(e, t, n)
    } finally {
        bl = !1,
        (Rr !== null || Ar !== null) && (cp(),
        ap())
    }
}
function zo(e, t) {
    var n = e.stateNode;
    if (n === null)
        return null;
    var r = zs(n);
    if (r === null)
        return null;
    n = r[t];
    e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
        (r = !r.disabled) || (e = e.type,
        r = !(e === "button" || e === "input" || e === "select" || e === "textarea")),
        e = !r;
        break e;
    default:
        e = !1
    }
    if (e)
        return null;
    if (n && typeof n != "function")
        throw Error(A(231, t, typeof n));
    return n
}
var fa = !1;
if (Yt)
    try {
        var ho = {};
        Object.defineProperty(ho, "passive", {
            get: function() {
                fa = !0
            }
        }),
        window.addEventListener("test", ho, ho),
        window.removeEventListener("test", ho, ho)
    } catch {
        fa = !1
    }
function Wv(e, t, n, r, o, i, s, l, a) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
        t.apply(n, u)
    } catch (d) {
        this.onError(d)
    }
}
var To = !1
  , ns = null
  , rs = !1
  , pa = null
  , Hv = {
    onError: function(e) {
        To = !0,
        ns = e
    }
};
function Qv(e, t, n, r, o, i, s, l, a) {
    To = !1,
    ns = null,
    Wv.apply(Hv, arguments)
}
function Kv(e, t, n, r, o, i, s, l, a) {
    if (Qv.apply(this, arguments),
    To) {
        if (To) {
            var u = ns;
            To = !1,
            ns = null
        } else
            throw Error(A(198));
        rs || (rs = !0,
        pa = u)
    }
}
function ur(e) {
    var t = e
      , n = e;
    if (e.alternate)
        for (; t.return; )
            t = t.return;
    else {
        e = t;
        do
            t = e,
            t.flags & 4098 && (n = t.return),
            e = t.return;
        while (e)
    }
    return t.tag === 3 ? n : null
}
function fp(e) {
    if (e.tag === 13) {
        var t = e.memoizedState;
        if (t === null && (e = e.alternate,
        e !== null && (t = e.memoizedState)),
        t !== null)
            return t.dehydrated
    }
    return null
}
function Wc(e) {
    if (ur(e) !== e)
        throw Error(A(188))
}
function Yv(e) {
    var t = e.alternate;
    if (!t) {
        if (t = ur(e),
        t === null)
            throw Error(A(188));
        return t !== e ? null : e
    }
    for (var n = e, r = t; ; ) {
        var o = n.return;
        if (o === null)
            break;
        var i = o.alternate;
        if (i === null) {
            if (r = o.return,
            r !== null) {
                n = r;
                continue
            }
            break
        }
        if (o.child === i.child) {
            for (i = o.child; i; ) {
                if (i === n)
                    return Wc(o),
                    e;
                if (i === r)
                    return Wc(o),
                    t;
                i = i.sibling
            }
            throw Error(A(188))
        }
        if (n.return !== r.return)
            n = o,
            r = i;
        else {
            for (var s = !1, l = o.child; l; ) {
                if (l === n) {
                    s = !0,
                    n = o,
                    r = i;
                    break
                }
                if (l === r) {
                    s = !0,
                    r = o,
                    n = i;
                    break
                }
                l = l.sibling
            }
            if (!s) {
                for (l = i.child; l; ) {
                    if (l === n) {
                        s = !0,
                        n = i,
                        r = o;
                        break
                    }
                    if (l === r) {
                        s = !0,
                        r = i,
                        n = o;
                        break
                    }
                    l = l.sibling
                }
                if (!s)
                    throw Error(A(189))
            }
        }
        if (n.alternate !== r)
            throw Error(A(190))
    }
    if (n.tag !== 3)
        throw Error(A(188));
    return n.stateNode.current === n ? e : t
}
function pp(e) {
    return e = Yv(e),
    e !== null ? hp(e) : null
}
function hp(e) {
    if (e.tag === 5 || e.tag === 6)
        return e;
    for (e = e.child; e !== null; ) {
        var t = hp(e);
        if (t !== null)
            return t;
        e = e.sibling
    }
    return null
}
var mp = Xe.unstable_scheduleCallback
  , Hc = Xe.unstable_cancelCallback
  , Gv = Xe.unstable_shouldYield
  , qv = Xe.unstable_requestPaint
  , pe = Xe.unstable_now
  , Xv = Xe.unstable_getCurrentPriorityLevel
  , xu = Xe.unstable_ImmediatePriority
  , gp = Xe.unstable_UserBlockingPriority
  , os = Xe.unstable_NormalPriority
  , Zv = Xe.unstable_LowPriority
  , vp = Xe.unstable_IdlePriority
  , Is = null
  , Mt = null;
function Jv(e) {
    if (Mt && typeof Mt.onCommitFiberRoot == "function")
        try {
            Mt.onCommitFiberRoot(Is, e, void 0, (e.current.flags & 128) === 128)
        } catch {}
}
var St = Math.clz32 ? Math.clz32 : ny
  , ey = Math.log
  , ty = Math.LN2;
function ny(e) {
    return e >>>= 0,
    e === 0 ? 32 : 31 - (ey(e) / ty | 0) | 0
}
var bi = 64
  , Ci = 4194304;
function ko(e) {
    switch (e & -e) {
    case 1:
        return 1;
    case 2:
        return 2;
    case 4:
        return 4;
    case 8:
        return 8;
    case 16:
        return 16;
    case 32:
        return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return e & 130023424;
    case 134217728:
        return 134217728;
    case 268435456:
        return 268435456;
    case 536870912:
        return 536870912;
    case 1073741824:
        return 1073741824;
    default:
        return e
    }
}
function is(e, t) {
    var n = e.pendingLanes;
    if (n === 0)
        return 0;
    var r = 0
      , o = e.suspendedLanes
      , i = e.pingedLanes
      , s = n & 268435455;
    if (s !== 0) {
        var l = s & ~o;
        l !== 0 ? r = ko(l) : (i &= s,
        i !== 0 && (r = ko(i)))
    } else
        s = n & ~o,
        s !== 0 ? r = ko(s) : i !== 0 && (r = ko(i));
    if (r === 0)
        return 0;
    if (t !== 0 && t !== r && !(t & o) && (o = r & -r,
    i = t & -t,
    o >= i || o === 16 && (i & 4194240) !== 0))
        return t;
    if (r & 4 && (r |= n & 16),
    t = e.entangledLanes,
    t !== 0)
        for (e = e.entanglements,
        t &= r; 0 < t; )
            n = 31 - St(t),
            o = 1 << n,
            r |= e[n],
            t &= ~o;
    return r
}
function ry(e, t) {
    switch (e) {
    case 1:
    case 2:
    case 4:
        return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
        return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
        return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
        return -1;
    default:
        return -1
    }
}
function oy(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, o = e.expirationTimes, i = e.pendingLanes; 0 < i; ) {
        var s = 31 - St(i)
          , l = 1 << s
          , a = o[s];
        a === -1 ? (!(l & n) || l & r) && (o[s] = ry(l, t)) : a <= t && (e.expiredLanes |= l),
        i &= ~l
    }
}
function ha(e) {
    return e = e.pendingLanes & -1073741825,
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
}
function yp() {
    var e = bi;
    return bi <<= 1,
    !(bi & 4194240) && (bi = 64),
    e
}
function Cl(e) {
    for (var t = [], n = 0; 31 > n; n++)
        t.push(e);
    return t
}
function li(e, t, n) {
    e.pendingLanes |= t,
    t !== 536870912 && (e.suspendedLanes = 0,
    e.pingedLanes = 0),
    e = e.eventTimes,
    t = 31 - St(t),
    e[t] = n
}
function iy(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t,
    e.suspendedLanes = 0,
    e.pingedLanes = 0,
    e.expiredLanes &= t,
    e.mutableReadLanes &= t,
    e.entangledLanes &= t,
    t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
        var o = 31 - St(n)
          , i = 1 << o;
        t[o] = 0,
        r[o] = -1,
        e[o] = -1,
        n &= ~i
    }
}
function wu(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
        var r = 31 - St(n)
          , o = 1 << r;
        o & t | e[r] & t && (e[r] |= t),
        n &= ~o
    }
}
var ee = 0;
function xp(e) {
    return e &= -e,
    1 < e ? 4 < e ? e & 268435455 ? 16 : 536870912 : 4 : 1
}
var wp, Su, Sp, bp, Cp, ma = !1, Ei = [], En = null, kn = null, Nn = null, $o = new Map, Bo = new Map, hn = [], sy = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
function Qc(e, t) {
    switch (e) {
    case "focusin":
    case "focusout":
        En = null;
        break;
    case "dragenter":
    case "dragleave":
        kn = null;
        break;
    case "mouseover":
    case "mouseout":
        Nn = null;
        break;
    case "pointerover":
    case "pointerout":
        $o.delete(t.pointerId);
        break;
    case "gotpointercapture":
    case "lostpointercapture":
        Bo.delete(t.pointerId)
    }
}
function mo(e, t, n, r, o, i) {
    return e === null || e.nativeEvent !== i ? (e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [o]
    },
    t !== null && (t = ui(t),
    t !== null && Su(t)),
    e) : (e.eventSystemFlags |= r,
    t = e.targetContainers,
    o !== null && t.indexOf(o) === -1 && t.push(o),
    e)
}
function ly(e, t, n, r, o) {
    switch (t) {
    case "focusin":
        return En = mo(En, e, t, n, r, o),
        !0;
    case "dragenter":
        return kn = mo(kn, e, t, n, r, o),
        !0;
    case "mouseover":
        return Nn = mo(Nn, e, t, n, r, o),
        !0;
    case "pointerover":
        var i = o.pointerId;
        return $o.set(i, mo($o.get(i) || null, e, t, n, r, o)),
        !0;
    case "gotpointercapture":
        return i = o.pointerId,
        Bo.set(i, mo(Bo.get(i) || null, e, t, n, r, o)),
        !0
    }
    return !1
}
function Ep(e) {
    var t = Hn(e.target);
    if (t !== null) {
        var n = ur(t);
        if (n !== null) {
            if (t = n.tag,
            t === 13) {
                if (t = fp(n),
                t !== null) {
                    e.blockedOn = t,
                    Cp(e.priority, function() {
                        Sp(n)
                    });
                    return
                }
            } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
                e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
                return
            }
        }
    }
    e.blockedOn = null
}
function Ui(e) {
    if (e.blockedOn !== null)
        return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
        var n = ga(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
        if (n === null) {
            n = e.nativeEvent;
            var r = new n.constructor(n.type,n);
            ca = r,
            n.target.dispatchEvent(r),
            ca = null
        } else
            return t = ui(n),
            t !== null && Su(t),
            e.blockedOn = n,
            !1;
        t.shift()
    }
    return !0
}
function Kc(e, t, n) {
    Ui(e) && n.delete(t)
}
function ay() {
    ma = !1,
    En !== null && Ui(En) && (En = null),
    kn !== null && Ui(kn) && (kn = null),
    Nn !== null && Ui(Nn) && (Nn = null),
    $o.forEach(Kc),
    Bo.forEach(Kc)
}
function go(e, t) {
    e.blockedOn === t && (e.blockedOn = null,
    ma || (ma = !0,
    Xe.unstable_scheduleCallback(Xe.unstable_NormalPriority, ay)))
}
function Uo(e) {
    function t(o) {
        return go(o, e)
    }
    if (0 < Ei.length) {
        go(Ei[0], e);
        for (var n = 1; n < Ei.length; n++) {
            var r = Ei[n];
            r.blockedOn === e && (r.blockedOn = null)
        }
    }
    for (En !== null && go(En, e),
    kn !== null && go(kn, e),
    Nn !== null && go(Nn, e),
    $o.forEach(t),
    Bo.forEach(t),
    n = 0; n < hn.length; n++)
        r = hn[n],
        r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < hn.length && (n = hn[0],
    n.blockedOn === null); )
        Ep(n),
        n.blockedOn === null && hn.shift()
}
var _r = en.ReactCurrentBatchConfig
  , ss = !0;
function uy(e, t, n, r) {
    var o = ee
      , i = _r.transition;
    _r.transition = null;
    try {
        ee = 1,
        bu(e, t, n, r)
    } finally {
        ee = o,
        _r.transition = i
    }
}
function cy(e, t, n, r) {
    var o = ee
      , i = _r.transition;
    _r.transition = null;
    try {
        ee = 4,
        bu(e, t, n, r)
    } finally {
        ee = o,
        _r.transition = i
    }
}
function bu(e, t, n, r) {
    if (ss) {
        var o = ga(e, t, n, r);
        if (o === null)
            Ol(e, t, r, ls, n),
            Qc(e, r);
        else if (ly(o, e, t, n, r))
            r.stopPropagation();
        else if (Qc(e, r),
        t & 4 && -1 < sy.indexOf(e)) {
            for (; o !== null; ) {
                var i = ui(o);
                if (i !== null && wp(i),
                i = ga(e, t, n, r),
                i === null && Ol(e, t, r, ls, n),
                i === o)
                    break;
                o = i
            }
            o !== null && r.stopPropagation()
        } else
            Ol(e, t, r, null, n)
    }
}
var ls = null;
function ga(e, t, n, r) {
    if (ls = null,
    e = yu(r),
    e = Hn(e),
    e !== null)
        if (t = ur(e),
        t === null)
            e = null;
        else if (n = t.tag,
        n === 13) {
            if (e = fp(t),
            e !== null)
                return e;
            e = null
        } else if (n === 3) {
            if (t.stateNode.current.memoizedState.isDehydrated)
                return t.tag === 3 ? t.stateNode.containerInfo : null;
            e = null
        } else
            t !== e && (e = null);
    return ls = e,
    null
}
function kp(e) {
    switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
        return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
        return 4;
    case "message":
        switch (Xv()) {
        case xu:
            return 1;
        case gp:
            return 4;
        case os:
        case Zv:
            return 16;
        case vp:
            return 536870912;
        default:
            return 16
        }
    default:
        return 16
    }
}
var Sn = null
  , Cu = null
  , Vi = null;
function Np() {
    if (Vi)
        return Vi;
    var e, t = Cu, n = t.length, r, o = "value"in Sn ? Sn.value : Sn.textContent, i = o.length;
    for (e = 0; e < n && t[e] === o[e]; e++)
        ;
    var s = n - e;
    for (r = 1; r <= s && t[n - r] === o[i - r]; r++)
        ;
    return Vi = o.slice(e, 1 < r ? 1 - r : void 0)
}
function Wi(e) {
    var t = e.keyCode;
    return "charCode"in e ? (e = e.charCode,
    e === 0 && t === 13 && (e = 13)) : e = t,
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
}
function ki() {
    return !0
}
function Yc() {
    return !1
}
function et(e) {
    function t(n, r, o, i, s) {
        this._reactName = n,
        this._targetInst = o,
        this.type = r,
        this.nativeEvent = i,
        this.target = s,
        this.currentTarget = null;
        for (var l in e)
            e.hasOwnProperty(l) && (n = e[l],
            this[l] = n ? n(i) : i[l]);
        return this.isDefaultPrevented = (i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1) ? ki : Yc,
        this.isPropagationStopped = Yc,
        this
    }
    return ce(t.prototype, {
        preventDefault: function() {
            this.defaultPrevented = !0;
            var n = this.nativeEvent;
            n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1),
            this.isDefaultPrevented = ki)
        },
        stopPropagation: function() {
            var n = this.nativeEvent;
            n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
            this.isPropagationStopped = ki)
        },
        persist: function() {},
        isPersistent: ki
    }),
    t
}
var ro = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
        return e.timeStamp || Date.now()
    },
    defaultPrevented: 0,
    isTrusted: 0
}, Eu = et(ro), ai = ce({}, ro, {
    view: 0,
    detail: 0
}), dy = et(ai), El, kl, vo, Ls = ce({}, ai, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: ku,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
        return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget
    },
    movementX: function(e) {
        return "movementX"in e ? e.movementX : (e !== vo && (vo && e.type === "mousemove" ? (El = e.screenX - vo.screenX,
        kl = e.screenY - vo.screenY) : kl = El = 0,
        vo = e),
        El)
    },
    movementY: function(e) {
        return "movementY"in e ? e.movementY : kl
    }
}), Gc = et(Ls), fy = ce({}, Ls, {
    dataTransfer: 0
}), py = et(fy), hy = ce({}, ai, {
    relatedTarget: 0
}), Nl = et(hy), my = ce({}, ro, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
}), gy = et(my), vy = ce({}, ro, {
    clipboardData: function(e) {
        return "clipboardData"in e ? e.clipboardData : window.clipboardData
    }
}), yy = et(vy), xy = ce({}, ro, {
    data: 0
}), qc = et(xy), wy = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
}, Sy = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
}, by = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
};
function Cy(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = by[e]) ? !!t[e] : !1
}
function ku() {
    return Cy
}
var Ey = ce({}, ai, {
    key: function(e) {
        if (e.key) {
            var t = wy[e.key] || e.key;
            if (t !== "Unidentified")
                return t
        }
        return e.type === "keypress" ? (e = Wi(e),
        e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Sy[e.keyCode] || "Unidentified" : ""
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ku,
    charCode: function(e) {
        return e.type === "keypress" ? Wi(e) : 0
    },
    keyCode: function(e) {
        return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    },
    which: function(e) {
        return e.type === "keypress" ? Wi(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0
    }
})
  , ky = et(Ey)
  , Ny = ce({}, Ls, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
})
  , Xc = et(Ny)
  , Py = ce({}, ai, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ku
})
  , Ty = et(Py)
  , jy = ce({}, ro, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
})
  , Ry = et(jy)
  , Ay = ce({}, Ls, {
    deltaX: function(e) {
        return "deltaX"in e ? e.deltaX : "wheelDeltaX"in e ? -e.wheelDeltaX : 0
    },
    deltaY: function(e) {
        return "deltaY"in e ? e.deltaY : "wheelDeltaY"in e ? -e.wheelDeltaY : "wheelDelta"in e ? -e.wheelDelta : 0
    },
    deltaZ: 0,
    deltaMode: 0
})
  , _y = et(Ay)
  , Oy = [9, 13, 27, 32]
  , Nu = Yt && "CompositionEvent"in window
  , jo = null;
Yt && "documentMode"in document && (jo = document.documentMode);
var My = Yt && "TextEvent"in window && !jo
  , Pp = Yt && (!Nu || jo && 8 < jo && 11 >= jo)
  , Zc = " "
  , Jc = !1;
function Tp(e, t) {
    switch (e) {
    case "keyup":
        return Oy.indexOf(t.keyCode) !== -1;
    case "keydown":
        return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
        return !0;
    default:
        return !1
    }
}
function jp(e) {
    return e = e.detail,
    typeof e == "object" && "data"in e ? e.data : null
}
var xr = !1;
function Iy(e, t) {
    switch (e) {
    case "compositionend":
        return jp(t);
    case "keypress":
        return t.which !== 32 ? null : (Jc = !0,
        Zc);
    case "textInput":
        return e = t.data,
        e === Zc && Jc ? null : e;
    default:
        return null
    }
}
function Ly(e, t) {
    if (xr)
        return e === "compositionend" || !Nu && Tp(e, t) ? (e = Np(),
        Vi = Cu = Sn = null,
        xr = !1,
        e) : null;
    switch (e) {
    case "paste":
        return null;
    case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
            if (t.char && 1 < t.char.length)
                return t.char;
            if (t.which)
                return String.fromCharCode(t.which)
        }
        return null;
    case "compositionend":
        return Pp && t.locale !== "ko" ? null : t.data;
    default:
        return null
    }
}
var Dy = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0
};
function ed(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Dy[e.type] : t === "textarea"
}
function Rp(e, t, n, r) {
    lp(r),
    t = as(t, "onChange"),
    0 < t.length && (n = new Eu("onChange","change",null,n,r),
    e.push({
        event: n,
        listeners: t
    }))
}
var Ro = null
  , Vo = null;
function Fy(e) {
    Bp(e, 0)
}
function Ds(e) {
    var t = br(e);
    if (ep(t))
        return e
}
function zy(e, t) {
    if (e === "change")
        return t
}
var Ap = !1;
if (Yt) {
    var Pl;
    if (Yt) {
        var Tl = "oninput"in document;
        if (!Tl) {
            var td = document.createElement("div");
            td.setAttribute("oninput", "return;"),
            Tl = typeof td.oninput == "function"
        }
        Pl = Tl
    } else
        Pl = !1;
    Ap = Pl && (!document.documentMode || 9 < document.documentMode)
}
function nd() {
    Ro && (Ro.detachEvent("onpropertychange", _p),
    Vo = Ro = null)
}
function _p(e) {
    if (e.propertyName === "value" && Ds(Vo)) {
        var t = [];
        Rp(t, Vo, e, yu(e)),
        dp(Fy, t)
    }
}
function $y(e, t, n) {
    e === "focusin" ? (nd(),
    Ro = t,
    Vo = n,
    Ro.attachEvent("onpropertychange", _p)) : e === "focusout" && nd()
}
function By(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
        return Ds(Vo)
}
function Uy(e, t) {
    if (e === "click")
        return Ds(t)
}
function Vy(e, t) {
    if (e === "input" || e === "change")
        return Ds(t)
}
function Wy(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t
}
var Ct = typeof Object.is == "function" ? Object.is : Wy;
function Wo(e, t) {
    if (Ct(e, t))
        return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
        return !1;
    var n = Object.keys(e)
      , r = Object.keys(t);
    if (n.length !== r.length)
        return !1;
    for (r = 0; r < n.length; r++) {
        var o = n[r];
        if (!Zl.call(t, o) || !Ct(e[o], t[o]))
            return !1
    }
    return !0
}
function rd(e) {
    for (; e && e.firstChild; )
        e = e.firstChild;
    return e
}
function od(e, t) {
    var n = rd(e);
    e = 0;
    for (var r; n; ) {
        if (n.nodeType === 3) {
            if (r = e + n.textContent.length,
            e <= t && r >= t)
                return {
                    node: n,
                    offset: t - e
                };
            e = r
        }
        e: {
            for (; n; ) {
                if (n.nextSibling) {
                    n = n.nextSibling;
                    break e
                }
                n = n.parentNode
            }
            n = void 0
        }
        n = rd(n)
    }
}
function Op(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Op(e, t.parentNode) : "contains"in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1
}
function Mp() {
    for (var e = window, t = ts(); t instanceof e.HTMLIFrameElement; ) {
        try {
            var n = typeof t.contentWindow.location.href == "string"
        } catch {
            n = !1
        }
        if (n)
            e = t.contentWindow;
        else
            break;
        t = ts(e.document)
    }
    return t
}
function Pu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true")
}
function Hy(e) {
    var t = Mp()
      , n = e.focusedElem
      , r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Op(n.ownerDocument.documentElement, n)) {
        if (r !== null && Pu(n)) {
            if (t = r.start,
            e = r.end,
            e === void 0 && (e = t),
            "selectionStart"in n)
                n.selectionStart = t,
                n.selectionEnd = Math.min(e, n.value.length);
            else if (e = (t = n.ownerDocument || document) && t.defaultView || window,
            e.getSelection) {
                e = e.getSelection();
                var o = n.textContent.length
                  , i = Math.min(r.start, o);
                r = r.end === void 0 ? i : Math.min(r.end, o),
                !e.extend && i > r && (o = r,
                r = i,
                i = o),
                o = od(n, i);
                var s = od(n, r);
                o && s && (e.rangeCount !== 1 || e.anchorNode !== o.node || e.anchorOffset !== o.offset || e.focusNode !== s.node || e.focusOffset !== s.offset) && (t = t.createRange(),
                t.setStart(o.node, o.offset),
                e.removeAllRanges(),
                i > r ? (e.addRange(t),
                e.extend(s.node, s.offset)) : (t.setEnd(s.node, s.offset),
                e.addRange(t)))
            }
        }
        for (t = [],
        e = n; e = e.parentNode; )
            e.nodeType === 1 && t.push({
                element: e,
                left: e.scrollLeft,
                top: e.scrollTop
            });
        for (typeof n.focus == "function" && n.focus(),
        n = 0; n < t.length; n++)
            e = t[n],
            e.element.scrollLeft = e.left,
            e.element.scrollTop = e.top
    }
}
var Qy = Yt && "documentMode"in document && 11 >= document.documentMode
  , wr = null
  , va = null
  , Ao = null
  , ya = !1;
function id(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    ya || wr == null || wr !== ts(r) || (r = wr,
    "selectionStart"in r && Pu(r) ? r = {
        start: r.selectionStart,
        end: r.selectionEnd
    } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(),
    r = {
        anchorNode: r.anchorNode,
        anchorOffset: r.anchorOffset,
        focusNode: r.focusNode,
        focusOffset: r.focusOffset
    }),
    Ao && Wo(Ao, r) || (Ao = r,
    r = as(va, "onSelect"),
    0 < r.length && (t = new Eu("onSelect","select",null,t,n),
    e.push({
        event: t,
        listeners: r
    }),
    t.target = wr)))
}
function Ni(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(),
    n["Webkit" + e] = "webkit" + t,
    n["Moz" + e] = "moz" + t,
    n
}
var Sr = {
    animationend: Ni("Animation", "AnimationEnd"),
    animationiteration: Ni("Animation", "AnimationIteration"),
    animationstart: Ni("Animation", "AnimationStart"),
    transitionend: Ni("Transition", "TransitionEnd")
}
  , jl = {}
  , Ip = {};
Yt && (Ip = document.createElement("div").style,
"AnimationEvent"in window || (delete Sr.animationend.animation,
delete Sr.animationiteration.animation,
delete Sr.animationstart.animation),
"TransitionEvent"in window || delete Sr.transitionend.transition);
function Fs(e) {
    if (jl[e])
        return jl[e];
    if (!Sr[e])
        return e;
    var t = Sr[e], n;
    for (n in t)
        if (t.hasOwnProperty(n) && n in Ip)
            return jl[e] = t[n];
    return e
}
var Lp = Fs("animationend")
  , Dp = Fs("animationiteration")
  , Fp = Fs("animationstart")
  , zp = Fs("transitionend")
  , $p = new Map
  , sd = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
function Dn(e, t) {
    $p.set(e, t),
    ar(t, [e])
}
for (var Rl = 0; Rl < sd.length; Rl++) {
    var Al = sd[Rl]
      , Ky = Al.toLowerCase()
      , Yy = Al[0].toUpperCase() + Al.slice(1);
    Dn(Ky, "on" + Yy)
}
Dn(Lp, "onAnimationEnd");
Dn(Dp, "onAnimationIteration");
Dn(Fp, "onAnimationStart");
Dn("dblclick", "onDoubleClick");
Dn("focusin", "onFocus");
Dn("focusout", "onBlur");
Dn(zp, "onTransitionEnd");
Qr("onMouseEnter", ["mouseout", "mouseover"]);
Qr("onMouseLeave", ["mouseout", "mouseover"]);
Qr("onPointerEnter", ["pointerout", "pointerover"]);
Qr("onPointerLeave", ["pointerout", "pointerover"]);
ar("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
ar("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
ar("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
ar("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
ar("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
ar("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var No = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ")
  , Gy = new Set("cancel close invalid load scroll toggle".split(" ").concat(No));
function ld(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n,
    Kv(r, t, void 0, e),
    e.currentTarget = null
}
function Bp(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
        var r = e[n]
          , o = r.event;
        r = r.listeners;
        e: {
            var i = void 0;
            if (t)
                for (var s = r.length - 1; 0 <= s; s--) {
                    var l = r[s]
                      , a = l.instance
                      , u = l.currentTarget;
                    if (l = l.listener,
                    a !== i && o.isPropagationStopped())
                        break e;
                    ld(o, l, u),
                    i = a
                }
            else
                for (s = 0; s < r.length; s++) {
                    if (l = r[s],
                    a = l.instance,
                    u = l.currentTarget,
                    l = l.listener,
                    a !== i && o.isPropagationStopped())
                        break e;
                    ld(o, l, u),
                    i = a
                }
        }
    }
    if (rs)
        throw e = pa,
        rs = !1,
        pa = null,
        e
}
function oe(e, t) {
    var n = t[Ca];
    n === void 0 && (n = t[Ca] = new Set);
    var r = e + "__bubble";
    n.has(r) || (Up(t, e, 2, !1),
    n.add(r))
}
function _l(e, t, n) {
    var r = 0;
    t && (r |= 4),
    Up(n, e, r, t)
}
var Pi = "_reactListening" + Math.random().toString(36).slice(2);
function Ho(e) {
    if (!e[Pi]) {
        e[Pi] = !0,
        Gf.forEach(function(n) {
            n !== "selectionchange" && (Gy.has(n) || _l(n, !1, e),
            _l(n, !0, e))
        });
        var t = e.nodeType === 9 ? e : e.ownerDocument;
        t === null || t[Pi] || (t[Pi] = !0,
        _l("selectionchange", !1, t))
    }
}
function Up(e, t, n, r) {
    switch (kp(t)) {
    case 1:
        var o = uy;
        break;
    case 4:
        o = cy;
        break;
    default:
        o = bu
    }
    n = o.bind(null, t, n, e),
    o = void 0,
    !fa || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (o = !0),
    r ? o !== void 0 ? e.addEventListener(t, n, {
        capture: !0,
        passive: o
    }) : e.addEventListener(t, n, !0) : o !== void 0 ? e.addEventListener(t, n, {
        passive: o
    }) : e.addEventListener(t, n, !1)
}
function Ol(e, t, n, r, o) {
    var i = r;
    if (!(t & 1) && !(t & 2) && r !== null)
        e: for (; ; ) {
            if (r === null)
                return;
            var s = r.tag;
            if (s === 3 || s === 4) {
                var l = r.stateNode.containerInfo;
                if (l === o || l.nodeType === 8 && l.parentNode === o)
                    break;
                if (s === 4)
                    for (s = r.return; s !== null; ) {
                        var a = s.tag;
                        if ((a === 3 || a === 4) && (a = s.stateNode.containerInfo,
                        a === o || a.nodeType === 8 && a.parentNode === o))
                            return;
                        s = s.return
                    }
                for (; l !== null; ) {
                    if (s = Hn(l),
                    s === null)
                        return;
                    if (a = s.tag,
                    a === 5 || a === 6) {
                        r = i = s;
                        continue e
                    }
                    l = l.parentNode
                }
            }
            r = r.return
        }
    dp(function() {
        var u = i
          , d = yu(n)
          , p = [];
        e: {
            var m = $p.get(e);
            if (m !== void 0) {
                var f = Eu
                  , S = e;
                switch (e) {
                case "keypress":
                    if (Wi(n) === 0)
                        break e;
                case "keydown":
                case "keyup":
                    f = ky;
                    break;
                case "focusin":
                    S = "focus",
                    f = Nl;
                    break;
                case "focusout":
                    S = "blur",
                    f = Nl;
                    break;
                case "beforeblur":
                case "afterblur":
                    f = Nl;
                    break;
                case "click":
                    if (n.button === 2)
                        break e;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                    f = Gc;
                    break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                    f = py;
                    break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                    f = Ty;
                    break;
                case Lp:
                case Dp:
                case Fp:
                    f = gy;
                    break;
                case zp:
                    f = Ry;
                    break;
                case "scroll":
                    f = dy;
                    break;
                case "wheel":
                    f = _y;
                    break;
                case "copy":
                case "cut":
                case "paste":
                    f = yy;
                    break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                    f = Xc
                }
                var y = (t & 4) !== 0
                  , x = !y && e === "scroll"
                  , g = y ? m !== null ? m + "Capture" : null : m;
                y = [];
                for (var h = u, v; h !== null; ) {
                    v = h;
                    var b = v.stateNode;
                    if (v.tag === 5 && b !== null && (v = b,
                    g !== null && (b = zo(h, g),
                    b != null && y.push(Qo(h, b, v)))),
                    x)
                        break;
                    h = h.return
                }
                0 < y.length && (m = new f(m,S,null,n,d),
                p.push({
                    event: m,
                    listeners: y
                }))
            }
        }
        if (!(t & 7)) {
            e: {
                if (m = e === "mouseover" || e === "pointerover",
                f = e === "mouseout" || e === "pointerout",
                m && n !== ca && (S = n.relatedTarget || n.fromElement) && (Hn(S) || S[Gt]))
                    break e;
                if ((f || m) && (m = d.window === d ? d : (m = d.ownerDocument) ? m.defaultView || m.parentWindow : window,
                f ? (S = n.relatedTarget || n.toElement,
                f = u,
                S = S ? Hn(S) : null,
                S !== null && (x = ur(S),
                S !== x || S.tag !== 5 && S.tag !== 6) && (S = null)) : (f = null,
                S = u),
                f !== S)) {
                    if (y = Gc,
                    b = "onMouseLeave",
                    g = "onMouseEnter",
                    h = "mouse",
                    (e === "pointerout" || e === "pointerover") && (y = Xc,
                    b = "onPointerLeave",
                    g = "onPointerEnter",
                    h = "pointer"),
                    x = f == null ? m : br(f),
                    v = S == null ? m : br(S),
                    m = new y(b,h + "leave",f,n,d),
                    m.target = x,
                    m.relatedTarget = v,
                    b = null,
                    Hn(d) === u && (y = new y(g,h + "enter",S,n,d),
                    y.target = v,
                    y.relatedTarget = x,
                    b = y),
                    x = b,
                    f && S)
                        t: {
                            for (y = f,
                            g = S,
                            h = 0,
                            v = y; v; v = gr(v))
                                h++;
                            for (v = 0,
                            b = g; b; b = gr(b))
                                v++;
                            for (; 0 < h - v; )
                                y = gr(y),
                                h--;
                            for (; 0 < v - h; )
                                g = gr(g),
                                v--;
                            for (; h--; ) {
                                if (y === g || g !== null && y === g.alternate)
                                    break t;
                                y = gr(y),
                                g = gr(g)
                            }
                            y = null
                        }
                    else
                        y = null;
                    f !== null && ad(p, m, f, y, !1),
                    S !== null && x !== null && ad(p, x, S, y, !0)
                }
            }
            e: {
                if (m = u ? br(u) : window,
                f = m.nodeName && m.nodeName.toLowerCase(),
                f === "select" || f === "input" && m.type === "file")
                    var C = zy;
                else if (ed(m))
                    if (Ap)
                        C = Vy;
                    else {
                        C = By;
                        var E = $y
                    }
                else
                    (f = m.nodeName) && f.toLowerCase() === "input" && (m.type === "checkbox" || m.type === "radio") && (C = Uy);
                if (C && (C = C(e, u))) {
                    Rp(p, C, n, d);
                    break e
                }
                E && E(e, m, u),
                e === "focusout" && (E = m._wrapperState) && E.controlled && m.type === "number" && ia(m, "number", m.value)
            }
            switch (E = u ? br(u) : window,
            e) {
            case "focusin":
                (ed(E) || E.contentEditable === "true") && (wr = E,
                va = u,
                Ao = null);
                break;
            case "focusout":
                Ao = va = wr = null;
                break;
            case "mousedown":
                ya = !0;
                break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
                ya = !1,
                id(p, n, d);
                break;
            case "selectionchange":
                if (Qy)
                    break;
            case "keydown":
            case "keyup":
                id(p, n, d)
            }
            var k;
            if (Nu)
                e: {
                    switch (e) {
                    case "compositionstart":
                        var j = "onCompositionStart";
                        break e;
                    case "compositionend":
                        j = "onCompositionEnd";
                        break e;
                    case "compositionupdate":
                        j = "onCompositionUpdate";
                        break e
                    }
                    j = void 0
                }
            else
                xr ? Tp(e, n) && (j = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (j = "onCompositionStart");
            j && (Pp && n.locale !== "ko" && (xr || j !== "onCompositionStart" ? j === "onCompositionEnd" && xr && (k = Np()) : (Sn = d,
            Cu = "value"in Sn ? Sn.value : Sn.textContent,
            xr = !0)),
            E = as(u, j),
            0 < E.length && (j = new qc(j,e,null,n,d),
            p.push({
                event: j,
                listeners: E
            }),
            k ? j.data = k : (k = jp(n),
            k !== null && (j.data = k)))),
            (k = My ? Iy(e, n) : Ly(e, n)) && (u = as(u, "onBeforeInput"),
            0 < u.length && (d = new qc("onBeforeInput","beforeinput",null,n,d),
            p.push({
                event: d,
                listeners: u
            }),
            d.data = k))
        }
        Bp(p, t)
    })
}
function Qo(e, t, n) {
    return {
        instance: e,
        listener: t,
        currentTarget: n
    }
}
function as(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
        var o = e
          , i = o.stateNode;
        o.tag === 5 && i !== null && (o = i,
        i = zo(e, n),
        i != null && r.unshift(Qo(e, i, o)),
        i = zo(e, t),
        i != null && r.push(Qo(e, i, o))),
        e = e.return
    }
    return r
}
function gr(e) {
    if (e === null)
        return null;
    do
        e = e.return;
    while (e && e.tag !== 5);
    return e || null
}
function ad(e, t, n, r, o) {
    for (var i = t._reactName, s = []; n !== null && n !== r; ) {
        var l = n
          , a = l.alternate
          , u = l.stateNode;
        if (a !== null && a === r)
            break;
        l.tag === 5 && u !== null && (l = u,
        o ? (a = zo(n, i),
        a != null && s.unshift(Qo(n, a, l))) : o || (a = zo(n, i),
        a != null && s.push(Qo(n, a, l)))),
        n = n.return
    }
    s.length !== 0 && e.push({
        event: t,
        listeners: s
    })
}
var qy = /\r\n?/g
  , Xy = /\u0000|\uFFFD/g;
function ud(e) {
    return (typeof e == "string" ? e : "" + e).replace(qy, `
`).replace(Xy, "")
}
function Ti(e, t, n) {
    if (t = ud(t),
    ud(e) !== t && n)
        throw Error(A(425))
}
function us() {}
var xa = null
  , wa = null;
function Sa(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null
}
var ba = typeof setTimeout == "function" ? setTimeout : void 0
  , Zy = typeof clearTimeout == "function" ? clearTimeout : void 0
  , cd = typeof Promise == "function" ? Promise : void 0
  , Jy = typeof queueMicrotask == "function" ? queueMicrotask : typeof cd < "u" ? function(e) {
    return cd.resolve(null).then(e).catch(e0)
}
: ba;
function e0(e) {
    setTimeout(function() {
        throw e
    })
}
function Ml(e, t) {
    var n = t
      , r = 0;
    do {
        var o = n.nextSibling;
        if (e.removeChild(n),
        o && o.nodeType === 8)
            if (n = o.data,
            n === "/$") {
                if (r === 0) {
                    e.removeChild(o),
                    Uo(t);
                    return
                }
                r--
            } else
                n !== "$" && n !== "$?" && n !== "$!" || r++;
        n = o
    } while (n);
    Uo(t)
}
function Pn(e) {
    for (; e != null; e = e.nextSibling) {
        var t = e.nodeType;
        if (t === 1 || t === 3)
            break;
        if (t === 8) {
            if (t = e.data,
            t === "$" || t === "$!" || t === "$?")
                break;
            if (t === "/$")
                return null
        }
    }
    return e
}
function dd(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
        if (e.nodeType === 8) {
            var n = e.data;
            if (n === "$" || n === "$!" || n === "$?") {
                if (t === 0)
                    return e;
                t--
            } else
                n === "/$" && t++
        }
        e = e.previousSibling
    }
    return null
}
var oo = Math.random().toString(36).slice(2)
  , _t = "__reactFiber$" + oo
  , Ko = "__reactProps$" + oo
  , Gt = "__reactContainer$" + oo
  , Ca = "__reactEvents$" + oo
  , t0 = "__reactListeners$" + oo
  , n0 = "__reactHandles$" + oo;
function Hn(e) {
    var t = e[_t];
    if (t)
        return t;
    for (var n = e.parentNode; n; ) {
        if (t = n[Gt] || n[_t]) {
            if (n = t.alternate,
            t.child !== null || n !== null && n.child !== null)
                for (e = dd(e); e !== null; ) {
                    if (n = e[_t])
                        return n;
                    e = dd(e)
                }
            return t
        }
        e = n,
        n = e.parentNode
    }
    return null
}
function ui(e) {
    return e = e[_t] || e[Gt],
    !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e
}
function br(e) {
    if (e.tag === 5 || e.tag === 6)
        return e.stateNode;
    throw Error(A(33))
}
function zs(e) {
    return e[Ko] || null
}
var Ea = []
  , Cr = -1;
function Fn(e) {
    return {
        current: e
    }
}
function ie(e) {
    0 > Cr || (e.current = Ea[Cr],
    Ea[Cr] = null,
    Cr--)
}
function ne(e, t) {
    Cr++,
    Ea[Cr] = e.current,
    e.current = t
}
var On = {}
  , _e = Fn(On)
  , Ue = Fn(!1)
  , nr = On;
function Kr(e, t) {
    var n = e.type.contextTypes;
    if (!n)
        return On;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
        return r.__reactInternalMemoizedMaskedChildContext;
    var o = {}, i;
    for (i in n)
        o[i] = t[i];
    return r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = t,
    e.__reactInternalMemoizedMaskedChildContext = o),
    o
}
function Ve(e) {
    return e = e.childContextTypes,
    e != null
}
function cs() {
    ie(Ue),
    ie(_e)
}
function fd(e, t, n) {
    if (_e.current !== On)
        throw Error(A(168));
    ne(_e, t),
    ne(Ue, n)
}
function Vp(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes,
    typeof r.getChildContext != "function")
        return n;
    r = r.getChildContext();
    for (var o in r)
        if (!(o in t))
            throw Error(A(108, $v(e) || "Unknown", o));
    return ce({}, n, r)
}
function ds(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || On,
    nr = _e.current,
    ne(_e, e),
    ne(Ue, Ue.current),
    !0
}
function pd(e, t, n) {
    var r = e.stateNode;
    if (!r)
        throw Error(A(169));
    n ? (e = Vp(e, t, nr),
    r.__reactInternalMemoizedMergedChildContext = e,
    ie(Ue),
    ie(_e),
    ne(_e, e)) : ie(Ue),
    ne(Ue, n)
}
var Vt = null
  , $s = !1
  , Il = !1;
function Wp(e) {
    Vt === null ? Vt = [e] : Vt.push(e)
}
function r0(e) {
    $s = !0,
    Wp(e)
}
function zn() {
    if (!Il && Vt !== null) {
        Il = !0;
        var e = 0
          , t = ee;
        try {
            var n = Vt;
            for (ee = 1; e < n.length; e++) {
                var r = n[e];
                do
                    r = r(!0);
                while (r !== null)
            }
            Vt = null,
            $s = !1
        } catch (o) {
            throw Vt !== null && (Vt = Vt.slice(e + 1)),
            mp(xu, zn),
            o
        } finally {
            ee = t,
            Il = !1
        }
    }
    return null
}
var Er = []
  , kr = 0
  , fs = null
  , ps = 0
  , ot = []
  , it = 0
  , rr = null
  , Ht = 1
  , Qt = "";
function Vn(e, t) {
    Er[kr++] = ps,
    Er[kr++] = fs,
    fs = e,
    ps = t
}
function Hp(e, t, n) {
    ot[it++] = Ht,
    ot[it++] = Qt,
    ot[it++] = rr,
    rr = e;
    var r = Ht;
    e = Qt;
    var o = 32 - St(r) - 1;
    r &= ~(1 << o),
    n += 1;
    var i = 32 - St(t) + o;
    if (30 < i) {
        var s = o - o % 5;
        i = (r & (1 << s) - 1).toString(32),
        r >>= s,
        o -= s,
        Ht = 1 << 32 - St(t) + o | n << o | r,
        Qt = i + e
    } else
        Ht = 1 << i | n << o | r,
        Qt = e
}
function Tu(e) {
    e.return !== null && (Vn(e, 1),
    Hp(e, 1, 0))
}
function ju(e) {
    for (; e === fs; )
        fs = Er[--kr],
        Er[kr] = null,
        ps = Er[--kr],
        Er[kr] = null;
    for (; e === rr; )
        rr = ot[--it],
        ot[it] = null,
        Qt = ot[--it],
        ot[it] = null,
        Ht = ot[--it],
        ot[it] = null
}
var Ge = null
  , Ye = null
  , le = !1
  , wt = null;
function Qp(e, t) {
    var n = st(5, null, null, 0);
    n.elementType = "DELETED",
    n.stateNode = t,
    n.return = e,
    t = e.deletions,
    t === null ? (e.deletions = [n],
    e.flags |= 16) : t.push(n)
}
function hd(e, t) {
    switch (e.tag) {
    case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t,
        t !== null ? (e.stateNode = t,
        Ge = e,
        Ye = Pn(t.firstChild),
        !0) : !1;
    case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t,
        t !== null ? (e.stateNode = t,
        Ge = e,
        Ye = null,
        !0) : !1;
    case 13:
        return t = t.nodeType !== 8 ? null : t,
        t !== null ? (n = rr !== null ? {
            id: Ht,
            overflow: Qt
        } : null,
        e.memoizedState = {
            dehydrated: t,
            treeContext: n,
            retryLane: 1073741824
        },
        n = st(18, null, null, 0),
        n.stateNode = t,
        n.return = e,
        e.child = n,
        Ge = e,
        Ye = null,
        !0) : !1;
    default:
        return !1
    }
}
function ka(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0
}
function Na(e) {
    if (le) {
        var t = Ye;
        if (t) {
            var n = t;
            if (!hd(e, t)) {
                if (ka(e))
                    throw Error(A(418));
                t = Pn(n.nextSibling);
                var r = Ge;
                t && hd(e, t) ? Qp(r, n) : (e.flags = e.flags & -4097 | 2,
                le = !1,
                Ge = e)
            }
        } else {
            if (ka(e))
                throw Error(A(418));
            e.flags = e.flags & -4097 | 2,
            le = !1,
            Ge = e
        }
    }
}
function md(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; )
        e = e.return;
    Ge = e
}
function ji(e) {
    if (e !== Ge)
        return !1;
    if (!le)
        return md(e),
        le = !0,
        !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type,
    t = t !== "head" && t !== "body" && !Sa(e.type, e.memoizedProps)),
    t && (t = Ye)) {
        if (ka(e))
            throw Kp(),
            Error(A(418));
        for (; t; )
            Qp(e, t),
            t = Pn(t.nextSibling)
    }
    if (md(e),
    e.tag === 13) {
        if (e = e.memoizedState,
        e = e !== null ? e.dehydrated : null,
        !e)
            throw Error(A(317));
        e: {
            for (e = e.nextSibling,
            t = 0; e; ) {
                if (e.nodeType === 8) {
                    var n = e.data;
                    if (n === "/$") {
                        if (t === 0) {
                            Ye = Pn(e.nextSibling);
                            break e
                        }
                        t--
                    } else
                        n !== "$" && n !== "$!" && n !== "$?" || t++
                }
                e = e.nextSibling
            }
            Ye = null
        }
    } else
        Ye = Ge ? Pn(e.stateNode.nextSibling) : null;
    return !0
}
function Kp() {
    for (var e = Ye; e; )
        e = Pn(e.nextSibling)
}
function Yr() {
    Ye = Ge = null,
    le = !1
}
function Ru(e) {
    wt === null ? wt = [e] : wt.push(e)
}
var o0 = en.ReactCurrentBatchConfig;
function yo(e, t, n) {
    if (e = n.ref,
    e !== null && typeof e != "function" && typeof e != "object") {
        if (n._owner) {
            if (n = n._owner,
            n) {
                if (n.tag !== 1)
                    throw Error(A(309));
                var r = n.stateNode
            }
            if (!r)
                throw Error(A(147, e));
            var o = r
              , i = "" + e;
            return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === i ? t.ref : (t = function(s) {
                var l = o.refs;
                s === null ? delete l[i] : l[i] = s
            }
            ,
            t._stringRef = i,
            t)
        }
        if (typeof e != "string")
            throw Error(A(284));
        if (!n._owner)
            throw Error(A(290, e))
    }
    return e
}
function Ri(e, t) {
    throw e = Object.prototype.toString.call(t),
    Error(A(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e))
}
function gd(e) {
    var t = e._init;
    return t(e._payload)
}
function Yp(e) {
    function t(g, h) {
        if (e) {
            var v = g.deletions;
            v === null ? (g.deletions = [h],
            g.flags |= 16) : v.push(h)
        }
    }
    function n(g, h) {
        if (!e)
            return null;
        for (; h !== null; )
            t(g, h),
            h = h.sibling;
        return null
    }
    function r(g, h) {
        for (g = new Map; h !== null; )
            h.key !== null ? g.set(h.key, h) : g.set(h.index, h),
            h = h.sibling;
        return g
    }
    function o(g, h) {
        return g = An(g, h),
        g.index = 0,
        g.sibling = null,
        g
    }
    function i(g, h, v) {
        return g.index = v,
        e ? (v = g.alternate,
        v !== null ? (v = v.index,
        v < h ? (g.flags |= 2,
        h) : v) : (g.flags |= 2,
        h)) : (g.flags |= 1048576,
        h)
    }
    function s(g) {
        return e && g.alternate === null && (g.flags |= 2),
        g
    }
    function l(g, h, v, b) {
        return h === null || h.tag !== 6 ? (h = Ul(v, g.mode, b),
        h.return = g,
        h) : (h = o(h, v),
        h.return = g,
        h)
    }
    function a(g, h, v, b) {
        var C = v.type;
        return C === yr ? d(g, h, v.props.children, b, v.key) : h !== null && (h.elementType === C || typeof C == "object" && C !== null && C.$$typeof === fn && gd(C) === h.type) ? (b = o(h, v.props),
        b.ref = yo(g, h, v),
        b.return = g,
        b) : (b = Xi(v.type, v.key, v.props, null, g.mode, b),
        b.ref = yo(g, h, v),
        b.return = g,
        b)
    }
    function u(g, h, v, b) {
        return h === null || h.tag !== 4 || h.stateNode.containerInfo !== v.containerInfo || h.stateNode.implementation !== v.implementation ? (h = Vl(v, g.mode, b),
        h.return = g,
        h) : (h = o(h, v.children || []),
        h.return = g,
        h)
    }
    function d(g, h, v, b, C) {
        return h === null || h.tag !== 7 ? (h = tr(v, g.mode, b, C),
        h.return = g,
        h) : (h = o(h, v),
        h.return = g,
        h)
    }
    function p(g, h, v) {
        if (typeof h == "string" && h !== "" || typeof h == "number")
            return h = Ul("" + h, g.mode, v),
            h.return = g,
            h;
        if (typeof h == "object" && h !== null) {
            switch (h.$$typeof) {
            case xi:
                return v = Xi(h.type, h.key, h.props, null, g.mode, v),
                v.ref = yo(g, null, h),
                v.return = g,
                v;
            case vr:
                return h = Vl(h, g.mode, v),
                h.return = g,
                h;
            case fn:
                var b = h._init;
                return p(g, b(h._payload), v)
            }
            if (Eo(h) || po(h))
                return h = tr(h, g.mode, v, null),
                h.return = g,
                h;
            Ri(g, h)
        }
        return null
    }
    function m(g, h, v, b) {
        var C = h !== null ? h.key : null;
        if (typeof v == "string" && v !== "" || typeof v == "number")
            return C !== null ? null : l(g, h, "" + v, b);
        if (typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case xi:
                return v.key === C ? a(g, h, v, b) : null;
            case vr:
                return v.key === C ? u(g, h, v, b) : null;
            case fn:
                return C = v._init,
                m(g, h, C(v._payload), b)
            }
            if (Eo(v) || po(v))
                return C !== null ? null : d(g, h, v, b, null);
            Ri(g, v)
        }
        return null
    }
    function f(g, h, v, b, C) {
        if (typeof b == "string" && b !== "" || typeof b == "number")
            return g = g.get(v) || null,
            l(h, g, "" + b, C);
        if (typeof b == "object" && b !== null) {
            switch (b.$$typeof) {
            case xi:
                return g = g.get(b.key === null ? v : b.key) || null,
                a(h, g, b, C);
            case vr:
                return g = g.get(b.key === null ? v : b.key) || null,
                u(h, g, b, C);
            case fn:
                var E = b._init;
                return f(g, h, v, E(b._payload), C)
            }
            if (Eo(b) || po(b))
                return g = g.get(v) || null,
                d(h, g, b, C, null);
            Ri(h, b)
        }
        return null
    }
    function S(g, h, v, b) {
        for (var C = null, E = null, k = h, j = h = 0, O = null; k !== null && j < v.length; j++) {
            k.index > j ? (O = k,
            k = null) : O = k.sibling;
            var _ = m(g, k, v[j], b);
            if (_ === null) {
                k === null && (k = O);
                break
            }
            e && k && _.alternate === null && t(g, k),
            h = i(_, h, j),
            E === null ? C = _ : E.sibling = _,
            E = _,
            k = O
        }
        if (j === v.length)
            return n(g, k),
            le && Vn(g, j),
            C;
        if (k === null) {
            for (; j < v.length; j++)
                k = p(g, v[j], b),
                k !== null && (h = i(k, h, j),
                E === null ? C = k : E.sibling = k,
                E = k);
            return le && Vn(g, j),
            C
        }
        for (k = r(g, k); j < v.length; j++)
            O = f(k, g, j, v[j], b),
            O !== null && (e && O.alternate !== null && k.delete(O.key === null ? j : O.key),
            h = i(O, h, j),
            E === null ? C = O : E.sibling = O,
            E = O);
        return e && k.forEach(function(z) {
            return t(g, z)
        }),
        le && Vn(g, j),
        C
    }
    function y(g, h, v, b) {
        var C = po(v);
        if (typeof C != "function")
            throw Error(A(150));
        if (v = C.call(v),
        v == null)
            throw Error(A(151));
        for (var E = C = null, k = h, j = h = 0, O = null, _ = v.next(); k !== null && !_.done; j++,
        _ = v.next()) {
            k.index > j ? (O = k,
            k = null) : O = k.sibling;
            var z = m(g, k, _.value, b);
            if (z === null) {
                k === null && (k = O);
                break
            }
            e && k && z.alternate === null && t(g, k),
            h = i(z, h, j),
            E === null ? C = z : E.sibling = z,
            E = z,
            k = O
        }
        if (_.done)
            return n(g, k),
            le && Vn(g, j),
            C;
        if (k === null) {
            for (; !_.done; j++,
            _ = v.next())
                _ = p(g, _.value, b),
                _ !== null && (h = i(_, h, j),
                E === null ? C = _ : E.sibling = _,
                E = _);
            return le && Vn(g, j),
            C
        }
        for (k = r(g, k); !_.done; j++,
        _ = v.next())
            _ = f(k, g, j, _.value, b),
            _ !== null && (e && _.alternate !== null && k.delete(_.key === null ? j : _.key),
            h = i(_, h, j),
            E === null ? C = _ : E.sibling = _,
            E = _);
        return e && k.forEach(function(D) {
            return t(g, D)
        }),
        le && Vn(g, j),
        C
    }
    function x(g, h, v, b) {
        if (typeof v == "object" && v !== null && v.type === yr && v.key === null && (v = v.props.children),
        typeof v == "object" && v !== null) {
            switch (v.$$typeof) {
            case xi:
                e: {
                    for (var C = v.key, E = h; E !== null; ) {
                        if (E.key === C) {
                            if (C = v.type,
                            C === yr) {
                                if (E.tag === 7) {
                                    n(g, E.sibling),
                                    h = o(E, v.props.children),
                                    h.return = g,
                                    g = h;
                                    break e
                                }
                            } else if (E.elementType === C || typeof C == "object" && C !== null && C.$$typeof === fn && gd(C) === E.type) {
                                n(g, E.sibling),
                                h = o(E, v.props),
                                h.ref = yo(g, E, v),
                                h.return = g,
                                g = h;
                                break e
                            }
                            n(g, E);
                            break
                        } else
                            t(g, E);
                        E = E.sibling
                    }
                    v.type === yr ? (h = tr(v.props.children, g.mode, b, v.key),
                    h.return = g,
                    g = h) : (b = Xi(v.type, v.key, v.props, null, g.mode, b),
                    b.ref = yo(g, h, v),
                    b.return = g,
                    g = b)
                }
                return s(g);
            case vr:
                e: {
                    for (E = v.key; h !== null; ) {
                        if (h.key === E)
                            if (h.tag === 4 && h.stateNode.containerInfo === v.containerInfo && h.stateNode.implementation === v.implementation) {
                                n(g, h.sibling),
                                h = o(h, v.children || []),
                                h.return = g,
                                g = h;
                                break e
                            } else {
                                n(g, h);
                                break
                            }
                        else
                            t(g, h);
                        h = h.sibling
                    }
                    h = Vl(v, g.mode, b),
                    h.return = g,
                    g = h
                }
                return s(g);
            case fn:
                return E = v._init,
                x(g, h, E(v._payload), b)
            }
            if (Eo(v))
                return S(g, h, v, b);
            if (po(v))
                return y(g, h, v, b);
            Ri(g, v)
        }
        return typeof v == "string" && v !== "" || typeof v == "number" ? (v = "" + v,
        h !== null && h.tag === 6 ? (n(g, h.sibling),
        h = o(h, v),
        h.return = g,
        g = h) : (n(g, h),
        h = Ul(v, g.mode, b),
        h.return = g,
        g = h),
        s(g)) : n(g, h)
    }
    return x
}
var Gr = Yp(!0)
  , Gp = Yp(!1)
  , hs = Fn(null)
  , ms = null
  , Nr = null
  , Au = null;
function _u() {
    Au = Nr = ms = null
}
function Ou(e) {
    var t = hs.current;
    ie(hs),
    e._currentValue = t
}
function Pa(e, t, n) {
    for (; e !== null; ) {
        var r = e.alternate;
        if ((e.childLanes & t) !== t ? (e.childLanes |= t,
        r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
        e === n)
            break;
        e = e.return
    }
}
function Or(e, t) {
    ms = e,
    Au = Nr = null,
    e = e.dependencies,
    e !== null && e.firstContext !== null && (e.lanes & t && (Be = !0),
    e.firstContext = null)
}
function at(e) {
    var t = e._currentValue;
    if (Au !== e)
        if (e = {
            context: e,
            memoizedValue: t,
            next: null
        },
        Nr === null) {
            if (ms === null)
                throw Error(A(308));
            Nr = e,
            ms.dependencies = {
                lanes: 0,
                firstContext: e
            }
        } else
            Nr = Nr.next = e;
    return t
}
var Qn = null;
function Mu(e) {
    Qn === null ? Qn = [e] : Qn.push(e)
}
function qp(e, t, n, r) {
    var o = t.interleaved;
    return o === null ? (n.next = n,
    Mu(t)) : (n.next = o.next,
    o.next = n),
    t.interleaved = n,
    qt(e, r)
}
function qt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t),
    n = e,
    e = e.return; e !== null; )
        e.childLanes |= t,
        n = e.alternate,
        n !== null && (n.childLanes |= t),
        n = e,
        e = e.return;
    return n.tag === 3 ? n.stateNode : null
}
var pn = !1;
function Iu(e) {
    e.updateQueue = {
        baseState: e.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: {
            pending: null,
            interleaved: null,
            lanes: 0
        },
        effects: null
    }
}
function Xp(e, t) {
    e = e.updateQueue,
    t.updateQueue === e && (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
    })
}
function Kt(e, t) {
    return {
        eventTime: e,
        lane: t,
        tag: 0,
        payload: null,
        callback: null,
        next: null
    }
}
function Tn(e, t, n) {
    var r = e.updateQueue;
    if (r === null)
        return null;
    if (r = r.shared,
    X & 2) {
        var o = r.pending;
        return o === null ? t.next = t : (t.next = o.next,
        o.next = t),
        r.pending = t,
        qt(e, n)
    }
    return o = r.interleaved,
    o === null ? (t.next = t,
    Mu(r)) : (t.next = o.next,
    o.next = t),
    r.interleaved = t,
    qt(e, n)
}
function Hi(e, t, n) {
    if (t = t.updateQueue,
    t !== null && (t = t.shared,
    (n & 4194240) !== 0)) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        wu(e, n)
    }
}
function vd(e, t) {
    var n = e.updateQueue
      , r = e.alternate;
    if (r !== null && (r = r.updateQueue,
    n === r)) {
        var o = null
          , i = null;
        if (n = n.firstBaseUpdate,
        n !== null) {
            do {
                var s = {
                    eventTime: n.eventTime,
                    lane: n.lane,
                    tag: n.tag,
                    payload: n.payload,
                    callback: n.callback,
                    next: null
                };
                i === null ? o = i = s : i = i.next = s,
                n = n.next
            } while (n !== null);
            i === null ? o = i = t : i = i.next = t
        } else
            o = i = t;
        n = {
            baseState: r.baseState,
            firstBaseUpdate: o,
            lastBaseUpdate: i,
            shared: r.shared,
            effects: r.effects
        },
        e.updateQueue = n;
        return
    }
    e = n.lastBaseUpdate,
    e === null ? n.firstBaseUpdate = t : e.next = t,
    n.lastBaseUpdate = t
}
function gs(e, t, n, r) {
    var o = e.updateQueue;
    pn = !1;
    var i = o.firstBaseUpdate
      , s = o.lastBaseUpdate
      , l = o.shared.pending;
    if (l !== null) {
        o.shared.pending = null;
        var a = l
          , u = a.next;
        a.next = null,
        s === null ? i = u : s.next = u,
        s = a;
        var d = e.alternate;
        d !== null && (d = d.updateQueue,
        l = d.lastBaseUpdate,
        l !== s && (l === null ? d.firstBaseUpdate = u : l.next = u,
        d.lastBaseUpdate = a))
    }
    if (i !== null) {
        var p = o.baseState;
        s = 0,
        d = u = a = null,
        l = i;
        do {
            var m = l.lane
              , f = l.eventTime;
            if ((r & m) === m) {
                d !== null && (d = d.next = {
                    eventTime: f,
                    lane: 0,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                });
                e: {
                    var S = e
                      , y = l;
                    switch (m = t,
                    f = n,
                    y.tag) {
                    case 1:
                        if (S = y.payload,
                        typeof S == "function") {
                            p = S.call(f, p, m);
                            break e
                        }
                        p = S;
                        break e;
                    case 3:
                        S.flags = S.flags & -65537 | 128;
                    case 0:
                        if (S = y.payload,
                        m = typeof S == "function" ? S.call(f, p, m) : S,
                        m == null)
                            break e;
                        p = ce({}, p, m);
                        break e;
                    case 2:
                        pn = !0
                    }
                }
                l.callback !== null && l.lane !== 0 && (e.flags |= 64,
                m = o.effects,
                m === null ? o.effects = [l] : m.push(l))
            } else
                f = {
                    eventTime: f,
                    lane: m,
                    tag: l.tag,
                    payload: l.payload,
                    callback: l.callback,
                    next: null
                },
                d === null ? (u = d = f,
                a = p) : d = d.next = f,
                s |= m;
            if (l = l.next,
            l === null) {
                if (l = o.shared.pending,
                l === null)
                    break;
                m = l,
                l = m.next,
                m.next = null,
                o.lastBaseUpdate = m,
                o.shared.pending = null
            }
        } while (!0);
        if (d === null && (a = p),
        o.baseState = a,
        o.firstBaseUpdate = u,
        o.lastBaseUpdate = d,
        t = o.shared.interleaved,
        t !== null) {
            o = t;
            do
                s |= o.lane,
                o = o.next;
            while (o !== t)
        } else
            i === null && (o.shared.lanes = 0);
        ir |= s,
        e.lanes = s,
        e.memoizedState = p
    }
}
function yd(e, t, n) {
    if (e = t.effects,
    t.effects = null,
    e !== null)
        for (t = 0; t < e.length; t++) {
            var r = e[t]
              , o = r.callback;
            if (o !== null) {
                if (r.callback = null,
                r = n,
                typeof o != "function")
                    throw Error(A(191, o));
                o.call(r)
            }
        }
}
var ci = {}
  , It = Fn(ci)
  , Yo = Fn(ci)
  , Go = Fn(ci);
function Kn(e) {
    if (e === ci)
        throw Error(A(174));
    return e
}
function Lu(e, t) {
    switch (ne(Go, t),
    ne(Yo, e),
    ne(It, ci),
    e = t.nodeType,
    e) {
    case 9:
    case 11:
        t = (t = t.documentElement) ? t.namespaceURI : la(null, "");
        break;
    default:
        e = e === 8 ? t.parentNode : t,
        t = e.namespaceURI || null,
        e = e.tagName,
        t = la(t, e)
    }
    ie(It),
    ne(It, t)
}
function qr() {
    ie(It),
    ie(Yo),
    ie(Go)
}
function Zp(e) {
    Kn(Go.current);
    var t = Kn(It.current)
      , n = la(t, e.type);
    t !== n && (ne(Yo, e),
    ne(It, n))
}
function Du(e) {
    Yo.current === e && (ie(It),
    ie(Yo))
}
var ae = Fn(0);
function vs(e) {
    for (var t = e; t !== null; ) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n !== null && (n = n.dehydrated,
            n === null || n.data === "$?" || n.data === "$!"))
                return t
        } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
            if (t.flags & 128)
                return t
        } else if (t.child !== null) {
            t.child.return = t,
            t = t.child;
            continue
        }
        if (t === e)
            break;
        for (; t.sibling === null; ) {
            if (t.return === null || t.return === e)
                return null;
            t = t.return
        }
        t.sibling.return = t.return,
        t = t.sibling
    }
    return null
}
var Ll = [];
function Fu() {
    for (var e = 0; e < Ll.length; e++)
        Ll[e]._workInProgressVersionPrimary = null;
    Ll.length = 0
}
var Qi = en.ReactCurrentDispatcher
  , Dl = en.ReactCurrentBatchConfig
  , or = 0
  , ue = null
  , ye = null
  , Se = null
  , ys = !1
  , _o = !1
  , qo = 0
  , i0 = 0;
function Te() {
    throw Error(A(321))
}
function zu(e, t) {
    if (t === null)
        return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
        if (!Ct(e[n], t[n]))
            return !1;
    return !0
}
function $u(e, t, n, r, o, i) {
    if (or = i,
    ue = t,
    t.memoizedState = null,
    t.updateQueue = null,
    t.lanes = 0,
    Qi.current = e === null || e.memoizedState === null ? u0 : c0,
    e = n(r, o),
    _o) {
        i = 0;
        do {
            if (_o = !1,
            qo = 0,
            25 <= i)
                throw Error(A(301));
            i += 1,
            Se = ye = null,
            t.updateQueue = null,
            Qi.current = d0,
            e = n(r, o)
        } while (_o)
    }
    if (Qi.current = xs,
    t = ye !== null && ye.next !== null,
    or = 0,
    Se = ye = ue = null,
    ys = !1,
    t)
        throw Error(A(300));
    return e
}
function Bu() {
    var e = qo !== 0;
    return qo = 0,
    e
}
function Tt() {
    var e = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
    };
    return Se === null ? ue.memoizedState = Se = e : Se = Se.next = e,
    Se
}
function ut() {
    if (ye === null) {
        var e = ue.alternate;
        e = e !== null ? e.memoizedState : null
    } else
        e = ye.next;
    var t = Se === null ? ue.memoizedState : Se.next;
    if (t !== null)
        Se = t,
        ye = e;
    else {
        if (e === null)
            throw Error(A(310));
        ye = e,
        e = {
            memoizedState: ye.memoizedState,
            baseState: ye.baseState,
            baseQueue: ye.baseQueue,
            queue: ye.queue,
            next: null
        },
        Se === null ? ue.memoizedState = Se = e : Se = Se.next = e
    }
    return Se
}
function Xo(e, t) {
    return typeof t == "function" ? t(e) : t
}
function Fl(e) {
    var t = ut()
      , n = t.queue;
    if (n === null)
        throw Error(A(311));
    n.lastRenderedReducer = e;
    var r = ye
      , o = r.baseQueue
      , i = n.pending;
    if (i !== null) {
        if (o !== null) {
            var s = o.next;
            o.next = i.next,
            i.next = s
        }
        r.baseQueue = o = i,
        n.pending = null
    }
    if (o !== null) {
        i = o.next,
        r = r.baseState;
        var l = s = null
          , a = null
          , u = i;
        do {
            var d = u.lane;
            if ((or & d) === d)
                a !== null && (a = a.next = {
                    lane: 0,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                }),
                r = u.hasEagerState ? u.eagerState : e(r, u.action);
            else {
                var p = {
                    lane: d,
                    action: u.action,
                    hasEagerState: u.hasEagerState,
                    eagerState: u.eagerState,
                    next: null
                };
                a === null ? (l = a = p,
                s = r) : a = a.next = p,
                ue.lanes |= d,
                ir |= d
            }
            u = u.next
        } while (u !== null && u !== i);
        a === null ? s = r : a.next = l,
        Ct(r, t.memoizedState) || (Be = !0),
        t.memoizedState = r,
        t.baseState = s,
        t.baseQueue = a,
        n.lastRenderedState = r
    }
    if (e = n.interleaved,
    e !== null) {
        o = e;
        do
            i = o.lane,
            ue.lanes |= i,
            ir |= i,
            o = o.next;
        while (o !== e)
    } else
        o === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch]
}
function zl(e) {
    var t = ut()
      , n = t.queue;
    if (n === null)
        throw Error(A(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch
      , o = n.pending
      , i = t.memoizedState;
    if (o !== null) {
        n.pending = null;
        var s = o = o.next;
        do
            i = e(i, s.action),
            s = s.next;
        while (s !== o);
        Ct(i, t.memoizedState) || (Be = !0),
        t.memoizedState = i,
        t.baseQueue === null && (t.baseState = i),
        n.lastRenderedState = i
    }
    return [i, r]
}
function Jp() {}
function eh(e, t) {
    var n = ue
      , r = ut()
      , o = t()
      , i = !Ct(r.memoizedState, o);
    if (i && (r.memoizedState = o,
    Be = !0),
    r = r.queue,
    Uu(rh.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || Se !== null && Se.memoizedState.tag & 1) {
        if (n.flags |= 2048,
        Zo(9, nh.bind(null, n, r, o, t), void 0, null),
        be === null)
            throw Error(A(349));
        or & 30 || th(n, t, o)
    }
    return o
}
function th(e, t, n) {
    e.flags |= 16384,
    e = {
        getSnapshot: t,
        value: n
    },
    t = ue.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ue.updateQueue = t,
    t.stores = [e]) : (n = t.stores,
    n === null ? t.stores = [e] : n.push(e))
}
function nh(e, t, n, r) {
    t.value = n,
    t.getSnapshot = r,
    oh(t) && ih(e)
}
function rh(e, t, n) {
    return n(function() {
        oh(t) && ih(e)
    })
}
function oh(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
        var n = t();
        return !Ct(e, n)
    } catch {
        return !0
    }
}
function ih(e) {
    var t = qt(e, 1);
    t !== null && bt(t, e, 1, -1)
}
function xd(e) {
    var t = Tt();
    return typeof e == "function" && (e = e()),
    t.memoizedState = t.baseState = e,
    e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Xo,
        lastRenderedState: e
    },
    t.queue = e,
    e = e.dispatch = a0.bind(null, ue, e),
    [t.memoizedState, e]
}
function Zo(e, t, n, r) {
    return e = {
        tag: e,
        create: t,
        destroy: n,
        deps: r,
        next: null
    },
    t = ue.updateQueue,
    t === null ? (t = {
        lastEffect: null,
        stores: null
    },
    ue.updateQueue = t,
    t.lastEffect = e.next = e) : (n = t.lastEffect,
    n === null ? t.lastEffect = e.next = e : (r = n.next,
    n.next = e,
    e.next = r,
    t.lastEffect = e)),
    e
}
function sh() {
    return ut().memoizedState
}
function Ki(e, t, n, r) {
    var o = Tt();
    ue.flags |= e,
    o.memoizedState = Zo(1 | t, n, void 0, r === void 0 ? null : r)
}
function Bs(e, t, n, r) {
    var o = ut();
    r = r === void 0 ? null : r;
    var i = void 0;
    if (ye !== null) {
        var s = ye.memoizedState;
        if (i = s.destroy,
        r !== null && zu(r, s.deps)) {
            o.memoizedState = Zo(t, n, i, r);
            return
        }
    }
    ue.flags |= e,
    o.memoizedState = Zo(1 | t, n, i, r)
}
function wd(e, t) {
    return Ki(8390656, 8, e, t)
}
function Uu(e, t) {
    return Bs(2048, 8, e, t)
}
function lh(e, t) {
    return Bs(4, 2, e, t)
}
function ah(e, t) {
    return Bs(4, 4, e, t)
}
function uh(e, t) {
    if (typeof t == "function")
        return e = e(),
        t(e),
        function() {
            t(null)
        }
        ;
    if (t != null)
        return e = e(),
        t.current = e,
        function() {
            t.current = null
        }
}
function ch(e, t, n) {
    return n = n != null ? n.concat([e]) : null,
    Bs(4, 4, uh.bind(null, t, e), n)
}
function Vu() {}
function dh(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && zu(t, r[1]) ? r[0] : (n.memoizedState = [e, t],
    e)
}
function fh(e, t) {
    var n = ut();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && zu(t, r[1]) ? r[0] : (e = e(),
    n.memoizedState = [e, t],
    e)
}
function ph(e, t, n) {
    return or & 21 ? (Ct(n, t) || (n = yp(),
    ue.lanes |= n,
    ir |= n,
    e.baseState = !0),
    t) : (e.baseState && (e.baseState = !1,
    Be = !0),
    e.memoizedState = n)
}
function s0(e, t) {
    var n = ee;
    ee = n !== 0 && 4 > n ? n : 4,
    e(!0);
    var r = Dl.transition;
    Dl.transition = {};
    try {
        e(!1),
        t()
    } finally {
        ee = n,
        Dl.transition = r
    }
}
function hh() {
    return ut().memoizedState
}
function l0(e, t, n) {
    var r = Rn(e);
    if (n = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    },
    mh(e))
        gh(t, n);
    else if (n = qp(e, t, n, r),
    n !== null) {
        var o = Le();
        bt(n, e, r, o),
        vh(n, t, r)
    }
}
function a0(e, t, n) {
    var r = Rn(e)
      , o = {
        lane: r,
        action: n,
        hasEagerState: !1,
        eagerState: null,
        next: null
    };
    if (mh(e))
        gh(t, o);
    else {
        var i = e.alternate;
        if (e.lanes === 0 && (i === null || i.lanes === 0) && (i = t.lastRenderedReducer,
        i !== null))
            try {
                var s = t.lastRenderedState
                  , l = i(s, n);
                if (o.hasEagerState = !0,
                o.eagerState = l,
                Ct(l, s)) {
                    var a = t.interleaved;
                    a === null ? (o.next = o,
                    Mu(t)) : (o.next = a.next,
                    a.next = o),
                    t.interleaved = o;
                    return
                }
            } catch {} finally {}
        n = qp(e, t, o, r),
        n !== null && (o = Le(),
        bt(n, e, r, o),
        vh(n, t, r))
    }
}
function mh(e) {
    var t = e.alternate;
    return e === ue || t !== null && t === ue
}
function gh(e, t) {
    _o = ys = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next,
    n.next = t),
    e.pending = t
}
function vh(e, t, n) {
    if (n & 4194240) {
        var r = t.lanes;
        r &= e.pendingLanes,
        n |= r,
        t.lanes = n,
        wu(e, n)
    }
}
var xs = {
    readContext: at,
    useCallback: Te,
    useContext: Te,
    useEffect: Te,
    useImperativeHandle: Te,
    useInsertionEffect: Te,
    useLayoutEffect: Te,
    useMemo: Te,
    useReducer: Te,
    useRef: Te,
    useState: Te,
    useDebugValue: Te,
    useDeferredValue: Te,
    useTransition: Te,
    useMutableSource: Te,
    useSyncExternalStore: Te,
    useId: Te,
    unstable_isNewReconciler: !1
}
  , u0 = {
    readContext: at,
    useCallback: function(e, t) {
        return Tt().memoizedState = [e, t === void 0 ? null : t],
        e
    },
    useContext: at,
    useEffect: wd,
    useImperativeHandle: function(e, t, n) {
        return n = n != null ? n.concat([e]) : null,
        Ki(4194308, 4, uh.bind(null, t, e), n)
    },
    useLayoutEffect: function(e, t) {
        return Ki(4194308, 4, e, t)
    },
    useInsertionEffect: function(e, t) {
        return Ki(4, 2, e, t)
    },
    useMemo: function(e, t) {
        var n = Tt();
        return t = t === void 0 ? null : t,
        e = e(),
        n.memoizedState = [e, t],
        e
    },
    useReducer: function(e, t, n) {
        var r = Tt();
        return t = n !== void 0 ? n(t) : t,
        r.memoizedState = r.baseState = t,
        e = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: e,
            lastRenderedState: t
        },
        r.queue = e,
        e = e.dispatch = l0.bind(null, ue, e),
        [r.memoizedState, e]
    },
    useRef: function(e) {
        var t = Tt();
        return e = {
            current: e
        },
        t.memoizedState = e
    },
    useState: xd,
    useDebugValue: Vu,
    useDeferredValue: function(e) {
        return Tt().memoizedState = e
    },
    useTransition: function() {
        var e = xd(!1)
          , t = e[0];
        return e = s0.bind(null, e[1]),
        Tt().memoizedState = e,
        [t, e]
    },
    useMutableSource: function() {},
    useSyncExternalStore: function(e, t, n) {
        var r = ue
          , o = Tt();
        if (le) {
            if (n === void 0)
                throw Error(A(407));
            n = n()
        } else {
            if (n = t(),
            be === null)
                throw Error(A(349));
            or & 30 || th(r, t, n)
        }
        o.memoizedState = n;
        var i = {
            value: n,
            getSnapshot: t
        };
        return o.queue = i,
        wd(rh.bind(null, r, i, e), [e]),
        r.flags |= 2048,
        Zo(9, nh.bind(null, r, i, n, t), void 0, null),
        n
    },
    useId: function() {
        var e = Tt()
          , t = be.identifierPrefix;
        if (le) {
            var n = Qt
              , r = Ht;
            n = (r & ~(1 << 32 - St(r) - 1)).toString(32) + n,
            t = ":" + t + "R" + n,
            n = qo++,
            0 < n && (t += "H" + n.toString(32)),
            t += ":"
        } else
            n = i0++,
            t = ":" + t + "r" + n.toString(32) + ":";
        return e.memoizedState = t
    },
    unstable_isNewReconciler: !1
}
  , c0 = {
    readContext: at,
    useCallback: dh,
    useContext: at,
    useEffect: Uu,
    useImperativeHandle: ch,
    useInsertionEffect: lh,
    useLayoutEffect: ah,
    useMemo: fh,
    useReducer: Fl,
    useRef: sh,
    useState: function() {
        return Fl(Xo)
    },
    useDebugValue: Vu,
    useDeferredValue: function(e) {
        var t = ut();
        return ph(t, ye.memoizedState, e)
    },
    useTransition: function() {
        var e = Fl(Xo)[0]
          , t = ut().memoizedState;
        return [e, t]
    },
    useMutableSource: Jp,
    useSyncExternalStore: eh,
    useId: hh,
    unstable_isNewReconciler: !1
}
  , d0 = {
    readContext: at,
    useCallback: dh,
    useContext: at,
    useEffect: Uu,
    useImperativeHandle: ch,
    useInsertionEffect: lh,
    useLayoutEffect: ah,
    useMemo: fh,
    useReducer: zl,
    useRef: sh,
    useState: function() {
        return zl(Xo)
    },
    useDebugValue: Vu,
    useDeferredValue: function(e) {
        var t = ut();
        return ye === null ? t.memoizedState = e : ph(t, ye.memoizedState, e)
    },
    useTransition: function() {
        var e = zl(Xo)[0]
          , t = ut().memoizedState;
        return [e, t]
    },
    useMutableSource: Jp,
    useSyncExternalStore: eh,
    useId: hh,
    unstable_isNewReconciler: !1
};
function mt(e, t) {
    if (e && e.defaultProps) {
        t = ce({}, t),
        e = e.defaultProps;
        for (var n in e)
            t[n] === void 0 && (t[n] = e[n]);
        return t
    }
    return t
}
function Ta(e, t, n, r) {
    t = e.memoizedState,
    n = n(r, t),
    n = n == null ? t : ce({}, t, n),
    e.memoizedState = n,
    e.lanes === 0 && (e.updateQueue.baseState = n)
}
var Us = {
    isMounted: function(e) {
        return (e = e._reactInternals) ? ur(e) === e : !1
    },
    enqueueSetState: function(e, t, n) {
        e = e._reactInternals;
        var r = Le()
          , o = Rn(e)
          , i = Kt(r, o);
        i.payload = t,
        n != null && (i.callback = n),
        t = Tn(e, i, o),
        t !== null && (bt(t, e, o, r),
        Hi(t, e, o))
    },
    enqueueReplaceState: function(e, t, n) {
        e = e._reactInternals;
        var r = Le()
          , o = Rn(e)
          , i = Kt(r, o);
        i.tag = 1,
        i.payload = t,
        n != null && (i.callback = n),
        t = Tn(e, i, o),
        t !== null && (bt(t, e, o, r),
        Hi(t, e, o))
    },
    enqueueForceUpdate: function(e, t) {
        e = e._reactInternals;
        var n = Le()
          , r = Rn(e)
          , o = Kt(n, r);
        o.tag = 2,
        t != null && (o.callback = t),
        t = Tn(e, o, r),
        t !== null && (bt(t, e, r, n),
        Hi(t, e, r))
    }
};
function Sd(e, t, n, r, o, i, s) {
    return e = e.stateNode,
    typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, i, s) : t.prototype && t.prototype.isPureReactComponent ? !Wo(n, r) || !Wo(o, i) : !0
}
function yh(e, t, n) {
    var r = !1
      , o = On
      , i = t.contextType;
    return typeof i == "object" && i !== null ? i = at(i) : (o = Ve(t) ? nr : _e.current,
    r = t.contextTypes,
    i = (r = r != null) ? Kr(e, o) : On),
    t = new t(n,i),
    e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null,
    t.updater = Us,
    e.stateNode = t,
    t._reactInternals = e,
    r && (e = e.stateNode,
    e.__reactInternalMemoizedUnmaskedChildContext = o,
    e.__reactInternalMemoizedMaskedChildContext = i),
    t
}
function bd(e, t, n, r) {
    e = t.state,
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Us.enqueueReplaceState(t, t.state, null)
}
function ja(e, t, n, r) {
    var o = e.stateNode;
    o.props = n,
    o.state = e.memoizedState,
    o.refs = {},
    Iu(e);
    var i = t.contextType;
    typeof i == "object" && i !== null ? o.context = at(i) : (i = Ve(t) ? nr : _e.current,
    o.context = Kr(e, i)),
    o.state = e.memoizedState,
    i = t.getDerivedStateFromProps,
    typeof i == "function" && (Ta(e, t, i, n),
    o.state = e.memoizedState),
    typeof t.getDerivedStateFromProps == "function" || typeof o.getSnapshotBeforeUpdate == "function" || typeof o.UNSAFE_componentWillMount != "function" && typeof o.componentWillMount != "function" || (t = o.state,
    typeof o.componentWillMount == "function" && o.componentWillMount(),
    typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount(),
    t !== o.state && Us.enqueueReplaceState(o, o.state, null),
    gs(e, n, o, r),
    o.state = e.memoizedState),
    typeof o.componentDidMount == "function" && (e.flags |= 4194308)
}
function Xr(e, t) {
    try {
        var n = ""
          , r = t;
        do
            n += zv(r),
            r = r.return;
        while (r);
        var o = n
    } catch (i) {
        o = `
Error generating stack: ` + i.message + `
` + i.stack
    }
    return {
        value: e,
        source: t,
        stack: o,
        digest: null
    }
}
function $l(e, t, n) {
    return {
        value: e,
        source: null,
        stack: n ?? null,
        digest: t ?? null
    }
}
function Ra(e, t) {
    try {
        console.error(t.value)
    } catch (n) {
        setTimeout(function() {
            throw n
        })
    }
}
var f0 = typeof WeakMap == "function" ? WeakMap : Map;
function xh(e, t, n) {
    n = Kt(-1, n),
    n.tag = 3,
    n.payload = {
        element: null
    };
    var r = t.value;
    return n.callback = function() {
        Ss || (Ss = !0,
        $a = r),
        Ra(e, t)
    }
    ,
    n
}
function wh(e, t, n) {
    n = Kt(-1, n),
    n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
        var o = t.value;
        n.payload = function() {
            return r(o)
        }
        ,
        n.callback = function() {
            Ra(e, t)
        }
    }
    var i = e.stateNode;
    return i !== null && typeof i.componentDidCatch == "function" && (n.callback = function() {
        Ra(e, t),
        typeof r != "function" && (jn === null ? jn = new Set([this]) : jn.add(this));
        var s = t.stack;
        this.componentDidCatch(t.value, {
            componentStack: s !== null ? s : ""
        })
    }
    ),
    n
}
function Cd(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
        r = e.pingCache = new f0;
        var o = new Set;
        r.set(t, o)
    } else
        o = r.get(t),
        o === void 0 && (o = new Set,
        r.set(t, o));
    o.has(n) || (o.add(n),
    e = N0.bind(null, e, t, n),
    t.then(e, e))
}
function Ed(e) {
    do {
        var t;
        if ((t = e.tag === 13) && (t = e.memoizedState,
        t = t !== null ? t.dehydrated !== null : !0),
        t)
            return e;
        e = e.return
    } while (e !== null);
    return null
}
function kd(e, t, n, r, o) {
    return e.mode & 1 ? (e.flags |= 65536,
    e.lanes = o,
    e) : (e === t ? e.flags |= 65536 : (e.flags |= 128,
    n.flags |= 131072,
    n.flags &= -52805,
    n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = Kt(-1, 1),
    t.tag = 2,
    Tn(n, t, 1))),
    n.lanes |= 1),
    e)
}
var p0 = en.ReactCurrentOwner
  , Be = !1;
function Me(e, t, n, r) {
    t.child = e === null ? Gp(t, null, n, r) : Gr(t, e.child, n, r)
}
function Nd(e, t, n, r, o) {
    n = n.render;
    var i = t.ref;
    return Or(t, o),
    r = $u(e, t, n, r, i, o),
    n = Bu(),
    e !== null && !Be ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    Xt(e, t, o)) : (le && n && Tu(t),
    t.flags |= 1,
    Me(e, t, r, o),
    t.child)
}
function Pd(e, t, n, r, o) {
    if (e === null) {
        var i = n.type;
        return typeof i == "function" && !Xu(i) && i.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15,
        t.type = i,
        Sh(e, t, i, r, o)) : (e = Xi(n.type, null, r, t, t.mode, o),
        e.ref = t.ref,
        e.return = t,
        t.child = e)
    }
    if (i = e.child,
    !(e.lanes & o)) {
        var s = i.memoizedProps;
        if (n = n.compare,
        n = n !== null ? n : Wo,
        n(s, r) && e.ref === t.ref)
            return Xt(e, t, o)
    }
    return t.flags |= 1,
    e = An(i, r),
    e.ref = t.ref,
    e.return = t,
    t.child = e
}
function Sh(e, t, n, r, o) {
    if (e !== null) {
        var i = e.memoizedProps;
        if (Wo(i, r) && e.ref === t.ref)
            if (Be = !1,
            t.pendingProps = r = i,
            (e.lanes & o) !== 0)
                e.flags & 131072 && (Be = !0);
            else
                return t.lanes = e.lanes,
                Xt(e, t, o)
    }
    return Aa(e, t, n, r, o)
}
function bh(e, t, n) {
    var r = t.pendingProps
      , o = r.children
      , i = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden")
        if (!(t.mode & 1))
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            ne(Tr, Qe),
            Qe |= n;
        else {
            if (!(n & 1073741824))
                return e = i !== null ? i.baseLanes | n : n,
                t.lanes = t.childLanes = 1073741824,
                t.memoizedState = {
                    baseLanes: e,
                    cachePool: null,
                    transitions: null
                },
                t.updateQueue = null,
                ne(Tr, Qe),
                Qe |= e,
                null;
            t.memoizedState = {
                baseLanes: 0,
                cachePool: null,
                transitions: null
            },
            r = i !== null ? i.baseLanes : n,
            ne(Tr, Qe),
            Qe |= r
        }
    else
        i !== null ? (r = i.baseLanes | n,
        t.memoizedState = null) : r = n,
        ne(Tr, Qe),
        Qe |= r;
    return Me(e, t, o, n),
    t.child
}
function Ch(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512,
    t.flags |= 2097152)
}
function Aa(e, t, n, r, o) {
    var i = Ve(n) ? nr : _e.current;
    return i = Kr(t, i),
    Or(t, o),
    n = $u(e, t, n, r, i, o),
    r = Bu(),
    e !== null && !Be ? (t.updateQueue = e.updateQueue,
    t.flags &= -2053,
    e.lanes &= ~o,
    Xt(e, t, o)) : (le && r && Tu(t),
    t.flags |= 1,
    Me(e, t, n, o),
    t.child)
}
function Td(e, t, n, r, o) {
    if (Ve(n)) {
        var i = !0;
        ds(t)
    } else
        i = !1;
    if (Or(t, o),
    t.stateNode === null)
        Yi(e, t),
        yh(t, n, r),
        ja(t, n, r, o),
        r = !0;
    else if (e === null) {
        var s = t.stateNode
          , l = t.memoizedProps;
        s.props = l;
        var a = s.context
          , u = n.contextType;
        typeof u == "object" && u !== null ? u = at(u) : (u = Ve(n) ? nr : _e.current,
        u = Kr(t, u));
        var d = n.getDerivedStateFromProps
          , p = typeof d == "function" || typeof s.getSnapshotBeforeUpdate == "function";
        p || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== r || a !== u) && bd(t, s, r, u),
        pn = !1;
        var m = t.memoizedState;
        s.state = m,
        gs(t, r, s, o),
        a = t.memoizedState,
        l !== r || m !== a || Ue.current || pn ? (typeof d == "function" && (Ta(t, n, d, r),
        a = t.memoizedState),
        (l = pn || Sd(t, n, l, r, m, a, u)) ? (p || typeof s.UNSAFE_componentWillMount != "function" && typeof s.componentWillMount != "function" || (typeof s.componentWillMount == "function" && s.componentWillMount(),
        typeof s.UNSAFE_componentWillMount == "function" && s.UNSAFE_componentWillMount()),
        typeof s.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        t.memoizedProps = r,
        t.memoizedState = a),
        s.props = r,
        s.state = a,
        s.context = u,
        r = l) : (typeof s.componentDidMount == "function" && (t.flags |= 4194308),
        r = !1)
    } else {
        s = t.stateNode,
        Xp(e, t),
        l = t.memoizedProps,
        u = t.type === t.elementType ? l : mt(t.type, l),
        s.props = u,
        p = t.pendingProps,
        m = s.context,
        a = n.contextType,
        typeof a == "object" && a !== null ? a = at(a) : (a = Ve(n) ? nr : _e.current,
        a = Kr(t, a));
        var f = n.getDerivedStateFromProps;
        (d = typeof f == "function" || typeof s.getSnapshotBeforeUpdate == "function") || typeof s.UNSAFE_componentWillReceiveProps != "function" && typeof s.componentWillReceiveProps != "function" || (l !== p || m !== a) && bd(t, s, r, a),
        pn = !1,
        m = t.memoizedState,
        s.state = m,
        gs(t, r, s, o);
        var S = t.memoizedState;
        l !== p || m !== S || Ue.current || pn ? (typeof f == "function" && (Ta(t, n, f, r),
        S = t.memoizedState),
        (u = pn || Sd(t, n, u, r, m, S, a) || !1) ? (d || typeof s.UNSAFE_componentWillUpdate != "function" && typeof s.componentWillUpdate != "function" || (typeof s.componentWillUpdate == "function" && s.componentWillUpdate(r, S, a),
        typeof s.UNSAFE_componentWillUpdate == "function" && s.UNSAFE_componentWillUpdate(r, S, a)),
        typeof s.componentDidUpdate == "function" && (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024),
        t.memoizedProps = r,
        t.memoizedState = S),
        s.props = r,
        s.state = S,
        s.context = a,
        r = u) : (typeof s.componentDidUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 4),
        typeof s.getSnapshotBeforeUpdate != "function" || l === e.memoizedProps && m === e.memoizedState || (t.flags |= 1024),
        r = !1)
    }
    return _a(e, t, n, r, i, o)
}
function _a(e, t, n, r, o, i) {
    Ch(e, t);
    var s = (t.flags & 128) !== 0;
    if (!r && !s)
        return o && pd(t, n, !1),
        Xt(e, t, i);
    r = t.stateNode,
    p0.current = t;
    var l = s && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1,
    e !== null && s ? (t.child = Gr(t, e.child, null, i),
    t.child = Gr(t, null, l, i)) : Me(e, t, l, i),
    t.memoizedState = r.state,
    o && pd(t, n, !0),
    t.child
}
function Eh(e) {
    var t = e.stateNode;
    t.pendingContext ? fd(e, t.pendingContext, t.pendingContext !== t.context) : t.context && fd(e, t.context, !1),
    Lu(e, t.containerInfo)
}
function jd(e, t, n, r, o) {
    return Yr(),
    Ru(o),
    t.flags |= 256,
    Me(e, t, n, r),
    t.child
}
var Oa = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
};
function Ma(e) {
    return {
        baseLanes: e,
        cachePool: null,
        transitions: null
    }
}
function kh(e, t, n) {
    var r = t.pendingProps, o = ae.current, i = !1, s = (t.flags & 128) !== 0, l;
    if ((l = s) || (l = e !== null && e.memoizedState === null ? !1 : (o & 2) !== 0),
    l ? (i = !0,
    t.flags &= -129) : (e === null || e.memoizedState !== null) && (o |= 1),
    ne(ae, o & 1),
    e === null)
        return Na(t),
        e = t.memoizedState,
        e !== null && (e = e.dehydrated,
        e !== null) ? (t.mode & 1 ? e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824 : t.lanes = 1,
        null) : (s = r.children,
        e = r.fallback,
        i ? (r = t.mode,
        i = t.child,
        s = {
            mode: "hidden",
            children: s
        },
        !(r & 1) && i !== null ? (i.childLanes = 0,
        i.pendingProps = s) : i = Hs(s, r, 0, null),
        e = tr(e, r, n, null),
        i.return = t,
        e.return = t,
        i.sibling = e,
        t.child = i,
        t.child.memoizedState = Ma(n),
        t.memoizedState = Oa,
        e) : Wu(t, s));
    if (o = e.memoizedState,
    o !== null && (l = o.dehydrated,
    l !== null))
        return h0(e, t, s, r, l, o, n);
    if (i) {
        i = r.fallback,
        s = t.mode,
        o = e.child,
        l = o.sibling;
        var a = {
            mode: "hidden",
            children: r.children
        };
        return !(s & 1) && t.child !== o ? (r = t.child,
        r.childLanes = 0,
        r.pendingProps = a,
        t.deletions = null) : (r = An(o, a),
        r.subtreeFlags = o.subtreeFlags & 14680064),
        l !== null ? i = An(l, i) : (i = tr(i, s, n, null),
        i.flags |= 2),
        i.return = t,
        r.return = t,
        r.sibling = i,
        t.child = r,
        r = i,
        i = t.child,
        s = e.child.memoizedState,
        s = s === null ? Ma(n) : {
            baseLanes: s.baseLanes | n,
            cachePool: null,
            transitions: s.transitions
        },
        i.memoizedState = s,
        i.childLanes = e.childLanes & ~n,
        t.memoizedState = Oa,
        r
    }
    return i = e.child,
    e = i.sibling,
    r = An(i, {
        mode: "visible",
        children: r.children
    }),
    !(t.mode & 1) && (r.lanes = n),
    r.return = t,
    r.sibling = null,
    e !== null && (n = t.deletions,
    n === null ? (t.deletions = [e],
    t.flags |= 16) : n.push(e)),
    t.child = r,
    t.memoizedState = null,
    r
}
function Wu(e, t) {
    return t = Hs({
        mode: "visible",
        children: t
    }, e.mode, 0, null),
    t.return = e,
    e.child = t
}
function Ai(e, t, n, r) {
    return r !== null && Ru(r),
    Gr(t, e.child, null, n),
    e = Wu(t, t.pendingProps.children),
    e.flags |= 2,
    t.memoizedState = null,
    e
}
function h0(e, t, n, r, o, i, s) {
    if (n)
        return t.flags & 256 ? (t.flags &= -257,
        r = $l(Error(A(422))),
        Ai(e, t, s, r)) : t.memoizedState !== null ? (t.child = e.child,
        t.flags |= 128,
        null) : (i = r.fallback,
        o = t.mode,
        r = Hs({
            mode: "visible",
            children: r.children
        }, o, 0, null),
        i = tr(i, o, s, null),
        i.flags |= 2,
        r.return = t,
        i.return = t,
        r.sibling = i,
        t.child = r,
        t.mode & 1 && Gr(t, e.child, null, s),
        t.child.memoizedState = Ma(s),
        t.memoizedState = Oa,
        i);
    if (!(t.mode & 1))
        return Ai(e, t, s, null);
    if (o.data === "$!") {
        if (r = o.nextSibling && o.nextSibling.dataset,
        r)
            var l = r.dgst;
        return r = l,
        i = Error(A(419)),
        r = $l(i, r, void 0),
        Ai(e, t, s, r)
    }
    if (l = (s & e.childLanes) !== 0,
    Be || l) {
        if (r = be,
        r !== null) {
            switch (s & -s) {
            case 4:
                o = 2;
                break;
            case 16:
                o = 8;
                break;
            case 64:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
            case 67108864:
                o = 32;
                break;
            case 536870912:
                o = 268435456;
                break;
            default:
                o = 0
            }
            o = o & (r.suspendedLanes | s) ? 0 : o,
            o !== 0 && o !== i.retryLane && (i.retryLane = o,
            qt(e, o),
            bt(r, e, o, -1))
        }
        return qu(),
        r = $l(Error(A(421))),
        Ai(e, t, s, r)
    }
    return o.data === "$?" ? (t.flags |= 128,
    t.child = e.child,
    t = P0.bind(null, e),
    o._reactRetry = t,
    null) : (e = i.treeContext,
    Ye = Pn(o.nextSibling),
    Ge = t,
    le = !0,
    wt = null,
    e !== null && (ot[it++] = Ht,
    ot[it++] = Qt,
    ot[it++] = rr,
    Ht = e.id,
    Qt = e.overflow,
    rr = t),
    t = Wu(t, r.children),
    t.flags |= 4096,
    t)
}
function Rd(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t),
    Pa(e.return, t, n)
}
function Bl(e, t, n, r, o) {
    var i = e.memoizedState;
    i === null ? e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: o
    } : (i.isBackwards = t,
    i.rendering = null,
    i.renderingStartTime = 0,
    i.last = r,
    i.tail = n,
    i.tailMode = o)
}
function Nh(e, t, n) {
    var r = t.pendingProps
      , o = r.revealOrder
      , i = r.tail;
    if (Me(e, t, r.children, n),
    r = ae.current,
    r & 2)
        r = r & 1 | 2,
        t.flags |= 128;
    else {
        if (e !== null && e.flags & 128)
            e: for (e = t.child; e !== null; ) {
                if (e.tag === 13)
                    e.memoizedState !== null && Rd(e, n, t);
                else if (e.tag === 19)
                    Rd(e, n, t);
                else if (e.child !== null) {
                    e.child.return = e,
                    e = e.child;
                    continue
                }
                if (e === t)
                    break e;
                for (; e.sibling === null; ) {
                    if (e.return === null || e.return === t)
                        break e;
                    e = e.return
                }
                e.sibling.return = e.return,
                e = e.sibling
            }
        r &= 1
    }
    if (ne(ae, r),
    !(t.mode & 1))
        t.memoizedState = null;
    else
        switch (o) {
        case "forwards":
            for (n = t.child,
            o = null; n !== null; )
                e = n.alternate,
                e !== null && vs(e) === null && (o = n),
                n = n.sibling;
            n = o,
            n === null ? (o = t.child,
            t.child = null) : (o = n.sibling,
            n.sibling = null),
            Bl(t, !1, o, n, i);
            break;
        case "backwards":
            for (n = null,
            o = t.child,
            t.child = null; o !== null; ) {
                if (e = o.alternate,
                e !== null && vs(e) === null) {
                    t.child = o;
                    break
                }
                e = o.sibling,
                o.sibling = n,
                n = o,
                o = e
            }
            Bl(t, !0, n, null, i);
            break;
        case "together":
            Bl(t, !1, null, null, void 0);
            break;
        default:
            t.memoizedState = null
        }
    return t.child
}
function Yi(e, t) {
    !(t.mode & 1) && e !== null && (e.alternate = null,
    t.alternate = null,
    t.flags |= 2)
}
function Xt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies),
    ir |= t.lanes,
    !(n & t.childLanes))
        return null;
    if (e !== null && t.child !== e.child)
        throw Error(A(153));
    if (t.child !== null) {
        for (e = t.child,
        n = An(e, e.pendingProps),
        t.child = n,
        n.return = t; e.sibling !== null; )
            e = e.sibling,
            n = n.sibling = An(e, e.pendingProps),
            n.return = t;
        n.sibling = null
    }
    return t.child
}
function m0(e, t, n) {
    switch (t.tag) {
    case 3:
        Eh(t),
        Yr();
        break;
    case 5:
        Zp(t);
        break;
    case 1:
        Ve(t.type) && ds(t);
        break;
    case 4:
        Lu(t, t.stateNode.containerInfo);
        break;
    case 10:
        var r = t.type._context
          , o = t.memoizedProps.value;
        ne(hs, r._currentValue),
        r._currentValue = o;
        break;
    case 13:
        if (r = t.memoizedState,
        r !== null)
            return r.dehydrated !== null ? (ne(ae, ae.current & 1),
            t.flags |= 128,
            null) : n & t.child.childLanes ? kh(e, t, n) : (ne(ae, ae.current & 1),
            e = Xt(e, t, n),
            e !== null ? e.sibling : null);
        ne(ae, ae.current & 1);
        break;
    case 19:
        if (r = (n & t.childLanes) !== 0,
        e.flags & 128) {
            if (r)
                return Nh(e, t, n);
            t.flags |= 128
        }
        if (o = t.memoizedState,
        o !== null && (o.rendering = null,
        o.tail = null,
        o.lastEffect = null),
        ne(ae, ae.current),
        r)
            break;
        return null;
    case 22:
    case 23:
        return t.lanes = 0,
        bh(e, t, n)
    }
    return Xt(e, t, n)
}
var Ph, Ia, Th, jh;
Ph = function(e, t) {
    for (var n = t.child; n !== null; ) {
        if (n.tag === 5 || n.tag === 6)
            e.appendChild(n.stateNode);
        else if (n.tag !== 4 && n.child !== null) {
            n.child.return = n,
            n = n.child;
            continue
        }
        if (n === t)
            break;
        for (; n.sibling === null; ) {
            if (n.return === null || n.return === t)
                return;
            n = n.return
        }
        n.sibling.return = n.return,
        n = n.sibling
    }
}
;
Ia = function() {}
;
Th = function(e, t, n, r) {
    var o = e.memoizedProps;
    if (o !== r) {
        e = t.stateNode,
        Kn(It.current);
        var i = null;
        switch (n) {
        case "input":
            o = ra(e, o),
            r = ra(e, r),
            i = [];
            break;
        case "select":
            o = ce({}, o, {
                value: void 0
            }),
            r = ce({}, r, {
                value: void 0
            }),
            i = [];
            break;
        case "textarea":
            o = sa(e, o),
            r = sa(e, r),
            i = [];
            break;
        default:
            typeof o.onClick != "function" && typeof r.onClick == "function" && (e.onclick = us)
        }
        aa(n, r);
        var s;
        n = null;
        for (u in o)
            if (!r.hasOwnProperty(u) && o.hasOwnProperty(u) && o[u] != null)
                if (u === "style") {
                    var l = o[u];
                    for (s in l)
                        l.hasOwnProperty(s) && (n || (n = {}),
                        n[s] = "")
                } else
                    u !== "dangerouslySetInnerHTML" && u !== "children" && u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && u !== "autoFocus" && (Do.hasOwnProperty(u) ? i || (i = []) : (i = i || []).push(u, null));
        for (u in r) {
            var a = r[u];
            if (l = o != null ? o[u] : void 0,
            r.hasOwnProperty(u) && a !== l && (a != null || l != null))
                if (u === "style")
                    if (l) {
                        for (s in l)
                            !l.hasOwnProperty(s) || a && a.hasOwnProperty(s) || (n || (n = {}),
                            n[s] = "");
                        for (s in a)
                            a.hasOwnProperty(s) && l[s] !== a[s] && (n || (n = {}),
                            n[s] = a[s])
                    } else
                        n || (i || (i = []),
                        i.push(u, n)),
                        n = a;
                else
                    u === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                    l = l ? l.__html : void 0,
                    a != null && l !== a && (i = i || []).push(u, a)) : u === "children" ? typeof a != "string" && typeof a != "number" || (i = i || []).push(u, "" + a) : u !== "suppressContentEditableWarning" && u !== "suppressHydrationWarning" && (Do.hasOwnProperty(u) ? (a != null && u === "onScroll" && oe("scroll", e),
                    i || l === a || (i = [])) : (i = i || []).push(u, a))
        }
        n && (i = i || []).push("style", n);
        var u = i;
        (t.updateQueue = u) && (t.flags |= 4)
    }
}
;
jh = function(e, t, n, r) {
    n !== r && (t.flags |= 4)
}
;
function xo(e, t) {
    if (!le)
        switch (e.tailMode) {
        case "hidden":
            t = e.tail;
            for (var n = null; t !== null; )
                t.alternate !== null && (n = t),
                t = t.sibling;
            n === null ? e.tail = null : n.sibling = null;
            break;
        case "collapsed":
            n = e.tail;
            for (var r = null; n !== null; )
                n.alternate !== null && (r = n),
                n = n.sibling;
            r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null
        }
}
function je(e) {
    var t = e.alternate !== null && e.alternate.child === e.child
      , n = 0
      , r = 0;
    if (t)
        for (var o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags & 14680064,
            r |= o.flags & 14680064,
            o.return = e,
            o = o.sibling;
    else
        for (o = e.child; o !== null; )
            n |= o.lanes | o.childLanes,
            r |= o.subtreeFlags,
            r |= o.flags,
            o.return = e,
            o = o.sibling;
    return e.subtreeFlags |= r,
    e.childLanes = n,
    t
}
function g0(e, t, n) {
    var r = t.pendingProps;
    switch (ju(t),
    t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
        return je(t),
        null;
    case 1:
        return Ve(t.type) && cs(),
        je(t),
        null;
    case 3:
        return r = t.stateNode,
        qr(),
        ie(Ue),
        ie(_e),
        Fu(),
        r.pendingContext && (r.context = r.pendingContext,
        r.pendingContext = null),
        (e === null || e.child === null) && (ji(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && !(t.flags & 256) || (t.flags |= 1024,
        wt !== null && (Va(wt),
        wt = null))),
        Ia(e, t),
        je(t),
        null;
    case 5:
        Du(t);
        var o = Kn(Go.current);
        if (n = t.type,
        e !== null && t.stateNode != null)
            Th(e, t, n, r, o),
            e.ref !== t.ref && (t.flags |= 512,
            t.flags |= 2097152);
        else {
            if (!r) {
                if (t.stateNode === null)
                    throw Error(A(166));
                return je(t),
                null
            }
            if (e = Kn(It.current),
            ji(t)) {
                r = t.stateNode,
                n = t.type;
                var i = t.memoizedProps;
                switch (r[_t] = t,
                r[Ko] = i,
                e = (t.mode & 1) !== 0,
                n) {
                case "dialog":
                    oe("cancel", r),
                    oe("close", r);
                    break;
                case "iframe":
                case "object":
                case "embed":
                    oe("load", r);
                    break;
                case "video":
                case "audio":
                    for (o = 0; o < No.length; o++)
                        oe(No[o], r);
                    break;
                case "source":
                    oe("error", r);
                    break;
                case "img":
                case "image":
                case "link":
                    oe("error", r),
                    oe("load", r);
                    break;
                case "details":
                    oe("toggle", r);
                    break;
                case "input":
                    zc(r, i),
                    oe("invalid", r);
                    break;
                case "select":
                    r._wrapperState = {
                        wasMultiple: !!i.multiple
                    },
                    oe("invalid", r);
                    break;
                case "textarea":
                    Bc(r, i),
                    oe("invalid", r)
                }
                aa(n, i),
                o = null;
                for (var s in i)
                    if (i.hasOwnProperty(s)) {
                        var l = i[s];
                        s === "children" ? typeof l == "string" ? r.textContent !== l && (i.suppressHydrationWarning !== !0 && Ti(r.textContent, l, e),
                        o = ["children", l]) : typeof l == "number" && r.textContent !== "" + l && (i.suppressHydrationWarning !== !0 && Ti(r.textContent, l, e),
                        o = ["children", "" + l]) : Do.hasOwnProperty(s) && l != null && s === "onScroll" && oe("scroll", r)
                    }
                switch (n) {
                case "input":
                    wi(r),
                    $c(r, i, !0);
                    break;
                case "textarea":
                    wi(r),
                    Uc(r);
                    break;
                case "select":
                case "option":
                    break;
                default:
                    typeof i.onClick == "function" && (r.onclick = us)
                }
                r = o,
                t.updateQueue = r,
                r !== null && (t.flags |= 4)
            } else {
                s = o.nodeType === 9 ? o : o.ownerDocument,
                e === "http://www.w3.org/1999/xhtml" && (e = rp(n)),
                e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = s.createElement("div"),
                e.innerHTML = "<script><\/script>",
                e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = s.createElement(n, {
                    is: r.is
                }) : (e = s.createElement(n),
                n === "select" && (s = e,
                r.multiple ? s.multiple = !0 : r.size && (s.size = r.size))) : e = s.createElementNS(e, n),
                e[_t] = t,
                e[Ko] = r,
                Ph(e, t, !1, !1),
                t.stateNode = e;
                e: {
                    switch (s = ua(n, r),
                    n) {
                    case "dialog":
                        oe("cancel", e),
                        oe("close", e),
                        o = r;
                        break;
                    case "iframe":
                    case "object":
                    case "embed":
                        oe("load", e),
                        o = r;
                        break;
                    case "video":
                    case "audio":
                        for (o = 0; o < No.length; o++)
                            oe(No[o], e);
                        o = r;
                        break;
                    case "source":
                        oe("error", e),
                        o = r;
                        break;
                    case "img":
                    case "image":
                    case "link":
                        oe("error", e),
                        oe("load", e),
                        o = r;
                        break;
                    case "details":
                        oe("toggle", e),
                        o = r;
                        break;
                    case "input":
                        zc(e, r),
                        o = ra(e, r),
                        oe("invalid", e);
                        break;
                    case "option":
                        o = r;
                        break;
                    case "select":
                        e._wrapperState = {
                            wasMultiple: !!r.multiple
                        },
                        o = ce({}, r, {
                            value: void 0
                        }),
                        oe("invalid", e);
                        break;
                    case "textarea":
                        Bc(e, r),
                        o = sa(e, r),
                        oe("invalid", e);
                        break;
                    default:
                        o = r
                    }
                    aa(n, o),
                    l = o;
                    for (i in l)
                        if (l.hasOwnProperty(i)) {
                            var a = l[i];
                            i === "style" ? sp(e, a) : i === "dangerouslySetInnerHTML" ? (a = a ? a.__html : void 0,
                            a != null && op(e, a)) : i === "children" ? typeof a == "string" ? (n !== "textarea" || a !== "") && Fo(e, a) : typeof a == "number" && Fo(e, "" + a) : i !== "suppressContentEditableWarning" && i !== "suppressHydrationWarning" && i !== "autoFocus" && (Do.hasOwnProperty(i) ? a != null && i === "onScroll" && oe("scroll", e) : a != null && hu(e, i, a, s))
                        }
                    switch (n) {
                    case "input":
                        wi(e),
                        $c(e, r, !1);
                        break;
                    case "textarea":
                        wi(e),
                        Uc(e);
                        break;
                    case "option":
                        r.value != null && e.setAttribute("value", "" + _n(r.value));
                        break;
                    case "select":
                        e.multiple = !!r.multiple,
                        i = r.value,
                        i != null ? jr(e, !!r.multiple, i, !1) : r.defaultValue != null && jr(e, !!r.multiple, r.defaultValue, !0);
                        break;
                    default:
                        typeof o.onClick == "function" && (e.onclick = us)
                    }
                    switch (n) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                        r = !!r.autoFocus;
                        break e;
                    case "img":
                        r = !0;
                        break e;
                    default:
                        r = !1
                    }
                }
                r && (t.flags |= 4)
            }
            t.ref !== null && (t.flags |= 512,
            t.flags |= 2097152)
        }
        return je(t),
        null;
    case 6:
        if (e && t.stateNode != null)
            jh(e, t, e.memoizedProps, r);
        else {
            if (typeof r != "string" && t.stateNode === null)
                throw Error(A(166));
            if (n = Kn(Go.current),
            Kn(It.current),
            ji(t)) {
                if (r = t.stateNode,
                n = t.memoizedProps,
                r[_t] = t,
                (i = r.nodeValue !== n) && (e = Ge,
                e !== null))
                    switch (e.tag) {
                    case 3:
                        Ti(r.nodeValue, n, (e.mode & 1) !== 0);
                        break;
                    case 5:
                        e.memoizedProps.suppressHydrationWarning !== !0 && Ti(r.nodeValue, n, (e.mode & 1) !== 0)
                    }
                i && (t.flags |= 4)
            } else
                r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r),
                r[_t] = t,
                t.stateNode = r
        }
        return je(t),
        null;
    case 13:
        if (ie(ae),
        r = t.memoizedState,
        e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
            if (le && Ye !== null && t.mode & 1 && !(t.flags & 128))
                Kp(),
                Yr(),
                t.flags |= 98560,
                i = !1;
            else if (i = ji(t),
            r !== null && r.dehydrated !== null) {
                if (e === null) {
                    if (!i)
                        throw Error(A(318));
                    if (i = t.memoizedState,
                    i = i !== null ? i.dehydrated : null,
                    !i)
                        throw Error(A(317));
                    i[_t] = t
                } else
                    Yr(),
                    !(t.flags & 128) && (t.memoizedState = null),
                    t.flags |= 4;
                je(t),
                i = !1
            } else
                wt !== null && (Va(wt),
                wt = null),
                i = !0;
            if (!i)
                return t.flags & 65536 ? t : null
        }
        return t.flags & 128 ? (t.lanes = n,
        t) : (r = r !== null,
        r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192,
        t.mode & 1 && (e === null || ae.current & 1 ? xe === 0 && (xe = 3) : qu())),
        t.updateQueue !== null && (t.flags |= 4),
        je(t),
        null);
    case 4:
        return qr(),
        Ia(e, t),
        e === null && Ho(t.stateNode.containerInfo),
        je(t),
        null;
    case 10:
        return Ou(t.type._context),
        je(t),
        null;
    case 17:
        return Ve(t.type) && cs(),
        je(t),
        null;
    case 19:
        if (ie(ae),
        i = t.memoizedState,
        i === null)
            return je(t),
            null;
        if (r = (t.flags & 128) !== 0,
        s = i.rendering,
        s === null)
            if (r)
                xo(i, !1);
            else {
                if (xe !== 0 || e !== null && e.flags & 128)
                    for (e = t.child; e !== null; ) {
                        if (s = vs(e),
                        s !== null) {
                            for (t.flags |= 128,
                            xo(i, !1),
                            r = s.updateQueue,
                            r !== null && (t.updateQueue = r,
                            t.flags |= 4),
                            t.subtreeFlags = 0,
                            r = n,
                            n = t.child; n !== null; )
                                i = n,
                                e = r,
                                i.flags &= 14680066,
                                s = i.alternate,
                                s === null ? (i.childLanes = 0,
                                i.lanes = e,
                                i.child = null,
                                i.subtreeFlags = 0,
                                i.memoizedProps = null,
                                i.memoizedState = null,
                                i.updateQueue = null,
                                i.dependencies = null,
                                i.stateNode = null) : (i.childLanes = s.childLanes,
                                i.lanes = s.lanes,
                                i.child = s.child,
                                i.subtreeFlags = 0,
                                i.deletions = null,
                                i.memoizedProps = s.memoizedProps,
                                i.memoizedState = s.memoizedState,
                                i.updateQueue = s.updateQueue,
                                i.type = s.type,
                                e = s.dependencies,
                                i.dependencies = e === null ? null : {
                                    lanes: e.lanes,
                                    firstContext: e.firstContext
                                }),
                                n = n.sibling;
                            return ne(ae, ae.current & 1 | 2),
                            t.child
                        }
                        e = e.sibling
                    }
                i.tail !== null && pe() > Zr && (t.flags |= 128,
                r = !0,
                xo(i, !1),
                t.lanes = 4194304)
            }
        else {
            if (!r)
                if (e = vs(s),
                e !== null) {
                    if (t.flags |= 128,
                    r = !0,
                    n = e.updateQueue,
                    n !== null && (t.updateQueue = n,
                    t.flags |= 4),
                    xo(i, !0),
                    i.tail === null && i.tailMode === "hidden" && !s.alternate && !le)
                        return je(t),
                        null
                } else
                    2 * pe() - i.renderingStartTime > Zr && n !== 1073741824 && (t.flags |= 128,
                    r = !0,
                    xo(i, !1),
                    t.lanes = 4194304);
            i.isBackwards ? (s.sibling = t.child,
            t.child = s) : (n = i.last,
            n !== null ? n.sibling = s : t.child = s,
            i.last = s)
        }
        return i.tail !== null ? (t = i.tail,
        i.rendering = t,
        i.tail = t.sibling,
        i.renderingStartTime = pe(),
        t.sibling = null,
        n = ae.current,
        ne(ae, r ? n & 1 | 2 : n & 1),
        t) : (je(t),
        null);
    case 22:
    case 23:
        return Gu(),
        r = t.memoizedState !== null,
        e !== null && e.memoizedState !== null !== r && (t.flags |= 8192),
        r && t.mode & 1 ? Qe & 1073741824 && (je(t),
        t.subtreeFlags & 6 && (t.flags |= 8192)) : je(t),
        null;
    case 24:
        return null;
    case 25:
        return null
    }
    throw Error(A(156, t.tag))
}
function v0(e, t) {
    switch (ju(t),
    t.tag) {
    case 1:
        return Ve(t.type) && cs(),
        e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 3:
        return qr(),
        ie(Ue),
        ie(_e),
        Fu(),
        e = t.flags,
        e & 65536 && !(e & 128) ? (t.flags = e & -65537 | 128,
        t) : null;
    case 5:
        return Du(t),
        null;
    case 13:
        if (ie(ae),
        e = t.memoizedState,
        e !== null && e.dehydrated !== null) {
            if (t.alternate === null)
                throw Error(A(340));
            Yr()
        }
        return e = t.flags,
        e & 65536 ? (t.flags = e & -65537 | 128,
        t) : null;
    case 19:
        return ie(ae),
        null;
    case 4:
        return qr(),
        null;
    case 10:
        return Ou(t.type._context),
        null;
    case 22:
    case 23:
        return Gu(),
        null;
    case 24:
        return null;
    default:
        return null
    }
}
var _i = !1
  , Ae = !1
  , y0 = typeof WeakSet == "function" ? WeakSet : Set
  , L = null;
function Pr(e, t) {
    var n = e.ref;
    if (n !== null)
        if (typeof n == "function")
            try {
                n(null)
            } catch (r) {
                fe(e, t, r)
            }
        else
            n.current = null
}
function La(e, t, n) {
    try {
        n()
    } catch (r) {
        fe(e, t, r)
    }
}
var Ad = !1;
function x0(e, t) {
    if (xa = ss,
    e = Mp(),
    Pu(e)) {
        if ("selectionStart"in e)
            var n = {
                start: e.selectionStart,
                end: e.selectionEnd
            };
        else
            e: {
                n = (n = e.ownerDocument) && n.defaultView || window;
                var r = n.getSelection && n.getSelection();
                if (r && r.rangeCount !== 0) {
                    n = r.anchorNode;
                    var o = r.anchorOffset
                      , i = r.focusNode;
                    r = r.focusOffset;
                    try {
                        n.nodeType,
                        i.nodeType
                    } catch {
                        n = null;
                        break e
                    }
                    var s = 0
                      , l = -1
                      , a = -1
                      , u = 0
                      , d = 0
                      , p = e
                      , m = null;
                    t: for (; ; ) {
                        for (var f; p !== n || o !== 0 && p.nodeType !== 3 || (l = s + o),
                        p !== i || r !== 0 && p.nodeType !== 3 || (a = s + r),
                        p.nodeType === 3 && (s += p.nodeValue.length),
                        (f = p.firstChild) !== null; )
                            m = p,
                            p = f;
                        for (; ; ) {
                            if (p === e)
                                break t;
                            if (m === n && ++u === o && (l = s),
                            m === i && ++d === r && (a = s),
                            (f = p.nextSibling) !== null)
                                break;
                            p = m,
                            m = p.parentNode
                        }
                        p = f
                    }
                    n = l === -1 || a === -1 ? null : {
                        start: l,
                        end: a
                    }
                } else
                    n = null
            }
        n = n || {
            start: 0,
            end: 0
        }
    } else
        n = null;
    for (wa = {
        focusedElem: e,
        selectionRange: n
    },
    ss = !1,
    L = t; L !== null; )
        if (t = L,
        e = t.child,
        (t.subtreeFlags & 1028) !== 0 && e !== null)
            e.return = t,
            L = e;
        else
            for (; L !== null; ) {
                t = L;
                try {
                    var S = t.alternate;
                    if (t.flags & 1024)
                        switch (t.tag) {
                        case 0:
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if (S !== null) {
                                var y = S.memoizedProps
                                  , x = S.memoizedState
                                  , g = t.stateNode
                                  , h = g.getSnapshotBeforeUpdate(t.elementType === t.type ? y : mt(t.type, y), x);
                                g.__reactInternalSnapshotBeforeUpdate = h
                            }
                            break;
                        case 3:
                            var v = t.stateNode.containerInfo;
                            v.nodeType === 1 ? v.textContent = "" : v.nodeType === 9 && v.documentElement && v.removeChild(v.documentElement);
                            break;
                        case 5:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            throw Error(A(163))
                        }
                } catch (b) {
                    fe(t, t.return, b)
                }
                if (e = t.sibling,
                e !== null) {
                    e.return = t.return,
                    L = e;
                    break
                }
                L = t.return
            }
    return S = Ad,
    Ad = !1,
    S
}
function Oo(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null,
    r !== null) {
        var o = r = r.next;
        do {
            if ((o.tag & e) === e) {
                var i = o.destroy;
                o.destroy = void 0,
                i !== void 0 && La(t, n, i)
            }
            o = o.next
        } while (o !== r)
    }
}
function Vs(e, t) {
    if (t = t.updateQueue,
    t = t !== null ? t.lastEffect : null,
    t !== null) {
        var n = t = t.next;
        do {
            if ((n.tag & e) === e) {
                var r = n.create;
                n.destroy = r()
            }
            n = n.next
        } while (n !== t)
    }
}
function Da(e) {
    var t = e.ref;
    if (t !== null) {
        var n = e.stateNode;
        switch (e.tag) {
        case 5:
            e = n;
            break;
        default:
            e = n
        }
        typeof t == "function" ? t(e) : t.current = e
    }
}
function Rh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null,
    Rh(t)),
    e.child = null,
    e.deletions = null,
    e.sibling = null,
    e.tag === 5 && (t = e.stateNode,
    t !== null && (delete t[_t],
    delete t[Ko],
    delete t[Ca],
    delete t[t0],
    delete t[n0])),
    e.stateNode = null,
    e.return = null,
    e.dependencies = null,
    e.memoizedProps = null,
    e.memoizedState = null,
    e.pendingProps = null,
    e.stateNode = null,
    e.updateQueue = null
}
function Ah(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4
}
function _d(e) {
    e: for (; ; ) {
        for (; e.sibling === null; ) {
            if (e.return === null || Ah(e.return))
                return null;
            e = e.return
        }
        for (e.sibling.return = e.return,
        e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
            if (e.flags & 2 || e.child === null || e.tag === 4)
                continue e;
            e.child.return = e,
            e = e.child
        }
        if (!(e.flags & 2))
            return e.stateNode
    }
}
function Fa(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode,
        t.insertBefore(e, n)) : (t = n,
        t.appendChild(e)),
        n = n._reactRootContainer,
        n != null || t.onclick !== null || (t.onclick = us));
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (Fa(e, t, n),
        e = e.sibling; e !== null; )
            Fa(e, t, n),
            e = e.sibling
}
function za(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6)
        e = e.stateNode,
        t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child,
    e !== null))
        for (za(e, t, n),
        e = e.sibling; e !== null; )
            za(e, t, n),
            e = e.sibling
}
var Ce = null
  , xt = !1;
function an(e, t, n) {
    for (n = n.child; n !== null; )
        _h(e, t, n),
        n = n.sibling
}
function _h(e, t, n) {
    if (Mt && typeof Mt.onCommitFiberUnmount == "function")
        try {
            Mt.onCommitFiberUnmount(Is, n)
        } catch {}
    switch (n.tag) {
    case 5:
        Ae || Pr(n, t);
    case 6:
        var r = Ce
          , o = xt;
        Ce = null,
        an(e, t, n),
        Ce = r,
        xt = o,
        Ce !== null && (xt ? (e = Ce,
        n = n.stateNode,
        e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Ce.removeChild(n.stateNode));
        break;
    case 18:
        Ce !== null && (xt ? (e = Ce,
        n = n.stateNode,
        e.nodeType === 8 ? Ml(e.parentNode, n) : e.nodeType === 1 && Ml(e, n),
        Uo(e)) : Ml(Ce, n.stateNode));
        break;
    case 4:
        r = Ce,
        o = xt,
        Ce = n.stateNode.containerInfo,
        xt = !0,
        an(e, t, n),
        Ce = r,
        xt = o;
        break;
    case 0:
    case 11:
    case 14:
    case 15:
        if (!Ae && (r = n.updateQueue,
        r !== null && (r = r.lastEffect,
        r !== null))) {
            o = r = r.next;
            do {
                var i = o
                  , s = i.destroy;
                i = i.tag,
                s !== void 0 && (i & 2 || i & 4) && La(n, t, s),
                o = o.next
            } while (o !== r)
        }
        an(e, t, n);
        break;
    case 1:
        if (!Ae && (Pr(n, t),
        r = n.stateNode,
        typeof r.componentWillUnmount == "function"))
            try {
                r.props = n.memoizedProps,
                r.state = n.memoizedState,
                r.componentWillUnmount()
            } catch (l) {
                fe(n, t, l)
            }
        an(e, t, n);
        break;
    case 21:
        an(e, t, n);
        break;
    case 22:
        n.mode & 1 ? (Ae = (r = Ae) || n.memoizedState !== null,
        an(e, t, n),
        Ae = r) : an(e, t, n);
        break;
    default:
        an(e, t, n)
    }
}
function Od(e) {
    var t = e.updateQueue;
    if (t !== null) {
        e.updateQueue = null;
        var n = e.stateNode;
        n === null && (n = e.stateNode = new y0),
        t.forEach(function(r) {
            var o = T0.bind(null, e, r);
            n.has(r) || (n.add(r),
            r.then(o, o))
        })
    }
}
function pt(e, t) {
    var n = t.deletions;
    if (n !== null)
        for (var r = 0; r < n.length; r++) {
            var o = n[r];
            try {
                var i = e
                  , s = t
                  , l = s;
                e: for (; l !== null; ) {
                    switch (l.tag) {
                    case 5:
                        Ce = l.stateNode,
                        xt = !1;
                        break e;
                    case 3:
                        Ce = l.stateNode.containerInfo,
                        xt = !0;
                        break e;
                    case 4:
                        Ce = l.stateNode.containerInfo,
                        xt = !0;
                        break e
                    }
                    l = l.return
                }
                if (Ce === null)
                    throw Error(A(160));
                _h(i, s, o),
                Ce = null,
                xt = !1;
                var a = o.alternate;
                a !== null && (a.return = null),
                o.return = null
            } catch (u) {
                fe(o, t, u)
            }
        }
    if (t.subtreeFlags & 12854)
        for (t = t.child; t !== null; )
            Oh(t, e),
            t = t.sibling
}
function Oh(e, t) {
    var n = e.alternate
      , r = e.flags;
    switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
        if (pt(t, e),
        Pt(e),
        r & 4) {
            try {
                Oo(3, e, e.return),
                Vs(3, e)
            } catch (y) {
                fe(e, e.return, y)
            }
            try {
                Oo(5, e, e.return)
            } catch (y) {
                fe(e, e.return, y)
            }
        }
        break;
    case 1:
        pt(t, e),
        Pt(e),
        r & 512 && n !== null && Pr(n, n.return);
        break;
    case 5:
        if (pt(t, e),
        Pt(e),
        r & 512 && n !== null && Pr(n, n.return),
        e.flags & 32) {
            var o = e.stateNode;
            try {
                Fo(o, "")
            } catch (y) {
                fe(e, e.return, y)
            }
        }
        if (r & 4 && (o = e.stateNode,
        o != null)) {
            var i = e.memoizedProps
              , s = n !== null ? n.memoizedProps : i
              , l = e.type
              , a = e.updateQueue;
            if (e.updateQueue = null,
            a !== null)
                try {
                    l === "input" && i.type === "radio" && i.name != null && tp(o, i),
                    ua(l, s);
                    var u = ua(l, i);
                    for (s = 0; s < a.length; s += 2) {
                        var d = a[s]
                          , p = a[s + 1];
                        d === "style" ? sp(o, p) : d === "dangerouslySetInnerHTML" ? op(o, p) : d === "children" ? Fo(o, p) : hu(o, d, p, u)
                    }
                    switch (l) {
                    case "input":
                        oa(o, i);
                        break;
                    case "textarea":
                        np(o, i);
                        break;
                    case "select":
                        var m = o._wrapperState.wasMultiple;
                        o._wrapperState.wasMultiple = !!i.multiple;
                        var f = i.value;
                        f != null ? jr(o, !!i.multiple, f, !1) : m !== !!i.multiple && (i.defaultValue != null ? jr(o, !!i.multiple, i.defaultValue, !0) : jr(o, !!i.multiple, i.multiple ? [] : "", !1))
                    }
                    o[Ko] = i
                } catch (y) {
                    fe(e, e.return, y)
                }
        }
        break;
    case 6:
        if (pt(t, e),
        Pt(e),
        r & 4) {
            if (e.stateNode === null)
                throw Error(A(162));
            o = e.stateNode,
            i = e.memoizedProps;
            try {
                o.nodeValue = i
            } catch (y) {
                fe(e, e.return, y)
            }
        }
        break;
    case 3:
        if (pt(t, e),
        Pt(e),
        r & 4 && n !== null && n.memoizedState.isDehydrated)
            try {
                Uo(t.containerInfo)
            } catch (y) {
                fe(e, e.return, y)
            }
        break;
    case 4:
        pt(t, e),
        Pt(e);
        break;
    case 13:
        pt(t, e),
        Pt(e),
        o = e.child,
        o.flags & 8192 && (i = o.memoizedState !== null,
        o.stateNode.isHidden = i,
        !i || o.alternate !== null && o.alternate.memoizedState !== null || (Ku = pe())),
        r & 4 && Od(e);
        break;
    case 22:
        if (d = n !== null && n.memoizedState !== null,
        e.mode & 1 ? (Ae = (u = Ae) || d,
        pt(t, e),
        Ae = u) : pt(t, e),
        Pt(e),
        r & 8192) {
            if (u = e.memoizedState !== null,
            (e.stateNode.isHidden = u) && !d && e.mode & 1)
                for (L = e,
                d = e.child; d !== null; ) {
                    for (p = L = d; L !== null; ) {
                        switch (m = L,
                        f = m.child,
                        m.tag) {
                        case 0:
                        case 11:
                        case 14:
                        case 15:
                            Oo(4, m, m.return);
                            break;
                        case 1:
                            Pr(m, m.return);
                            var S = m.stateNode;
                            if (typeof S.componentWillUnmount == "function") {
                                r = m,
                                n = m.return;
                                try {
                                    t = r,
                                    S.props = t.memoizedProps,
                                    S.state = t.memoizedState,
                                    S.componentWillUnmount()
                                } catch (y) {
                                    fe(r, n, y)
                                }
                            }
                            break;
                        case 5:
                            Pr(m, m.return);
                            break;
                        case 22:
                            if (m.memoizedState !== null) {
                                Id(p);
                                continue
                            }
                        }
                        f !== null ? (f.return = m,
                        L = f) : Id(p)
                    }
                    d = d.sibling
                }
            e: for (d = null,
            p = e; ; ) {
                if (p.tag === 5) {
                    if (d === null) {
                        d = p;
                        try {
                            o = p.stateNode,
                            u ? (i = o.style,
                            typeof i.setProperty == "function" ? i.setProperty("display", "none", "important") : i.display = "none") : (l = p.stateNode,
                            a = p.memoizedProps.style,
                            s = a != null && a.hasOwnProperty("display") ? a.display : null,
                            l.style.display = ip("display", s))
                        } catch (y) {
                            fe(e, e.return, y)
                        }
                    }
                } else if (p.tag === 6) {
                    if (d === null)
                        try {
                            p.stateNode.nodeValue = u ? "" : p.memoizedProps
                        } catch (y) {
                            fe(e, e.return, y)
                        }
                } else if ((p.tag !== 22 && p.tag !== 23 || p.memoizedState === null || p === e) && p.child !== null) {
                    p.child.return = p,
                    p = p.child;
                    continue
                }
                if (p === e)
                    break e;
                for (; p.sibling === null; ) {
                    if (p.return === null || p.return === e)
                        break e;
                    d === p && (d = null),
                    p = p.return
                }
                d === p && (d = null),
                p.sibling.return = p.return,
                p = p.sibling
            }
        }
        break;
    case 19:
        pt(t, e),
        Pt(e),
        r & 4 && Od(e);
        break;
    case 21:
        break;
    default:
        pt(t, e),
        Pt(e)
    }
}
function Pt(e) {
    var t = e.flags;
    if (t & 2) {
        try {
            e: {
                for (var n = e.return; n !== null; ) {
                    if (Ah(n)) {
                        var r = n;
                        break e
                    }
                    n = n.return
                }
                throw Error(A(160))
            }
            switch (r.tag) {
            case 5:
                var o = r.stateNode;
                r.flags & 32 && (Fo(o, ""),
                r.flags &= -33);
                var i = _d(e);
                za(e, i, o);
                break;
            case 3:
            case 4:
                var s = r.stateNode.containerInfo
                  , l = _d(e);
                Fa(e, l, s);
                break;
            default:
                throw Error(A(161))
            }
        } catch (a) {
            fe(e, e.return, a)
        }
        e.flags &= -3
    }
    t & 4096 && (e.flags &= -4097)
}
function w0(e, t, n) {
    L = e,
    Mh(e)
}
function Mh(e, t, n) {
    for (var r = (e.mode & 1) !== 0; L !== null; ) {
        var o = L
          , i = o.child;
        if (o.tag === 22 && r) {
            var s = o.memoizedState !== null || _i;
            if (!s) {
                var l = o.alternate
                  , a = l !== null && l.memoizedState !== null || Ae;
                l = _i;
                var u = Ae;
                if (_i = s,
                (Ae = a) && !u)
                    for (L = o; L !== null; )
                        s = L,
                        a = s.child,
                        s.tag === 22 && s.memoizedState !== null ? Ld(o) : a !== null ? (a.return = s,
                        L = a) : Ld(o);
                for (; i !== null; )
                    L = i,
                    Mh(i),
                    i = i.sibling;
                L = o,
                _i = l,
                Ae = u
            }
            Md(e)
        } else
            o.subtreeFlags & 8772 && i !== null ? (i.return = o,
            L = i) : Md(e)
    }
}
function Md(e) {
    for (; L !== null; ) {
        var t = L;
        if (t.flags & 8772) {
            var n = t.alternate;
            try {
                if (t.flags & 8772)
                    switch (t.tag) {
                    case 0:
                    case 11:
                    case 15:
                        Ae || Vs(5, t);
                        break;
                    case 1:
                        var r = t.stateNode;
                        if (t.flags & 4 && !Ae)
                            if (n === null)
                                r.componentDidMount();
                            else {
                                var o = t.elementType === t.type ? n.memoizedProps : mt(t.type, n.memoizedProps);
                                r.componentDidUpdate(o, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate)
                            }
                        var i = t.updateQueue;
                        i !== null && yd(t, i, r);
                        break;
                    case 3:
                        var s = t.updateQueue;
                        if (s !== null) {
                            if (n = null,
                            t.child !== null)
                                switch (t.child.tag) {
                                case 5:
                                    n = t.child.stateNode;
                                    break;
                                case 1:
                                    n = t.child.stateNode
                                }
                            yd(t, s, n)
                        }
                        break;
                    case 5:
                        var l = t.stateNode;
                        if (n === null && t.flags & 4) {
                            n = l;
                            var a = t.memoizedProps;
                            switch (t.type) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                a.autoFocus && n.focus();
                                break;
                            case "img":
                                a.src && (n.src = a.src)
                            }
                        }
                        break;
                    case 6:
                        break;
                    case 4:
                        break;
                    case 12:
                        break;
                    case 13:
                        if (t.memoizedState === null) {
                            var u = t.alternate;
                            if (u !== null) {
                                var d = u.memoizedState;
                                if (d !== null) {
                                    var p = d.dehydrated;
                                    p !== null && Uo(p)
                                }
                            }
                        }
                        break;
                    case 19:
                    case 17:
                    case 21:
                    case 22:
                    case 23:
                    case 25:
                        break;
                    default:
                        throw Error(A(163))
                    }
                Ae || t.flags & 512 && Da(t)
            } catch (m) {
                fe(t, t.return, m)
            }
        }
        if (t === e) {
            L = null;
            break
        }
        if (n = t.sibling,
        n !== null) {
            n.return = t.return,
            L = n;
            break
        }
        L = t.return
    }
}
function Id(e) {
    for (; L !== null; ) {
        var t = L;
        if (t === e) {
            L = null;
            break
        }
        var n = t.sibling;
        if (n !== null) {
            n.return = t.return,
            L = n;
            break
        }
        L = t.return
    }
}
function Ld(e) {
    for (; L !== null; ) {
        var t = L;
        try {
            switch (t.tag) {
            case 0:
            case 11:
            case 15:
                var n = t.return;
                try {
                    Vs(4, t)
                } catch (a) {
                    fe(t, n, a)
                }
                break;
            case 1:
                var r = t.stateNode;
                if (typeof r.componentDidMount == "function") {
                    var o = t.return;
                    try {
                        r.componentDidMount()
                    } catch (a) {
                        fe(t, o, a)
                    }
                }
                var i = t.return;
                try {
                    Da(t)
                } catch (a) {
                    fe(t, i, a)
                }
                break;
            case 5:
                var s = t.return;
                try {
                    Da(t)
                } catch (a) {
                    fe(t, s, a)
                }
            }
        } catch (a) {
            fe(t, t.return, a)
        }
        if (t === e) {
            L = null;
            break
        }
        var l = t.sibling;
        if (l !== null) {
            l.return = t.return,
            L = l;
            break
        }
        L = t.return
    }
}
var S0 = Math.ceil
  , ws = en.ReactCurrentDispatcher
  , Hu = en.ReactCurrentOwner
  , lt = en.ReactCurrentBatchConfig
  , X = 0
  , be = null
  , ve = null
  , Ee = 0
  , Qe = 0
  , Tr = Fn(0)
  , xe = 0
  , Jo = null
  , ir = 0
  , Ws = 0
  , Qu = 0
  , Mo = null
  , $e = null
  , Ku = 0
  , Zr = 1 / 0
  , Ut = null
  , Ss = !1
  , $a = null
  , jn = null
  , Oi = !1
  , bn = null
  , bs = 0
  , Io = 0
  , Ba = null
  , Gi = -1
  , qi = 0;
function Le() {
    return X & 6 ? pe() : Gi !== -1 ? Gi : Gi = pe()
}
function Rn(e) {
    return e.mode & 1 ? X & 2 && Ee !== 0 ? Ee & -Ee : o0.transition !== null ? (qi === 0 && (qi = yp()),
    qi) : (e = ee,
    e !== 0 || (e = window.event,
    e = e === void 0 ? 16 : kp(e.type)),
    e) : 1
}
function bt(e, t, n, r) {
    if (50 < Io)
        throw Io = 0,
        Ba = null,
        Error(A(185));
    li(e, n, r),
    (!(X & 2) || e !== be) && (e === be && (!(X & 2) && (Ws |= n),
    xe === 4 && mn(e, Ee)),
    We(e, r),
    n === 1 && X === 0 && !(t.mode & 1) && (Zr = pe() + 500,
    $s && zn()))
}
function We(e, t) {
    var n = e.callbackNode;
    oy(e, t);
    var r = is(e, e === be ? Ee : 0);
    if (r === 0)
        n !== null && Hc(n),
        e.callbackNode = null,
        e.callbackPriority = 0;
    else if (t = r & -r,
    e.callbackPriority !== t) {
        if (n != null && Hc(n),
        t === 1)
            e.tag === 0 ? r0(Dd.bind(null, e)) : Wp(Dd.bind(null, e)),
            Jy(function() {
                !(X & 6) && zn()
            }),
            n = null;
        else {
            switch (xp(r)) {
            case 1:
                n = xu;
                break;
            case 4:
                n = gp;
                break;
            case 16:
                n = os;
                break;
            case 536870912:
                n = vp;
                break;
            default:
                n = os
            }
            n = Uh(n, Ih.bind(null, e))
        }
        e.callbackPriority = t,
        e.callbackNode = n
    }
}
function Ih(e, t) {
    if (Gi = -1,
    qi = 0,
    X & 6)
        throw Error(A(327));
    var n = e.callbackNode;
    if (Mr() && e.callbackNode !== n)
        return null;
    var r = is(e, e === be ? Ee : 0);
    if (r === 0)
        return null;
    if (r & 30 || r & e.expiredLanes || t)
        t = Cs(e, r);
    else {
        t = r;
        var o = X;
        X |= 2;
        var i = Dh();
        (be !== e || Ee !== t) && (Ut = null,
        Zr = pe() + 500,
        er(e, t));
        do
            try {
                E0();
                break
            } catch (l) {
                Lh(e, l)
            }
        while (!0);
        _u(),
        ws.current = i,
        X = o,
        ve !== null ? t = 0 : (be = null,
        Ee = 0,
        t = xe)
    }
    if (t !== 0) {
        if (t === 2 && (o = ha(e),
        o !== 0 && (r = o,
        t = Ua(e, o))),
        t === 1)
            throw n = Jo,
            er(e, 0),
            mn(e, r),
            We(e, pe()),
            n;
        if (t === 6)
            mn(e, r);
        else {
            if (o = e.current.alternate,
            !(r & 30) && !b0(o) && (t = Cs(e, r),
            t === 2 && (i = ha(e),
            i !== 0 && (r = i,
            t = Ua(e, i))),
            t === 1))
                throw n = Jo,
                er(e, 0),
                mn(e, r),
                We(e, pe()),
                n;
            switch (e.finishedWork = o,
            e.finishedLanes = r,
            t) {
            case 0:
            case 1:
                throw Error(A(345));
            case 2:
                Wn(e, $e, Ut);
                break;
            case 3:
                if (mn(e, r),
                (r & 130023424) === r && (t = Ku + 500 - pe(),
                10 < t)) {
                    if (is(e, 0) !== 0)
                        break;
                    if (o = e.suspendedLanes,
                    (o & r) !== r) {
                        Le(),
                        e.pingedLanes |= e.suspendedLanes & o;
                        break
                    }
                    e.timeoutHandle = ba(Wn.bind(null, e, $e, Ut), t);
                    break
                }
                Wn(e, $e, Ut);
                break;
            case 4:
                if (mn(e, r),
                (r & 4194240) === r)
                    break;
                for (t = e.eventTimes,
                o = -1; 0 < r; ) {
                    var s = 31 - St(r);
                    i = 1 << s,
                    s = t[s],
                    s > o && (o = s),
                    r &= ~i
                }
                if (r = o,
                r = pe() - r,
                r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * S0(r / 1960)) - r,
                10 < r) {
                    e.timeoutHandle = ba(Wn.bind(null, e, $e, Ut), r);
                    break
                }
                Wn(e, $e, Ut);
                break;
            case 5:
                Wn(e, $e, Ut);
                break;
            default:
                throw Error(A(329))
            }
        }
    }
    return We(e, pe()),
    e.callbackNode === n ? Ih.bind(null, e) : null
}
function Ua(e, t) {
    var n = Mo;
    return e.current.memoizedState.isDehydrated && (er(e, t).flags |= 256),
    e = Cs(e, t),
    e !== 2 && (t = $e,
    $e = n,
    t !== null && Va(t)),
    e
}
function Va(e) {
    $e === null ? $e = e : $e.push.apply($e, e)
}
function b0(e) {
    for (var t = e; ; ) {
        if (t.flags & 16384) {
            var n = t.updateQueue;
            if (n !== null && (n = n.stores,
            n !== null))
                for (var r = 0; r < n.length; r++) {
                    var o = n[r]
                      , i = o.getSnapshot;
                    o = o.value;
                    try {
                        if (!Ct(i(), o))
                            return !1
                    } catch {
                        return !1
                    }
                }
        }
        if (n = t.child,
        t.subtreeFlags & 16384 && n !== null)
            n.return = t,
            t = n;
        else {
            if (t === e)
                break;
            for (; t.sibling === null; ) {
                if (t.return === null || t.return === e)
                    return !0;
                t = t.return
            }
            t.sibling.return = t.return,
            t = t.sibling
        }
    }
    return !0
}
function mn(e, t) {
    for (t &= ~Qu,
    t &= ~Ws,
    e.suspendedLanes |= t,
    e.pingedLanes &= ~t,
    e = e.expirationTimes; 0 < t; ) {
        var n = 31 - St(t)
          , r = 1 << n;
        e[n] = -1,
        t &= ~r
    }
}
function Dd(e) {
    if (X & 6)
        throw Error(A(327));
    Mr();
    var t = is(e, 0);
    if (!(t & 1))
        return We(e, pe()),
        null;
    var n = Cs(e, t);
    if (e.tag !== 0 && n === 2) {
        var r = ha(e);
        r !== 0 && (t = r,
        n = Ua(e, r))
    }
    if (n === 1)
        throw n = Jo,
        er(e, 0),
        mn(e, t),
        We(e, pe()),
        n;
    if (n === 6)
        throw Error(A(345));
    return e.finishedWork = e.current.alternate,
    e.finishedLanes = t,
    Wn(e, $e, Ut),
    We(e, pe()),
    null
}
function Yu(e, t) {
    var n = X;
    X |= 1;
    try {
        return e(t)
    } finally {
        X = n,
        X === 0 && (Zr = pe() + 500,
        $s && zn())
    }
}
function sr(e) {
    bn !== null && bn.tag === 0 && !(X & 6) && Mr();
    var t = X;
    X |= 1;
    var n = lt.transition
      , r = ee;
    try {
        if (lt.transition = null,
        ee = 1,
        e)
            return e()
    } finally {
        ee = r,
        lt.transition = n,
        X = t,
        !(X & 6) && zn()
    }
}
function Gu() {
    Qe = Tr.current,
    ie(Tr)
}
function er(e, t) {
    e.finishedWork = null,
    e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1,
    Zy(n)),
    ve !== null)
        for (n = ve.return; n !== null; ) {
            var r = n;
            switch (ju(r),
            r.tag) {
            case 1:
                r = r.type.childContextTypes,
                r != null && cs();
                break;
            case 3:
                qr(),
                ie(Ue),
                ie(_e),
                Fu();
                break;
            case 5:
                Du(r);
                break;
            case 4:
                qr();
                break;
            case 13:
                ie(ae);
                break;
            case 19:
                ie(ae);
                break;
            case 10:
                Ou(r.type._context);
                break;
            case 22:
            case 23:
                Gu()
            }
            n = n.return
        }
    if (be = e,
    ve = e = An(e.current, null),
    Ee = Qe = t,
    xe = 0,
    Jo = null,
    Qu = Ws = ir = 0,
    $e = Mo = null,
    Qn !== null) {
        for (t = 0; t < Qn.length; t++)
            if (n = Qn[t],
            r = n.interleaved,
            r !== null) {
                n.interleaved = null;
                var o = r.next
                  , i = n.pending;
                if (i !== null) {
                    var s = i.next;
                    i.next = o,
                    r.next = s
                }
                n.pending = r
            }
        Qn = null
    }
    return e
}
function Lh(e, t) {
    do {
        var n = ve;
        try {
            if (_u(),
            Qi.current = xs,
            ys) {
                for (var r = ue.memoizedState; r !== null; ) {
                    var o = r.queue;
                    o !== null && (o.pending = null),
                    r = r.next
                }
                ys = !1
            }
            if (or = 0,
            Se = ye = ue = null,
            _o = !1,
            qo = 0,
            Hu.current = null,
            n === null || n.return === null) {
                xe = 1,
                Jo = t,
                ve = null;
                break
            }
            e: {
                var i = e
                  , s = n.return
                  , l = n
                  , a = t;
                if (t = Ee,
                l.flags |= 32768,
                a !== null && typeof a == "object" && typeof a.then == "function") {
                    var u = a
                      , d = l
                      , p = d.tag;
                    if (!(d.mode & 1) && (p === 0 || p === 11 || p === 15)) {
                        var m = d.alternate;
                        m ? (d.updateQueue = m.updateQueue,
                        d.memoizedState = m.memoizedState,
                        d.lanes = m.lanes) : (d.updateQueue = null,
                        d.memoizedState = null)
                    }
                    var f = Ed(s);
                    if (f !== null) {
                        f.flags &= -257,
                        kd(f, s, l, i, t),
                        f.mode & 1 && Cd(i, u, t),
                        t = f,
                        a = u;
                        var S = t.updateQueue;
                        if (S === null) {
                            var y = new Set;
                            y.add(a),
                            t.updateQueue = y
                        } else
                            S.add(a);
                        break e
                    } else {
                        if (!(t & 1)) {
                            Cd(i, u, t),
                            qu();
                            break e
                        }
                        a = Error(A(426))
                    }
                } else if (le && l.mode & 1) {
                    var x = Ed(s);
                    if (x !== null) {
                        !(x.flags & 65536) && (x.flags |= 256),
                        kd(x, s, l, i, t),
                        Ru(Xr(a, l));
                        break e
                    }
                }
                i = a = Xr(a, l),
                xe !== 4 && (xe = 2),
                Mo === null ? Mo = [i] : Mo.push(i),
                i = s;
                do {
                    switch (i.tag) {
                    case 3:
                        i.flags |= 65536,
                        t &= -t,
                        i.lanes |= t;
                        var g = xh(i, a, t);
                        vd(i, g);
                        break e;
                    case 1:
                        l = a;
                        var h = i.type
                          , v = i.stateNode;
                        if (!(i.flags & 128) && (typeof h.getDerivedStateFromError == "function" || v !== null && typeof v.componentDidCatch == "function" && (jn === null || !jn.has(v)))) {
                            i.flags |= 65536,
                            t &= -t,
                            i.lanes |= t;
                            var b = wh(i, l, t);
                            vd(i, b);
                            break e
                        }
                    }
                    i = i.return
                } while (i !== null)
            }
            zh(n)
        } catch (C) {
            t = C,
            ve === n && n !== null && (ve = n = n.return);
            continue
        }
        break
    } while (!0)
}
function Dh() {
    var e = ws.current;
    return ws.current = xs,
    e === null ? xs : e
}
function qu() {
    (xe === 0 || xe === 3 || xe === 2) && (xe = 4),
    be === null || !(ir & 268435455) && !(Ws & 268435455) || mn(be, Ee)
}
function Cs(e, t) {
    var n = X;
    X |= 2;
    var r = Dh();
    (be !== e || Ee !== t) && (Ut = null,
    er(e, t));
    do
        try {
            C0();
            break
        } catch (o) {
            Lh(e, o)
        }
    while (!0);
    if (_u(),
    X = n,
    ws.current = r,
    ve !== null)
        throw Error(A(261));
    return be = null,
    Ee = 0,
    xe
}
function C0() {
    for (; ve !== null; )
        Fh(ve)
}
function E0() {
    for (; ve !== null && !Gv(); )
        Fh(ve)
}
function Fh(e) {
    var t = Bh(e.alternate, e, Qe);
    e.memoizedProps = e.pendingProps,
    t === null ? zh(e) : ve = t,
    Hu.current = null
}
function zh(e) {
    var t = e;
    do {
        var n = t.alternate;
        if (e = t.return,
        t.flags & 32768) {
            if (n = v0(n, t),
            n !== null) {
                n.flags &= 32767,
                ve = n;
                return
            }
            if (e !== null)
                e.flags |= 32768,
                e.subtreeFlags = 0,
                e.deletions = null;
            else {
                xe = 6,
                ve = null;
                return
            }
        } else if (n = g0(n, t, Qe),
        n !== null) {
            ve = n;
            return
        }
        if (t = t.sibling,
        t !== null) {
            ve = t;
            return
        }
        ve = t = e
    } while (t !== null);
    xe === 0 && (xe = 5)
}
function Wn(e, t, n) {
    var r = ee
      , o = lt.transition;
    try {
        lt.transition = null,
        ee = 1,
        k0(e, t, n, r)
    } finally {
        lt.transition = o,
        ee = r
    }
    return null
}
function k0(e, t, n, r) {
    do
        Mr();
    while (bn !== null);
    if (X & 6)
        throw Error(A(327));
    n = e.finishedWork;
    var o = e.finishedLanes;
    if (n === null)
        return null;
    if (e.finishedWork = null,
    e.finishedLanes = 0,
    n === e.current)
        throw Error(A(177));
    e.callbackNode = null,
    e.callbackPriority = 0;
    var i = n.lanes | n.childLanes;
    if (iy(e, i),
    e === be && (ve = be = null,
    Ee = 0),
    !(n.subtreeFlags & 2064) && !(n.flags & 2064) || Oi || (Oi = !0,
    Uh(os, function() {
        return Mr(),
        null
    })),
    i = (n.flags & 15990) !== 0,
    n.subtreeFlags & 15990 || i) {
        i = lt.transition,
        lt.transition = null;
        var s = ee;
        ee = 1;
        var l = X;
        X |= 4,
        Hu.current = null,
        x0(e, n),
        Oh(n, e),
        Hy(wa),
        ss = !!xa,
        wa = xa = null,
        e.current = n,
        w0(n),
        qv(),
        X = l,
        ee = s,
        lt.transition = i
    } else
        e.current = n;
    if (Oi && (Oi = !1,
    bn = e,
    bs = o),
    i = e.pendingLanes,
    i === 0 && (jn = null),
    Jv(n.stateNode),
    We(e, pe()),
    t !== null)
        for (r = e.onRecoverableError,
        n = 0; n < t.length; n++)
            o = t[n],
            r(o.value, {
                componentStack: o.stack,
                digest: o.digest
            });
    if (Ss)
        throw Ss = !1,
        e = $a,
        $a = null,
        e;
    return bs & 1 && e.tag !== 0 && Mr(),
    i = e.pendingLanes,
    i & 1 ? e === Ba ? Io++ : (Io = 0,
    Ba = e) : Io = 0,
    zn(),
    null
}
function Mr() {
    if (bn !== null) {
        var e = xp(bs)
          , t = lt.transition
          , n = ee;
        try {
            if (lt.transition = null,
            ee = 16 > e ? 16 : e,
            bn === null)
                var r = !1;
            else {
                if (e = bn,
                bn = null,
                bs = 0,
                X & 6)
                    throw Error(A(331));
                var o = X;
                for (X |= 4,
                L = e.current; L !== null; ) {
                    var i = L
                      , s = i.child;
                    if (L.flags & 16) {
                        var l = i.deletions;
                        if (l !== null) {
                            for (var a = 0; a < l.length; a++) {
                                var u = l[a];
                                for (L = u; L !== null; ) {
                                    var d = L;
                                    switch (d.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Oo(8, d, i)
                                    }
                                    var p = d.child;
                                    if (p !== null)
                                        p.return = d,
                                        L = p;
                                    else
                                        for (; L !== null; ) {
                                            d = L;
                                            var m = d.sibling
                                              , f = d.return;
                                            if (Rh(d),
                                            d === u) {
                                                L = null;
                                                break
                                            }
                                            if (m !== null) {
                                                m.return = f,
                                                L = m;
                                                break
                                            }
                                            L = f
                                        }
                                }
                            }
                            var S = i.alternate;
                            if (S !== null) {
                                var y = S.child;
                                if (y !== null) {
                                    S.child = null;
                                    do {
                                        var x = y.sibling;
                                        y.sibling = null,
                                        y = x
                                    } while (y !== null)
                                }
                            }
                            L = i
                        }
                    }
                    if (i.subtreeFlags & 2064 && s !== null)
                        s.return = i,
                        L = s;
                    else
                        e: for (; L !== null; ) {
                            if (i = L,
                            i.flags & 2048)
                                switch (i.tag) {
                                case 0:
                                case 11:
                                case 15:
                                    Oo(9, i, i.return)
                                }
                            var g = i.sibling;
                            if (g !== null) {
                                g.return = i.return,
                                L = g;
                                break e
                            }
                            L = i.return
                        }
                }
                var h = e.current;
                for (L = h; L !== null; ) {
                    s = L;
                    var v = s.child;
                    if (s.subtreeFlags & 2064 && v !== null)
                        v.return = s,
                        L = v;
                    else
                        e: for (s = h; L !== null; ) {
                            if (l = L,
                            l.flags & 2048)
                                try {
                                    switch (l.tag) {
                                    case 0:
                                    case 11:
                                    case 15:
                                        Vs(9, l)
                                    }
                                } catch (C) {
                                    fe(l, l.return, C)
                                }
                            if (l === s) {
                                L = null;
                                break e
                            }
                            var b = l.sibling;
                            if (b !== null) {
                                b.return = l.return,
                                L = b;
                                break e
                            }
                            L = l.return
                        }
                }
                if (X = o,
                zn(),
                Mt && typeof Mt.onPostCommitFiberRoot == "function")
                    try {
                        Mt.onPostCommitFiberRoot(Is, e)
                    } catch {}
                r = !0
            }
            return r
        } finally {
            ee = n,
            lt.transition = t
        }
    }
    return !1
}
function Fd(e, t, n) {
    t = Xr(n, t),
    t = xh(e, t, 1),
    e = Tn(e, t, 1),
    t = Le(),
    e !== null && (li(e, 1, t),
    We(e, t))
}
function fe(e, t, n) {
    if (e.tag === 3)
        Fd(e, e, n);
    else
        for (; t !== null; ) {
            if (t.tag === 3) {
                Fd(t, e, n);
                break
            } else if (t.tag === 1) {
                var r = t.stateNode;
                if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (jn === null || !jn.has(r))) {
                    e = Xr(n, e),
                    e = wh(t, e, 1),
                    t = Tn(t, e, 1),
                    e = Le(),
                    t !== null && (li(t, 1, e),
                    We(t, e));
                    break
                }
            }
            t = t.return
        }
}
function N0(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t),
    t = Le(),
    e.pingedLanes |= e.suspendedLanes & n,
    be === e && (Ee & n) === n && (xe === 4 || xe === 3 && (Ee & 130023424) === Ee && 500 > pe() - Ku ? er(e, 0) : Qu |= n),
    We(e, t)
}
function $h(e, t) {
    t === 0 && (e.mode & 1 ? (t = Ci,
    Ci <<= 1,
    !(Ci & 130023424) && (Ci = 4194304)) : t = 1);
    var n = Le();
    e = qt(e, t),
    e !== null && (li(e, t, n),
    We(e, n))
}
function P0(e) {
    var t = e.memoizedState
      , n = 0;
    t !== null && (n = t.retryLane),
    $h(e, n)
}
function T0(e, t) {
    var n = 0;
    switch (e.tag) {
    case 13:
        var r = e.stateNode
          , o = e.memoizedState;
        o !== null && (n = o.retryLane);
        break;
    case 19:
        r = e.stateNode;
        break;
    default:
        throw Error(A(314))
    }
    r !== null && r.delete(t),
    $h(e, n)
}
var Bh;
Bh = function(e, t, n) {
    if (e !== null)
        if (e.memoizedProps !== t.pendingProps || Ue.current)
            Be = !0;
        else {
            if (!(e.lanes & n) && !(t.flags & 128))
                return Be = !1,
                m0(e, t, n);
            Be = !!(e.flags & 131072)
        }
    else
        Be = !1,
        le && t.flags & 1048576 && Hp(t, ps, t.index);
    switch (t.lanes = 0,
    t.tag) {
    case 2:
        var r = t.type;
        Yi(e, t),
        e = t.pendingProps;
        var o = Kr(t, _e.current);
        Or(t, n),
        o = $u(null, t, r, e, o, n);
        var i = Bu();
        return t.flags |= 1,
        typeof o == "object" && o !== null && typeof o.render == "function" && o.$$typeof === void 0 ? (t.tag = 1,
        t.memoizedState = null,
        t.updateQueue = null,
        Ve(r) ? (i = !0,
        ds(t)) : i = !1,
        t.memoizedState = o.state !== null && o.state !== void 0 ? o.state : null,
        Iu(t),
        o.updater = Us,
        t.stateNode = o,
        o._reactInternals = t,
        ja(t, r, e, n),
        t = _a(null, t, r, !0, i, n)) : (t.tag = 0,
        le && i && Tu(t),
        Me(null, t, o, n),
        t = t.child),
        t;
    case 16:
        r = t.elementType;
        e: {
            switch (Yi(e, t),
            e = t.pendingProps,
            o = r._init,
            r = o(r._payload),
            t.type = r,
            o = t.tag = R0(r),
            e = mt(r, e),
            o) {
            case 0:
                t = Aa(null, t, r, e, n);
                break e;
            case 1:
                t = Td(null, t, r, e, n);
                break e;
            case 11:
                t = Nd(null, t, r, e, n);
                break e;
            case 14:
                t = Pd(null, t, r, mt(r.type, e), n);
                break e
            }
            throw Error(A(306, r, ""))
        }
        return t;
    case 0:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : mt(r, o),
        Aa(e, t, r, o, n);
    case 1:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : mt(r, o),
        Td(e, t, r, o, n);
    case 3:
        e: {
            if (Eh(t),
            e === null)
                throw Error(A(387));
            r = t.pendingProps,
            i = t.memoizedState,
            o = i.element,
            Xp(e, t),
            gs(t, r, null, n);
            var s = t.memoizedState;
            if (r = s.element,
            i.isDehydrated)
                if (i = {
                    element: r,
                    isDehydrated: !1,
                    cache: s.cache,
                    pendingSuspenseBoundaries: s.pendingSuspenseBoundaries,
                    transitions: s.transitions
                },
                t.updateQueue.baseState = i,
                t.memoizedState = i,
                t.flags & 256) {
                    o = Xr(Error(A(423)), t),
                    t = jd(e, t, r, n, o);
                    break e
                } else if (r !== o) {
                    o = Xr(Error(A(424)), t),
                    t = jd(e, t, r, n, o);
                    break e
                } else
                    for (Ye = Pn(t.stateNode.containerInfo.firstChild),
                    Ge = t,
                    le = !0,
                    wt = null,
                    n = Gp(t, null, r, n),
                    t.child = n; n; )
                        n.flags = n.flags & -3 | 4096,
                        n = n.sibling;
            else {
                if (Yr(),
                r === o) {
                    t = Xt(e, t, n);
                    break e
                }
                Me(e, t, r, n)
            }
            t = t.child
        }
        return t;
    case 5:
        return Zp(t),
        e === null && Na(t),
        r = t.type,
        o = t.pendingProps,
        i = e !== null ? e.memoizedProps : null,
        s = o.children,
        Sa(r, o) ? s = null : i !== null && Sa(r, i) && (t.flags |= 32),
        Ch(e, t),
        Me(e, t, s, n),
        t.child;
    case 6:
        return e === null && Na(t),
        null;
    case 13:
        return kh(e, t, n);
    case 4:
        return Lu(t, t.stateNode.containerInfo),
        r = t.pendingProps,
        e === null ? t.child = Gr(t, null, r, n) : Me(e, t, r, n),
        t.child;
    case 11:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : mt(r, o),
        Nd(e, t, r, o, n);
    case 7:
        return Me(e, t, t.pendingProps, n),
        t.child;
    case 8:
        return Me(e, t, t.pendingProps.children, n),
        t.child;
    case 12:
        return Me(e, t, t.pendingProps.children, n),
        t.child;
    case 10:
        e: {
            if (r = t.type._context,
            o = t.pendingProps,
            i = t.memoizedProps,
            s = o.value,
            ne(hs, r._currentValue),
            r._currentValue = s,
            i !== null)
                if (Ct(i.value, s)) {
                    if (i.children === o.children && !Ue.current) {
                        t = Xt(e, t, n);
                        break e
                    }
                } else
                    for (i = t.child,
                    i !== null && (i.return = t); i !== null; ) {
                        var l = i.dependencies;
                        if (l !== null) {
                            s = i.child;
                            for (var a = l.firstContext; a !== null; ) {
                                if (a.context === r) {
                                    if (i.tag === 1) {
                                        a = Kt(-1, n & -n),
                                        a.tag = 2;
                                        var u = i.updateQueue;
                                        if (u !== null) {
                                            u = u.shared;
                                            var d = u.pending;
                                            d === null ? a.next = a : (a.next = d.next,
                                            d.next = a),
                                            u.pending = a
                                        }
                                    }
                                    i.lanes |= n,
                                    a = i.alternate,
                                    a !== null && (a.lanes |= n),
                                    Pa(i.return, n, t),
                                    l.lanes |= n;
                                    break
                                }
                                a = a.next
                            }
                        } else if (i.tag === 10)
                            s = i.type === t.type ? null : i.child;
                        else if (i.tag === 18) {
                            if (s = i.return,
                            s === null)
                                throw Error(A(341));
                            s.lanes |= n,
                            l = s.alternate,
                            l !== null && (l.lanes |= n),
                            Pa(s, n, t),
                            s = i.sibling
                        } else
                            s = i.child;
                        if (s !== null)
                            s.return = i;
                        else
                            for (s = i; s !== null; ) {
                                if (s === t) {
                                    s = null;
                                    break
                                }
                                if (i = s.sibling,
                                i !== null) {
                                    i.return = s.return,
                                    s = i;
                                    break
                                }
                                s = s.return
                            }
                        i = s
                    }
            Me(e, t, o.children, n),
            t = t.child
        }
        return t;
    case 9:
        return o = t.type,
        r = t.pendingProps.children,
        Or(t, n),
        o = at(o),
        r = r(o),
        t.flags |= 1,
        Me(e, t, r, n),
        t.child;
    case 14:
        return r = t.type,
        o = mt(r, t.pendingProps),
        o = mt(r.type, o),
        Pd(e, t, r, o, n);
    case 15:
        return Sh(e, t, t.type, t.pendingProps, n);
    case 17:
        return r = t.type,
        o = t.pendingProps,
        o = t.elementType === r ? o : mt(r, o),
        Yi(e, t),
        t.tag = 1,
        Ve(r) ? (e = !0,
        ds(t)) : e = !1,
        Or(t, n),
        yh(t, r, o),
        ja(t, r, o, n),
        _a(null, t, r, !0, e, n);
    case 19:
        return Nh(e, t, n);
    case 22:
        return bh(e, t, n)
    }
    throw Error(A(156, t.tag))
}
;
function Uh(e, t) {
    return mp(e, t)
}
function j0(e, t, n, r) {
    this.tag = e,
    this.key = n,
    this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null,
    this.index = 0,
    this.ref = null,
    this.pendingProps = t,
    this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null,
    this.mode = r,
    this.subtreeFlags = this.flags = 0,
    this.deletions = null,
    this.childLanes = this.lanes = 0,
    this.alternate = null
}
function st(e, t, n, r) {
    return new j0(e,t,n,r)
}
function Xu(e) {
    return e = e.prototype,
    !(!e || !e.isReactComponent)
}
function R0(e) {
    if (typeof e == "function")
        return Xu(e) ? 1 : 0;
    if (e != null) {
        if (e = e.$$typeof,
        e === gu)
            return 11;
        if (e === vu)
            return 14
    }
    return 2
}
function An(e, t) {
    var n = e.alternate;
    return n === null ? (n = st(e.tag, t, e.key, e.mode),
    n.elementType = e.elementType,
    n.type = e.type,
    n.stateNode = e.stateNode,
    n.alternate = e,
    e.alternate = n) : (n.pendingProps = t,
    n.type = e.type,
    n.flags = 0,
    n.subtreeFlags = 0,
    n.deletions = null),
    n.flags = e.flags & 14680064,
    n.childLanes = e.childLanes,
    n.lanes = e.lanes,
    n.child = e.child,
    n.memoizedProps = e.memoizedProps,
    n.memoizedState = e.memoizedState,
    n.updateQueue = e.updateQueue,
    t = e.dependencies,
    n.dependencies = t === null ? null : {
        lanes: t.lanes,
        firstContext: t.firstContext
    },
    n.sibling = e.sibling,
    n.index = e.index,
    n.ref = e.ref,
    n
}
function Xi(e, t, n, r, o, i) {
    var s = 2;
    if (r = e,
    typeof e == "function")
        Xu(e) && (s = 1);
    else if (typeof e == "string")
        s = 5;
    else
        e: switch (e) {
        case yr:
            return tr(n.children, o, i, t);
        case mu:
            s = 8,
            o |= 8;
            break;
        case Jl:
            return e = st(12, n, t, o | 2),
            e.elementType = Jl,
            e.lanes = i,
            e;
        case ea:
            return e = st(13, n, t, o),
            e.elementType = ea,
            e.lanes = i,
            e;
        case ta:
            return e = st(19, n, t, o),
            e.elementType = ta,
            e.lanes = i,
            e;
        case Zf:
            return Hs(n, o, i, t);
        default:
            if (typeof e == "object" && e !== null)
                switch (e.$$typeof) {
                case qf:
                    s = 10;
                    break e;
                case Xf:
                    s = 9;
                    break e;
                case gu:
                    s = 11;
                    break e;
                case vu:
                    s = 14;
                    break e;
                case fn:
                    s = 16,
                    r = null;
                    break e
                }
            throw Error(A(130, e == null ? e : typeof e, ""))
        }
    return t = st(s, n, t, o),
    t.elementType = e,
    t.type = r,
    t.lanes = i,
    t
}
function tr(e, t, n, r) {
    return e = st(7, e, r, t),
    e.lanes = n,
    e
}
function Hs(e, t, n, r) {
    return e = st(22, e, r, t),
    e.elementType = Zf,
    e.lanes = n,
    e.stateNode = {
        isHidden: !1
    },
    e
}
function Ul(e, t, n) {
    return e = st(6, e, null, t),
    e.lanes = n,
    e
}
function Vl(e, t, n) {
    return t = st(4, e.children !== null ? e.children : [], e.key, t),
    t.lanes = n,
    t.stateNode = {
        containerInfo: e.containerInfo,
        pendingChildren: null,
        implementation: e.implementation
    },
    t
}
function A0(e, t, n, r, o) {
    this.tag = t,
    this.containerInfo = e,
    this.finishedWork = this.pingCache = this.current = this.pendingChildren = null,
    this.timeoutHandle = -1,
    this.callbackNode = this.pendingContext = this.context = null,
    this.callbackPriority = 0,
    this.eventTimes = Cl(0),
    this.expirationTimes = Cl(-1),
    this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0,
    this.entanglements = Cl(0),
    this.identifierPrefix = r,
    this.onRecoverableError = o,
    this.mutableSourceEagerHydrationData = null
}
function Zu(e, t, n, r, o, i, s, l, a) {
    return e = new A0(e,t,n,l,a),
    t === 1 ? (t = 1,
    i === !0 && (t |= 8)) : t = 0,
    i = st(3, null, null, t),
    e.current = i,
    i.stateNode = e,
    i.memoizedState = {
        element: r,
        isDehydrated: n,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null
    },
    Iu(i),
    e
}
function _0(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
        $$typeof: vr,
        key: r == null ? null : "" + r,
        children: e,
        containerInfo: t,
        implementation: n
    }
}
function Vh(e) {
    if (!e)
        return On;
    e = e._reactInternals;
    e: {
        if (ur(e) !== e || e.tag !== 1)
            throw Error(A(170));
        var t = e;
        do {
            switch (t.tag) {
            case 3:
                t = t.stateNode.context;
                break e;
            case 1:
                if (Ve(t.type)) {
                    t = t.stateNode.__reactInternalMemoizedMergedChildContext;
                    break e
                }
            }
            t = t.return
        } while (t !== null);
        throw Error(A(171))
    }
    if (e.tag === 1) {
        var n = e.type;
        if (Ve(n))
            return Vp(e, n, t)
    }
    return t
}
function Wh(e, t, n, r, o, i, s, l, a) {
    return e = Zu(n, r, !0, e, o, i, s, l, a),
    e.context = Vh(null),
    n = e.current,
    r = Le(),
    o = Rn(n),
    i = Kt(r, o),
    i.callback = t ?? null,
    Tn(n, i, o),
    e.current.lanes = o,
    li(e, o, r),
    We(e, r),
    e
}
function Qs(e, t, n, r) {
    var o = t.current
      , i = Le()
      , s = Rn(o);
    return n = Vh(n),
    t.context === null ? t.context = n : t.pendingContext = n,
    t = Kt(i, s),
    t.payload = {
        element: e
    },
    r = r === void 0 ? null : r,
    r !== null && (t.callback = r),
    e = Tn(o, t, s),
    e !== null && (bt(e, o, s, i),
    Hi(e, o, s)),
    s
}
function Es(e) {
    if (e = e.current,
    !e.child)
        return null;
    switch (e.child.tag) {
    case 5:
        return e.child.stateNode;
    default:
        return e.child.stateNode
    }
}
function zd(e, t) {
    if (e = e.memoizedState,
    e !== null && e.dehydrated !== null) {
        var n = e.retryLane;
        e.retryLane = n !== 0 && n < t ? n : t
    }
}
function Ju(e, t) {
    zd(e, t),
    (e = e.alternate) && zd(e, t)
}
function O0() {
    return null
}
var Hh = typeof reportError == "function" ? reportError : function(e) {
    console.error(e)
}
;
function ec(e) {
    this._internalRoot = e
}
Ks.prototype.render = ec.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null)
        throw Error(A(409));
    Qs(e, t, null, null)
}
;
Ks.prototype.unmount = ec.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
        this._internalRoot = null;
        var t = e.containerInfo;
        sr(function() {
            Qs(null, e, null, null)
        }),
        t[Gt] = null
    }
}
;
function Ks(e) {
    this._internalRoot = e
}
Ks.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
        var t = bp();
        e = {
            blockedOn: null,
            target: e,
            priority: t
        };
        for (var n = 0; n < hn.length && t !== 0 && t < hn[n].priority; n++)
            ;
        hn.splice(n, 0, e),
        n === 0 && Ep(e)
    }
}
;
function tc(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11)
}
function Ys(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
}
function $d() {}
function M0(e, t, n, r, o) {
    if (o) {
        if (typeof r == "function") {
            var i = r;
            r = function() {
                var u = Es(s);
                i.call(u)
            }
        }
        var s = Wh(t, r, e, 0, null, !1, !1, "", $d);
        return e._reactRootContainer = s,
        e[Gt] = s.current,
        Ho(e.nodeType === 8 ? e.parentNode : e),
        sr(),
        s
    }
    for (; o = e.lastChild; )
        e.removeChild(o);
    if (typeof r == "function") {
        var l = r;
        r = function() {
            var u = Es(a);
            l.call(u)
        }
    }
    var a = Zu(e, 0, !1, null, null, !1, !1, "", $d);
    return e._reactRootContainer = a,
    e[Gt] = a.current,
    Ho(e.nodeType === 8 ? e.parentNode : e),
    sr(function() {
        Qs(t, a, n, r)
    }),
    a
}
function Gs(e, t, n, r, o) {
    var i = n._reactRootContainer;
    if (i) {
        var s = i;
        if (typeof o == "function") {
            var l = o;
            o = function() {
                var a = Es(s);
                l.call(a)
            }
        }
        Qs(t, s, e, o)
    } else
        s = M0(n, t, e, o, r);
    return Es(s)
}
wp = function(e) {
    switch (e.tag) {
    case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
            var n = ko(t.pendingLanes);
            n !== 0 && (wu(t, n | 1),
            We(t, pe()),
            !(X & 6) && (Zr = pe() + 500,
            zn()))
        }
        break;
    case 13:
        sr(function() {
            var r = qt(e, 1);
            if (r !== null) {
                var o = Le();
                bt(r, e, 1, o)
            }
        }),
        Ju(e, 1)
    }
}
;
Su = function(e) {
    if (e.tag === 13) {
        var t = qt(e, 134217728);
        if (t !== null) {
            var n = Le();
            bt(t, e, 134217728, n)
        }
        Ju(e, 134217728)
    }
}
;
Sp = function(e) {
    if (e.tag === 13) {
        var t = Rn(e)
          , n = qt(e, t);
        if (n !== null) {
            var r = Le();
            bt(n, e, t, r)
        }
        Ju(e, t)
    }
}
;
bp = function() {
    return ee
}
;
Cp = function(e, t) {
    var n = ee;
    try {
        return ee = e,
        t()
    } finally {
        ee = n
    }
}
;
da = function(e, t, n) {
    switch (t) {
    case "input":
        if (oa(e, n),
        t = n.name,
        n.type === "radio" && t != null) {
            for (n = e; n.parentNode; )
                n = n.parentNode;
            for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'),
            t = 0; t < n.length; t++) {
                var r = n[t];
                if (r !== e && r.form === e.form) {
                    var o = zs(r);
                    if (!o)
                        throw Error(A(90));
                    ep(r),
                    oa(r, o)
                }
            }
        }
        break;
    case "textarea":
        np(e, n);
        break;
    case "select":
        t = n.value,
        t != null && jr(e, !!n.multiple, t, !1)
    }
}
;
up = Yu;
cp = sr;
var I0 = {
    usingClientEntryPoint: !1,
    Events: [ui, br, zs, lp, ap, Yu]
}
  , wo = {
    findFiberByHostInstance: Hn,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
}
  , L0 = {
    bundleType: wo.bundleType,
    version: wo.version,
    rendererPackageName: wo.rendererPackageName,
    rendererConfig: wo.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: en.ReactCurrentDispatcher,
    findHostInstanceByFiber: function(e) {
        return e = pp(e),
        e === null ? null : e.stateNode
    },
    findFiberByHostInstance: wo.findFiberByHostInstance || O0,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
};
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Mi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Mi.isDisabled && Mi.supportsFiber)
        try {
            Is = Mi.inject(L0),
            Mt = Mi
        } catch {}
}
Je.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = I0;
Je.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!tc(t))
        throw Error(A(200));
    return _0(e, t, null, n)
}
;
Je.createRoot = function(e, t) {
    if (!tc(e))
        throw Error(A(299));
    var n = !1
      , r = ""
      , o = Hh;
    return t != null && (t.unstable_strictMode === !0 && (n = !0),
    t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
    t.onRecoverableError !== void 0 && (o = t.onRecoverableError)),
    t = Zu(e, 1, !1, null, null, n, !1, r, o),
    e[Gt] = t.current,
    Ho(e.nodeType === 8 ? e.parentNode : e),
    new ec(t)
}
;
Je.findDOMNode = function(e) {
    if (e == null)
        return null;
    if (e.nodeType === 1)
        return e;
    var t = e._reactInternals;
    if (t === void 0)
        throw typeof e.render == "function" ? Error(A(188)) : (e = Object.keys(e).join(","),
        Error(A(268, e)));
    return e = pp(t),
    e = e === null ? null : e.stateNode,
    e
}
;
Je.flushSync = function(e) {
    return sr(e)
}
;
Je.hydrate = function(e, t, n) {
    if (!Ys(t))
        throw Error(A(200));
    return Gs(null, e, t, !0, n)
}
;
Je.hydrateRoot = function(e, t, n) {
    if (!tc(e))
        throw Error(A(405));
    var r = n != null && n.hydratedSources || null
      , o = !1
      , i = ""
      , s = Hh;
    if (n != null && (n.unstable_strictMode === !0 && (o = !0),
    n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
    n.onRecoverableError !== void 0 && (s = n.onRecoverableError)),
    t = Wh(t, null, e, 1, n ?? null, o, !1, i, s),
    e[Gt] = t.current,
    Ho(e),
    r)
        for (e = 0; e < r.length; e++)
            n = r[e],
            o = n._getVersion,
            o = o(n._source),
            t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, o] : t.mutableSourceEagerHydrationData.push(n, o);
    return new Ks(t)
}
;
Je.render = function(e, t, n) {
    if (!Ys(t))
        throw Error(A(200));
    return Gs(null, e, t, !1, n)
}
;
Je.unmountComponentAtNode = function(e) {
    if (!Ys(e))
        throw Error(A(40));
    return e._reactRootContainer ? (sr(function() {
        Gs(null, null, e, !1, function() {
            e._reactRootContainer = null,
            e[Gt] = null
        })
    }),
    !0) : !1
}
;
Je.unstable_batchedUpdates = Yu;
Je.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!Ys(n))
        throw Error(A(200));
    if (e == null || e._reactInternals === void 0)
        throw Error(A(38));
    return Gs(e, t, n, !1, r)
}
;
Je.version = "18.3.1-next-f1338f8080-20240426";
function Qh() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Qh)
        } catch (e) {
            console.error(e)
        }
}
Qh(),
Qf.exports = Je;
var di = Qf.exports;
const Kh = Mf(di);
var Yh, Bd = di;
Yh = Bd.createRoot,
Bd.hydrateRoot;
const D0 = 1
  , F0 = 1e6;
let Wl = 0;
function z0() {
    return Wl = (Wl + 1) % Number.MAX_SAFE_INTEGER,
    Wl.toString()
}
const Hl = new Map
  , Ud = e => {
    if (Hl.has(e))
        return;
    const t = setTimeout( () => {
        Hl.delete(e),
        Lo({
            type: "REMOVE_TOAST",
            toastId: e
        })
    }
    , F0);
    Hl.set(e, t)
}
  , $0 = (e, t) => {
    switch (t.type) {
    case "ADD_TOAST":
        return {
            ...e,
            toasts: [t.toast, ...e.toasts].slice(0, D0)
        };
    case "UPDATE_TOAST":
        return {
            ...e,
            toasts: e.toasts.map(n => n.id === t.toast.id ? {
                ...n,
                ...t.toast
            } : n)
        };
    case "DISMISS_TOAST":
        {
            const {toastId: n} = t;
            return n ? Ud(n) : e.toasts.forEach(r => {
                Ud(r.id)
            }
            ),
            {
                ...e,
                toasts: e.toasts.map(r => r.id === n || n === void 0 ? {
                    ...r,
                    open: !1
                } : r)
            }
        }
    case "REMOVE_TOAST":
        return t.toastId === void 0 ? {
            ...e,
            toasts: []
        } : {
            ...e,
            toasts: e.toasts.filter(n => n.id !== t.toastId)
        }
    }
}
  , Zi = [];
let Ji = {
    toasts: []
};
function Lo(e) {
    Ji = $0(Ji, e),
    Zi.forEach(t => {
        t(Ji)
    }
    )
}
function B0({...e}) {
    const t = z0()
      , n = o => Lo({
        type: "UPDATE_TOAST",
        toast: {
            ...o,
            id: t
        }
    })
      , r = () => Lo({
        type: "DISMISS_TOAST",
        toastId: t
    });
    return Lo({
        type: "ADD_TOAST",
        toast: {
            ...e,
            id: t,
            open: !0,
            onOpenChange: o => {
                o || r()
            }
        }
    }),
    {
        id: t,
        dismiss: r,
        update: n
    }
}
function U0() {
    const [e,t] = w.useState(Ji);
    return w.useEffect( () => (Zi.push(t),
    () => {
        const n = Zi.indexOf(t);
        n > -1 && Zi.splice(n, 1)
    }
    ), [e]),
    {
        ...e,
        toast: B0,
        dismiss: n => Lo({
            type: "DISMISS_TOAST",
            toastId: n
        })
    }
}
function he(e, t, {checkForDefaultPrevented: n=!0}={}) {
    return function(o) {
        if (e == null || e(o),
        n === !1 || !o.defaultPrevented)
            return t == null ? void 0 : t(o)
    }
}
function Vd(e, t) {
    if (typeof e == "function")
        return e(t);
    e != null && (e.current = t)
}
function Gh(...e) {
    return t => {
        let n = !1;
        const r = e.map(o => {
            const i = Vd(o, t);
            return !n && typeof i == "function" && (n = !0),
            i
        }
        );
        if (n)
            return () => {
                for (let o = 0; o < r.length; o++) {
                    const i = r[o];
                    typeof i == "function" ? i() : Vd(e[o], null)
                }
            }
    }
}
function Ze(...e) {
    return w.useCallback(Gh(...e), e)
}
function io(e, t=[]) {
    let n = [];
    function r(i, s) {
        const l = w.createContext(s)
          , a = n.length;
        n = [...n, s];
        const u = p => {
            var g;
            const {scope: m, children: f, ...S} = p
              , y = ((g = m == null ? void 0 : m[e]) == null ? void 0 : g[a]) || l
              , x = w.useMemo( () => S, Object.values(S));
            return c.jsx(y.Provider, {
                value: x,
                children: f
            })
        }
        ;
        u.displayName = i + "Provider";
        function d(p, m) {
            var y;
            const f = ((y = m == null ? void 0 : m[e]) == null ? void 0 : y[a]) || l
              , S = w.useContext(f);
            if (S)
                return S;
            if (s !== void 0)
                return s;
            throw new Error(`\`${p}\` must be used within \`${i}\``)
        }
        return [u, d]
    }
    const o = () => {
        const i = n.map(s => w.createContext(s));
        return function(l) {
            const a = (l == null ? void 0 : l[e]) || i;
            return w.useMemo( () => ({
                [`__scope${e}`]: {
                    ...l,
                    [e]: a
                }
            }), [l, a])
        }
    }
    ;
    return o.scopeName = e,
    [r, V0(o, ...t)]
}
function V0(...e) {
    const t = e[0];
    if (e.length === 1)
        return t;
    const n = () => {
        const r = e.map(o => ({
            useScope: o(),
            scopeName: o.scopeName
        }));
        return function(i) {
            const s = r.reduce( (l, {useScope: a, scopeName: u}) => {
                const p = a(i)[`__scope${u}`];
                return {
                    ...l,
                    ...p
                }
            }
            , {});
            return w.useMemo( () => ({
                [`__scope${t.scopeName}`]: s
            }), [s])
        }
    }
    ;
    return n.scopeName = t.scopeName,
    n
}
function ks(e) {
    const t = H0(e)
      , n = w.forwardRef( (r, o) => {
        const {children: i, ...s} = r
          , l = w.Children.toArray(i)
          , a = l.find(K0);
        if (a) {
            const u = a.props.children
              , d = l.map(p => p === a ? w.Children.count(u) > 1 ? w.Children.only(null) : w.isValidElement(u) ? u.props.children : null : p);
            return c.jsx(t, {
                ...s,
                ref: o,
                children: w.isValidElement(u) ? w.cloneElement(u, void 0, d) : null
            })
        }
        return c.jsx(t, {
            ...s,
            ref: o,
            children: i
        })
    }
    );
    return n.displayName = `${e}.Slot`,
    n
}
var W0 = ks("Slot");
function H0(e) {
    const t = w.forwardRef( (n, r) => {
        const {children: o, ...i} = n;
        if (w.isValidElement(o)) {
            const s = G0(o)
              , l = Y0(i, o.props);
            return o.type !== w.Fragment && (l.ref = r ? Gh(r, s) : s),
            w.cloneElement(o, l)
        }
        return w.Children.count(o) > 1 ? w.Children.only(null) : null
    }
    );
    return t.displayName = `${e}.SlotClone`,
    t
}
var qh = Symbol("radix.slottable");
function Q0(e) {
    const t = ({children: n}) => c.jsx(c.Fragment, {
        children: n
    });
    return t.displayName = `${e}.Slottable`,
    t.__radixId = qh,
    t
}
function K0(e) {
    return w.isValidElement(e) && typeof e.type == "function" && "__radixId"in e.type && e.type.__radixId === qh
}
function Y0(e, t) {
    const n = {
        ...t
    };
    for (const r in t) {
        const o = e[r]
          , i = t[r];
        /^on[A-Z]/.test(r) ? o && i ? n[r] = (...l) => {
            const a = i(...l);
            return o(...l),
            a
        }
        : o && (n[r] = o) : r === "style" ? n[r] = {
            ...o,
            ...i
        } : r === "className" && (n[r] = [o, i].filter(Boolean).join(" "))
    }
    return {
        ...e,
        ...n
    }
}
function G0(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
function Xh(e) {
    const t = e + "CollectionProvider"
      , [n,r] = io(t)
      , [o,i] = n(t, {
        collectionRef: {
            current: null
        },
        itemMap: new Map
    })
      , s = y => {
        const {scope: x, children: g} = y
          , h = R.useRef(null)
          , v = R.useRef(new Map).current;
        return c.jsx(o, {
            scope: x,
            itemMap: v,
            collectionRef: h,
            children: g
        })
    }
    ;
    s.displayName = t;
    const l = e + "CollectionSlot"
      , a = ks(l)
      , u = R.forwardRef( (y, x) => {
        const {scope: g, children: h} = y
          , v = i(l, g)
          , b = Ze(x, v.collectionRef);
        return c.jsx(a, {
            ref: b,
            children: h
        })
    }
    );
    u.displayName = l;
    const d = e + "CollectionItemSlot"
      , p = "data-radix-collection-item"
      , m = ks(d)
      , f = R.forwardRef( (y, x) => {
        const {scope: g, children: h, ...v} = y
          , b = R.useRef(null)
          , C = Ze(x, b)
          , E = i(d, g);
        return R.useEffect( () => (E.itemMap.set(b, {
            ref: b,
            ...v
        }),
        () => void E.itemMap.delete(b))),
        c.jsx(m, {
            [p]: "",
            ref: C,
            children: h
        })
    }
    );
    f.displayName = d;
    function S(y) {
        const x = i(e + "CollectionConsumer", y);
        return R.useCallback( () => {
            const h = x.collectionRef.current;
            if (!h)
                return [];
            const v = Array.from(h.querySelectorAll(`[${p}]`));
            return Array.from(x.itemMap.values()).sort( (E, k) => v.indexOf(E.ref.current) - v.indexOf(k.ref.current))
        }
        , [x.collectionRef, x.itemMap])
    }
    return [{
        Provider: s,
        Slot: u,
        ItemSlot: f
    }, S, r]
}
var q0 = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"]
  , we = q0.reduce( (e, t) => {
    const n = ks(`Primitive.${t}`)
      , r = w.forwardRef( (o, i) => {
        const {asChild: s, ...l} = o
          , a = s ? n : t;
        return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0),
        c.jsx(a, {
            ...l,
            ref: i
        })
    }
    );
    return r.displayName = `Primitive.${t}`,
    {
        ...e,
        [t]: r
    }
}
, {});
function Zh(e, t) {
    e && di.flushSync( () => e.dispatchEvent(t))
}
function Mn(e) {
    const t = w.useRef(e);
    return w.useEffect( () => {
        t.current = e
    }
    ),
    w.useMemo( () => (...n) => {
        var r;
        return (r = t.current) == null ? void 0 : r.call(t, ...n)
    }
    , [])
}
function X0(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = Mn(e);
    w.useEffect( () => {
        const r = o => {
            o.key === "Escape" && n(o)
        }
        ;
        return t.addEventListener("keydown", r, {
            capture: !0
        }),
        () => t.removeEventListener("keydown", r, {
            capture: !0
        })
    }
    , [n, t])
}
var Z0 = "DismissableLayer", Wa = "dismissableLayer.update", J0 = "dismissableLayer.pointerDownOutside", ex = "dismissableLayer.focusOutside", Wd, Jh = w.createContext({
    layers: new Set,
    layersWithOutsidePointerEventsDisabled: new Set,
    branches: new Set
}), nc = w.forwardRef( (e, t) => {
    const {disableOutsidePointerEvents: n=!1, onEscapeKeyDown: r, onPointerDownOutside: o, onFocusOutside: i, onInteractOutside: s, onDismiss: l, ...a} = e
      , u = w.useContext(Jh)
      , [d,p] = w.useState(null)
      , m = (d == null ? void 0 : d.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document)
      , [,f] = w.useState({})
      , S = Ze(t, k => p(k))
      , y = Array.from(u.layers)
      , [x] = [...u.layersWithOutsidePointerEventsDisabled].slice(-1)
      , g = y.indexOf(x)
      , h = d ? y.indexOf(d) : -1
      , v = u.layersWithOutsidePointerEventsDisabled.size > 0
      , b = h >= g
      , C = nx(k => {
        const j = k.target
          , O = [...u.branches].some(_ => _.contains(j));
        !b || O || (o == null || o(k),
        s == null || s(k),
        k.defaultPrevented || l == null || l())
    }
    , m)
      , E = rx(k => {
        const j = k.target;
        [...u.branches].some(_ => _.contains(j)) || (i == null || i(k),
        s == null || s(k),
        k.defaultPrevented || l == null || l())
    }
    , m);
    return X0(k => {
        h === u.layers.size - 1 && (r == null || r(k),
        !k.defaultPrevented && l && (k.preventDefault(),
        l()))
    }
    , m),
    w.useEffect( () => {
        if (d)
            return n && (u.layersWithOutsidePointerEventsDisabled.size === 0 && (Wd = m.body.style.pointerEvents,
            m.body.style.pointerEvents = "none"),
            u.layersWithOutsidePointerEventsDisabled.add(d)),
            u.layers.add(d),
            Hd(),
            () => {
                n && u.layersWithOutsidePointerEventsDisabled.size === 1 && (m.body.style.pointerEvents = Wd)
            }
    }
    , [d, m, n, u]),
    w.useEffect( () => () => {
        d && (u.layers.delete(d),
        u.layersWithOutsidePointerEventsDisabled.delete(d),
        Hd())
    }
    , [d, u]),
    w.useEffect( () => {
        const k = () => f({});
        return document.addEventListener(Wa, k),
        () => document.removeEventListener(Wa, k)
    }
    , []),
    c.jsx(we.div, {
        ...a,
        ref: S,
        style: {
            pointerEvents: v ? b ? "auto" : "none" : void 0,
            ...e.style
        },
        onFocusCapture: he(e.onFocusCapture, E.onFocusCapture),
        onBlurCapture: he(e.onBlurCapture, E.onBlurCapture),
        onPointerDownCapture: he(e.onPointerDownCapture, C.onPointerDownCapture)
    })
}
);
nc.displayName = Z0;
var tx = "DismissableLayerBranch"
  , em = w.forwardRef( (e, t) => {
    const n = w.useContext(Jh)
      , r = w.useRef(null)
      , o = Ze(t, r);
    return w.useEffect( () => {
        const i = r.current;
        if (i)
            return n.branches.add(i),
            () => {
                n.branches.delete(i)
            }
    }
    , [n.branches]),
    c.jsx(we.div, {
        ...e,
        ref: o
    })
}
);
em.displayName = tx;
function nx(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = Mn(e)
      , r = w.useRef(!1)
      , o = w.useRef( () => {}
    );
    return w.useEffect( () => {
        const i = l => {
            if (l.target && !r.current) {
                let a = function() {
                    tm(J0, n, u, {
                        discrete: !0
                    })
                };
                const u = {
                    originalEvent: l
                };
                l.pointerType === "touch" ? (t.removeEventListener("click", o.current),
                o.current = a,
                t.addEventListener("click", o.current, {
                    once: !0
                })) : a()
            } else
                t.removeEventListener("click", o.current);
            r.current = !1
        }
          , s = window.setTimeout( () => {
            t.addEventListener("pointerdown", i)
        }
        , 0);
        return () => {
            window.clearTimeout(s),
            t.removeEventListener("pointerdown", i),
            t.removeEventListener("click", o.current)
        }
    }
    , [t, n]),
    {
        onPointerDownCapture: () => r.current = !0
    }
}
function rx(e, t=globalThis == null ? void 0 : globalThis.document) {
    const n = Mn(e)
      , r = w.useRef(!1);
    return w.useEffect( () => {
        const o = i => {
            i.target && !r.current && tm(ex, n, {
                originalEvent: i
            }, {
                discrete: !1
            })
        }
        ;
        return t.addEventListener("focusin", o),
        () => t.removeEventListener("focusin", o)
    }
    , [t, n]),
    {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}
function Hd() {
    const e = new CustomEvent(Wa);
    document.dispatchEvent(e)
}
function tm(e, t, n, {discrete: r}) {
    const o = n.originalEvent.target
      , i = new CustomEvent(e,{
        bubbles: !1,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? Zh(o, i) : o.dispatchEvent(i)
}
var ox = nc
  , ix = em
  , Dt = globalThis != null && globalThis.document ? w.useLayoutEffect : () => {}
  , sx = "Portal"
  , nm = w.forwardRef( (e, t) => {
    var l;
    const {container: n, ...r} = e
      , [o,i] = w.useState(!1);
    Dt( () => i(!0), []);
    const s = n || o && ((l = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : l.body);
    return s ? Kh.createPortal(c.jsx(we.div, {
        ...r,
        ref: t
    }), s) : null
}
);
nm.displayName = sx;
function lx(e, t) {
    return w.useReducer( (n, r) => t[n][r] ?? n, e)
}
var qs = e => {
    const {present: t, children: n} = e
      , r = ax(t)
      , o = typeof n == "function" ? n({
        present: r.isPresent
    }) : w.Children.only(n)
      , i = Ze(r.ref, ux(o));
    return typeof n == "function" || r.isPresent ? w.cloneElement(o, {
        ref: i
    }) : null
}
;
qs.displayName = "Presence";
function ax(e) {
    const [t,n] = w.useState()
      , r = w.useRef(null)
      , o = w.useRef(e)
      , i = w.useRef("none")
      , s = e ? "mounted" : "unmounted"
      , [l,a] = lx(s, {
        mounted: {
            UNMOUNT: "unmounted",
            ANIMATION_OUT: "unmountSuspended"
        },
        unmountSuspended: {
            MOUNT: "mounted",
            ANIMATION_END: "unmounted"
        },
        unmounted: {
            MOUNT: "mounted"
        }
    });
    return w.useEffect( () => {
        const u = Ii(r.current);
        i.current = l === "mounted" ? u : "none"
    }
    , [l]),
    Dt( () => {
        const u = r.current
          , d = o.current;
        if (d !== e) {
            const m = i.current
              , f = Ii(u);
            e ? a("MOUNT") : f === "none" || (u == null ? void 0 : u.display) === "none" ? a("UNMOUNT") : a(d && m !== f ? "ANIMATION_OUT" : "UNMOUNT"),
            o.current = e
        }
    }
    , [e, a]),
    Dt( () => {
        if (t) {
            let u;
            const d = t.ownerDocument.defaultView ?? window
              , p = f => {
                const y = Ii(r.current).includes(f.animationName);
                if (f.target === t && y && (a("ANIMATION_END"),
                !o.current)) {
                    const x = t.style.animationFillMode;
                    t.style.animationFillMode = "forwards",
                    u = d.setTimeout( () => {
                        t.style.animationFillMode === "forwards" && (t.style.animationFillMode = x)
                    }
                    )
                }
            }
              , m = f => {
                f.target === t && (i.current = Ii(r.current))
            }
            ;
            return t.addEventListener("animationstart", m),
            t.addEventListener("animationcancel", p),
            t.addEventListener("animationend", p),
            () => {
                d.clearTimeout(u),
                t.removeEventListener("animationstart", m),
                t.removeEventListener("animationcancel", p),
                t.removeEventListener("animationend", p)
            }
        } else
            a("ANIMATION_END")
    }
    , [t, a]),
    {
        isPresent: ["mounted", "unmountSuspended"].includes(l),
        ref: w.useCallback(u => {
            r.current = u ? getComputedStyle(u) : null,
            n(u)
        }
        , [])
    }
}
function Ii(e) {
    return (e == null ? void 0 : e.animationName) || "none"
}
function ux(e) {
    var r, o;
    let t = (r = Object.getOwnPropertyDescriptor(e.props, "ref")) == null ? void 0 : r.get
      , n = t && "isReactWarning"in t && t.isReactWarning;
    return n ? e.ref : (t = (o = Object.getOwnPropertyDescriptor(e, "ref")) == null ? void 0 : o.get,
    n = t && "isReactWarning"in t && t.isReactWarning,
    n ? e.props.ref : e.props.ref || e.ref)
}
var cx = du[" useInsertionEffect ".trim().toString()] || Dt;
function Xs({prop: e, defaultProp: t, onChange: n= () => {}
, caller: r}) {
    const [o,i,s] = dx({
        defaultProp: t,
        onChange: n
    })
      , l = e !== void 0
      , a = l ? e : o;
    {
        const d = w.useRef(e !== void 0);
        w.useEffect( () => {
            const p = d.current;
            p !== l && console.warn(`${r} is changing from ${p ? "controlled" : "uncontrolled"} to ${l ? "controlled" : "uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`),
            d.current = l
        }
        , [l, r])
    }
    const u = w.useCallback(d => {
        var p;
        if (l) {
            const m = fx(d) ? d(e) : d;
            m !== e && ((p = s.current) == null || p.call(s, m))
        } else
            i(d)
    }
    , [l, e, i, s]);
    return [a, u]
}
function dx({defaultProp: e, onChange: t}) {
    const [n,r] = w.useState(e)
      , o = w.useRef(n)
      , i = w.useRef(t);
    return cx( () => {
        i.current = t
    }
    , [t]),
    w.useEffect( () => {
        var s;
        o.current !== n && ((s = i.current) == null || s.call(i, n),
        o.current = n)
    }
    , [n, o]),
    [n, r, i]
}
function fx(e) {
    return typeof e == "function"
}
var px = Object.freeze({
    position: "absolute",
    border: 0,
    width: 1,
    height: 1,
    padding: 0,
    margin: -1,
    overflow: "hidden",
    clip: "rect(0, 0, 0, 0)",
    whiteSpace: "nowrap",
    wordWrap: "normal"
})
  , hx = "VisuallyHidden"
  , Zs = w.forwardRef( (e, t) => c.jsx(we.span, {
    ...e,
    ref: t,
    style: {
        ...px,
        ...e.style
    }
}));
Zs.displayName = hx;
var mx = Zs
  , rc = "ToastProvider"
  , [oc,gx,vx] = Xh("Toast")
  , [rm,dE] = io("Toast", [vx])
  , [yx,Js] = rm(rc)
  , om = e => {
    const {__scopeToast: t, label: n="Notification", duration: r=5e3, swipeDirection: o="right", swipeThreshold: i=50, children: s} = e
      , [l,a] = w.useState(null)
      , [u,d] = w.useState(0)
      , p = w.useRef(!1)
      , m = w.useRef(!1);
    return n.trim() || console.error(`Invalid prop \`label\` supplied to \`${rc}\`. Expected non-empty \`string\`.`),
    c.jsx(oc.Provider, {
        scope: t,
        children: c.jsx(yx, {
            scope: t,
            label: n,
            duration: r,
            swipeDirection: o,
            swipeThreshold: i,
            toastCount: u,
            viewport: l,
            onViewportChange: a,
            onToastAdd: w.useCallback( () => d(f => f + 1), []),
            onToastRemove: w.useCallback( () => d(f => f - 1), []),
            isFocusedToastEscapeKeyDownRef: p,
            isClosePausedRef: m,
            children: s
        })
    })
}
;
om.displayName = rc;
var im = "ToastViewport"
  , xx = ["F8"]
  , Ha = "toast.viewportPause"
  , Qa = "toast.viewportResume"
  , sm = w.forwardRef( (e, t) => {
    const {__scopeToast: n, hotkey: r=xx, label: o="Notifications ({hotkey})", ...i} = e
      , s = Js(im, n)
      , l = gx(n)
      , a = w.useRef(null)
      , u = w.useRef(null)
      , d = w.useRef(null)
      , p = w.useRef(null)
      , m = Ze(t, p, s.onViewportChange)
      , f = r.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , S = s.toastCount > 0;
    w.useEffect( () => {
        const x = g => {
            var v;
            r.length !== 0 && r.every(b => g[b] || g.code === b) && ((v = p.current) == null || v.focus())
        }
        ;
        return document.addEventListener("keydown", x),
        () => document.removeEventListener("keydown", x)
    }
    , [r]),
    w.useEffect( () => {
        const x = a.current
          , g = p.current;
        if (S && x && g) {
            const h = () => {
                if (!s.isClosePausedRef.current) {
                    const E = new CustomEvent(Ha);
                    g.dispatchEvent(E),
                    s.isClosePausedRef.current = !0
                }
            }
              , v = () => {
                if (s.isClosePausedRef.current) {
                    const E = new CustomEvent(Qa);
                    g.dispatchEvent(E),
                    s.isClosePausedRef.current = !1
                }
            }
              , b = E => {
                !x.contains(E.relatedTarget) && v()
            }
              , C = () => {
                x.contains(document.activeElement) || v()
            }
            ;
            return x.addEventListener("focusin", h),
            x.addEventListener("focusout", b),
            x.addEventListener("pointermove", h),
            x.addEventListener("pointerleave", C),
            window.addEventListener("blur", h),
            window.addEventListener("focus", v),
            () => {
                x.removeEventListener("focusin", h),
                x.removeEventListener("focusout", b),
                x.removeEventListener("pointermove", h),
                x.removeEventListener("pointerleave", C),
                window.removeEventListener("blur", h),
                window.removeEventListener("focus", v)
            }
        }
    }
    , [S, s.isClosePausedRef]);
    const y = w.useCallback( ({tabbingDirection: x}) => {
        const h = l().map(v => {
            const b = v.ref.current
              , C = [b, ..._x(b)];
            return x === "forwards" ? C : C.reverse()
        }
        );
        return (x === "forwards" ? h.reverse() : h).flat()
    }
    , [l]);
    return w.useEffect( () => {
        const x = p.current;
        if (x) {
            const g = h => {
                var C, E, k;
                const v = h.altKey || h.ctrlKey || h.metaKey;
                if (h.key === "Tab" && !v) {
                    const j = document.activeElement
                      , O = h.shiftKey;
                    if (h.target === x && O) {
                        (C = u.current) == null || C.focus();
                        return
                    }
                    const D = y({
                        tabbingDirection: O ? "backwards" : "forwards"
                    })
                      , Q = D.findIndex(M => M === j);
                    Ql(D.slice(Q + 1)) ? h.preventDefault() : O ? (E = u.current) == null || E.focus() : (k = d.current) == null || k.focus()
                }
            }
            ;
            return x.addEventListener("keydown", g),
            () => x.removeEventListener("keydown", g)
        }
    }
    , [l, y]),
    c.jsxs(ix, {
        ref: a,
        role: "region",
        "aria-label": o.replace("{hotkey}", f),
        tabIndex: -1,
        style: {
            pointerEvents: S ? void 0 : "none"
        },
        children: [S && c.jsx(Ka, {
            ref: u,
            onFocusFromOutsideViewport: () => {
                const x = y({
                    tabbingDirection: "forwards"
                });
                Ql(x)
            }
        }), c.jsx(oc.Slot, {
            scope: n,
            children: c.jsx(we.ol, {
                tabIndex: -1,
                ...i,
                ref: m
            })
        }), S && c.jsx(Ka, {
            ref: d,
            onFocusFromOutsideViewport: () => {
                const x = y({
                    tabbingDirection: "backwards"
                });
                Ql(x)
            }
        })]
    })
}
);
sm.displayName = im;
var lm = "ToastFocusProxy"
  , Ka = w.forwardRef( (e, t) => {
    const {__scopeToast: n, onFocusFromOutsideViewport: r, ...o} = e
      , i = Js(lm, n);
    return c.jsx(Zs, {
        "aria-hidden": !0,
        tabIndex: 0,
        ...o,
        ref: t,
        style: {
            position: "fixed"
        },
        onFocus: s => {
            var u;
            const l = s.relatedTarget;
            !((u = i.viewport) != null && u.contains(l)) && r()
        }
    })
}
);
Ka.displayName = lm;
var fi = "Toast"
  , wx = "toast.swipeStart"
  , Sx = "toast.swipeMove"
  , bx = "toast.swipeCancel"
  , Cx = "toast.swipeEnd"
  , am = w.forwardRef( (e, t) => {
    const {forceMount: n, open: r, defaultOpen: o, onOpenChange: i, ...s} = e
      , [l,a] = Xs({
        prop: r,
        defaultProp: o ?? !0,
        onChange: i,
        caller: fi
    });
    return c.jsx(qs, {
        present: n || l,
        children: c.jsx(Nx, {
            open: l,
            ...s,
            ref: t,
            onClose: () => a(!1),
            onPause: Mn(e.onPause),
            onResume: Mn(e.onResume),
            onSwipeStart: he(e.onSwipeStart, u => {
                u.currentTarget.setAttribute("data-swipe", "start")
            }
            ),
            onSwipeMove: he(e.onSwipeMove, u => {
                const {x: d, y: p} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "move"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${d}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${p}px`)
            }
            ),
            onSwipeCancel: he(e.onSwipeCancel, u => {
                u.currentTarget.setAttribute("data-swipe", "cancel"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
            }
            ),
            onSwipeEnd: he(e.onSwipeEnd, u => {
                const {x: d, y: p} = u.detail.delta;
                u.currentTarget.setAttribute("data-swipe", "end"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"),
                u.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${d}px`),
                u.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${p}px`),
                a(!1)
            }
            )
        })
    })
}
);
am.displayName = fi;
var [Ex,kx] = rm(fi, {
    onClose() {}
})
  , Nx = w.forwardRef( (e, t) => {
    const {__scopeToast: n, type: r="foreground", duration: o, open: i, onClose: s, onEscapeKeyDown: l, onPause: a, onResume: u, onSwipeStart: d, onSwipeMove: p, onSwipeCancel: m, onSwipeEnd: f, ...S} = e
      , y = Js(fi, n)
      , [x,g] = w.useState(null)
      , h = Ze(t, M => g(M))
      , v = w.useRef(null)
      , b = w.useRef(null)
      , C = o || y.duration
      , E = w.useRef(0)
      , k = w.useRef(C)
      , j = w.useRef(0)
      , {onToastAdd: O, onToastRemove: _} = y
      , z = Mn( () => {
        var G;
        (x == null ? void 0 : x.contains(document.activeElement)) && ((G = y.viewport) == null || G.focus()),
        s()
    }
    )
      , D = w.useCallback(M => {
        !M || M === 1 / 0 || (window.clearTimeout(j.current),
        E.current = new Date().getTime(),
        j.current = window.setTimeout(z, M))
    }
    , [z]);
    w.useEffect( () => {
        const M = y.viewport;
        if (M) {
            const G = () => {
                D(k.current),
                u == null || u()
            }
              , $ = () => {
                const V = new Date().getTime() - E.current;
                k.current = k.current - V,
                window.clearTimeout(j.current),
                a == null || a()
            }
            ;
            return M.addEventListener(Ha, $),
            M.addEventListener(Qa, G),
            () => {
                M.removeEventListener(Ha, $),
                M.removeEventListener(Qa, G)
            }
        }
    }
    , [y.viewport, C, a, u, D]),
    w.useEffect( () => {
        i && !y.isClosePausedRef.current && D(C)
    }
    , [i, C, y.isClosePausedRef, D]),
    w.useEffect( () => (O(),
    () => _()), [O, _]);
    const Q = w.useMemo( () => x ? mm(x) : null, [x]);
    return y.viewport ? c.jsxs(c.Fragment, {
        children: [Q && c.jsx(Px, {
            __scopeToast: n,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            "aria-atomic": !0,
            children: Q
        }), c.jsx(Ex, {
            scope: n,
            onClose: z,
            children: di.createPortal(c.jsx(oc.ItemSlot, {
                scope: n,
                children: c.jsx(ox, {
                    asChild: !0,
                    onEscapeKeyDown: he(l, () => {
                        y.isFocusedToastEscapeKeyDownRef.current || z(),
                        y.isFocusedToastEscapeKeyDownRef.current = !1
                    }
                    ),
                    children: c.jsx(we.li, {
                        role: "status",
                        "aria-live": "off",
                        "aria-atomic": !0,
                        tabIndex: 0,
                        "data-state": i ? "open" : "closed",
                        "data-swipe-direction": y.swipeDirection,
                        ...S,
                        ref: h,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: he(e.onKeyDown, M => {
                            M.key === "Escape" && (l == null || l(M.nativeEvent),
                            M.nativeEvent.defaultPrevented || (y.isFocusedToastEscapeKeyDownRef.current = !0,
                            z()))
                        }
                        ),
                        onPointerDown: he(e.onPointerDown, M => {
                            M.button === 0 && (v.current = {
                                x: M.clientX,
                                y: M.clientY
                            })
                        }
                        ),
                        onPointerMove: he(e.onPointerMove, M => {
                            if (!v.current)
                                return;
                            const G = M.clientX - v.current.x
                              , $ = M.clientY - v.current.y
                              , V = !!b.current
                              , P = ["left", "right"].includes(y.swipeDirection)
                              , T = ["left", "up"].includes(y.swipeDirection) ? Math.min : Math.max
                              , I = P ? T(0, G) : 0
                              , W = P ? 0 : T(0, $)
                              , F = M.pointerType === "touch" ? 10 : 2
                              , K = {
                                x: I,
                                y: W
                            }
                              , q = {
                                originalEvent: M,
                                delta: K
                            };
                            V ? (b.current = K,
                            Li(Sx, p, q, {
                                discrete: !1
                            })) : Qd(K, y.swipeDirection, F) ? (b.current = K,
                            Li(wx, d, q, {
                                discrete: !1
                            }),
                            M.target.setPointerCapture(M.pointerId)) : (Math.abs(G) > F || Math.abs($) > F) && (v.current = null)
                        }
                        ),
                        onPointerUp: he(e.onPointerUp, M => {
                            const G = b.current
                              , $ = M.target;
                            if ($.hasPointerCapture(M.pointerId) && $.releasePointerCapture(M.pointerId),
                            b.current = null,
                            v.current = null,
                            G) {
                                const V = M.currentTarget
                                  , P = {
                                    originalEvent: M,
                                    delta: G
                                };
                                Qd(G, y.swipeDirection, y.swipeThreshold) ? Li(Cx, f, P, {
                                    discrete: !0
                                }) : Li(bx, m, P, {
                                    discrete: !0
                                }),
                                V.addEventListener("click", T => T.preventDefault(), {
                                    once: !0
                                })
                            }
                        }
                        )
                    })
                })
            }), y.viewport)
        })]
    }) : null
}
)
  , Px = e => {
    const {__scopeToast: t, children: n, ...r} = e
      , o = Js(fi, t)
      , [i,s] = w.useState(!1)
      , [l,a] = w.useState(!1);
    return Rx( () => s(!0)),
    w.useEffect( () => {
        const u = window.setTimeout( () => a(!0), 1e3);
        return () => window.clearTimeout(u)
    }
    , []),
    l ? null : c.jsx(nm, {
        asChild: !0,
        children: c.jsx(Zs, {
            ...r,
            children: i && c.jsxs(c.Fragment, {
                children: [o.label, " ", n]
            })
        })
    })
}
  , Tx = "ToastTitle"
  , um = w.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return c.jsx(we.div, {
        ...r,
        ref: t
    })
}
);
um.displayName = Tx;
var jx = "ToastDescription"
  , cm = w.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e;
    return c.jsx(we.div, {
        ...r,
        ref: t
    })
}
);
cm.displayName = jx;
var dm = "ToastAction"
  , fm = w.forwardRef( (e, t) => {
    const {altText: n, ...r} = e;
    return n.trim() ? c.jsx(hm, {
        altText: n,
        asChild: !0,
        children: c.jsx(ic, {
            ...r,
            ref: t
        })
    }) : (console.error(`Invalid prop \`altText\` supplied to \`${dm}\`. Expected non-empty \`string\`.`),
    null)
}
);
fm.displayName = dm;
var pm = "ToastClose"
  , ic = w.forwardRef( (e, t) => {
    const {__scopeToast: n, ...r} = e
      , o = kx(pm, n);
    return c.jsx(hm, {
        asChild: !0,
        children: c.jsx(we.button, {
            type: "button",
            ...r,
            ref: t,
            onClick: he(e.onClick, o.onClose)
        })
    })
}
);
ic.displayName = pm;
var hm = w.forwardRef( (e, t) => {
    const {__scopeToast: n, altText: r, ...o} = e;
    return c.jsx(we.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...o,
        ref: t
    })
}
);
function mm(e) {
    const t = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && t.push(r.textContent),
        Ax(r)) {
            const o = r.ariaHidden || r.hidden || r.style.display === "none"
              , i = r.dataset.radixToastAnnounceExclude === "";
            if (!o)
                if (i) {
                    const s = r.dataset.radixToastAnnounceAlt;
                    s && t.push(s)
                } else
                    t.push(...mm(r))
        }
    }
    ),
    t
}
function Li(e, t, n, {discrete: r}) {
    const o = n.originalEvent.currentTarget
      , i = new CustomEvent(e,{
        bubbles: !0,
        cancelable: !0,
        detail: n
    });
    t && o.addEventListener(e, t, {
        once: !0
    }),
    r ? Zh(o, i) : o.dispatchEvent(i)
}
var Qd = (e, t, n=0) => {
    const r = Math.abs(e.x)
      , o = Math.abs(e.y)
      , i = r > o;
    return t === "left" || t === "right" ? i && r > n : !i && o > n
}
;
function Rx(e= () => {}
) {
    const t = Mn(e);
    Dt( () => {
        let n = 0
          , r = 0;
        return n = window.requestAnimationFrame( () => r = window.requestAnimationFrame(t)),
        () => {
            window.cancelAnimationFrame(n),
            window.cancelAnimationFrame(r)
        }
    }
    , [t])
}
function Ax(e) {
    return e.nodeType === e.ELEMENT_NODE
}
function _x(e) {
    const t = []
      , n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
        acceptNode: r => {
            const o = r.tagName === "INPUT" && r.type === "hidden";
            return r.disabled || r.hidden || o ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
        }
    });
    for (; n.nextNode(); )
        t.push(n.currentNode);
    return t
}
function Ql(e) {
    const t = document.activeElement;
    return e.some(n => n === t ? !0 : (n.focus(),
    document.activeElement !== t))
}
var Ox = om
  , gm = sm
  , vm = am
  , ym = um
  , xm = cm
  , wm = fm
  , Sm = ic;
function bm(e) {
    var t, n, r = "";
    if (typeof e == "string" || typeof e == "number")
        r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var o = e.length;
            for (t = 0; t < o; t++)
                e[t] && (n = bm(e[t])) && (r && (r += " "),
                r += n)
        } else
            for (n in e)
                e[n] && (r && (r += " "),
                r += n);
    return r
}
function Cm() {
    for (var e, t, n = 0, r = "", o = arguments.length; n < o; n++)
        (e = arguments[n]) && (t = bm(e)) && (r && (r += " "),
        r += t);
    return r
}
const Kd = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e
  , Yd = Cm
  , Em = (e, t) => n => {
    var r;
    if ((t == null ? void 0 : t.variants) == null)
        return Yd(e, n == null ? void 0 : n.class, n == null ? void 0 : n.className);
    const {variants: o, defaultVariants: i} = t
      , s = Object.keys(o).map(u => {
        const d = n == null ? void 0 : n[u]
          , p = i == null ? void 0 : i[u];
        if (d === null)
            return null;
        const m = Kd(d) || Kd(p);
        return o[u][m]
    }
    )
      , l = n && Object.entries(n).reduce( (u, d) => {
        let[p,m] = d;
        return m === void 0 || (u[p] = m),
        u
    }
    , {})
      , a = t == null || (r = t.compoundVariants) === null || r === void 0 ? void 0 : r.reduce( (u, d) => {
        let {class: p, className: m, ...f} = d;
        return Object.entries(f).every(S => {
            let[y,x] = S;
            return Array.isArray(x) ? x.includes({
                ...i,
                ...l
            }[y]) : {
                ...i,
                ...l
            }[y] === x
        }
        ) ? [...u, p, m] : u
    }
    , []);
    return Yd(e, s, a, n == null ? void 0 : n.class, n == null ? void 0 : n.className)
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Mx = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase()
  , km = (...e) => e.filter( (t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n).join(" ").trim();
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ix = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Lx = w.forwardRef( ({color: e="currentColor", size: t=24, strokeWidth: n=2, absoluteStrokeWidth: r, className: o="", children: i, iconNode: s, ...l}, a) => w.createElement("svg", {
    ref: a,
    ...Ix,
    width: t,
    height: t,
    stroke: e,
    strokeWidth: r ? Number(n) * 24 / Number(t) : n,
    className: km("lucide", o),
    ...l
}, [...s.map( ([u,d]) => w.createElement(u, d)), ...Array.isArray(i) ? i : [i]]));
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const me = (e, t) => {
    const n = w.forwardRef( ({className: r, ...o}, i) => w.createElement(Lx, {
        ref: i,
        iconNode: t,
        className: km(`lucide-${Mx(e)}`, r),
        ...o
    }));
    return n.displayName = `${e}`,
    n
}
;
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Dx = me("ArrowLeftRight", [["path", {
    d: "M8 3 4 7l4 4",
    key: "9rb6wj"
}], ["path", {
    d: "M4 7h16",
    key: "6tx8e3"
}], ["path", {
    d: "m16 21 4-4-4-4",
    key: "siv7j2"
}], ["path", {
    d: "M20 17H4",
    key: "h6l3hr"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Fx = me("Bell", [["path", {
    d: "M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9",
    key: "1qo2s2"
}], ["path", {
    d: "M10.3 21a1.94 1.94 0 0 0 3.4 0",
    key: "qgo35s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zx = me("Building2", [["path", {
    d: "M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z",
    key: "1b4qmf"
}], ["path", {
    d: "M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2",
    key: "i71pzd"
}], ["path", {
    d: "M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2",
    key: "10jefs"
}], ["path", {
    d: "M10 6h4",
    key: "1itunk"
}], ["path", {
    d: "M10 10h4",
    key: "tcdvrf"
}], ["path", {
    d: "M10 14h4",
    key: "kelpxr"
}], ["path", {
    d: "M10 18h4",
    key: "1ulq68"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const $x = me("ChartColumn", [["path", {
    d: "M3 3v16a2 2 0 0 0 2 2h16",
    key: "c24i48"
}], ["path", {
    d: "M18 17V9",
    key: "2bz60n"
}], ["path", {
    d: "M13 17V5",
    key: "1frdt8"
}], ["path", {
    d: "M8 17v-3",
    key: "17ska0"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nm = me("ChevronDown", [["path", {
    d: "m6 9 6 6 6-6",
    key: "qrunsl"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const so = me("CircleCheck", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "m9 12 2 2 4-4",
    key: "dzmm74"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bx = me("Eye", [["path", {
    d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
    key: "1nclc0"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "3",
    key: "1v7zrd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pm = me("FileCheck", [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "m9 15 2 2 4-4",
    key: "1grp1n"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ux = me("FileText", [["path", {
    d: "M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",
    key: "1rqfz7"
}], ["path", {
    d: "M14 2v4a2 2 0 0 0 2 2h4",
    key: "tnqrlb"
}], ["path", {
    d: "M10 9H8",
    key: "b1mrlr"
}], ["path", {
    d: "M16 13H8",
    key: "t4e002"
}], ["path", {
    d: "M16 17H8",
    key: "z1uh3a"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vx = me("Handshake", [["path", {
    d: "m11 17 2 2a1 1 0 1 0 3-3",
    key: "efffak"
}], ["path", {
    d: "m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4",
    key: "9pr0kb"
}], ["path", {
    d: "m21 3 1 11h-2",
    key: "1tisrp"
}], ["path", {
    d: "M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3",
    key: "1uvwmv"
}], ["path", {
    d: "M3 4h8",
    key: "1ep09j"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wx = me("Info", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["path", {
    d: "M12 16v-4",
    key: "1dtifu"
}], ["path", {
    d: "M12 8h.01",
    key: "e9boi3"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Hx = me("LockOpen", [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 9.9-1",
    key: "1mm8w8"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Qx = me("Lock", [["rect", {
    width: "18",
    height: "11",
    x: "3",
    y: "11",
    rx: "2",
    ry: "2",
    key: "1w4ew1"
}], ["path", {
    d: "M7 11V7a5 5 0 0 1 10 0v4",
    key: "fwvmzm"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kx = me("Percent", [["line", {
    x1: "19",
    x2: "5",
    y1: "5",
    y2: "19",
    key: "1x9vlm"
}], ["circle", {
    cx: "6.5",
    cy: "6.5",
    r: "2.5",
    key: "4mh3h7"
}], ["circle", {
    cx: "17.5",
    cy: "17.5",
    r: "2.5",
    key: "1mdrzq"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Tm = me("Shield", [["path", {
    d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
    key: "oel41y"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Yx = me("ShoppingCart", [["circle", {
    cx: "8",
    cy: "21",
    r: "1",
    key: "jimo8o"
}], ["circle", {
    cx: "19",
    cy: "21",
    r: "1",
    key: "13723u"
}], ["path", {
    d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
    key: "9zh506"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gx = me("Star", [["path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
    key: "r04s7s"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const qx = me("Target", [["circle", {
    cx: "12",
    cy: "12",
    r: "10",
    key: "1mglay"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "6",
    key: "1vlfrh"
}], ["circle", {
    cx: "12",
    cy: "12",
    r: "2",
    key: "1c9p78"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xx = me("TrendingUp", [["polyline", {
    points: "22 7 13.5 15.5 8.5 10.5 2 17",
    key: "126l90"
}], ["polyline", {
    points: "16 7 22 7 22 13",
    key: "kwv8wd"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jm = me("Users", [["path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",
    key: "1yyitq"
}], ["circle", {
    cx: "9",
    cy: "7",
    r: "4",
    key: "nufk8"
}], ["path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87",
    key: "kshegd"
}], ["path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75",
    key: "1da9ce"
}]]);
/**
 * @license lucide-react v0.462.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const sc = me("X", [["path", {
    d: "M18 6 6 18",
    key: "1bl5f8"
}], ["path", {
    d: "m6 6 12 12",
    key: "d8bk6v"
}]])
  , lc = "-"
  , Zx = e => {
    const t = e1(e)
      , {conflictingClassGroups: n, conflictingClassGroupModifiers: r} = e;
    return {
        getClassGroupId: s => {
            const l = s.split(lc);
            return l[0] === "" && l.length !== 1 && l.shift(),
            Rm(l, t) || Jx(s)
        }
        ,
        getConflictingClassGroupIds: (s, l) => {
            const a = n[s] || [];
            return l && r[s] ? [...a, ...r[s]] : a
        }
    }
}
  , Rm = (e, t) => {
    var s;
    if (e.length === 0)
        return t.classGroupId;
    const n = e[0]
      , r = t.nextPart.get(n)
      , o = r ? Rm(e.slice(1), r) : void 0;
    if (o)
        return o;
    if (t.validators.length === 0)
        return;
    const i = e.join(lc);
    return (s = t.validators.find( ({validator: l}) => l(i))) == null ? void 0 : s.classGroupId
}
  , Gd = /^\[(.+)\]$/
  , Jx = e => {
    if (Gd.test(e)) {
        const t = Gd.exec(e)[1]
          , n = t == null ? void 0 : t.substring(0, t.indexOf(":"));
        if (n)
            return "arbitrary.." + n
    }
}
  , e1 = e => {
    const {theme: t, prefix: n} = e
      , r = {
        nextPart: new Map,
        validators: []
    };
    return n1(Object.entries(e.classGroups), n).forEach( ([i,s]) => {
        Ya(s, r, i, t)
    }
    ),
    r
}
  , Ya = (e, t, n, r) => {
    e.forEach(o => {
        if (typeof o == "string") {
            const i = o === "" ? t : qd(t, o);
            i.classGroupId = n;
            return
        }
        if (typeof o == "function") {
            if (t1(o)) {
                Ya(o(r), t, n, r);
                return
            }
            t.validators.push({
                validator: o,
                classGroupId: n
            });
            return
        }
        Object.entries(o).forEach( ([i,s]) => {
            Ya(s, qd(t, i), n, r)
        }
        )
    }
    )
}
  , qd = (e, t) => {
    let n = e;
    return t.split(lc).forEach(r => {
        n.nextPart.has(r) || n.nextPart.set(r, {
            nextPart: new Map,
            validators: []
        }),
        n = n.nextPart.get(r)
    }
    ),
    n
}
  , t1 = e => e.isThemeGetter
  , n1 = (e, t) => t ? e.map( ([n,r]) => {
    const o = r.map(i => typeof i == "string" ? t + i : typeof i == "object" ? Object.fromEntries(Object.entries(i).map( ([s,l]) => [t + s, l])) : i);
    return [n, o]
}
) : e
  , r1 = e => {
    if (e < 1)
        return {
            get: () => {}
            ,
            set: () => {}
        };
    let t = 0
      , n = new Map
      , r = new Map;
    const o = (i, s) => {
        n.set(i, s),
        t++,
        t > e && (t = 0,
        r = n,
        n = new Map)
    }
    ;
    return {
        get(i) {
            let s = n.get(i);
            if (s !== void 0)
                return s;
            if ((s = r.get(i)) !== void 0)
                return o(i, s),
                s
        },
        set(i, s) {
            n.has(i) ? n.set(i, s) : o(i, s)
        }
    }
}
  , Am = "!"
  , o1 = e => {
    const {separator: t, experimentalParseClassName: n} = e
      , r = t.length === 1
      , o = t[0]
      , i = t.length
      , s = l => {
        const a = [];
        let u = 0, d = 0, p;
        for (let x = 0; x < l.length; x++) {
            let g = l[x];
            if (u === 0) {
                if (g === o && (r || l.slice(x, x + i) === t)) {
                    a.push(l.slice(d, x)),
                    d = x + i;
                    continue
                }
                if (g === "/") {
                    p = x;
                    continue
                }
            }
            g === "[" ? u++ : g === "]" && u--
        }
        const m = a.length === 0 ? l : l.substring(d)
          , f = m.startsWith(Am)
          , S = f ? m.substring(1) : m
          , y = p && p > d ? p - d : void 0;
        return {
            modifiers: a,
            hasImportantModifier: f,
            baseClassName: S,
            maybePostfixModifierPosition: y
        }
    }
    ;
    return n ? l => n({
        className: l,
        parseClassName: s
    }) : s
}
  , i1 = e => {
    if (e.length <= 1)
        return e;
    const t = [];
    let n = [];
    return e.forEach(r => {
        r[0] === "[" ? (t.push(...n.sort(), r),
        n = []) : n.push(r)
    }
    ),
    t.push(...n.sort()),
    t
}
  , s1 = e => ({
    cache: r1(e.cacheSize),
    parseClassName: o1(e),
    ...Zx(e)
})
  , l1 = /\s+/
  , a1 = (e, t) => {
    const {parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: o} = t
      , i = []
      , s = e.trim().split(l1);
    let l = "";
    for (let a = s.length - 1; a >= 0; a -= 1) {
        const u = s[a]
          , {modifiers: d, hasImportantModifier: p, baseClassName: m, maybePostfixModifierPosition: f} = n(u);
        let S = !!f
          , y = r(S ? m.substring(0, f) : m);
        if (!y) {
            if (!S) {
                l = u + (l.length > 0 ? " " + l : l);
                continue
            }
            if (y = r(m),
            !y) {
                l = u + (l.length > 0 ? " " + l : l);
                continue
            }
            S = !1
        }
        const x = i1(d).join(":")
          , g = p ? x + Am : x
          , h = g + y;
        if (i.includes(h))
            continue;
        i.push(h);
        const v = o(y, S);
        for (let b = 0; b < v.length; ++b) {
            const C = v[b];
            i.push(g + C)
        }
        l = u + (l.length > 0 ? " " + l : l)
    }
    return l
}
;
function u1() {
    let e = 0, t, n, r = "";
    for (; e < arguments.length; )
        (t = arguments[e++]) && (n = _m(t)) && (r && (r += " "),
        r += n);
    return r
}
const _m = e => {
    if (typeof e == "string")
        return e;
    let t, n = "";
    for (let r = 0; r < e.length; r++)
        e[r] && (t = _m(e[r])) && (n && (n += " "),
        n += t);
    return n
}
;
function c1(e, ...t) {
    let n, r, o, i = s;
    function s(a) {
        const u = t.reduce( (d, p) => p(d), e());
        return n = s1(u),
        r = n.cache.get,
        o = n.cache.set,
        i = l,
        l(a)
    }
    function l(a) {
        const u = r(a);
        if (u)
            return u;
        const d = a1(a, n);
        return o(a, d),
        d
    }
    return function() {
        return i(u1.apply(null, arguments))
    }
}
const re = e => {
    const t = n => n[e] || [];
    return t.isThemeGetter = !0,
    t
}
  , Om = /^\[(?:([a-z-]+):)?(.+)\]$/i
  , d1 = /^\d+\/\d+$/
  , f1 = new Set(["px", "full", "screen"])
  , p1 = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/
  , h1 = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/
  , m1 = /^(rgba?|hsla?|hwb|(ok)?(lab|lch))\(.+\)$/
  , g1 = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/
  , v1 = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/
  , $t = e => Ir(e) || f1.has(e) || d1.test(e)
  , un = e => lo(e, "length", k1)
  , Ir = e => !!e && !Number.isNaN(Number(e))
  , Kl = e => lo(e, "number", Ir)
  , So = e => !!e && Number.isInteger(Number(e))
  , y1 = e => e.endsWith("%") && Ir(e.slice(0, -1))
  , H = e => Om.test(e)
  , cn = e => p1.test(e)
  , x1 = new Set(["length", "size", "percentage"])
  , w1 = e => lo(e, x1, Mm)
  , S1 = e => lo(e, "position", Mm)
  , b1 = new Set(["image", "url"])
  , C1 = e => lo(e, b1, P1)
  , E1 = e => lo(e, "", N1)
  , bo = () => !0
  , lo = (e, t, n) => {
    const r = Om.exec(e);
    return r ? r[1] ? typeof t == "string" ? r[1] === t : t.has(r[1]) : n(r[2]) : !1
}
  , k1 = e => h1.test(e) && !m1.test(e)
  , Mm = () => !1
  , N1 = e => g1.test(e)
  , P1 = e => v1.test(e)
  , T1 = () => {
    const e = re("colors")
      , t = re("spacing")
      , n = re("blur")
      , r = re("brightness")
      , o = re("borderColor")
      , i = re("borderRadius")
      , s = re("borderSpacing")
      , l = re("borderWidth")
      , a = re("contrast")
      , u = re("grayscale")
      , d = re("hueRotate")
      , p = re("invert")
      , m = re("gap")
      , f = re("gradientColorStops")
      , S = re("gradientColorStopPositions")
      , y = re("inset")
      , x = re("margin")
      , g = re("opacity")
      , h = re("padding")
      , v = re("saturate")
      , b = re("scale")
      , C = re("sepia")
      , E = re("skew")
      , k = re("space")
      , j = re("translate")
      , O = () => ["auto", "contain", "none"]
      , _ = () => ["auto", "hidden", "clip", "visible", "scroll"]
      , z = () => ["auto", H, t]
      , D = () => [H, t]
      , Q = () => ["", $t, un]
      , M = () => ["auto", Ir, H]
      , G = () => ["bottom", "center", "left", "left-bottom", "left-top", "right", "right-bottom", "right-top", "top"]
      , $ = () => ["solid", "dashed", "dotted", "double", "none"]
      , V = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"]
      , P = () => ["start", "end", "center", "between", "around", "evenly", "stretch"]
      , T = () => ["", "0", H]
      , I = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"]
      , W = () => [Ir, H];
    return {
        cacheSize: 500,
        separator: ":",
        theme: {
            colors: [bo],
            spacing: [$t, un],
            blur: ["none", "", cn, H],
            brightness: W(),
            borderColor: [e],
            borderRadius: ["none", "", "full", cn, H],
            borderSpacing: D(),
            borderWidth: Q(),
            contrast: W(),
            grayscale: T(),
            hueRotate: W(),
            invert: T(),
            gap: D(),
            gradientColorStops: [e],
            gradientColorStopPositions: [y1, un],
            inset: z(),
            margin: z(),
            opacity: W(),
            padding: D(),
            saturate: W(),
            scale: W(),
            sepia: T(),
            skew: W(),
            space: D(),
            translate: D()
        },
        classGroups: {
            aspect: [{
                aspect: ["auto", "square", "video", H]
            }],
            container: ["container"],
            columns: [{
                columns: [cn]
            }],
            "break-after": [{
                "break-after": I()
            }],
            "break-before": [{
                "break-before": I()
            }],
            "break-inside": [{
                "break-inside": ["auto", "avoid", "avoid-page", "avoid-column"]
            }],
            "box-decoration": [{
                "box-decoration": ["slice", "clone"]
            }],
            box: [{
                box: ["border", "content"]
            }],
            display: ["block", "inline-block", "inline", "flex", "inline-flex", "table", "inline-table", "table-caption", "table-cell", "table-column", "table-column-group", "table-footer-group", "table-header-group", "table-row-group", "table-row", "flow-root", "grid", "inline-grid", "contents", "list-item", "hidden"],
            float: [{
                float: ["right", "left", "none", "start", "end"]
            }],
            clear: [{
                clear: ["left", "right", "both", "none", "start", "end"]
            }],
            isolation: ["isolate", "isolation-auto"],
            "object-fit": [{
                object: ["contain", "cover", "fill", "none", "scale-down"]
            }],
            "object-position": [{
                object: [...G(), H]
            }],
            overflow: [{
                overflow: _()
            }],
            "overflow-x": [{
                "overflow-x": _()
            }],
            "overflow-y": [{
                "overflow-y": _()
            }],
            overscroll: [{
                overscroll: O()
            }],
            "overscroll-x": [{
                "overscroll-x": O()
            }],
            "overscroll-y": [{
                "overscroll-y": O()
            }],
            position: ["static", "fixed", "absolute", "relative", "sticky"],
            inset: [{
                inset: [y]
            }],
            "inset-x": [{
                "inset-x": [y]
            }],
            "inset-y": [{
                "inset-y": [y]
            }],
            start: [{
                start: [y]
            }],
            end: [{
                end: [y]
            }],
            top: [{
                top: [y]
            }],
            right: [{
                right: [y]
            }],
            bottom: [{
                bottom: [y]
            }],
            left: [{
                left: [y]
            }],
            visibility: ["visible", "invisible", "collapse"],
            z: [{
                z: ["auto", So, H]
            }],
            basis: [{
                basis: z()
            }],
            "flex-direction": [{
                flex: ["row", "row-reverse", "col", "col-reverse"]
            }],
            "flex-wrap": [{
                flex: ["wrap", "wrap-reverse", "nowrap"]
            }],
            flex: [{
                flex: ["1", "auto", "initial", "none", H]
            }],
            grow: [{
                grow: T()
            }],
            shrink: [{
                shrink: T()
            }],
            order: [{
                order: ["first", "last", "none", So, H]
            }],
            "grid-cols": [{
                "grid-cols": [bo]
            }],
            "col-start-end": [{
                col: ["auto", {
                    span: ["full", So, H]
                }, H]
            }],
            "col-start": [{
                "col-start": M()
            }],
            "col-end": [{
                "col-end": M()
            }],
            "grid-rows": [{
                "grid-rows": [bo]
            }],
            "row-start-end": [{
                row: ["auto", {
                    span: [So, H]
                }, H]
            }],
            "row-start": [{
                "row-start": M()
            }],
            "row-end": [{
                "row-end": M()
            }],
            "grid-flow": [{
                "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
            }],
            "auto-cols": [{
                "auto-cols": ["auto", "min", "max", "fr", H]
            }],
            "auto-rows": [{
                "auto-rows": ["auto", "min", "max", "fr", H]
            }],
            gap: [{
                gap: [m]
            }],
            "gap-x": [{
                "gap-x": [m]
            }],
            "gap-y": [{
                "gap-y": [m]
            }],
            "justify-content": [{
                justify: ["normal", ...P()]
            }],
            "justify-items": [{
                "justify-items": ["start", "end", "center", "stretch"]
            }],
            "justify-self": [{
                "justify-self": ["auto", "start", "end", "center", "stretch"]
            }],
            "align-content": [{
                content: ["normal", ...P(), "baseline"]
            }],
            "align-items": [{
                items: ["start", "end", "center", "baseline", "stretch"]
            }],
            "align-self": [{
                self: ["auto", "start", "end", "center", "stretch", "baseline"]
            }],
            "place-content": [{
                "place-content": [...P(), "baseline"]
            }],
            "place-items": [{
                "place-items": ["start", "end", "center", "baseline", "stretch"]
            }],
            "place-self": [{
                "place-self": ["auto", "start", "end", "center", "stretch"]
            }],
            p: [{
                p: [h]
            }],
            px: [{
                px: [h]
            }],
            py: [{
                py: [h]
            }],
            ps: [{
                ps: [h]
            }],
            pe: [{
                pe: [h]
            }],
            pt: [{
                pt: [h]
            }],
            pr: [{
                pr: [h]
            }],
            pb: [{
                pb: [h]
            }],
            pl: [{
                pl: [h]
            }],
            m: [{
                m: [x]
            }],
            mx: [{
                mx: [x]
            }],
            my: [{
                my: [x]
            }],
            ms: [{
                ms: [x]
            }],
            me: [{
                me: [x]
            }],
            mt: [{
                mt: [x]
            }],
            mr: [{
                mr: [x]
            }],
            mb: [{
                mb: [x]
            }],
            ml: [{
                ml: [x]
            }],
            "space-x": [{
                "space-x": [k]
            }],
            "space-x-reverse": ["space-x-reverse"],
            "space-y": [{
                "space-y": [k]
            }],
            "space-y-reverse": ["space-y-reverse"],
            w: [{
                w: ["auto", "min", "max", "fit", "svw", "lvw", "dvw", H, t]
            }],
            "min-w": [{
                "min-w": [H, t, "min", "max", "fit"]
            }],
            "max-w": [{
                "max-w": [H, t, "none", "full", "min", "max", "fit", "prose", {
                    screen: [cn]
                }, cn]
            }],
            h: [{
                h: [H, t, "auto", "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "min-h": [{
                "min-h": [H, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            "max-h": [{
                "max-h": [H, t, "min", "max", "fit", "svh", "lvh", "dvh"]
            }],
            size: [{
                size: [H, t, "auto", "min", "max", "fit"]
            }],
            "font-size": [{
                text: ["base", cn, un]
            }],
            "font-smoothing": ["antialiased", "subpixel-antialiased"],
            "font-style": ["italic", "not-italic"],
            "font-weight": [{
                font: ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black", Kl]
            }],
            "font-family": [{
                font: [bo]
            }],
            "fvn-normal": ["normal-nums"],
            "fvn-ordinal": ["ordinal"],
            "fvn-slashed-zero": ["slashed-zero"],
            "fvn-figure": ["lining-nums", "oldstyle-nums"],
            "fvn-spacing": ["proportional-nums", "tabular-nums"],
            "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
            tracking: [{
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest", H]
            }],
            "line-clamp": [{
                "line-clamp": ["none", Ir, Kl]
            }],
            leading: [{
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose", $t, H]
            }],
            "list-image": [{
                "list-image": ["none", H]
            }],
            "list-style-type": [{
                list: ["none", "disc", "decimal", H]
            }],
            "list-style-position": [{
                list: ["inside", "outside"]
            }],
            "placeholder-color": [{
                placeholder: [e]
            }],
            "placeholder-opacity": [{
                "placeholder-opacity": [g]
            }],
            "text-alignment": [{
                text: ["left", "center", "right", "justify", "start", "end"]
            }],
            "text-color": [{
                text: [e]
            }],
            "text-opacity": [{
                "text-opacity": [g]
            }],
            "text-decoration": ["underline", "overline", "line-through", "no-underline"],
            "text-decoration-style": [{
                decoration: [...$(), "wavy"]
            }],
            "text-decoration-thickness": [{
                decoration: ["auto", "from-font", $t, un]
            }],
            "underline-offset": [{
                "underline-offset": ["auto", $t, H]
            }],
            "text-decoration-color": [{
                decoration: [e]
            }],
            "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
            "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
            "text-wrap": [{
                text: ["wrap", "nowrap", "balance", "pretty"]
            }],
            indent: [{
                indent: D()
            }],
            "vertical-align": [{
                align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", H]
            }],
            whitespace: [{
                whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
            }],
            break: [{
                break: ["normal", "words", "all", "keep"]
            }],
            hyphens: [{
                hyphens: ["none", "manual", "auto"]
            }],
            content: [{
                content: ["none", H]
            }],
            "bg-attachment": [{
                bg: ["fixed", "local", "scroll"]
            }],
            "bg-clip": [{
                "bg-clip": ["border", "padding", "content", "text"]
            }],
            "bg-opacity": [{
                "bg-opacity": [g]
            }],
            "bg-origin": [{
                "bg-origin": ["border", "padding", "content"]
            }],
            "bg-position": [{
                bg: [...G(), S1]
            }],
            "bg-repeat": [{
                bg: ["no-repeat", {
                    repeat: ["", "x", "y", "round", "space"]
                }]
            }],
            "bg-size": [{
                bg: ["auto", "cover", "contain", w1]
            }],
            "bg-image": [{
                bg: ["none", {
                    "gradient-to": ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                }, C1]
            }],
            "bg-color": [{
                bg: [e]
            }],
            "gradient-from-pos": [{
                from: [S]
            }],
            "gradient-via-pos": [{
                via: [S]
            }],
            "gradient-to-pos": [{
                to: [S]
            }],
            "gradient-from": [{
                from: [f]
            }],
            "gradient-via": [{
                via: [f]
            }],
            "gradient-to": [{
                to: [f]
            }],
            rounded: [{
                rounded: [i]
            }],
            "rounded-s": [{
                "rounded-s": [i]
            }],
            "rounded-e": [{
                "rounded-e": [i]
            }],
            "rounded-t": [{
                "rounded-t": [i]
            }],
            "rounded-r": [{
                "rounded-r": [i]
            }],
            "rounded-b": [{
                "rounded-b": [i]
            }],
            "rounded-l": [{
                "rounded-l": [i]
            }],
            "rounded-ss": [{
                "rounded-ss": [i]
            }],
            "rounded-se": [{
                "rounded-se": [i]
            }],
            "rounded-ee": [{
                "rounded-ee": [i]
            }],
            "rounded-es": [{
                "rounded-es": [i]
            }],
            "rounded-tl": [{
                "rounded-tl": [i]
            }],
            "rounded-tr": [{
                "rounded-tr": [i]
            }],
            "rounded-br": [{
                "rounded-br": [i]
            }],
            "rounded-bl": [{
                "rounded-bl": [i]
            }],
            "border-w": [{
                border: [l]
            }],
            "border-w-x": [{
                "border-x": [l]
            }],
            "border-w-y": [{
                "border-y": [l]
            }],
            "border-w-s": [{
                "border-s": [l]
            }],
            "border-w-e": [{
                "border-e": [l]
            }],
            "border-w-t": [{
                "border-t": [l]
            }],
            "border-w-r": [{
                "border-r": [l]
            }],
            "border-w-b": [{
                "border-b": [l]
            }],
            "border-w-l": [{
                "border-l": [l]
            }],
            "border-opacity": [{
                "border-opacity": [g]
            }],
            "border-style": [{
                border: [...$(), "hidden"]
            }],
            "divide-x": [{
                "divide-x": [l]
            }],
            "divide-x-reverse": ["divide-x-reverse"],
            "divide-y": [{
                "divide-y": [l]
            }],
            "divide-y-reverse": ["divide-y-reverse"],
            "divide-opacity": [{
                "divide-opacity": [g]
            }],
            "divide-style": [{
                divide: $()
            }],
            "border-color": [{
                border: [o]
            }],
            "border-color-x": [{
                "border-x": [o]
            }],
            "border-color-y": [{
                "border-y": [o]
            }],
            "border-color-s": [{
                "border-s": [o]
            }],
            "border-color-e": [{
                "border-e": [o]
            }],
            "border-color-t": [{
                "border-t": [o]
            }],
            "border-color-r": [{
                "border-r": [o]
            }],
            "border-color-b": [{
                "border-b": [o]
            }],
            "border-color-l": [{
                "border-l": [o]
            }],
            "divide-color": [{
                divide: [o]
            }],
            "outline-style": [{
                outline: ["", ...$()]
            }],
            "outline-offset": [{
                "outline-offset": [$t, H]
            }],
            "outline-w": [{
                outline: [$t, un]
            }],
            "outline-color": [{
                outline: [e]
            }],
            "ring-w": [{
                ring: Q()
            }],
            "ring-w-inset": ["ring-inset"],
            "ring-color": [{
                ring: [e]
            }],
            "ring-opacity": [{
                "ring-opacity": [g]
            }],
            "ring-offset-w": [{
                "ring-offset": [$t, un]
            }],
            "ring-offset-color": [{
                "ring-offset": [e]
            }],
            shadow: [{
                shadow: ["", "inner", "none", cn, E1]
            }],
            "shadow-color": [{
                shadow: [bo]
            }],
            opacity: [{
                opacity: [g]
            }],
            "mix-blend": [{
                "mix-blend": [...V(), "plus-lighter", "plus-darker"]
            }],
            "bg-blend": [{
                "bg-blend": V()
            }],
            filter: [{
                filter: ["", "none"]
            }],
            blur: [{
                blur: [n]
            }],
            brightness: [{
                brightness: [r]
            }],
            contrast: [{
                contrast: [a]
            }],
            "drop-shadow": [{
                "drop-shadow": ["", "none", cn, H]
            }],
            grayscale: [{
                grayscale: [u]
            }],
            "hue-rotate": [{
                "hue-rotate": [d]
            }],
            invert: [{
                invert: [p]
            }],
            saturate: [{
                saturate: [v]
            }],
            sepia: [{
                sepia: [C]
            }],
            "backdrop-filter": [{
                "backdrop-filter": ["", "none"]
            }],
            "backdrop-blur": [{
                "backdrop-blur": [n]
            }],
            "backdrop-brightness": [{
                "backdrop-brightness": [r]
            }],
            "backdrop-contrast": [{
                "backdrop-contrast": [a]
            }],
            "backdrop-grayscale": [{
                "backdrop-grayscale": [u]
            }],
            "backdrop-hue-rotate": [{
                "backdrop-hue-rotate": [d]
            }],
            "backdrop-invert": [{
                "backdrop-invert": [p]
            }],
            "backdrop-opacity": [{
                "backdrop-opacity": [g]
            }],
            "backdrop-saturate": [{
                "backdrop-saturate": [v]
            }],
            "backdrop-sepia": [{
                "backdrop-sepia": [C]
            }],
            "border-collapse": [{
                border: ["collapse", "separate"]
            }],
            "border-spacing": [{
                "border-spacing": [s]
            }],
            "border-spacing-x": [{
                "border-spacing-x": [s]
            }],
            "border-spacing-y": [{
                "border-spacing-y": [s]
            }],
            "table-layout": [{
                table: ["auto", "fixed"]
            }],
            caption: [{
                caption: ["top", "bottom"]
            }],
            transition: [{
                transition: ["none", "all", "", "colors", "opacity", "shadow", "transform", H]
            }],
            duration: [{
                duration: W()
            }],
            ease: [{
                ease: ["linear", "in", "out", "in-out", H]
            }],
            delay: [{
                delay: W()
            }],
            animate: [{
                animate: ["none", "spin", "ping", "pulse", "bounce", H]
            }],
            transform: [{
                transform: ["", "gpu", "none"]
            }],
            scale: [{
                scale: [b]
            }],
            "scale-x": [{
                "scale-x": [b]
            }],
            "scale-y": [{
                "scale-y": [b]
            }],
            rotate: [{
                rotate: [So, H]
            }],
            "translate-x": [{
                "translate-x": [j]
            }],
            "translate-y": [{
                "translate-y": [j]
            }],
            "skew-x": [{
                "skew-x": [E]
            }],
            "skew-y": [{
                "skew-y": [E]
            }],
            "transform-origin": [{
                origin: ["center", "top", "top-right", "right", "bottom-right", "bottom", "bottom-left", "left", "top-left", H]
            }],
            accent: [{
                accent: ["auto", e]
            }],
            appearance: [{
                appearance: ["none", "auto"]
            }],
            cursor: [{
                cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", H]
            }],
            "caret-color": [{
                caret: [e]
            }],
            "pointer-events": [{
                "pointer-events": ["none", "auto"]
            }],
            resize: [{
                resize: ["none", "y", "x", ""]
            }],
            "scroll-behavior": [{
                scroll: ["auto", "smooth"]
            }],
            "scroll-m": [{
                "scroll-m": D()
            }],
            "scroll-mx": [{
                "scroll-mx": D()
            }],
            "scroll-my": [{
                "scroll-my": D()
            }],
            "scroll-ms": [{
                "scroll-ms": D()
            }],
            "scroll-me": [{
                "scroll-me": D()
            }],
            "scroll-mt": [{
                "scroll-mt": D()
            }],
            "scroll-mr": [{
                "scroll-mr": D()
            }],
            "scroll-mb": [{
                "scroll-mb": D()
            }],
            "scroll-ml": [{
                "scroll-ml": D()
            }],
            "scroll-p": [{
                "scroll-p": D()
            }],
            "scroll-px": [{
                "scroll-px": D()
            }],
            "scroll-py": [{
                "scroll-py": D()
            }],
            "scroll-ps": [{
                "scroll-ps": D()
            }],
            "scroll-pe": [{
                "scroll-pe": D()
            }],
            "scroll-pt": [{
                "scroll-pt": D()
            }],
            "scroll-pr": [{
                "scroll-pr": D()
            }],
            "scroll-pb": [{
                "scroll-pb": D()
            }],
            "scroll-pl": [{
                "scroll-pl": D()
            }],
            "snap-align": [{
                snap: ["start", "end", "center", "align-none"]
            }],
            "snap-stop": [{
                snap: ["normal", "always"]
            }],
            "snap-type": [{
                snap: ["none", "x", "y", "both"]
            }],
            "snap-strictness": [{
                snap: ["mandatory", "proximity"]
            }],
            touch: [{
                touch: ["auto", "none", "manipulation"]
            }],
            "touch-x": [{
                "touch-pan": ["x", "left", "right"]
            }],
            "touch-y": [{
                "touch-pan": ["y", "up", "down"]
            }],
            "touch-pz": ["touch-pinch-zoom"],
            select: [{
                select: ["none", "text", "all", "auto"]
            }],
            "will-change": [{
                "will-change": ["auto", "scroll", "contents", "transform", H]
            }],
            fill: [{
                fill: [e, "none"]
            }],
            "stroke-w": [{
                stroke: [$t, un, Kl]
            }],
            stroke: [{
                stroke: [e, "none"]
            }],
            sr: ["sr-only", "not-sr-only"],
            "forced-color-adjust": [{
                "forced-color-adjust": ["auto", "none"]
            }]
        },
        conflictingClassGroups: {
            overflow: ["overflow-x", "overflow-y"],
            overscroll: ["overscroll-x", "overscroll-y"],
            inset: ["inset-x", "inset-y", "start", "end", "top", "right", "bottom", "left"],
            "inset-x": ["right", "left"],
            "inset-y": ["top", "bottom"],
            flex: ["basis", "grow", "shrink"],
            gap: ["gap-x", "gap-y"],
            p: ["px", "py", "ps", "pe", "pt", "pr", "pb", "pl"],
            px: ["pr", "pl"],
            py: ["pt", "pb"],
            m: ["mx", "my", "ms", "me", "mt", "mr", "mb", "ml"],
            mx: ["mr", "ml"],
            my: ["mt", "mb"],
            size: ["w", "h"],
            "font-size": ["leading"],
            "fvn-normal": ["fvn-ordinal", "fvn-slashed-zero", "fvn-figure", "fvn-spacing", "fvn-fraction"],
            "fvn-ordinal": ["fvn-normal"],
            "fvn-slashed-zero": ["fvn-normal"],
            "fvn-figure": ["fvn-normal"],
            "fvn-spacing": ["fvn-normal"],
            "fvn-fraction": ["fvn-normal"],
            "line-clamp": ["display", "overflow"],
            rounded: ["rounded-s", "rounded-e", "rounded-t", "rounded-r", "rounded-b", "rounded-l", "rounded-ss", "rounded-se", "rounded-ee", "rounded-es", "rounded-tl", "rounded-tr", "rounded-br", "rounded-bl"],
            "rounded-s": ["rounded-ss", "rounded-es"],
            "rounded-e": ["rounded-se", "rounded-ee"],
            "rounded-t": ["rounded-tl", "rounded-tr"],
            "rounded-r": ["rounded-tr", "rounded-br"],
            "rounded-b": ["rounded-br", "rounded-bl"],
            "rounded-l": ["rounded-tl", "rounded-bl"],
            "border-spacing": ["border-spacing-x", "border-spacing-y"],
            "border-w": ["border-w-s", "border-w-e", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
            "border-w-x": ["border-w-r", "border-w-l"],
            "border-w-y": ["border-w-t", "border-w-b"],
            "border-color": ["border-color-s", "border-color-e", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
            "border-color-x": ["border-color-r", "border-color-l"],
            "border-color-y": ["border-color-t", "border-color-b"],
            "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
            "scroll-mx": ["scroll-mr", "scroll-ml"],
            "scroll-my": ["scroll-mt", "scroll-mb"],
            "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
            "scroll-px": ["scroll-pr", "scroll-pl"],
            "scroll-py": ["scroll-pt", "scroll-pb"],
            touch: ["touch-x", "touch-y", "touch-pz"],
            "touch-x": ["touch"],
            "touch-y": ["touch"],
            "touch-pz": ["touch"]
        },
        conflictingClassGroupModifiers: {
            "font-size": ["leading"]
        }
    }
}
  , j1 = c1(T1);
function tt(...e) {
    return j1(Cm(e))
}
const R1 = Ox
  , Im = w.forwardRef( ({className: e, ...t}, n) => c.jsx(gm, {
    ref: n,
    className: tt("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
    ...t
}));
Im.displayName = gm.displayName;
const A1 = Em("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
    variants: {
        variant: {
            default: "border bg-background text-foreground",
            destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
        }
    },
    defaultVariants: {
        variant: "default"
    }
})
  , Lm = w.forwardRef( ({className: e, variant: t, ...n}, r) => c.jsx(vm, {
    ref: r,
    className: tt(A1({
        variant: t
    }), e),
    ...n
}));
Lm.displayName = vm.displayName;
const _1 = w.forwardRef( ({className: e, ...t}, n) => c.jsx(wm, {
    ref: n,
    className: tt("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors group-[.destructive]:border-muted/40 hover:bg-secondary group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 group-[.destructive]:focus:ring-destructive disabled:pointer-events-none disabled:opacity-50", e),
    ...t
}));
_1.displayName = wm.displayName;
const Dm = w.forwardRef( ({className: e, ...t}, n) => c.jsx(Sm, {
    ref: n,
    className: tt("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity group-hover:opacity-100 group-[.destructive]:text-red-300 hover:text-foreground group-[.destructive]:hover:text-red-50 focus:opacity-100 focus:outline-none focus:ring-2 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...t,
    children: c.jsx(sc, {
        className: "h-4 w-4"
    })
}));
Dm.displayName = Sm.displayName;
const Fm = w.forwardRef( ({className: e, ...t}, n) => c.jsx(ym, {
    ref: n,
    className: tt("text-sm font-semibold", e),
    ...t
}));
Fm.displayName = ym.displayName;
const zm = w.forwardRef( ({className: e, ...t}, n) => c.jsx(xm, {
    ref: n,
    className: tt("text-sm opacity-90", e),
    ...t
}));
zm.displayName = xm.displayName;
function O1() {
    const {toasts: e} = U0();
    return c.jsxs(R1, {
        children: [e.map(function({id: t, title: n, description: r, action: o, ...i}) {
            return c.jsxs(Lm, {
                ...i,
                children: [c.jsxs("div", {
                    className: "grid gap-1",
                    children: [n && c.jsx(Fm, {
                        children: n
                    }), r && c.jsx(zm, {
                        children: r
                    })]
                }), o, c.jsx(Dm, {})]
            }, t)
        }), c.jsx(Im, {})]
    })
}
var Xd = ["light", "dark"]
  , M1 = "(prefers-color-scheme: dark)"
  , I1 = w.createContext(void 0)
  , L1 = {
    setTheme: e => {}
    ,
    themes: []
}
  , D1 = () => {
    var e;
    return (e = w.useContext(I1)) != null ? e : L1
}
;
w.memo( ({forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: o, defaultTheme: i, value: s, attrs: l, nonce: a}) => {
    let u = i === "system"
      , d = n === "class" ? `var d=document.documentElement,c=d.classList;${`c.remove(${l.map(S => `'${S}'`).join(",")})`};` : `var d=document.documentElement,n='${n}',s='setAttribute';`
      , p = o ? Xd.includes(i) && i ? `if(e==='light'||e==='dark'||!e)d.style.colorScheme=e||'${i}'` : "if(e==='light'||e==='dark')d.style.colorScheme=e" : ""
      , m = (S, y=!1, x=!0) => {
        let g = s ? s[S] : S
          , h = y ? S + "|| ''" : `'${g}'`
          , v = "";
        return o && x && !y && Xd.includes(S) && (v += `d.style.colorScheme = '${S}';`),
        n === "class" ? y || g ? v += `c.add(${h})` : v += "null" : g && (v += `d[s](n,${h})`),
        v
    }
      , f = e ? `!function(){${d}${m(e)}}()` : r ? `!function(){try{${d}var e=localStorage.getItem('${t}');if('system'===e||(!e&&${u})){var t='${M1}',m=window.matchMedia(t);if(m.media!==t||m.matches){${m("dark")}}else{${m("light")}}}else if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${m(s ? "x[e]" : "e", !0)}}${u ? "" : "else{" + m(i, !1, !1) + "}"}${p}}catch(e){}}()` : `!function(){try{${d}var e=localStorage.getItem('${t}');if(e){${s ? `var x=${JSON.stringify(s)};` : ""}${m(s ? "x[e]" : "e", !0)}}else{${m(i, !1, !1)};}${p}}catch(t){}}();`;
    return w.createElement("script", {
        nonce: a,
        dangerouslySetInnerHTML: {
            __html: f
        }
    })
}
);
var F1 = e => {
    switch (e) {
    case "success":
        return B1;
    case "info":
        return V1;
    case "warning":
        return U1;
    case "error":
        return W1;
    default:
        return null
    }
}
  , z1 = Array(12).fill(0)
  , $1 = ({visible: e, className: t}) => R.createElement("div", {
    className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
    "data-visible": e
}, R.createElement("div", {
    className: "sonner-spinner"
}, z1.map( (n, r) => R.createElement("div", {
    className: "sonner-loading-bar",
    key: `spinner-bar-${r}`
}))))
  , B1 = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
    clipRule: "evenodd"
}))
  , U1 = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
    clipRule: "evenodd"
}))
  , V1 = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
    clipRule: "evenodd"
}))
  , W1 = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    viewBox: "0 0 20 20",
    fill: "currentColor",
    height: "20",
    width: "20"
}, R.createElement("path", {
    fillRule: "evenodd",
    d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
    clipRule: "evenodd"
}))
  , H1 = R.createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg",
    width: "12",
    height: "12",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round"
}, R.createElement("line", {
    x1: "18",
    y1: "6",
    x2: "6",
    y2: "18"
}), R.createElement("line", {
    x1: "6",
    y1: "6",
    x2: "18",
    y2: "18"
}))
  , Q1 = () => {
    let[e,t] = R.useState(document.hidden);
    return R.useEffect( () => {
        let n = () => {
            t(document.hidden)
        }
        ;
        return document.addEventListener("visibilitychange", n),
        () => window.removeEventListener("visibilitychange", n)
    }
    , []),
    e
}
  , Ga = 1
  , K1 = class {
    constructor() {
        this.subscribe = e => (this.subscribers.push(e),
        () => {
            let t = this.subscribers.indexOf(e);
            this.subscribers.splice(t, 1)
        }
        ),
        this.publish = e => {
            this.subscribers.forEach(t => t(e))
        }
        ,
        this.addToast = e => {
            this.publish(e),
            this.toasts = [...this.toasts, e]
        }
        ,
        this.create = e => {
            var t;
            let {message: n, ...r} = e
              , o = typeof (e == null ? void 0 : e.id) == "number" || ((t = e.id) == null ? void 0 : t.length) > 0 ? e.id : Ga++
              , i = this.toasts.find(l => l.id === o)
              , s = e.dismissible === void 0 ? !0 : e.dismissible;
            return this.dismissedToasts.has(o) && this.dismissedToasts.delete(o),
            i ? this.toasts = this.toasts.map(l => l.id === o ? (this.publish({
                ...l,
                ...e,
                id: o,
                title: n
            }),
            {
                ...l,
                ...e,
                id: o,
                dismissible: s,
                title: n
            }) : l) : this.addToast({
                title: n,
                ...r,
                dismissible: s,
                id: o
            }),
            o
        }
        ,
        this.dismiss = e => (this.dismissedToasts.add(e),
        e || this.toasts.forEach(t => {
            this.subscribers.forEach(n => n({
                id: t.id,
                dismiss: !0
            }))
        }
        ),
        this.subscribers.forEach(t => t({
            id: e,
            dismiss: !0
        })),
        e),
        this.message = (e, t) => this.create({
            ...t,
            message: e
        }),
        this.error = (e, t) => this.create({
            ...t,
            message: e,
            type: "error"
        }),
        this.success = (e, t) => this.create({
            ...t,
            type: "success",
            message: e
        }),
        this.info = (e, t) => this.create({
            ...t,
            type: "info",
            message: e
        }),
        this.warning = (e, t) => this.create({
            ...t,
            type: "warning",
            message: e
        }),
        this.loading = (e, t) => this.create({
            ...t,
            type: "loading",
            message: e
        }),
        this.promise = (e, t) => {
            if (!t)
                return;
            let n;
            t.loading !== void 0 && (n = this.create({
                ...t,
                promise: e,
                type: "loading",
                message: t.loading,
                description: typeof t.description != "function" ? t.description : void 0
            }));
            let r = e instanceof Promise ? e : e(), o = n !== void 0, i, s = r.then(async a => {
                if (i = ["resolve", a],
                R.isValidElement(a))
                    o = !1,
                    this.create({
                        id: n,
                        type: "default",
                        message: a
                    });
                else if (G1(a) && !a.ok) {
                    o = !1;
                    let u = typeof t.error == "function" ? await t.error(`HTTP error! status: ${a.status}`) : t.error
                      , d = typeof t.description == "function" ? await t.description(`HTTP error! status: ${a.status}`) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: d
                    })
                } else if (t.success !== void 0) {
                    o = !1;
                    let u = typeof t.success == "function" ? await t.success(a) : t.success
                      , d = typeof t.description == "function" ? await t.description(a) : t.description;
                    this.create({
                        id: n,
                        type: "success",
                        message: u,
                        description: d
                    })
                }
            }
            ).catch(async a => {
                if (i = ["reject", a],
                t.error !== void 0) {
                    o = !1;
                    let u = typeof t.error == "function" ? await t.error(a) : t.error
                      , d = typeof t.description == "function" ? await t.description(a) : t.description;
                    this.create({
                        id: n,
                        type: "error",
                        message: u,
                        description: d
                    })
                }
            }
            ).finally( () => {
                var a;
                o && (this.dismiss(n),
                n = void 0),
                (a = t.finally) == null || a.call(t)
            }
            ), l = () => new Promise( (a, u) => s.then( () => i[0] === "reject" ? u(i[1]) : a(i[1])).catch(u));
            return typeof n != "string" && typeof n != "number" ? {
                unwrap: l
            } : Object.assign(n, {
                unwrap: l
            })
        }
        ,
        this.custom = (e, t) => {
            let n = (t == null ? void 0 : t.id) || Ga++;
            return this.create({
                jsx: e(n),
                id: n,
                ...t
            }),
            n
        }
        ,
        this.getActiveToasts = () => this.toasts.filter(e => !this.dismissedToasts.has(e.id)),
        this.subscribers = [],
        this.toasts = [],
        this.dismissedToasts = new Set
    }
}
  , ze = new K1
  , Y1 = (e, t) => {
    let n = (t == null ? void 0 : t.id) || Ga++;
    return ze.addToast({
        title: e,
        ...t,
        id: n
    }),
    n
}
  , G1 = e => e && typeof e == "object" && "ok"in e && typeof e.ok == "boolean" && "status"in e && typeof e.status == "number"
  , q1 = Y1
  , X1 = () => ze.toasts
  , Z1 = () => ze.getActiveToasts()
  , J1 = Object.assign(q1, {
    success: ze.success,
    info: ze.info,
    warning: ze.warning,
    error: ze.error,
    custom: ze.custom,
    message: ze.message,
    promise: ze.promise,
    dismiss: ze.dismiss,
    loading: ze.loading
}, {
    getHistory: X1,
    getToasts: Z1
});
function ew(e, {insertAt: t}={}) {
    if (typeof document > "u")
        return;
    let n = document.head || document.getElementsByTagName("head")[0]
      , r = document.createElement("style");
    r.type = "text/css",
    t === "top" && n.firstChild ? n.insertBefore(r, n.firstChild) : n.appendChild(r),
    r.styleSheet ? r.styleSheet.cssText = e : r.appendChild(document.createTextNode(e))
}
ew(`:where(html[dir="ltr"]),:where([data-sonner-toaster][dir="ltr"]){--toast-icon-margin-start: -3px;--toast-icon-margin-end: 4px;--toast-svg-margin-start: -1px;--toast-svg-margin-end: 0px;--toast-button-margin-start: auto;--toast-button-margin-end: 0;--toast-close-button-start: 0;--toast-close-button-end: unset;--toast-close-button-transform: translate(-35%, -35%)}:where(html[dir="rtl"]),:where([data-sonner-toaster][dir="rtl"]){--toast-icon-margin-start: 4px;--toast-icon-margin-end: -3px;--toast-svg-margin-start: 0px;--toast-svg-margin-end: -1px;--toast-button-margin-start: 0;--toast-button-margin-end: auto;--toast-close-button-start: unset;--toast-close-button-end: 0;--toast-close-button-transform: translate(35%, -35%)}:where([data-sonner-toaster]){position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1: hsl(0, 0%, 99%);--gray2: hsl(0, 0%, 97.3%);--gray3: hsl(0, 0%, 95.1%);--gray4: hsl(0, 0%, 93%);--gray5: hsl(0, 0%, 90.9%);--gray6: hsl(0, 0%, 88.7%);--gray7: hsl(0, 0%, 85.8%);--gray8: hsl(0, 0%, 78%);--gray9: hsl(0, 0%, 56.1%);--gray10: hsl(0, 0%, 52.3%);--gray11: hsl(0, 0%, 43.5%);--gray12: hsl(0, 0%, 9%);--border-radius: 8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:none;z-index:999999999;transition:transform .4s ease}:where([data-sonner-toaster][data-lifted="true"]){transform:translateY(-10px)}@media (hover: none) and (pointer: coarse){:where([data-sonner-toaster][data-lifted="true"]){transform:none}}:where([data-sonner-toaster][data-x-position="right"]){right:var(--offset-right)}:where([data-sonner-toaster][data-x-position="left"]){left:var(--offset-left)}:where([data-sonner-toaster][data-x-position="center"]){left:50%;transform:translate(-50%)}:where([data-sonner-toaster][data-y-position="top"]){top:var(--offset-top)}:where([data-sonner-toaster][data-y-position="bottom"]){bottom:var(--offset-bottom)}:where([data-sonner-toast]){--y: translateY(100%);--lift-amount: calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);filter:blur(0);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:none;overflow-wrap:anywhere}:where([data-sonner-toast][data-styled="true"]){padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px #0000001a;width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}:where([data-sonner-toast]:focus-visible){box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast][data-y-position="top"]){top:0;--y: translateY(-100%);--lift: 1;--lift-amount: calc(1 * var(--gap))}:where([data-sonner-toast][data-y-position="bottom"]){bottom:0;--y: translateY(100%);--lift: -1;--lift-amount: calc(var(--lift) * var(--gap))}:where([data-sonner-toast]) :where([data-description]){font-weight:400;line-height:1.4;color:inherit}:where([data-sonner-toast]) :where([data-title]){font-weight:500;line-height:1.5;color:inherit}:where([data-sonner-toast]) :where([data-icon]){display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}:where([data-sonner-toast][data-promise="true"]) :where([data-icon])>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}:where([data-sonner-toast]) :where([data-icon])>*{flex-shrink:0}:where([data-sonner-toast]) :where([data-icon]) svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}:where([data-sonner-toast]) :where([data-content]){display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;cursor:pointer;outline:none;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}:where([data-sonner-toast]) :where([data-button]):focus-visible{box-shadow:0 0 0 2px #0006}:where([data-sonner-toast]) :where([data-button]):first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}:where([data-sonner-toast]) :where([data-cancel]){color:var(--normal-text);background:rgba(0,0,0,.08)}:where([data-sonner-toast][data-theme="dark"]) :where([data-cancel]){background:rgba(255,255,255,.3)}:where([data-sonner-toast]) :where([data-close-button]){position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast] [data-close-button]{background:var(--gray1)}:where([data-sonner-toast]) :where([data-close-button]):focus-visible{box-shadow:0 4px 12px #0000001a,0 0 0 2px #0003}:where([data-sonner-toast]) :where([data-disabled="true"]){cursor:not-allowed}:where([data-sonner-toast]):hover :where([data-close-button]):hover{background:var(--gray2);border-color:var(--gray5)}:where([data-sonner-toast][data-swiping="true"]):before{content:"";position:absolute;left:-50%;right:-50%;height:100%;z-index:-1}:where([data-sonner-toast][data-y-position="top"][data-swiping="true"]):before{bottom:50%;transform:scaleY(3) translateY(50%)}:where([data-sonner-toast][data-y-position="bottom"][data-swiping="true"]):before{top:50%;transform:scaleY(3) translateY(-50%)}:where([data-sonner-toast][data-swiping="false"][data-removed="true"]):before{content:"";position:absolute;inset:0;transform:scaleY(2)}:where([data-sonner-toast]):after{content:"";position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}:where([data-sonner-toast][data-mounted="true"]){--y: translateY(0);opacity:1}:where([data-sonner-toast][data-expanded="false"][data-front="false"]){--scale: var(--toasts-before) * .05 + 1;--y: translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}:where([data-sonner-toast])>*{transition:opacity .4s}:where([data-sonner-toast][data-expanded="false"][data-front="false"][data-styled="true"])>*{opacity:0}:where([data-sonner-toast][data-visible="false"]){opacity:0;pointer-events:none}:where([data-sonner-toast][data-mounted="true"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}:where([data-sonner-toast][data-removed="true"][data-front="true"][data-swipe-out="false"]){--y: translateY(calc(var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="true"]){--y: translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}:where([data-sonner-toast][data-removed="true"][data-front="false"][data-swipe-out="false"][data-expanded="false"]){--y: translateY(40%);opacity:0;transition:transform .5s,opacity .2s}:where([data-sonner-toast][data-removed="true"][data-front="false"]):before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y, 0px)) translate(var(--swipe-amount-x, 0px));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{0%{transform:var(--y) translate(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translate(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{0%{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width: 600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-theme=light]{--normal-bg: #fff;--normal-border: var(--gray4);--normal-text: var(--gray12);--success-bg: hsl(143, 85%, 96%);--success-border: hsl(145, 92%, 91%);--success-text: hsl(140, 100%, 27%);--info-bg: hsl(208, 100%, 97%);--info-border: hsl(221, 91%, 91%);--info-text: hsl(210, 92%, 45%);--warning-bg: hsl(49, 100%, 97%);--warning-border: hsl(49, 91%, 91%);--warning-text: hsl(31, 92%, 45%);--error-bg: hsl(359, 100%, 97%);--error-border: hsl(359, 100%, 94%);--error-text: hsl(360, 100%, 45%)}[data-sonner-toaster][data-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg: #000;--normal-border: hsl(0, 0%, 20%);--normal-text: var(--gray1)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg: #fff;--normal-border: var(--gray3);--normal-text: var(--gray12)}[data-sonner-toaster][data-theme=dark]{--normal-bg: #000;--normal-bg-hover: hsl(0, 0%, 12%);--normal-border: hsl(0, 0%, 20%);--normal-border-hover: hsl(0, 0%, 25%);--normal-text: var(--gray1);--success-bg: hsl(150, 100%, 6%);--success-border: hsl(147, 100%, 12%);--success-text: hsl(150, 86%, 65%);--info-bg: hsl(215, 100%, 6%);--info-border: hsl(223, 100%, 12%);--info-text: hsl(216, 87%, 65%);--warning-bg: hsl(64, 100%, 6%);--warning-border: hsl(60, 100%, 12%);--warning-text: hsl(46, 87%, 65%);--error-bg: hsl(358, 76%, 10%);--error-border: hsl(357, 89%, 16%);--error-text: hsl(358, 100%, 81%)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success],[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info],[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning],[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error],[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size: 16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:nth-child(1){animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}to{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}to{opacity:.15}}@media (prefers-reduced-motion){[data-sonner-toast],[data-sonner-toast]>*,.sonner-loading-bar{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}
`);
function Di(e) {
    return e.label !== void 0
}
var tw = 3
  , nw = "32px"
  , rw = "16px"
  , Zd = 4e3
  , ow = 356
  , iw = 14
  , sw = 20
  , lw = 200;
function ht(...e) {
    return e.filter(Boolean).join(" ")
}
function aw(e) {
    let[t,n] = e.split("-")
      , r = [];
    return t && r.push(t),
    n && r.push(n),
    r
}
var uw = e => {
    var t, n, r, o, i, s, l, a, u, d, p;
    let {invert: m, toast: f, unstyled: S, interacting: y, setHeights: x, visibleToasts: g, heights: h, index: v, toasts: b, expanded: C, removeToast: E, defaultRichColors: k, closeButton: j, style: O, cancelButtonStyle: _, actionButtonStyle: z, className: D="", descriptionClassName: Q="", duration: M, position: G, gap: $, loadingIcon: V, expandByDefault: P, classNames: T, icons: I, closeButtonAriaLabel: W="Close toast", pauseWhenPageIsHidden: F} = e
      , [K,q] = R.useState(null)
      , [ge,Ne] = R.useState(null)
      , [J,cr] = R.useState(!1)
      , [tn,$n] = R.useState(!1)
      , [nn,dr] = R.useState(!1)
      , [rn,hi] = R.useState(!1)
      , [pl,mi] = R.useState(!1)
      , [hl,co] = R.useState(0)
      , [fr,Nc] = R.useState(0)
      , fo = R.useRef(f.duration || M || Zd)
      , Pc = R.useRef(null)
      , Bn = R.useRef(null)
      , nv = v === 0
      , rv = v + 1 <= g
      , nt = f.type
      , pr = f.dismissible !== !1
      , ov = f.className || ""
      , iv = f.descriptionClassName || ""
      , gi = R.useMemo( () => h.findIndex(B => B.toastId === f.id) || 0, [h, f.id])
      , sv = R.useMemo( () => {
        var B;
        return (B = f.closeButton) != null ? B : j
    }
    , [f.closeButton, j])
      , Tc = R.useMemo( () => f.duration || M || Zd, [f.duration, M])
      , ml = R.useRef(0)
      , hr = R.useRef(0)
      , jc = R.useRef(0)
      , mr = R.useRef(null)
      , [lv,av] = G.split("-")
      , Rc = R.useMemo( () => h.reduce( (B, te, se) => se >= gi ? B : B + te.height, 0), [h, gi])
      , Ac = Q1()
      , uv = f.invert || m
      , gl = nt === "loading";
    hr.current = R.useMemo( () => gi * $ + Rc, [gi, Rc]),
    R.useEffect( () => {
        fo.current = Tc
    }
    , [Tc]),
    R.useEffect( () => {
        cr(!0)
    }
    , []),
    R.useEffect( () => {
        let B = Bn.current;
        if (B) {
            let te = B.getBoundingClientRect().height;
            return Nc(te),
            x(se => [{
                toastId: f.id,
                height: te,
                position: f.position
            }, ...se]),
            () => x(se => se.filter(ct => ct.toastId !== f.id))
        }
    }
    , [x, f.id]),
    R.useLayoutEffect( () => {
        if (!J)
            return;
        let B = Bn.current
          , te = B.style.height;
        B.style.height = "auto";
        let se = B.getBoundingClientRect().height;
        B.style.height = te,
        Nc(se),
        x(ct => ct.find(dt => dt.toastId === f.id) ? ct.map(dt => dt.toastId === f.id ? {
            ...dt,
            height: se
        } : dt) : [{
            toastId: f.id,
            height: se,
            position: f.position
        }, ...ct])
    }
    , [J, f.title, f.description, x, f.id]);
    let on = R.useCallback( () => {
        $n(!0),
        co(hr.current),
        x(B => B.filter(te => te.toastId !== f.id)),
        setTimeout( () => {
            E(f)
        }
        , lw)
    }
    , [f, E, x, hr]);
    R.useEffect( () => {
        if (f.promise && nt === "loading" || f.duration === 1 / 0 || f.type === "loading")
            return;
        let B;
        return C || y || F && Ac ? ( () => {
            if (jc.current < ml.current) {
                let te = new Date().getTime() - ml.current;
                fo.current = fo.current - te
            }
            jc.current = new Date().getTime()
        }
        )() : fo.current !== 1 / 0 && (ml.current = new Date().getTime(),
        B = setTimeout( () => {
            var te;
            (te = f.onAutoClose) == null || te.call(f, f),
            on()
        }
        , fo.current)),
        () => clearTimeout(B)
    }
    , [C, y, f, nt, F, Ac, on]),
    R.useEffect( () => {
        f.delete && on()
    }
    , [on, f.delete]);
    function cv() {
        var B, te, se;
        return I != null && I.loading ? R.createElement("div", {
            className: ht(T == null ? void 0 : T.loader, (B = f == null ? void 0 : f.classNames) == null ? void 0 : B.loader, "sonner-loader"),
            "data-visible": nt === "loading"
        }, I.loading) : V ? R.createElement("div", {
            className: ht(T == null ? void 0 : T.loader, (te = f == null ? void 0 : f.classNames) == null ? void 0 : te.loader, "sonner-loader"),
            "data-visible": nt === "loading"
        }, V) : R.createElement($1, {
            className: ht(T == null ? void 0 : T.loader, (se = f == null ? void 0 : f.classNames) == null ? void 0 : se.loader),
            visible: nt === "loading"
        })
    }
    return R.createElement("li", {
        tabIndex: 0,
        ref: Bn,
        className: ht(D, ov, T == null ? void 0 : T.toast, (t = f == null ? void 0 : f.classNames) == null ? void 0 : t.toast, T == null ? void 0 : T.default, T == null ? void 0 : T[nt], (n = f == null ? void 0 : f.classNames) == null ? void 0 : n[nt]),
        "data-sonner-toast": "",
        "data-rich-colors": (r = f.richColors) != null ? r : k,
        "data-styled": !(f.jsx || f.unstyled || S),
        "data-mounted": J,
        "data-promise": !!f.promise,
        "data-swiped": pl,
        "data-removed": tn,
        "data-visible": rv,
        "data-y-position": lv,
        "data-x-position": av,
        "data-index": v,
        "data-front": nv,
        "data-swiping": nn,
        "data-dismissible": pr,
        "data-type": nt,
        "data-invert": uv,
        "data-swipe-out": rn,
        "data-swipe-direction": ge,
        "data-expanded": !!(C || P && J),
        style: {
            "--index": v,
            "--toasts-before": v,
            "--z-index": b.length - v,
            "--offset": `${tn ? hl : hr.current}px`,
            "--initial-height": P ? "auto" : `${fr}px`,
            ...O,
            ...f.style
        },
        onDragEnd: () => {
            dr(!1),
            q(null),
            mr.current = null
        }
        ,
        onPointerDown: B => {
            gl || !pr || (Pc.current = new Date,
            co(hr.current),
            B.target.setPointerCapture(B.pointerId),
            B.target.tagName !== "BUTTON" && (dr(!0),
            mr.current = {
                x: B.clientX,
                y: B.clientY
            }))
        }
        ,
        onPointerUp: () => {
            var B, te, se, ct;
            if (rn || !pr)
                return;
            mr.current = null;
            let dt = Number(((B = Bn.current) == null ? void 0 : B.style.getPropertyValue("--swipe-amount-x").replace("px", "")) || 0)
              , sn = Number(((te = Bn.current) == null ? void 0 : te.style.getPropertyValue("--swipe-amount-y").replace("px", "")) || 0)
              , Un = new Date().getTime() - ((se = Pc.current) == null ? void 0 : se.getTime())
              , ft = K === "x" ? dt : sn
              , ln = Math.abs(ft) / Un;
            if (Math.abs(ft) >= sw || ln > .11) {
                co(hr.current),
                (ct = f.onDismiss) == null || ct.call(f, f),
                Ne(K === "x" ? dt > 0 ? "right" : "left" : sn > 0 ? "down" : "up"),
                on(),
                hi(!0),
                mi(!1);
                return
            }
            dr(!1),
            q(null)
        }
        ,
        onPointerMove: B => {
            var te, se, ct, dt;
            if (!mr.current || !pr || ((te = window.getSelection()) == null ? void 0 : te.toString().length) > 0)
                return;
            let sn = B.clientY - mr.current.y
              , Un = B.clientX - mr.current.x
              , ft = (se = e.swipeDirections) != null ? se : aw(G);
            !K && (Math.abs(Un) > 1 || Math.abs(sn) > 1) && q(Math.abs(Un) > Math.abs(sn) ? "x" : "y");
            let ln = {
                x: 0,
                y: 0
            };
            K === "y" ? (ft.includes("top") || ft.includes("bottom")) && (ft.includes("top") && sn < 0 || ft.includes("bottom") && sn > 0) && (ln.y = sn) : K === "x" && (ft.includes("left") || ft.includes("right")) && (ft.includes("left") && Un < 0 || ft.includes("right") && Un > 0) && (ln.x = Un),
            (Math.abs(ln.x) > 0 || Math.abs(ln.y) > 0) && mi(!0),
            (ct = Bn.current) == null || ct.style.setProperty("--swipe-amount-x", `${ln.x}px`),
            (dt = Bn.current) == null || dt.style.setProperty("--swipe-amount-y", `${ln.y}px`)
        }
    }, sv && !f.jsx ? R.createElement("button", {
        "aria-label": W,
        "data-disabled": gl,
        "data-close-button": !0,
        onClick: gl || !pr ? () => {}
        : () => {
            var B;
            on(),
            (B = f.onDismiss) == null || B.call(f, f)
        }
        ,
        className: ht(T == null ? void 0 : T.closeButton, (o = f == null ? void 0 : f.classNames) == null ? void 0 : o.closeButton)
    }, (i = I == null ? void 0 : I.close) != null ? i : H1) : null, f.jsx || w.isValidElement(f.title) ? f.jsx ? f.jsx : typeof f.title == "function" ? f.title() : f.title : R.createElement(R.Fragment, null, nt || f.icon || f.promise ? R.createElement("div", {
        "data-icon": "",
        className: ht(T == null ? void 0 : T.icon, (s = f == null ? void 0 : f.classNames) == null ? void 0 : s.icon)
    }, f.promise || f.type === "loading" && !f.icon ? f.icon || cv() : null, f.type !== "loading" ? f.icon || (I == null ? void 0 : I[nt]) || F1(nt) : null) : null, R.createElement("div", {
        "data-content": "",
        className: ht(T == null ? void 0 : T.content, (l = f == null ? void 0 : f.classNames) == null ? void 0 : l.content)
    }, R.createElement("div", {
        "data-title": "",
        className: ht(T == null ? void 0 : T.title, (a = f == null ? void 0 : f.classNames) == null ? void 0 : a.title)
    }, typeof f.title == "function" ? f.title() : f.title), f.description ? R.createElement("div", {
        "data-description": "",
        className: ht(Q, iv, T == null ? void 0 : T.description, (u = f == null ? void 0 : f.classNames) == null ? void 0 : u.description)
    }, typeof f.description == "function" ? f.description() : f.description) : null), w.isValidElement(f.cancel) ? f.cancel : f.cancel && Di(f.cancel) ? R.createElement("button", {
        "data-button": !0,
        "data-cancel": !0,
        style: f.cancelButtonStyle || _,
        onClick: B => {
            var te, se;
            Di(f.cancel) && pr && ((se = (te = f.cancel).onClick) == null || se.call(te, B),
            on())
        }
        ,
        className: ht(T == null ? void 0 : T.cancelButton, (d = f == null ? void 0 : f.classNames) == null ? void 0 : d.cancelButton)
    }, f.cancel.label) : null, w.isValidElement(f.action) ? f.action : f.action && Di(f.action) ? R.createElement("button", {
        "data-button": !0,
        "data-action": !0,
        style: f.actionButtonStyle || z,
        onClick: B => {
            var te, se;
            Di(f.action) && ((se = (te = f.action).onClick) == null || se.call(te, B),
            !B.defaultPrevented && on())
        }
        ,
        className: ht(T == null ? void 0 : T.actionButton, (p = f == null ? void 0 : f.classNames) == null ? void 0 : p.actionButton)
    }, f.action.label) : null))
}
;
function Jd() {
    if (typeof window > "u" || typeof document > "u")
        return "ltr";
    let e = document.documentElement.getAttribute("dir");
    return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e
}
function cw(e, t) {
    let n = {};
    return [e, t].forEach( (r, o) => {
        let i = o === 1
          , s = i ? "--mobile-offset" : "--offset"
          , l = i ? rw : nw;
        function a(u) {
            ["top", "right", "bottom", "left"].forEach(d => {
                n[`${s}-${d}`] = typeof u == "number" ? `${u}px` : u
            }
            )
        }
        typeof r == "number" || typeof r == "string" ? a(r) : typeof r == "object" ? ["top", "right", "bottom", "left"].forEach(u => {
            r[u] === void 0 ? n[`${s}-${u}`] = l : n[`${s}-${u}`] = typeof r[u] == "number" ? `${r[u]}px` : r[u]
        }
        ) : a(l)
    }
    ),
    n
}
var dw = w.forwardRef(function(e, t) {
    let {invert: n, position: r="bottom-right", hotkey: o=["altKey", "KeyT"], expand: i, closeButton: s, className: l, offset: a, mobileOffset: u, theme: d="light", richColors: p, duration: m, style: f, visibleToasts: S=tw, toastOptions: y, dir: x=Jd(), gap: g=iw, loadingIcon: h, icons: v, containerAriaLabel: b="Notifications", pauseWhenPageIsHidden: C} = e
      , [E,k] = R.useState([])
      , j = R.useMemo( () => Array.from(new Set([r].concat(E.filter(F => F.position).map(F => F.position)))), [E, r])
      , [O,_] = R.useState([])
      , [z,D] = R.useState(!1)
      , [Q,M] = R.useState(!1)
      , [G,$] = R.useState(d !== "system" ? d : typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
      , V = R.useRef(null)
      , P = o.join("+").replace(/Key/g, "").replace(/Digit/g, "")
      , T = R.useRef(null)
      , I = R.useRef(!1)
      , W = R.useCallback(F => {
        k(K => {
            var q;
            return (q = K.find(ge => ge.id === F.id)) != null && q.delete || ze.dismiss(F.id),
            K.filter( ({id: ge}) => ge !== F.id)
        }
        )
    }
    , []);
    return R.useEffect( () => ze.subscribe(F => {
        if (F.dismiss) {
            k(K => K.map(q => q.id === F.id ? {
                ...q,
                delete: !0
            } : q));
            return
        }
        setTimeout( () => {
            Kh.flushSync( () => {
                k(K => {
                    let q = K.findIndex(ge => ge.id === F.id);
                    return q !== -1 ? [...K.slice(0, q), {
                        ...K[q],
                        ...F
                    }, ...K.slice(q + 1)] : [F, ...K]
                }
                )
            }
            )
        }
        )
    }
    ), []),
    R.useEffect( () => {
        if (d !== "system") {
            $(d);
            return
        }
        if (d === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? $("dark") : $("light")),
        typeof window > "u")
            return;
        let F = window.matchMedia("(prefers-color-scheme: dark)");
        try {
            F.addEventListener("change", ({matches: K}) => {
                $(K ? "dark" : "light")
            }
            )
        } catch {
            F.addListener( ({matches: q}) => {
                try {
                    $(q ? "dark" : "light")
                } catch (ge) {
                    console.error(ge)
                }
            }
            )
        }
    }
    , [d]),
    R.useEffect( () => {
        E.length <= 1 && D(!1)
    }
    , [E]),
    R.useEffect( () => {
        let F = K => {
            var q, ge;
            o.every(Ne => K[Ne] || K.code === Ne) && (D(!0),
            (q = V.current) == null || q.focus()),
            K.code === "Escape" && (document.activeElement === V.current || (ge = V.current) != null && ge.contains(document.activeElement)) && D(!1)
        }
        ;
        return document.addEventListener("keydown", F),
        () => document.removeEventListener("keydown", F)
    }
    , [o]),
    R.useEffect( () => {
        if (V.current)
            return () => {
                T.current && (T.current.focus({
                    preventScroll: !0
                }),
                T.current = null,
                I.current = !1)
            }
    }
    , [V.current]),
    R.createElement("section", {
        ref: t,
        "aria-label": `${b} ${P}`,
        tabIndex: -1,
        "aria-live": "polite",
        "aria-relevant": "additions text",
        "aria-atomic": "false",
        suppressHydrationWarning: !0
    }, j.map( (F, K) => {
        var q;
        let[ge,Ne] = F.split("-");
        return E.length ? R.createElement("ol", {
            key: F,
            dir: x === "auto" ? Jd() : x,
            tabIndex: -1,
            ref: V,
            className: l,
            "data-sonner-toaster": !0,
            "data-theme": G,
            "data-y-position": ge,
            "data-lifted": z && E.length > 1 && !i,
            "data-x-position": Ne,
            style: {
                "--front-toast-height": `${((q = O[0]) == null ? void 0 : q.height) || 0}px`,
                "--width": `${ow}px`,
                "--gap": `${g}px`,
                ...f,
                ...cw(a, u)
            },
            onBlur: J => {
                I.current && !J.currentTarget.contains(J.relatedTarget) && (I.current = !1,
                T.current && (T.current.focus({
                    preventScroll: !0
                }),
                T.current = null))
            }
            ,
            onFocus: J => {
                J.target instanceof HTMLElement && J.target.dataset.dismissible === "false" || I.current || (I.current = !0,
                T.current = J.relatedTarget)
            }
            ,
            onMouseEnter: () => D(!0),
            onMouseMove: () => D(!0),
            onMouseLeave: () => {
                Q || D(!1)
            }
            ,
            onDragEnd: () => D(!1),
            onPointerDown: J => {
                J.target instanceof HTMLElement && J.target.dataset.dismissible === "false" || M(!0)
            }
            ,
            onPointerUp: () => M(!1)
        }, E.filter(J => !J.position && K === 0 || J.position === F).map( (J, cr) => {
            var tn, $n;
            return R.createElement(uw, {
                key: J.id,
                icons: v,
                index: cr,
                toast: J,
                defaultRichColors: p,
                duration: (tn = y == null ? void 0 : y.duration) != null ? tn : m,
                className: y == null ? void 0 : y.className,
                descriptionClassName: y == null ? void 0 : y.descriptionClassName,
                invert: n,
                visibleToasts: S,
                closeButton: ($n = y == null ? void 0 : y.closeButton) != null ? $n : s,
                interacting: Q,
                position: F,
                style: y == null ? void 0 : y.style,
                unstyled: y == null ? void 0 : y.unstyled,
                classNames: y == null ? void 0 : y.classNames,
                cancelButtonStyle: y == null ? void 0 : y.cancelButtonStyle,
                actionButtonStyle: y == null ? void 0 : y.actionButtonStyle,
                removeToast: W,
                toasts: E.filter(nn => nn.position == J.position),
                heights: O.filter(nn => nn.position == J.position),
                setHeights: _,
                expandByDefault: i,
                gap: g,
                loadingIcon: h,
                expanded: z,
                pauseWhenPageIsHidden: C,
                swipeDirections: e.swipeDirections
            })
        }
        )) : null
    }
    ))
});
const fw = ({...e}) => {
    const {theme: t="system"} = D1();
    return c.jsx(dw, {
        theme: t,
        className: "toaster group",
        toastOptions: {
            classNames: {
                toast: "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
                description: "group-[.toast]:text-muted-foreground",
                actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
                cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground"
            }
        },
        ...e
    })
}
;
var pw = du[" useId ".trim().toString()] || ( () => {}
)
  , hw = 0;
function $m(e) {
    const [t,n] = w.useState(pw());
    return Dt( () => {
        n(r => r ?? String(hw++))
    }
    , [e]),
    t ? `radix-${t}` : ""
}
const mw = ["top", "right", "bottom", "left"]
  , In = Math.min
  , Ke = Math.max
  , Ns = Math.round
  , Fi = Math.floor
  , Lt = e => ({
    x: e,
    y: e
})
  , gw = {
    left: "right",
    right: "left",
    bottom: "top",
    top: "bottom"
}
  , vw = {
    start: "end",
    end: "start"
};
function qa(e, t, n) {
    return Ke(e, In(t, n))
}
function Zt(e, t) {
    return typeof e == "function" ? e(t) : e
}
function Jt(e) {
    return e.split("-")[0]
}
function ao(e) {
    return e.split("-")[1]
}
function ac(e) {
    return e === "x" ? "y" : "x"
}
function uc(e) {
    return e === "y" ? "height" : "width"
}
const yw = new Set(["top", "bottom"]);
function Ot(e) {
    return yw.has(Jt(e)) ? "y" : "x"
}
function cc(e) {
    return ac(Ot(e))
}
function xw(e, t, n) {
    n === void 0 && (n = !1);
    const r = ao(e)
      , o = cc(e)
      , i = uc(o);
    let s = o === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return t.reference[i] > t.floating[i] && (s = Ps(s)),
    [s, Ps(s)]
}
function ww(e) {
    const t = Ps(e);
    return [Xa(e), t, Xa(t)]
}
function Xa(e) {
    return e.replace(/start|end/g, t => vw[t])
}
const ef = ["left", "right"]
  , tf = ["right", "left"]
  , Sw = ["top", "bottom"]
  , bw = ["bottom", "top"];
function Cw(e, t, n) {
    switch (e) {
    case "top":
    case "bottom":
        return n ? t ? tf : ef : t ? ef : tf;
    case "left":
    case "right":
        return t ? Sw : bw;
    default:
        return []
    }
}
function Ew(e, t, n, r) {
    const o = ao(e);
    let i = Cw(Jt(e), n === "start", r);
    return o && (i = i.map(s => s + "-" + o),
    t && (i = i.concat(i.map(Xa)))),
    i
}
function Ps(e) {
    return e.replace(/left|right|bottom|top/g, t => gw[t])
}
function kw(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}
function Bm(e) {
    return typeof e != "number" ? kw(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}
function Ts(e) {
    const {x: t, y: n, width: r, height: o} = e;
    return {
        width: r,
        height: o,
        top: n,
        left: t,
        right: t + r,
        bottom: n + o,
        x: t,
        y: n
    }
}
function nf(e, t, n) {
    let {reference: r, floating: o} = e;
    const i = Ot(t)
      , s = cc(t)
      , l = uc(s)
      , a = Jt(t)
      , u = i === "y"
      , d = r.x + r.width / 2 - o.width / 2
      , p = r.y + r.height / 2 - o.height / 2
      , m = r[l] / 2 - o[l] / 2;
    let f;
    switch (a) {
    case "top":
        f = {
            x: d,
            y: r.y - o.height
        };
        break;
    case "bottom":
        f = {
            x: d,
            y: r.y + r.height
        };
        break;
    case "right":
        f = {
            x: r.x + r.width,
            y: p
        };
        break;
    case "left":
        f = {
            x: r.x - o.width,
            y: p
        };
        break;
    default:
        f = {
            x: r.x,
            y: r.y
        }
    }
    switch (ao(t)) {
    case "start":
        f[s] -= m * (n && u ? -1 : 1);
        break;
    case "end":
        f[s] += m * (n && u ? -1 : 1);
        break
    }
    return f
}
const Nw = async (e, t, n) => {
    const {placement: r="bottom", strategy: o="absolute", middleware: i=[], platform: s} = n
      , l = i.filter(Boolean)
      , a = await (s.isRTL == null ? void 0 : s.isRTL(t));
    let u = await s.getElementRects({
        reference: e,
        floating: t,
        strategy: o
    })
      , {x: d, y: p} = nf(u, r, a)
      , m = r
      , f = {}
      , S = 0;
    for (let y = 0; y < l.length; y++) {
        const {name: x, fn: g} = l[y]
          , {x: h, y: v, data: b, reset: C} = await g({
            x: d,
            y: p,
            initialPlacement: r,
            placement: m,
            strategy: o,
            middlewareData: f,
            rects: u,
            platform: s,
            elements: {
                reference: e,
                floating: t
            }
        });
        d = h ?? d,
        p = v ?? p,
        f = {
            ...f,
            [x]: {
                ...f[x],
                ...b
            }
        },
        C && S <= 50 && (S++,
        typeof C == "object" && (C.placement && (m = C.placement),
        C.rects && (u = C.rects === !0 ? await s.getElementRects({
            reference: e,
            floating: t,
            strategy: o
        }) : C.rects),
        {x: d, y: p} = nf(u, m, a)),
        y = -1)
    }
    return {
        x: d,
        y: p,
        placement: m,
        strategy: o,
        middlewareData: f
    }
}
;
async function ei(e, t) {
    var n;
    t === void 0 && (t = {});
    const {x: r, y: o, platform: i, rects: s, elements: l, strategy: a} = e
      , {boundary: u="clippingAncestors", rootBoundary: d="viewport", elementContext: p="floating", altBoundary: m=!1, padding: f=0} = Zt(t, e)
      , S = Bm(f)
      , x = l[m ? p === "floating" ? "reference" : "floating" : p]
      , g = Ts(await i.getClippingRect({
        element: (n = await (i.isElement == null ? void 0 : i.isElement(x))) == null || n ? x : x.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(l.floating)),
        boundary: u,
        rootBoundary: d,
        strategy: a
    }))
      , h = p === "floating" ? {
        x: r,
        y: o,
        width: s.floating.width,
        height: s.floating.height
    } : s.reference
      , v = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(l.floating))
      , b = await (i.isElement == null ? void 0 : i.isElement(v)) ? await (i.getScale == null ? void 0 : i.getScale(v)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }
      , C = Ts(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: l,
        rect: h,
        offsetParent: v,
        strategy: a
    }) : h);
    return {
        top: (g.top - C.top + S.top) / b.y,
        bottom: (C.bottom - g.bottom + S.bottom) / b.y,
        left: (g.left - C.left + S.left) / b.x,
        right: (C.right - g.right + S.right) / b.x
    }
}
const Pw = e => ({
    name: "arrow",
    options: e,
    async fn(t) {
        const {x: n, y: r, placement: o, rects: i, platform: s, elements: l, middlewareData: a} = t
          , {element: u, padding: d=0} = Zt(e, t) || {};
        if (u == null)
            return {};
        const p = Bm(d)
          , m = {
            x: n,
            y: r
        }
          , f = cc(o)
          , S = uc(f)
          , y = await s.getDimensions(u)
          , x = f === "y"
          , g = x ? "top" : "left"
          , h = x ? "bottom" : "right"
          , v = x ? "clientHeight" : "clientWidth"
          , b = i.reference[S] + i.reference[f] - m[f] - i.floating[S]
          , C = m[f] - i.reference[f]
          , E = await (s.getOffsetParent == null ? void 0 : s.getOffsetParent(u));
        let k = E ? E[v] : 0;
        (!k || !await (s.isElement == null ? void 0 : s.isElement(E))) && (k = l.floating[v] || i.floating[S]);
        const j = b / 2 - C / 2
          , O = k / 2 - y[S] / 2 - 1
          , _ = In(p[g], O)
          , z = In(p[h], O)
          , D = _
          , Q = k - y[S] - z
          , M = k / 2 - y[S] / 2 + j
          , G = qa(D, M, Q)
          , $ = !a.arrow && ao(o) != null && M !== G && i.reference[S] / 2 - (M < D ? _ : z) - y[S] / 2 < 0
          , V = $ ? M < D ? M - D : M - Q : 0;
        return {
            [f]: m[f] + V,
            data: {
                [f]: G,
                centerOffset: M - G - V,
                ...$ && {
                    alignmentOffset: V
                }
            },
            reset: $
        }
    }
})
  , Tw = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "flip",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, middlewareData: i, rects: s, initialPlacement: l, platform: a, elements: u} = t
              , {mainAxis: d=!0, crossAxis: p=!0, fallbackPlacements: m, fallbackStrategy: f="bestFit", fallbackAxisSideDirection: S="none", flipAlignment: y=!0, ...x} = Zt(e, t);
            if ((n = i.arrow) != null && n.alignmentOffset)
                return {};
            const g = Jt(o)
              , h = Ot(l)
              , v = Jt(l) === l
              , b = await (a.isRTL == null ? void 0 : a.isRTL(u.floating))
              , C = m || (v || !y ? [Ps(l)] : ww(l))
              , E = S !== "none";
            !m && E && C.push(...Ew(l, y, S, b));
            const k = [l, ...C]
              , j = await ei(t, x)
              , O = [];
            let _ = ((r = i.flip) == null ? void 0 : r.overflows) || [];
            if (d && O.push(j[g]),
            p) {
                const M = xw(o, s, b);
                O.push(j[M[0]], j[M[1]])
            }
            if (_ = [..._, {
                placement: o,
                overflows: O
            }],
            !O.every(M => M <= 0)) {
                var z, D;
                const M = (((z = i.flip) == null ? void 0 : z.index) || 0) + 1
                  , G = k[M];
                if (G && (!(p === "alignment" ? h !== Ot(G) : !1) || _.every(P => P.overflows[0] > 0 && Ot(P.placement) === h)))
                    return {
                        data: {
                            index: M,
                            overflows: _
                        },
                        reset: {
                            placement: G
                        }
                    };
                let $ = (D = _.filter(V => V.overflows[0] <= 0).sort( (V, P) => V.overflows[1] - P.overflows[1])[0]) == null ? void 0 : D.placement;
                if (!$)
                    switch (f) {
                    case "bestFit":
                        {
                            var Q;
                            const V = (Q = _.filter(P => {
                                if (E) {
                                    const T = Ot(P.placement);
                                    return T === h || T === "y"
                                }
                                return !0
                            }
                            ).map(P => [P.placement, P.overflows.filter(T => T > 0).reduce( (T, I) => T + I, 0)]).sort( (P, T) => P[1] - T[1])[0]) == null ? void 0 : Q[0];
                            V && ($ = V);
                            break
                        }
                    case "initialPlacement":
                        $ = l;
                        break
                    }
                if (o !== $)
                    return {
                        reset: {
                            placement: $
                        }
                    }
            }
            return {}
        }
    }
};
function rf(e, t) {
    return {
        top: e.top - t.height,
        right: e.right - t.width,
        bottom: e.bottom - t.height,
        left: e.left - t.width
    }
}
function of(e) {
    return mw.some(t => e[t] >= 0)
}
const jw = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "hide",
        options: e,
        async fn(t) {
            const {rects: n} = t
              , {strategy: r="referenceHidden", ...o} = Zt(e, t);
            switch (r) {
            case "referenceHidden":
                {
                    const i = await ei(t, {
                        ...o,
                        elementContext: "reference"
                    })
                      , s = rf(i, n.reference);
                    return {
                        data: {
                            referenceHiddenOffsets: s,
                            referenceHidden: of(s)
                        }
                    }
                }
            case "escaped":
                {
                    const i = await ei(t, {
                        ...o,
                        altBoundary: !0
                    })
                      , s = rf(i, n.floating);
                    return {
                        data: {
                            escapedOffsets: s,
                            escaped: of(s)
                        }
                    }
                }
            default:
                return {}
            }
        }
    }
}
  , Um = new Set(["left", "top"]);
async function Rw(e, t) {
    const {placement: n, platform: r, elements: o} = e
      , i = await (r.isRTL == null ? void 0 : r.isRTL(o.floating))
      , s = Jt(n)
      , l = ao(n)
      , a = Ot(n) === "y"
      , u = Um.has(s) ? -1 : 1
      , d = i && a ? -1 : 1
      , p = Zt(t, e);
    let {mainAxis: m, crossAxis: f, alignmentAxis: S} = typeof p == "number" ? {
        mainAxis: p,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: p.mainAxis || 0,
        crossAxis: p.crossAxis || 0,
        alignmentAxis: p.alignmentAxis
    };
    return l && typeof S == "number" && (f = l === "end" ? S * -1 : S),
    a ? {
        x: f * d,
        y: m * u
    } : {
        x: m * u,
        y: f * d
    }
}
const Aw = function(e) {
    return e === void 0 && (e = 0),
    {
        name: "offset",
        options: e,
        async fn(t) {
            var n, r;
            const {x: o, y: i, placement: s, middlewareData: l} = t
              , a = await Rw(t, e);
            return s === ((n = l.offset) == null ? void 0 : n.placement) && (r = l.arrow) != null && r.alignmentOffset ? {} : {
                x: o + a.x,
                y: i + a.y,
                data: {
                    ...a,
                    placement: s
                }
            }
        }
    }
}
  , _w = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "shift",
        options: e,
        async fn(t) {
            const {x: n, y: r, placement: o} = t
              , {mainAxis: i=!0, crossAxis: s=!1, limiter: l={
                fn: x => {
                    let {x: g, y: h} = x;
                    return {
                        x: g,
                        y: h
                    }
                }
            }, ...a} = Zt(e, t)
              , u = {
                x: n,
                y: r
            }
              , d = await ei(t, a)
              , p = Ot(Jt(o))
              , m = ac(p);
            let f = u[m]
              , S = u[p];
            if (i) {
                const x = m === "y" ? "top" : "left"
                  , g = m === "y" ? "bottom" : "right"
                  , h = f + d[x]
                  , v = f - d[g];
                f = qa(h, f, v)
            }
            if (s) {
                const x = p === "y" ? "top" : "left"
                  , g = p === "y" ? "bottom" : "right"
                  , h = S + d[x]
                  , v = S - d[g];
                S = qa(h, S, v)
            }
            const y = l.fn({
                ...t,
                [m]: f,
                [p]: S
            });
            return {
                ...y,
                data: {
                    x: y.x - n,
                    y: y.y - r,
                    enabled: {
                        [m]: i,
                        [p]: s
                    }
                }
            }
        }
    }
}
  , Ow = function(e) {
    return e === void 0 && (e = {}),
    {
        options: e,
        fn(t) {
            const {x: n, y: r, placement: o, rects: i, middlewareData: s} = t
              , {offset: l=0, mainAxis: a=!0, crossAxis: u=!0} = Zt(e, t)
              , d = {
                x: n,
                y: r
            }
              , p = Ot(o)
              , m = ac(p);
            let f = d[m]
              , S = d[p];
            const y = Zt(l, t)
              , x = typeof y == "number" ? {
                mainAxis: y,
                crossAxis: 0
            } : {
                mainAxis: 0,
                crossAxis: 0,
                ...y
            };
            if (a) {
                const v = m === "y" ? "height" : "width"
                  , b = i.reference[m] - i.floating[v] + x.mainAxis
                  , C = i.reference[m] + i.reference[v] - x.mainAxis;
                f < b ? f = b : f > C && (f = C)
            }
            if (u) {
                var g, h;
                const v = m === "y" ? "width" : "height"
                  , b = Um.has(Jt(o))
                  , C = i.reference[p] - i.floating[v] + (b && ((g = s.offset) == null ? void 0 : g[p]) || 0) + (b ? 0 : x.crossAxis)
                  , E = i.reference[p] + i.reference[v] + (b ? 0 : ((h = s.offset) == null ? void 0 : h[p]) || 0) - (b ? x.crossAxis : 0);
                S < C ? S = C : S > E && (S = E)
            }
            return {
                [m]: f,
                [p]: S
            }
        }
    }
}
  , Mw = function(e) {
    return e === void 0 && (e = {}),
    {
        name: "size",
        options: e,
        async fn(t) {
            var n, r;
            const {placement: o, rects: i, platform: s, elements: l} = t
              , {apply: a= () => {}
            , ...u} = Zt(e, t)
              , d = await ei(t, u)
              , p = Jt(o)
              , m = ao(o)
              , f = Ot(o) === "y"
              , {width: S, height: y} = i.floating;
            let x, g;
            p === "top" || p === "bottom" ? (x = p,
            g = m === (await (s.isRTL == null ? void 0 : s.isRTL(l.floating)) ? "start" : "end") ? "left" : "right") : (g = p,
            x = m === "end" ? "top" : "bottom");
            const h = y - d.top - d.bottom
              , v = S - d.left - d.right
              , b = In(y - d[x], h)
              , C = In(S - d[g], v)
              , E = !t.middlewareData.shift;
            let k = b
              , j = C;
            if ((n = t.middlewareData.shift) != null && n.enabled.x && (j = v),
            (r = t.middlewareData.shift) != null && r.enabled.y && (k = h),
            E && !m) {
                const _ = Ke(d.left, 0)
                  , z = Ke(d.right, 0)
                  , D = Ke(d.top, 0)
                  , Q = Ke(d.bottom, 0);
                f ? j = S - 2 * (_ !== 0 || z !== 0 ? _ + z : Ke(d.left, d.right)) : k = y - 2 * (D !== 0 || Q !== 0 ? D + Q : Ke(d.top, d.bottom))
            }
            await a({
                ...t,
                availableWidth: j,
                availableHeight: k
            });
            const O = await s.getDimensions(l.floating);
            return S !== O.width || y !== O.height ? {
                reset: {
                    rects: !0
                }
            } : {}
        }
    }
};
function el() {
    return typeof window < "u"
}
function uo(e) {
    return Vm(e) ? (e.nodeName || "").toLowerCase() : "#document"
}
function qe(e) {
    var t;
    return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window
}
function zt(e) {
    var t;
    return (t = (Vm(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : t.documentElement
}
function Vm(e) {
    return el() ? e instanceof Node || e instanceof qe(e).Node : !1
}
function Et(e) {
    return el() ? e instanceof Element || e instanceof qe(e).Element : !1
}
function Ft(e) {
    return el() ? e instanceof HTMLElement || e instanceof qe(e).HTMLElement : !1
}
function sf(e) {
    return !el() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof qe(e).ShadowRoot
}
const Iw = new Set(["inline", "contents"]);
function pi(e) {
    const {overflow: t, overflowX: n, overflowY: r, display: o} = kt(e);
    return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && !Iw.has(o)
}
const Lw = new Set(["table", "td", "th"]);
function Dw(e) {
    return Lw.has(uo(e))
}
const Fw = [":popover-open", ":modal"];
function tl(e) {
    return Fw.some(t => {
        try {
            return e.matches(t)
        } catch {
            return !1
        }
    }
    )
}
const zw = ["transform", "translate", "scale", "rotate", "perspective"]
  , $w = ["transform", "translate", "scale", "rotate", "perspective", "filter"]
  , Bw = ["paint", "layout", "strict", "content"];
function dc(e) {
    const t = fc()
      , n = Et(e) ? kt(e) : e;
    return zw.some(r => n[r] ? n[r] !== "none" : !1) || (n.containerType ? n.containerType !== "normal" : !1) || !t && (n.backdropFilter ? n.backdropFilter !== "none" : !1) || !t && (n.filter ? n.filter !== "none" : !1) || $w.some(r => (n.willChange || "").includes(r)) || Bw.some(r => (n.contain || "").includes(r))
}
function Uw(e) {
    let t = Ln(e);
    for (; Ft(t) && !Jr(t); ) {
        if (dc(t))
            return t;
        if (tl(t))
            return null;
        t = Ln(t)
    }
    return null
}
function fc() {
    return typeof CSS > "u" || !CSS.supports ? !1 : CSS.supports("-webkit-backdrop-filter", "none")
}
const Vw = new Set(["html", "body", "#document"]);
function Jr(e) {
    return Vw.has(uo(e))
}
function kt(e) {
    return qe(e).getComputedStyle(e)
}
function nl(e) {
    return Et(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}
function Ln(e) {
    if (uo(e) === "html")
        return e;
    const t = e.assignedSlot || e.parentNode || sf(e) && e.host || zt(e);
    return sf(t) ? t.host : t
}
function Wm(e) {
    const t = Ln(e);
    return Jr(t) ? e.ownerDocument ? e.ownerDocument.body : e.body : Ft(t) && pi(t) ? t : Wm(t)
}
function ti(e, t, n) {
    var r;
    t === void 0 && (t = []),
    n === void 0 && (n = !0);
    const o = Wm(e)
      , i = o === ((r = e.ownerDocument) == null ? void 0 : r.body)
      , s = qe(o);
    if (i) {
        const l = Za(s);
        return t.concat(s, s.visualViewport || [], pi(o) ? o : [], l && n ? ti(l) : [])
    }
    return t.concat(o, ti(o, [], n))
}
function Za(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}
function Hm(e) {
    const t = kt(e);
    let n = parseFloat(t.width) || 0
      , r = parseFloat(t.height) || 0;
    const o = Ft(e)
      , i = o ? e.offsetWidth : n
      , s = o ? e.offsetHeight : r
      , l = Ns(n) !== i || Ns(r) !== s;
    return l && (n = i,
    r = s),
    {
        width: n,
        height: r,
        $: l
    }
}
function pc(e) {
    return Et(e) ? e : e.contextElement
}
function Lr(e) {
    const t = pc(e);
    if (!Ft(t))
        return Lt(1);
    const n = t.getBoundingClientRect()
      , {width: r, height: o, $: i} = Hm(t);
    let s = (i ? Ns(n.width) : n.width) / r
      , l = (i ? Ns(n.height) : n.height) / o;
    return (!s || !Number.isFinite(s)) && (s = 1),
    (!l || !Number.isFinite(l)) && (l = 1),
    {
        x: s,
        y: l
    }
}
const Ww = Lt(0);
function Qm(e) {
    const t = qe(e);
    return !fc() || !t.visualViewport ? Ww : {
        x: t.visualViewport.offsetLeft,
        y: t.visualViewport.offsetTop
    }
}
function Hw(e, t, n) {
    return t === void 0 && (t = !1),
    !n || t && n !== qe(e) ? !1 : t
}
function lr(e, t, n, r) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !1);
    const o = e.getBoundingClientRect()
      , i = pc(e);
    let s = Lt(1);
    t && (r ? Et(r) && (s = Lr(r)) : s = Lr(e));
    const l = Hw(i, n, r) ? Qm(i) : Lt(0);
    let a = (o.left + l.x) / s.x
      , u = (o.top + l.y) / s.y
      , d = o.width / s.x
      , p = o.height / s.y;
    if (i) {
        const m = qe(i)
          , f = r && Et(r) ? qe(r) : r;
        let S = m
          , y = Za(S);
        for (; y && r && f !== S; ) {
            const x = Lr(y)
              , g = y.getBoundingClientRect()
              , h = kt(y)
              , v = g.left + (y.clientLeft + parseFloat(h.paddingLeft)) * x.x
              , b = g.top + (y.clientTop + parseFloat(h.paddingTop)) * x.y;
            a *= x.x,
            u *= x.y,
            d *= x.x,
            p *= x.y,
            a += v,
            u += b,
            S = qe(y),
            y = Za(S)
        }
    }
    return Ts({
        width: d,
        height: p,
        x: a,
        y: u
    })
}
function hc(e, t) {
    const n = nl(e).scrollLeft;
    return t ? t.left + n : lr(zt(e)).left + n
}
function Km(e, t, n) {
    n === void 0 && (n = !1);
    const r = e.getBoundingClientRect()
      , o = r.left + t.scrollLeft - (n ? 0 : hc(e, r))
      , i = r.top + t.scrollTop;
    return {
        x: o,
        y: i
    }
}
function Qw(e) {
    let {elements: t, rect: n, offsetParent: r, strategy: o} = e;
    const i = o === "fixed"
      , s = zt(r)
      , l = t ? tl(t.floating) : !1;
    if (r === s || l && i)
        return n;
    let a = {
        scrollLeft: 0,
        scrollTop: 0
    }
      , u = Lt(1);
    const d = Lt(0)
      , p = Ft(r);
    if ((p || !p && !i) && ((uo(r) !== "body" || pi(s)) && (a = nl(r)),
    Ft(r))) {
        const f = lr(r);
        u = Lr(r),
        d.x = f.x + r.clientLeft,
        d.y = f.y + r.clientTop
    }
    const m = s && !p && !i ? Km(s, a, !0) : Lt(0);
    return {
        width: n.width * u.x,
        height: n.height * u.y,
        x: n.x * u.x - a.scrollLeft * u.x + d.x + m.x,
        y: n.y * u.y - a.scrollTop * u.y + d.y + m.y
    }
}
function Kw(e) {
    return Array.from(e.getClientRects())
}
function Yw(e) {
    const t = zt(e)
      , n = nl(e)
      , r = e.ownerDocument.body
      , o = Ke(t.scrollWidth, t.clientWidth, r.scrollWidth, r.clientWidth)
      , i = Ke(t.scrollHeight, t.clientHeight, r.scrollHeight, r.clientHeight);
    let s = -n.scrollLeft + hc(e);
    const l = -n.scrollTop;
    return kt(r).direction === "rtl" && (s += Ke(t.clientWidth, r.clientWidth) - o),
    {
        width: o,
        height: i,
        x: s,
        y: l
    }
}
function Gw(e, t) {
    const n = qe(e)
      , r = zt(e)
      , o = n.visualViewport;
    let i = r.clientWidth
      , s = r.clientHeight
      , l = 0
      , a = 0;
    if (o) {
        i = o.width,
        s = o.height;
        const u = fc();
        (!u || u && t === "fixed") && (l = o.offsetLeft,
        a = o.offsetTop)
    }
    return {
        width: i,
        height: s,
        x: l,
        y: a
    }
}
const qw = new Set(["absolute", "fixed"]);
function Xw(e, t) {
    const n = lr(e, !0, t === "fixed")
      , r = n.top + e.clientTop
      , o = n.left + e.clientLeft
      , i = Ft(e) ? Lr(e) : Lt(1)
      , s = e.clientWidth * i.x
      , l = e.clientHeight * i.y
      , a = o * i.x
      , u = r * i.y;
    return {
        width: s,
        height: l,
        x: a,
        y: u
    }
}
function lf(e, t, n) {
    let r;
    if (t === "viewport")
        r = Gw(e, n);
    else if (t === "document")
        r = Yw(zt(e));
    else if (Et(t))
        r = Xw(t, n);
    else {
        const o = Qm(e);
        r = {
            x: t.x - o.x,
            y: t.y - o.y,
            width: t.width,
            height: t.height
        }
    }
    return Ts(r)
}
function Ym(e, t) {
    const n = Ln(e);
    return n === t || !Et(n) || Jr(n) ? !1 : kt(n).position === "fixed" || Ym(n, t)
}
function Zw(e, t) {
    const n = t.get(e);
    if (n)
        return n;
    let r = ti(e, [], !1).filter(l => Et(l) && uo(l) !== "body")
      , o = null;
    const i = kt(e).position === "fixed";
    let s = i ? Ln(e) : e;
    for (; Et(s) && !Jr(s); ) {
        const l = kt(s)
          , a = dc(s);
        !a && l.position === "fixed" && (o = null),
        (i ? !a && !o : !a && l.position === "static" && !!o && qw.has(o.position) || pi(s) && !a && Ym(e, s)) ? r = r.filter(d => d !== s) : o = l,
        s = Ln(s)
    }
    return t.set(e, r),
    r
}
function Jw(e) {
    let {element: t, boundary: n, rootBoundary: r, strategy: o} = e;
    const s = [...n === "clippingAncestors" ? tl(t) ? [] : Zw(t, this._c) : [].concat(n), r]
      , l = s[0]
      , a = s.reduce( (u, d) => {
        const p = lf(t, d, o);
        return u.top = Ke(p.top, u.top),
        u.right = In(p.right, u.right),
        u.bottom = In(p.bottom, u.bottom),
        u.left = Ke(p.left, u.left),
        u
    }
    , lf(t, l, o));
    return {
        width: a.right - a.left,
        height: a.bottom - a.top,
        x: a.left,
        y: a.top
    }
}
function eS(e) {
    const {width: t, height: n} = Hm(e);
    return {
        width: t,
        height: n
    }
}
function tS(e, t, n) {
    const r = Ft(t)
      , o = zt(t)
      , i = n === "fixed"
      , s = lr(e, !0, i, t);
    let l = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const a = Lt(0);
    function u() {
        a.x = hc(o)
    }
    if (r || !r && !i)
        if ((uo(t) !== "body" || pi(o)) && (l = nl(t)),
        r) {
            const f = lr(t, !0, i, t);
            a.x = f.x + t.clientLeft,
            a.y = f.y + t.clientTop
        } else
            o && u();
    i && !r && o && u();
    const d = o && !r && !i ? Km(o, l) : Lt(0)
      , p = s.left + l.scrollLeft - a.x - d.x
      , m = s.top + l.scrollTop - a.y - d.y;
    return {
        x: p,
        y: m,
        width: s.width,
        height: s.height
    }
}
function Yl(e) {
    return kt(e).position === "static"
}
function af(e, t) {
    if (!Ft(e) || kt(e).position === "fixed")
        return null;
    if (t)
        return t(e);
    let n = e.offsetParent;
    return zt(e) === n && (n = n.ownerDocument.body),
    n
}
function Gm(e, t) {
    const n = qe(e);
    if (tl(e))
        return n;
    if (!Ft(e)) {
        let o = Ln(e);
        for (; o && !Jr(o); ) {
            if (Et(o) && !Yl(o))
                return o;
            o = Ln(o)
        }
        return n
    }
    let r = af(e, t);
    for (; r && Dw(r) && Yl(r); )
        r = af(r, t);
    return r && Jr(r) && Yl(r) && !dc(r) ? n : r || Uw(e) || n
}
const nS = async function(e) {
    const t = this.getOffsetParent || Gm
      , n = this.getDimensions
      , r = await n(e.floating);
    return {
        reference: tS(e.reference, await t(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};
function rS(e) {
    return kt(e).direction === "rtl"
}
const oS = {
    convertOffsetParentRelativeRectToViewportRelativeRect: Qw,
    getDocumentElement: zt,
    getClippingRect: Jw,
    getOffsetParent: Gm,
    getElementRects: nS,
    getClientRects: Kw,
    getDimensions: eS,
    getScale: Lr,
    isElement: Et,
    isRTL: rS
};
function qm(e, t) {
    return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height
}
function iS(e, t) {
    let n = null, r;
    const o = zt(e);
    function i() {
        var l;
        clearTimeout(r),
        (l = n) == null || l.disconnect(),
        n = null
    }
    function s(l, a) {
        l === void 0 && (l = !1),
        a === void 0 && (a = 1),
        i();
        const u = e.getBoundingClientRect()
          , {left: d, top: p, width: m, height: f} = u;
        if (l || t(),
        !m || !f)
            return;
        const S = Fi(p)
          , y = Fi(o.clientWidth - (d + m))
          , x = Fi(o.clientHeight - (p + f))
          , g = Fi(d)
          , v = {
            rootMargin: -S + "px " + -y + "px " + -x + "px " + -g + "px",
            threshold: Ke(0, In(1, a)) || 1
        };
        let b = !0;
        function C(E) {
            const k = E[0].intersectionRatio;
            if (k !== a) {
                if (!b)
                    return s();
                k ? s(!1, k) : r = setTimeout( () => {
                    s(!1, 1e-7)
                }
                , 1e3)
            }
            k === 1 && !qm(u, e.getBoundingClientRect()) && s(),
            b = !1
        }
        try {
            n = new IntersectionObserver(C,{
                ...v,
                root: o.ownerDocument
            })
        } catch {
            n = new IntersectionObserver(C,v)
        }
        n.observe(e)
    }
    return s(!0),
    i
}
function sS(e, t, n, r) {
    r === void 0 && (r = {});
    const {ancestorScroll: o=!0, ancestorResize: i=!0, elementResize: s=typeof ResizeObserver == "function", layoutShift: l=typeof IntersectionObserver == "function", animationFrame: a=!1} = r
      , u = pc(e)
      , d = o || i ? [...u ? ti(u) : [], ...ti(t)] : [];
    d.forEach(g => {
        o && g.addEventListener("scroll", n, {
            passive: !0
        }),
        i && g.addEventListener("resize", n)
    }
    );
    const p = u && l ? iS(u, n) : null;
    let m = -1
      , f = null;
    s && (f = new ResizeObserver(g => {
        let[h] = g;
        h && h.target === u && f && (f.unobserve(t),
        cancelAnimationFrame(m),
        m = requestAnimationFrame( () => {
            var v;
            (v = f) == null || v.observe(t)
        }
        )),
        n()
    }
    ),
    u && !a && f.observe(u),
    f.observe(t));
    let S, y = a ? lr(e) : null;
    a && x();
    function x() {
        const g = lr(e);
        y && !qm(y, g) && n(),
        y = g,
        S = requestAnimationFrame(x)
    }
    return n(),
    () => {
        var g;
        d.forEach(h => {
            o && h.removeEventListener("scroll", n),
            i && h.removeEventListener("resize", n)
        }
        ),
        p == null || p(),
        (g = f) == null || g.disconnect(),
        f = null,
        a && cancelAnimationFrame(S)
    }
}
const lS = Aw
  , aS = _w
  , uS = Tw
  , cS = Mw
  , dS = jw
  , uf = Pw
  , fS = Ow
  , pS = (e, t, n) => {
    const r = new Map
      , o = {
        platform: oS,
        ...n
    }
      , i = {
        ...o.platform,
        _c: r
    };
    return Nw(e, t, {
        ...o,
        platform: i
    })
}
;
var hS = typeof document < "u"
  , mS = function() {}
  , es = hS ? w.useLayoutEffect : mS;
function js(e, t) {
    if (e === t)
        return !0;
    if (typeof e != typeof t)
        return !1;
    if (typeof e == "function" && e.toString() === t.toString())
        return !0;
    let n, r, o;
    if (e && t && typeof e == "object") {
        if (Array.isArray(e)) {
            if (n = e.length,
            n !== t.length)
                return !1;
            for (r = n; r-- !== 0; )
                if (!js(e[r], t[r]))
                    return !1;
            return !0
        }
        if (o = Object.keys(e),
        n = o.length,
        n !== Object.keys(t).length)
            return !1;
        for (r = n; r-- !== 0; )
            if (!{}.hasOwnProperty.call(t, o[r]))
                return !1;
        for (r = n; r-- !== 0; ) {
            const i = o[r];
            if (!(i === "_owner" && e.$$typeof) && !js(e[i], t[i]))
                return !1
        }
        return !0
    }
    return e !== e && t !== t
}
function Xm(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}
function cf(e, t) {
    const n = Xm(e);
    return Math.round(t * n) / n
}
function Gl(e) {
    const t = w.useRef(e);
    return es( () => {
        t.current = e
    }
    ),
    t
}
function gS(e) {
    e === void 0 && (e = {});
    const {placement: t="bottom", strategy: n="absolute", middleware: r=[], platform: o, elements: {reference: i, floating: s}={}, transform: l=!0, whileElementsMounted: a, open: u} = e
      , [d,p] = w.useState({
        x: 0,
        y: 0,
        strategy: n,
        placement: t,
        middlewareData: {},
        isPositioned: !1
    })
      , [m,f] = w.useState(r);
    js(m, r) || f(r);
    const [S,y] = w.useState(null)
      , [x,g] = w.useState(null)
      , h = w.useCallback(P => {
        P !== E.current && (E.current = P,
        y(P))
    }
    , [])
      , v = w.useCallback(P => {
        P !== k.current && (k.current = P,
        g(P))
    }
    , [])
      , b = i || S
      , C = s || x
      , E = w.useRef(null)
      , k = w.useRef(null)
      , j = w.useRef(d)
      , O = a != null
      , _ = Gl(a)
      , z = Gl(o)
      , D = Gl(u)
      , Q = w.useCallback( () => {
        if (!E.current || !k.current)
            return;
        const P = {
            placement: t,
            strategy: n,
            middleware: m
        };
        z.current && (P.platform = z.current),
        pS(E.current, k.current, P).then(T => {
            const I = {
                ...T,
                isPositioned: D.current !== !1
            };
            M.current && !js(j.current, I) && (j.current = I,
            di.flushSync( () => {
                p(I)
            }
            ))
        }
        )
    }
    , [m, t, n, z, D]);
    es( () => {
        u === !1 && j.current.isPositioned && (j.current.isPositioned = !1,
        p(P => ({
            ...P,
            isPositioned: !1
        })))
    }
    , [u]);
    const M = w.useRef(!1);
    es( () => (M.current = !0,
    () => {
        M.current = !1
    }
    ), []),
    es( () => {
        if (b && (E.current = b),
        C && (k.current = C),
        b && C) {
            if (_.current)
                return _.current(b, C, Q);
            Q()
        }
    }
    , [b, C, Q, _, O]);
    const G = w.useMemo( () => ({
        reference: E,
        floating: k,
        setReference: h,
        setFloating: v
    }), [h, v])
      , $ = w.useMemo( () => ({
        reference: b,
        floating: C
    }), [b, C])
      , V = w.useMemo( () => {
        const P = {
            position: n,
            left: 0,
            top: 0
        };
        if (!$.floating)
            return P;
        const T = cf($.floating, d.x)
          , I = cf($.floating, d.y);
        return l ? {
            ...P,
            transform: "translate(" + T + "px, " + I + "px)",
            ...Xm($.floating) >= 1.5 && {
                willChange: "transform"
            }
        } : {
            position: n,
            left: T,
            top: I
        }
    }
    , [n, l, $.floating, d.x, d.y]);
    return w.useMemo( () => ({
        ...d,
        update: Q,
        refs: G,
        elements: $,
        floatingStyles: V
    }), [d, Q, G, $, V])
}
const vS = e => {
    function t(n) {
        return {}.hasOwnProperty.call(n, "current")
    }
    return {
        name: "arrow",
        options: e,
        fn(n) {
            const {element: r, padding: o} = typeof e == "function" ? e(n) : e;
            return r && t(r) ? r.current != null ? uf({
                element: r.current,
                padding: o
            }).fn(n) : {} : r ? uf({
                element: r,
                padding: o
            }).fn(n) : {}
        }
    }
}
  , yS = (e, t) => ({
    ...lS(e),
    options: [e, t]
})
  , xS = (e, t) => ({
    ...aS(e),
    options: [e, t]
})
  , wS = (e, t) => ({
    ...fS(e),
    options: [e, t]
})
  , SS = (e, t) => ({
    ...uS(e),
    options: [e, t]
})
  , bS = (e, t) => ({
    ...cS(e),
    options: [e, t]
})
  , CS = (e, t) => ({
    ...dS(e),
    options: [e, t]
})
  , ES = (e, t) => ({
    ...vS(e),
    options: [e, t]
});
var kS = "Arrow"
  , Zm = w.forwardRef( (e, t) => {
    const {children: n, width: r=10, height: o=5, ...i} = e;
    return c.jsx(we.svg, {
        ...i,
        ref: t,
        width: r,
        height: o,
        viewBox: "0 0 30 10",
        preserveAspectRatio: "none",
        children: e.asChild ? n : c.jsx("polygon", {
            points: "0,0 30,0 15,10"
        })
    })
}
);
Zm.displayName = kS;
var NS = Zm;
function PS(e) {
    const [t,n] = w.useState(void 0);
    return Dt( () => {
        if (e) {
            n({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(o => {
                if (!Array.isArray(o) || !o.length)
                    return;
                const i = o[0];
                let s, l;
                if ("borderBoxSize"in i) {
                    const a = i.borderBoxSize
                      , u = Array.isArray(a) ? a[0] : a;
                    s = u.inlineSize,
                    l = u.blockSize
                } else
                    s = e.offsetWidth,
                    l = e.offsetHeight;
                n({
                    width: s,
                    height: l
                })
            }
            );
            return r.observe(e, {
                box: "border-box"
            }),
            () => r.unobserve(e)
        } else
            n(void 0)
    }
    , [e]),
    t
}
var Jm = "Popper"
  , [eg,tg] = io(Jm)
  , [fE,ng] = eg(Jm)
  , rg = "PopperAnchor"
  , og = w.forwardRef( (e, t) => {
    const {__scopePopper: n, virtualRef: r, ...o} = e
      , i = ng(rg, n)
      , s = w.useRef(null)
      , l = Ze(t, s);
    return w.useEffect( () => {
        i.onAnchorChange((r == null ? void 0 : r.current) || s.current)
    }
    ),
    r ? null : c.jsx(we.div, {
        ...o,
        ref: l
    })
}
);
og.displayName = rg;
var mc = "PopperContent"
  , [TS,jS] = eg(mc)
  , ig = w.forwardRef( (e, t) => {
    var J, cr, tn, $n, nn, dr;
    const {__scopePopper: n, side: r="bottom", sideOffset: o=0, align: i="center", alignOffset: s=0, arrowPadding: l=0, avoidCollisions: a=!0, collisionBoundary: u=[], collisionPadding: d=0, sticky: p="partial", hideWhenDetached: m=!1, updatePositionStrategy: f="optimized", onPlaced: S, ...y} = e
      , x = ng(mc, n)
      , [g,h] = w.useState(null)
      , v = Ze(t, rn => h(rn))
      , [b,C] = w.useState(null)
      , E = PS(b)
      , k = (E == null ? void 0 : E.width) ?? 0
      , j = (E == null ? void 0 : E.height) ?? 0
      , O = r + (i !== "center" ? "-" + i : "")
      , _ = typeof d == "number" ? d : {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...d
    }
      , z = Array.isArray(u) ? u : [u]
      , D = z.length > 0
      , Q = {
        padding: _,
        boundary: z.filter(AS),
        altBoundary: D
    }
      , {refs: M, floatingStyles: G, placement: $, isPositioned: V, middlewareData: P} = gS({
        strategy: "fixed",
        placement: O,
        whileElementsMounted: (...rn) => sS(...rn, {
            animationFrame: f === "always"
        }),
        elements: {
            reference: x.anchor
        },
        middleware: [yS({
            mainAxis: o + j,
            alignmentAxis: s
        }), a && xS({
            mainAxis: !0,
            crossAxis: !1,
            limiter: p === "partial" ? wS() : void 0,
            ...Q
        }), a && SS({
            ...Q
        }), bS({
            ...Q,
            apply: ({elements: rn, rects: hi, availableWidth: pl, availableHeight: mi}) => {
                const {width: hl, height: co} = hi.reference
                  , fr = rn.floating.style;
                fr.setProperty("--radix-popper-available-width", `${pl}px`),
                fr.setProperty("--radix-popper-available-height", `${mi}px`),
                fr.setProperty("--radix-popper-anchor-width", `${hl}px`),
                fr.setProperty("--radix-popper-anchor-height", `${co}px`)
            }
        }), b && ES({
            element: b,
            padding: l
        }), _S({
            arrowWidth: k,
            arrowHeight: j
        }), m && CS({
            strategy: "referenceHidden",
            ...Q
        })]
    })
      , [T,I] = ag($)
      , W = Mn(S);
    Dt( () => {
        V && (W == null || W())
    }
    , [V, W]);
    const F = (J = P.arrow) == null ? void 0 : J.x
      , K = (cr = P.arrow) == null ? void 0 : cr.y
      , q = ((tn = P.arrow) == null ? void 0 : tn.centerOffset) !== 0
      , [ge,Ne] = w.useState();
    return Dt( () => {
        g && Ne(window.getComputedStyle(g).zIndex)
    }
    , [g]),
    c.jsx("div", {
        ref: M.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
            ...G,
            transform: V ? G.transform : "translate(0, -200%)",
            minWidth: "max-content",
            zIndex: ge,
            "--radix-popper-transform-origin": [($n = P.transformOrigin) == null ? void 0 : $n.x, (nn = P.transformOrigin) == null ? void 0 : nn.y].join(" "),
            ...((dr = P.hide) == null ? void 0 : dr.referenceHidden) && {
                visibility: "hidden",
                pointerEvents: "none"
            }
        },
        dir: e.dir,
        children: c.jsx(TS, {
            scope: n,
            placedSide: T,
            onArrowChange: C,
            arrowX: F,
            arrowY: K,
            shouldHideArrow: q,
            children: c.jsx(we.div, {
                "data-side": T,
                "data-align": I,
                ...y,
                ref: v,
                style: {
                    ...y.style,
                    animation: V ? void 0 : "none"
                }
            })
        })
    })
}
);
ig.displayName = mc;
var sg = "PopperArrow"
  , RS = {
    top: "bottom",
    right: "left",
    bottom: "top",
    left: "right"
}
  , lg = w.forwardRef(function(t, n) {
    const {__scopePopper: r, ...o} = t
      , i = jS(sg, r)
      , s = RS[i.placedSide];
    return c.jsx("span", {
        ref: i.onArrowChange,
        style: {
            position: "absolute",
            left: i.arrowX,
            top: i.arrowY,
            [s]: 0,
            transformOrigin: {
                top: "",
                right: "0 0",
                bottom: "center 0",
                left: "100% 0"
            }[i.placedSide],
            transform: {
                top: "translateY(100%)",
                right: "translateY(50%) rotate(90deg) translateX(-50%)",
                bottom: "rotate(180deg)",
                left: "translateY(50%) rotate(-90deg) translateX(50%)"
            }[i.placedSide],
            visibility: i.shouldHideArrow ? "hidden" : void 0
        },
        children: c.jsx(NS, {
            ...o,
            ref: n,
            style: {
                ...o.style,
                display: "block"
            }
        })
    })
});
lg.displayName = sg;
function AS(e) {
    return e !== null
}
var _S = e => ({
    name: "transformOrigin",
    options: e,
    fn(t) {
        var x, g, h;
        const {placement: n, rects: r, middlewareData: o} = t
          , s = ((x = o.arrow) == null ? void 0 : x.centerOffset) !== 0
          , l = s ? 0 : e.arrowWidth
          , a = s ? 0 : e.arrowHeight
          , [u,d] = ag(n)
          , p = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[d]
          , m = (((g = o.arrow) == null ? void 0 : g.x) ?? 0) + l / 2
          , f = (((h = o.arrow) == null ? void 0 : h.y) ?? 0) + a / 2;
        let S = ""
          , y = "";
        return u === "bottom" ? (S = s ? p : `${m}px`,
        y = `${-a}px`) : u === "top" ? (S = s ? p : `${m}px`,
        y = `${r.floating.height + a}px`) : u === "right" ? (S = `${-a}px`,
        y = s ? p : `${f}px`) : u === "left" && (S = `${r.floating.width + a}px`,
        y = s ? p : `${f}px`),
        {
            data: {
                x: S,
                y
            }
        }
    }
});
function ag(e) {
    const [t,n="center"] = e.split("-");
    return [t, n]
}
var OS = og
  , MS = ig
  , IS = lg
  , [rl,pE] = io("Tooltip", [tg])
  , gc = tg()
  , ug = "TooltipProvider"
  , LS = 700
  , df = "tooltip.open"
  , [DS,cg] = rl(ug)
  , dg = e => {
    const {__scopeTooltip: t, delayDuration: n=LS, skipDelayDuration: r=300, disableHoverableContent: o=!1, children: i} = e
      , s = w.useRef(!0)
      , l = w.useRef(!1)
      , a = w.useRef(0);
    return w.useEffect( () => {
        const u = a.current;
        return () => window.clearTimeout(u)
    }
    , []),
    c.jsx(DS, {
        scope: t,
        isOpenDelayedRef: s,
        delayDuration: n,
        onOpen: w.useCallback( () => {
            window.clearTimeout(a.current),
            s.current = !1
        }
        , []),
        onClose: w.useCallback( () => {
            window.clearTimeout(a.current),
            a.current = window.setTimeout( () => s.current = !0, r)
        }
        , [r]),
        isPointerInTransitRef: l,
        onPointerInTransitChange: w.useCallback(u => {
            l.current = u
        }
        , []),
        disableHoverableContent: o,
        children: i
    })
}
;
dg.displayName = ug;
var fg = "Tooltip"
  , [hE,ol] = rl(fg)
  , Ja = "TooltipTrigger"
  , FS = w.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = ol(Ja, n)
      , i = cg(Ja, n)
      , s = gc(n)
      , l = w.useRef(null)
      , a = Ze(t, l, o.onTriggerChange)
      , u = w.useRef(!1)
      , d = w.useRef(!1)
      , p = w.useCallback( () => u.current = !1, []);
    return w.useEffect( () => () => document.removeEventListener("pointerup", p), [p]),
    c.jsx(OS, {
        asChild: !0,
        ...s,
        children: c.jsx(we.button, {
            "aria-describedby": o.open ? o.contentId : void 0,
            "data-state": o.stateAttribute,
            ...r,
            ref: a,
            onPointerMove: he(e.onPointerMove, m => {
                m.pointerType !== "touch" && !d.current && !i.isPointerInTransitRef.current && (o.onTriggerEnter(),
                d.current = !0)
            }
            ),
            onPointerLeave: he(e.onPointerLeave, () => {
                o.onTriggerLeave(),
                d.current = !1
            }
            ),
            onPointerDown: he(e.onPointerDown, () => {
                o.open && o.onClose(),
                u.current = !0,
                document.addEventListener("pointerup", p, {
                    once: !0
                })
            }
            ),
            onFocus: he(e.onFocus, () => {
                u.current || o.onOpen()
            }
            ),
            onBlur: he(e.onBlur, o.onClose),
            onClick: he(e.onClick, o.onClose)
        })
    })
}
);
FS.displayName = Ja;
var zS = "TooltipPortal"
  , [mE,$S] = rl(zS, {
    forceMount: void 0
})
  , eo = "TooltipContent"
  , pg = w.forwardRef( (e, t) => {
    const n = $S(eo, e.__scopeTooltip)
      , {forceMount: r=n.forceMount, side: o="top", ...i} = e
      , s = ol(eo, e.__scopeTooltip);
    return c.jsx(qs, {
        present: r || s.open,
        children: s.disableHoverableContent ? c.jsx(hg, {
            side: o,
            ...i,
            ref: t
        }) : c.jsx(BS, {
            side: o,
            ...i,
            ref: t
        })
    })
}
)
  , BS = w.forwardRef( (e, t) => {
    const n = ol(eo, e.__scopeTooltip)
      , r = cg(eo, e.__scopeTooltip)
      , o = w.useRef(null)
      , i = Ze(t, o)
      , [s,l] = w.useState(null)
      , {trigger: a, onClose: u} = n
      , d = o.current
      , {onPointerInTransitChange: p} = r
      , m = w.useCallback( () => {
        l(null),
        p(!1)
    }
    , [p])
      , f = w.useCallback( (S, y) => {
        const x = S.currentTarget
          , g = {
            x: S.clientX,
            y: S.clientY
        }
          , h = QS(g, x.getBoundingClientRect())
          , v = KS(g, h)
          , b = YS(y.getBoundingClientRect())
          , C = qS([...v, ...b]);
        l(C),
        p(!0)
    }
    , [p]);
    return w.useEffect( () => () => m(), [m]),
    w.useEffect( () => {
        if (a && d) {
            const S = x => f(x, d)
              , y = x => f(x, a);
            return a.addEventListener("pointerleave", S),
            d.addEventListener("pointerleave", y),
            () => {
                a.removeEventListener("pointerleave", S),
                d.removeEventListener("pointerleave", y)
            }
        }
    }
    , [a, d, f, m]),
    w.useEffect( () => {
        if (s) {
            const S = y => {
                const x = y.target
                  , g = {
                    x: y.clientX,
                    y: y.clientY
                }
                  , h = (a == null ? void 0 : a.contains(x)) || (d == null ? void 0 : d.contains(x))
                  , v = !GS(g, s);
                h ? m() : v && (m(),
                u())
            }
            ;
            return document.addEventListener("pointermove", S),
            () => document.removeEventListener("pointermove", S)
        }
    }
    , [a, d, s, u, m]),
    c.jsx(hg, {
        ...e,
        ref: i
    })
}
)
  , [US,VS] = rl(fg, {
    isInside: !1
})
  , WS = Q0("TooltipContent")
  , hg = w.forwardRef( (e, t) => {
    const {__scopeTooltip: n, children: r, "aria-label": o, onEscapeKeyDown: i, onPointerDownOutside: s, ...l} = e
      , a = ol(eo, n)
      , u = gc(n)
      , {onClose: d} = a;
    return w.useEffect( () => (document.addEventListener(df, d),
    () => document.removeEventListener(df, d)), [d]),
    w.useEffect( () => {
        if (a.trigger) {
            const p = m => {
                const f = m.target;
                f != null && f.contains(a.trigger) && d()
            }
            ;
            return window.addEventListener("scroll", p, {
                capture: !0
            }),
            () => window.removeEventListener("scroll", p, {
                capture: !0
            })
        }
    }
    , [a.trigger, d]),
    c.jsx(nc, {
        asChild: !0,
        disableOutsidePointerEvents: !1,
        onEscapeKeyDown: i,
        onPointerDownOutside: s,
        onFocusOutside: p => p.preventDefault(),
        onDismiss: d,
        children: c.jsxs(MS, {
            "data-state": a.stateAttribute,
            ...u,
            ...l,
            ref: t,
            style: {
                ...l.style,
                "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
            },
            children: [c.jsx(WS, {
                children: r
            }), c.jsx(US, {
                scope: n,
                isInside: !0,
                children: c.jsx(mx, {
                    id: a.contentId,
                    role: "tooltip",
                    children: o || r
                })
            })]
        })
    })
}
);
pg.displayName = eo;
var mg = "TooltipArrow"
  , HS = w.forwardRef( (e, t) => {
    const {__scopeTooltip: n, ...r} = e
      , o = gc(n);
    return VS(mg, n).isInside ? null : c.jsx(IS, {
        ...o,
        ...r,
        ref: t
    })
}
);
HS.displayName = mg;
function QS(e, t) {
    const n = Math.abs(t.top - e.y)
      , r = Math.abs(t.bottom - e.y)
      , o = Math.abs(t.right - e.x)
      , i = Math.abs(t.left - e.x);
    switch (Math.min(n, r, o, i)) {
    case i:
        return "left";
    case o:
        return "right";
    case n:
        return "top";
    case r:
        return "bottom";
    default:
        throw new Error("unreachable")
    }
}
function KS(e, t, n=5) {
    const r = [];
    switch (t) {
    case "top":
        r.push({
            x: e.x - n,
            y: e.y + n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "bottom":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y - n
        });
        break;
    case "left":
        r.push({
            x: e.x + n,
            y: e.y - n
        }, {
            x: e.x + n,
            y: e.y + n
        });
        break;
    case "right":
        r.push({
            x: e.x - n,
            y: e.y - n
        }, {
            x: e.x - n,
            y: e.y + n
        });
        break
    }
    return r
}
function YS(e) {
    const {top: t, right: n, bottom: r, left: o} = e;
    return [{
        x: o,
        y: t
    }, {
        x: n,
        y: t
    }, {
        x: n,
        y: r
    }, {
        x: o,
        y: r
    }]
}
function GS(e, t) {
    const {x: n, y: r} = e;
    let o = !1;
    for (let i = 0, s = t.length - 1; i < t.length; s = i++) {
        const l = t[i]
          , a = t[s]
          , u = l.x
          , d = l.y
          , p = a.x
          , m = a.y;
        d > r != m > r && n < (p - u) * (r - d) / (m - d) + u && (o = !o)
    }
    return o
}
function qS(e) {
    const t = e.slice();
    return t.sort( (n, r) => n.x < r.x ? -1 : n.x > r.x ? 1 : n.y < r.y ? -1 : n.y > r.y ? 1 : 0),
    XS(t)
}
function XS(e) {
    if (e.length <= 1)
        return e.slice();
    const t = [];
    for (let r = 0; r < e.length; r++) {
        const o = e[r];
        for (; t.length >= 2; ) {
            const i = t[t.length - 1]
              , s = t[t.length - 2];
            if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
                t.pop();
            else
                break
        }
        t.push(o)
    }
    t.pop();
    const n = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const o = e[r];
        for (; n.length >= 2; ) {
            const i = n[n.length - 1]
              , s = n[n.length - 2];
            if ((i.x - s.x) * (o.y - s.y) >= (i.y - s.y) * (o.x - s.x))
                n.pop();
            else
                break
        }
        n.push(o)
    }
    return n.pop(),
    t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n)
}
var ZS = dg
  , gg = pg;
const JS = ZS
  , eb = w.forwardRef( ({className: e, sideOffset: t=4, ...n}, r) => c.jsx(gg, {
    ref: r,
    sideOffset: t,
    className: tt("z-50 overflow-hidden rounded-md border bg-popover px-3 py-1.5 text-sm text-popover-foreground shadow-md animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2", e),
    ...n
}));
eb.displayName = gg.displayName;
var il = class {
    constructor() {
        this.listeners = new Set,
        this.subscribe = this.subscribe.bind(this)
    }
    subscribe(e) {
        return this.listeners.add(e),
        this.onSubscribe(),
        () => {
            this.listeners.delete(e),
            this.onUnsubscribe()
        }
    }
    hasListeners() {
        return this.listeners.size > 0
    }
    onSubscribe() {}
    onUnsubscribe() {}
}
  , sl = typeof window > "u" || "Deno"in globalThis;
function gt() {}
function tb(e, t) {
    return typeof e == "function" ? e(t) : e
}
function nb(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}
function rb(e, t) {
    return Math.max(e + (t || 0) - Date.now(), 0)
}
function eu(e, t) {
    return typeof e == "function" ? e(t) : e
}
function ob(e, t) {
    return typeof e == "function" ? e(t) : e
}
function ff(e, t) {
    const {type: n="all", exact: r, fetchStatus: o, predicate: i, queryKey: s, stale: l} = e;
    if (s) {
        if (r) {
            if (t.queryHash !== vc(s, t.options))
                return !1
        } else if (!ri(t.queryKey, s))
            return !1
    }
    if (n !== "all") {
        const a = t.isActive();
        if (n === "active" && !a || n === "inactive" && a)
            return !1
    }
    return !(typeof l == "boolean" && t.isStale() !== l || o && o !== t.state.fetchStatus || i && !i(t))
}
function pf(e, t) {
    const {exact: n, status: r, predicate: o, mutationKey: i} = e;
    if (i) {
        if (!t.options.mutationKey)
            return !1;
        if (n) {
            if (ni(t.options.mutationKey) !== ni(i))
                return !1
        } else if (!ri(t.options.mutationKey, i))
            return !1
    }
    return !(r && t.state.status !== r || o && !o(t))
}
function vc(e, t) {
    return ((t == null ? void 0 : t.queryKeyHashFn) || ni)(e)
}
function ni(e) {
    return JSON.stringify(e, (t, n) => tu(n) ? Object.keys(n).sort().reduce( (r, o) => (r[o] = n[o],
    r), {}) : n)
}
function ri(e, t) {
    return e === t ? !0 : typeof e != typeof t ? !1 : e && t && typeof e == "object" && typeof t == "object" ? Object.keys(t).every(n => ri(e[n], t[n])) : !1
}
function vg(e, t) {
    if (e === t)
        return e;
    const n = hf(e) && hf(t);
    if (n || tu(e) && tu(t)) {
        const r = n ? e : Object.keys(e)
          , o = r.length
          , i = n ? t : Object.keys(t)
          , s = i.length
          , l = n ? [] : {}
          , a = new Set(r);
        let u = 0;
        for (let d = 0; d < s; d++) {
            const p = n ? d : i[d];
            (!n && a.has(p) || n) && e[p] === void 0 && t[p] === void 0 ? (l[p] = void 0,
            u++) : (l[p] = vg(e[p], t[p]),
            l[p] === e[p] && e[p] !== void 0 && u++)
        }
        return o === s && u === o ? e : l
    }
    return t
}
function hf(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}
function tu(e) {
    if (!mf(e))
        return !1;
    const t = e.constructor;
    if (t === void 0)
        return !0;
    const n = t.prototype;
    return !(!mf(n) || !n.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}
function mf(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}
function ib(e) {
    return new Promise(t => {
        setTimeout(t, e)
    }
    )
}
function sb(e, t, n) {
    return typeof n.structuralSharing == "function" ? n.structuralSharing(e, t) : n.structuralSharing !== !1 ? vg(e, t) : t
}
function lb(e, t, n=0) {
    const r = [...e, t];
    return n && r.length > n ? r.slice(1) : r
}
function ab(e, t, n=0) {
    const r = [t, ...e];
    return n && r.length > n ? r.slice(0, -1) : r
}
var yc = Symbol();
function yg(e, t) {
    return !e.queryFn && (t != null && t.initialPromise) ? () => t.initialPromise : !e.queryFn || e.queryFn === yc ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}
var Yn, gn, Fr, Nf, ub = (Nf = class extends il {
    constructor() {
        super();
        Z(this, Yn);
        Z(this, gn);
        Z(this, Fr);
        U(this, Fr, t => {
            if (!sl && window.addEventListener) {
                const n = () => t();
                return window.addEventListener("visibilitychange", n, !1),
                () => {
                    window.removeEventListener("visibilitychange", n)
                }
            }
        }
        )
    }
    onSubscribe() {
        N(this, gn) || this.setEventListener(N(this, Fr))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = N(this, gn)) == null || t.call(this),
        U(this, gn, void 0))
    }
    setEventListener(t) {
        var n;
        U(this, Fr, t),
        (n = N(this, gn)) == null || n.call(this),
        U(this, gn, t(r => {
            typeof r == "boolean" ? this.setFocused(r) : this.onFocus()
        }
        ))
    }
    setFocused(t) {
        N(this, Yn) !== t && (U(this, Yn, t),
        this.onFocus())
    }
    onFocus() {
        const t = this.isFocused();
        this.listeners.forEach(n => {
            n(t)
        }
        )
    }
    isFocused() {
        var t;
        return typeof N(this, Yn) == "boolean" ? N(this, Yn) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden"
    }
}
,
Yn = new WeakMap,
gn = new WeakMap,
Fr = new WeakMap,
Nf), xg = new ub, zr, vn, $r, Pf, cb = (Pf = class extends il {
    constructor() {
        super();
        Z(this, zr, !0);
        Z(this, vn);
        Z(this, $r);
        U(this, $r, t => {
            if (!sl && window.addEventListener) {
                const n = () => t(!0)
                  , r = () => t(!1);
                return window.addEventListener("online", n, !1),
                window.addEventListener("offline", r, !1),
                () => {
                    window.removeEventListener("online", n),
                    window.removeEventListener("offline", r)
                }
            }
        }
        )
    }
    onSubscribe() {
        N(this, vn) || this.setEventListener(N(this, $r))
    }
    onUnsubscribe() {
        var t;
        this.hasListeners() || ((t = N(this, vn)) == null || t.call(this),
        U(this, vn, void 0))
    }
    setEventListener(t) {
        var n;
        U(this, $r, t),
        (n = N(this, vn)) == null || n.call(this),
        U(this, vn, t(this.setOnline.bind(this)))
    }
    setOnline(t) {
        N(this, zr) !== t && (U(this, zr, t),
        this.listeners.forEach(r => {
            r(t)
        }
        ))
    }
    isOnline() {
        return N(this, zr)
    }
}
,
zr = new WeakMap,
vn = new WeakMap,
$r = new WeakMap,
Pf), Rs = new cb;
function db() {
    let e, t;
    const n = new Promise( (o, i) => {
        e = o,
        t = i
    }
    );
    n.status = "pending",
    n.catch( () => {}
    );
    function r(o) {
        Object.assign(n, o),
        delete n.resolve,
        delete n.reject
    }
    return n.resolve = o => {
        r({
            status: "fulfilled",
            value: o
        }),
        e(o)
    }
    ,
    n.reject = o => {
        r({
            status: "rejected",
            reason: o
        }),
        t(o)
    }
    ,
    n
}
function fb(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}
function wg(e) {
    return (e ?? "online") === "online" ? Rs.isOnline() : !0
}
var Sg = class extends Error {
    constructor(e) {
        super("CancelledError"),
        this.revert = e == null ? void 0 : e.revert,
        this.silent = e == null ? void 0 : e.silent
    }
}
;
function ql(e) {
    return e instanceof Sg
}
function bg(e) {
    let t = !1, n = 0, r = !1, o;
    const i = db()
      , s = y => {
        var x;
        r || (m(new Sg(y)),
        (x = e.abort) == null || x.call(e))
    }
      , l = () => {
        t = !0
    }
      , a = () => {
        t = !1
    }
      , u = () => xg.isFocused() && (e.networkMode === "always" || Rs.isOnline()) && e.canRun()
      , d = () => wg(e.networkMode) && e.canRun()
      , p = y => {
        var x;
        r || (r = !0,
        (x = e.onSuccess) == null || x.call(e, y),
        o == null || o(),
        i.resolve(y))
    }
      , m = y => {
        var x;
        r || (r = !0,
        (x = e.onError) == null || x.call(e, y),
        o == null || o(),
        i.reject(y))
    }
      , f = () => new Promise(y => {
        var x;
        o = g => {
            (r || u()) && y(g)
        }
        ,
        (x = e.onPause) == null || x.call(e)
    }
    ).then( () => {
        var y;
        o = void 0,
        r || (y = e.onContinue) == null || y.call(e)
    }
    )
      , S = () => {
        if (r)
            return;
        let y;
        const x = n === 0 ? e.initialPromise : void 0;
        try {
            y = x ?? e.fn()
        } catch (g) {
            y = Promise.reject(g)
        }
        Promise.resolve(y).then(p).catch(g => {
            var E;
            if (r)
                return;
            const h = e.retry ?? (sl ? 0 : 3)
              , v = e.retryDelay ?? fb
              , b = typeof v == "function" ? v(n, g) : v
              , C = h === !0 || typeof h == "number" && n < h || typeof h == "function" && h(n, g);
            if (t || !C) {
                m(g);
                return
            }
            n++,
            (E = e.onFail) == null || E.call(e, n, g),
            ib(b).then( () => u() ? void 0 : f()).then( () => {
                t ? m(g) : S()
            }
            )
        }
        )
    }
    ;
    return {
        promise: i,
        cancel: s,
        continue: () => (o == null || o(),
        i),
        cancelRetry: l,
        continueRetry: a,
        canStart: d,
        start: () => (d() ? S() : f().then(S),
        i)
    }
}
var pb = e => setTimeout(e, 0);
function hb() {
    let e = []
      , t = 0
      , n = l => {
        l()
    }
      , r = l => {
        l()
    }
      , o = pb;
    const i = l => {
        t ? e.push(l) : o( () => {
            n(l)
        }
        )
    }
      , s = () => {
        const l = e;
        e = [],
        l.length && o( () => {
            r( () => {
                l.forEach(a => {
                    n(a)
                }
                )
            }
            )
        }
        )
    }
    ;
    return {
        batch: l => {
            let a;
            t++;
            try {
                a = l()
            } finally {
                t--,
                t || s()
            }
            return a
        }
        ,
        batchCalls: l => (...a) => {
            i( () => {
                l(...a)
            }
            )
        }
        ,
        schedule: i,
        setNotifyFunction: l => {
            n = l
        }
        ,
        setBatchNotifyFunction: l => {
            r = l
        }
        ,
        setScheduler: l => {
            o = l
        }
    }
}
var Ie = hb(), Gn, Tf, Cg = (Tf = class {
    constructor() {
        Z(this, Gn)
    }
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(),
        nb(this.gcTime) && U(this, Gn, setTimeout( () => {
            this.optionalRemove()
        }
        , this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ?? (sl ? 1 / 0 : 5 * 60 * 1e3))
    }
    clearGcTimeout() {
        N(this, Gn) && (clearTimeout(N(this, Gn)),
        U(this, Gn, void 0))
    }
}
,
Gn = new WeakMap,
Tf), Br, qn, rt, Xn, Re, oi, Zn, vt, Bt, jf, mb = (jf = class extends Cg {
    constructor(t) {
        super();
        Z(this, vt);
        Z(this, Br);
        Z(this, qn);
        Z(this, rt);
        Z(this, Xn);
        Z(this, Re);
        Z(this, oi);
        Z(this, Zn);
        U(this, Zn, !1),
        U(this, oi, t.defaultOptions),
        this.setOptions(t.options),
        this.observers = [],
        U(this, Xn, t.client),
        U(this, rt, N(this, Xn).getQueryCache()),
        this.queryKey = t.queryKey,
        this.queryHash = t.queryHash,
        U(this, Br, vb(this.options)),
        this.state = t.state ?? N(this, Br),
        this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get promise() {
        var t;
        return (t = N(this, Re)) == null ? void 0 : t.promise
    }
    setOptions(t) {
        this.options = {
            ...N(this, oi),
            ...t
        },
        this.updateGcTime(this.options.gcTime)
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && N(this, rt).remove(this)
    }
    setData(t, n) {
        const r = sb(this.state.data, t, this.options);
        return Pe(this, vt, Bt).call(this, {
            data: r,
            type: "success",
            dataUpdatedAt: n == null ? void 0 : n.updatedAt,
            manual: n == null ? void 0 : n.manual
        }),
        r
    }
    setState(t, n) {
        Pe(this, vt, Bt).call(this, {
            type: "setState",
            state: t,
            setStateOptions: n
        })
    }
    cancel(t) {
        var r, o;
        const n = (r = N(this, Re)) == null ? void 0 : r.promise;
        return (o = N(this, Re)) == null || o.cancel(t),
        n ? n.then(gt).catch(gt) : Promise.resolve()
    }
    destroy() {
        super.destroy(),
        this.cancel({
            silent: !0
        })
    }
    reset() {
        this.destroy(),
        this.setState(N(this, Br))
    }
    isActive() {
        return this.observers.some(t => ob(t.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === yc || this.state.dataUpdateCount + this.state.errorUpdateCount === 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(t => eu(t.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(t => t.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(t=0) {
        return this.state.data === void 0 ? !0 : t === "static" ? !1 : this.state.isInvalidated ? !0 : !rb(this.state.dataUpdatedAt, t)
    }
    onFocus() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnWindowFocus());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = N(this, Re)) == null || n.continue()
    }
    onOnline() {
        var n;
        const t = this.observers.find(r => r.shouldFetchOnReconnect());
        t == null || t.refetch({
            cancelRefetch: !1
        }),
        (n = N(this, Re)) == null || n.continue()
    }
    addObserver(t) {
        this.observers.includes(t) || (this.observers.push(t),
        this.clearGcTimeout(),
        N(this, rt).notify({
            type: "observerAdded",
            query: this,
            observer: t
        }))
    }
    removeObserver(t) {
        this.observers.includes(t) && (this.observers = this.observers.filter(n => n !== t),
        this.observers.length || (N(this, Re) && (N(this, Zn) ? N(this, Re).cancel({
            revert: !0
        }) : N(this, Re).cancelRetry()),
        this.scheduleGc()),
        N(this, rt).notify({
            type: "observerRemoved",
            query: this,
            observer: t
        }))
    }
    getObserversCount() {
        return this.observers.length
    }
    invalidate() {
        this.state.isInvalidated || Pe(this, vt, Bt).call(this, {
            type: "invalidate"
        })
    }
    fetch(t, n) {
        var u, d, p;
        if (this.state.fetchStatus !== "idle") {
            if (this.state.data !== void 0 && (n != null && n.cancelRefetch))
                this.cancel({
                    silent: !0
                });
            else if (N(this, Re))
                return N(this, Re).continueRetry(),
                N(this, Re).promise
        }
        if (t && this.setOptions(t),
        !this.options.queryFn) {
            const m = this.observers.find(f => f.options.queryFn);
            m && this.setOptions(m.options)
        }
        const r = new AbortController
          , o = m => {
            Object.defineProperty(m, "signal", {
                enumerable: !0,
                get: () => (U(this, Zn, !0),
                r.signal)
            })
        }
          , i = () => {
            const m = yg(this.options, n)
              , S = ( () => {
                const y = {
                    client: N(this, Xn),
                    queryKey: this.queryKey,
                    meta: this.meta
                };
                return o(y),
                y
            }
            )();
            return U(this, Zn, !1),
            this.options.persister ? this.options.persister(m, S, this) : m(S)
        }
          , l = ( () => {
            const m = {
                fetchOptions: n,
                options: this.options,
                queryKey: this.queryKey,
                client: N(this, Xn),
                state: this.state,
                fetchFn: i
            };
            return o(m),
            m
        }
        )();
        (u = this.options.behavior) == null || u.onFetch(l, this),
        U(this, qn, this.state),
        (this.state.fetchStatus === "idle" || this.state.fetchMeta !== ((d = l.fetchOptions) == null ? void 0 : d.meta)) && Pe(this, vt, Bt).call(this, {
            type: "fetch",
            meta: (p = l.fetchOptions) == null ? void 0 : p.meta
        });
        const a = m => {
            var f, S, y, x;
            ql(m) && m.silent || Pe(this, vt, Bt).call(this, {
                type: "error",
                error: m
            }),
            ql(m) || ((S = (f = N(this, rt).config).onError) == null || S.call(f, m, this),
            (x = (y = N(this, rt).config).onSettled) == null || x.call(y, this.state.data, m, this)),
            this.scheduleGc()
        }
        ;
        return U(this, Re, bg({
            initialPromise: n == null ? void 0 : n.initialPromise,
            fn: l.fetchFn,
            abort: r.abort.bind(r),
            onSuccess: m => {
                var f, S, y, x;
                if (m === void 0) {
                    a(new Error(`${this.queryHash} data is undefined`));
                    return
                }
                try {
                    this.setData(m)
                } catch (g) {
                    a(g);
                    return
                }
                (S = (f = N(this, rt).config).onSuccess) == null || S.call(f, m, this),
                (x = (y = N(this, rt).config).onSettled) == null || x.call(y, m, this.state.error, this),
                this.scheduleGc()
            }
            ,
            onError: a,
            onFail: (m, f) => {
                Pe(this, vt, Bt).call(this, {
                    type: "failed",
                    failureCount: m,
                    error: f
                })
            }
            ,
            onPause: () => {
                Pe(this, vt, Bt).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: () => {
                Pe(this, vt, Bt).call(this, {
                    type: "continue"
                })
            }
            ,
            retry: l.options.retry,
            retryDelay: l.options.retryDelay,
            networkMode: l.options.networkMode,
            canRun: () => !0
        })),
        N(this, Re).start()
    }
}
,
Br = new WeakMap,
qn = new WeakMap,
rt = new WeakMap,
Xn = new WeakMap,
Re = new WeakMap,
oi = new WeakMap,
Zn = new WeakMap,
vt = new WeakSet,
Bt = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                fetchFailureCount: t.failureCount,
                fetchFailureReason: t.error
            };
        case "pause":
            return {
                ...r,
                fetchStatus: "paused"
            };
        case "continue":
            return {
                ...r,
                fetchStatus: "fetching"
            };
        case "fetch":
            return {
                ...r,
                ...gb(r.data, this.options),
                fetchMeta: t.meta ?? null
            };
        case "success":
            return U(this, qn, void 0),
            {
                ...r,
                data: t.data,
                dataUpdateCount: r.dataUpdateCount + 1,
                dataUpdatedAt: t.dataUpdatedAt ?? Date.now(),
                error: null,
                isInvalidated: !1,
                status: "success",
                ...!t.manual && {
                    fetchStatus: "idle",
                    fetchFailureCount: 0,
                    fetchFailureReason: null
                }
            };
        case "error":
            const o = t.error;
            return ql(o) && o.revert && N(this, qn) ? {
                ...N(this, qn),
                fetchStatus: "idle"
            } : {
                ...r,
                error: o,
                errorUpdateCount: r.errorUpdateCount + 1,
                errorUpdatedAt: Date.now(),
                fetchFailureCount: r.fetchFailureCount + 1,
                fetchFailureReason: o,
                fetchStatus: "idle",
                status: "error"
            };
        case "invalidate":
            return {
                ...r,
                isInvalidated: !0
            };
        case "setState":
            return {
                ...r,
                ...t.state
            }
        }
    }
    ;
    this.state = n(this.state),
    Ie.batch( () => {
        this.observers.forEach(r => {
            r.onQueryUpdate()
        }
        ),
        N(this, rt).notify({
            query: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
jf);
function gb(e, t) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: wg(t.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}
function vb(e) {
    const t = typeof e.initialData == "function" ? e.initialData() : e.initialData
      , n = t !== void 0
      , r = n ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: t,
        dataUpdateCount: 0,
        dataUpdatedAt: n ? r ?? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: n ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var jt, Rf, yb = (Rf = class extends il {
    constructor(t={}) {
        super();
        Z(this, jt);
        this.config = t,
        U(this, jt, new Map)
    }
    build(t, n, r) {
        const o = n.queryKey
          , i = n.queryHash ?? vc(o, n);
        let s = this.get(i);
        return s || (s = new mb({
            client: t,
            queryKey: o,
            queryHash: i,
            options: t.defaultQueryOptions(n),
            state: r,
            defaultOptions: t.getQueryDefaults(o)
        }),
        this.add(s)),
        s
    }
    add(t) {
        N(this, jt).has(t.queryHash) || (N(this, jt).set(t.queryHash, t),
        this.notify({
            type: "added",
            query: t
        }))
    }
    remove(t) {
        const n = N(this, jt).get(t.queryHash);
        n && (t.destroy(),
        n === t && N(this, jt).delete(t.queryHash),
        this.notify({
            type: "removed",
            query: t
        }))
    }
    clear() {
        Ie.batch( () => {
            this.getAll().forEach(t => {
                this.remove(t)
            }
            )
        }
        )
    }
    get(t) {
        return N(this, jt).get(t)
    }
    getAll() {
        return [...N(this, jt).values()]
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => ff(n, r))
    }
    findAll(t={}) {
        const n = this.getAll();
        return Object.keys(t).length > 0 ? n.filter(r => ff(t, r)) : n
    }
    notify(t) {
        Ie.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    onFocus() {
        Ie.batch( () => {
            this.getAll().forEach(t => {
                t.onFocus()
            }
            )
        }
        )
    }
    onOnline() {
        Ie.batch( () => {
            this.getAll().forEach(t => {
                t.onOnline()
            }
            )
        }
        )
    }
}
,
jt = new WeakMap,
Rf), Rt, Oe, Jn, At, dn, Af, xb = (Af = class extends Cg {
    constructor(t) {
        super();
        Z(this, At);
        Z(this, Rt);
        Z(this, Oe);
        Z(this, Jn);
        this.mutationId = t.mutationId,
        U(this, Oe, t.mutationCache),
        U(this, Rt, []),
        this.state = t.state || wb(),
        this.setOptions(t.options),
        this.scheduleGc()
    }
    setOptions(t) {
        this.options = t,
        this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(t) {
        N(this, Rt).includes(t) || (N(this, Rt).push(t),
        this.clearGcTimeout(),
        N(this, Oe).notify({
            type: "observerAdded",
            mutation: this,
            observer: t
        }))
    }
    removeObserver(t) {
        U(this, Rt, N(this, Rt).filter(n => n !== t)),
        this.scheduleGc(),
        N(this, Oe).notify({
            type: "observerRemoved",
            mutation: this,
            observer: t
        })
    }
    optionalRemove() {
        N(this, Rt).length || (this.state.status === "pending" ? this.scheduleGc() : N(this, Oe).remove(this))
    }
    continue() {
        var t;
        return ((t = N(this, Jn)) == null ? void 0 : t.continue()) ?? this.execute(this.state.variables)
    }
    async execute(t) {
        var i, s, l, a, u, d, p, m, f, S, y, x, g, h, v, b, C, E, k, j;
        const n = () => {
            Pe(this, At, dn).call(this, {
                type: "continue"
            })
        }
        ;
        U(this, Jn, bg({
            fn: () => this.options.mutationFn ? this.options.mutationFn(t) : Promise.reject(new Error("No mutationFn found")),
            onFail: (O, _) => {
                Pe(this, At, dn).call(this, {
                    type: "failed",
                    failureCount: O,
                    error: _
                })
            }
            ,
            onPause: () => {
                Pe(this, At, dn).call(this, {
                    type: "pause"
                })
            }
            ,
            onContinue: n,
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => N(this, Oe).canRun(this)
        }));
        const r = this.state.status === "pending"
          , o = !N(this, Jn).canStart();
        try {
            if (r)
                n();
            else {
                Pe(this, At, dn).call(this, {
                    type: "pending",
                    variables: t,
                    isPaused: o
                }),
                await ((s = (i = N(this, Oe).config).onMutate) == null ? void 0 : s.call(i, t, this));
                const _ = await ((a = (l = this.options).onMutate) == null ? void 0 : a.call(l, t));
                _ !== this.state.context && Pe(this, At, dn).call(this, {
                    type: "pending",
                    context: _,
                    variables: t,
                    isPaused: o
                })
            }
            const O = await N(this, Jn).start();
            return await ((d = (u = N(this, Oe).config).onSuccess) == null ? void 0 : d.call(u, O, t, this.state.context, this)),
            await ((m = (p = this.options).onSuccess) == null ? void 0 : m.call(p, O, t, this.state.context)),
            await ((S = (f = N(this, Oe).config).onSettled) == null ? void 0 : S.call(f, O, null, this.state.variables, this.state.context, this)),
            await ((x = (y = this.options).onSettled) == null ? void 0 : x.call(y, O, null, t, this.state.context)),
            Pe(this, At, dn).call(this, {
                type: "success",
                data: O
            }),
            O
        } catch (O) {
            try {
                throw await ((h = (g = N(this, Oe).config).onError) == null ? void 0 : h.call(g, O, t, this.state.context, this)),
                await ((b = (v = this.options).onError) == null ? void 0 : b.call(v, O, t, this.state.context)),
                await ((E = (C = N(this, Oe).config).onSettled) == null ? void 0 : E.call(C, void 0, O, this.state.variables, this.state.context, this)),
                await ((j = (k = this.options).onSettled) == null ? void 0 : j.call(k, void 0, O, t, this.state.context)),
                O
            } finally {
                Pe(this, At, dn).call(this, {
                    type: "error",
                    error: O
                })
            }
        } finally {
            N(this, Oe).runNext(this)
        }
    }
}
,
Rt = new WeakMap,
Oe = new WeakMap,
Jn = new WeakMap,
At = new WeakSet,
dn = function(t) {
    const n = r => {
        switch (t.type) {
        case "failed":
            return {
                ...r,
                failureCount: t.failureCount,
                failureReason: t.error
            };
        case "pause":
            return {
                ...r,
                isPaused: !0
            };
        case "continue":
            return {
                ...r,
                isPaused: !1
            };
        case "pending":
            return {
                ...r,
                context: t.context,
                data: void 0,
                failureCount: 0,
                failureReason: null,
                error: null,
                isPaused: t.isPaused,
                status: "pending",
                variables: t.variables,
                submittedAt: Date.now()
            };
        case "success":
            return {
                ...r,
                data: t.data,
                failureCount: 0,
                failureReason: null,
                error: null,
                status: "success",
                isPaused: !1
            };
        case "error":
            return {
                ...r,
                data: void 0,
                error: t.error,
                failureCount: r.failureCount + 1,
                failureReason: t.error,
                isPaused: !1,
                status: "error"
            }
        }
    }
    ;
    this.state = n(this.state),
    Ie.batch( () => {
        N(this, Rt).forEach(r => {
            r.onMutationUpdate(t)
        }
        ),
        N(this, Oe).notify({
            mutation: this,
            type: "updated",
            action: t
        })
    }
    )
}
,
Af);
function wb() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var Wt, yt, ii, _f, Sb = (_f = class extends il {
    constructor(t={}) {
        super();
        Z(this, Wt);
        Z(this, yt);
        Z(this, ii);
        this.config = t,
        U(this, Wt, new Set),
        U(this, yt, new Map),
        U(this, ii, 0)
    }
    build(t, n, r) {
        const o = new xb({
            mutationCache: this,
            mutationId: ++vi(this, ii)._,
            options: t.defaultMutationOptions(n),
            state: r
        });
        return this.add(o),
        o
    }
    add(t) {
        N(this, Wt).add(t);
        const n = zi(t);
        if (typeof n == "string") {
            const r = N(this, yt).get(n);
            r ? r.push(t) : N(this, yt).set(n, [t])
        }
        this.notify({
            type: "added",
            mutation: t
        })
    }
    remove(t) {
        if (N(this, Wt).delete(t)) {
            const n = zi(t);
            if (typeof n == "string") {
                const r = N(this, yt).get(n);
                if (r)
                    if (r.length > 1) {
                        const o = r.indexOf(t);
                        o !== -1 && r.splice(o, 1)
                    } else
                        r[0] === t && N(this, yt).delete(n)
            }
        }
        this.notify({
            type: "removed",
            mutation: t
        })
    }
    canRun(t) {
        const n = zi(t);
        if (typeof n == "string") {
            const r = N(this, yt).get(n)
              , o = r == null ? void 0 : r.find(i => i.state.status === "pending");
            return !o || o === t
        } else
            return !0
    }
    runNext(t) {
        var r;
        const n = zi(t);
        if (typeof n == "string") {
            const o = (r = N(this, yt).get(n)) == null ? void 0 : r.find(i => i !== t && i.state.isPaused);
            return (o == null ? void 0 : o.continue()) ?? Promise.resolve()
        } else
            return Promise.resolve()
    }
    clear() {
        Ie.batch( () => {
            N(this, Wt).forEach(t => {
                this.notify({
                    type: "removed",
                    mutation: t
                })
            }
            ),
            N(this, Wt).clear(),
            N(this, yt).clear()
        }
        )
    }
    getAll() {
        return Array.from(N(this, Wt))
    }
    find(t) {
        const n = {
            exact: !0,
            ...t
        };
        return this.getAll().find(r => pf(n, r))
    }
    findAll(t={}) {
        return this.getAll().filter(n => pf(t, n))
    }
    notify(t) {
        Ie.batch( () => {
            this.listeners.forEach(n => {
                n(t)
            }
            )
        }
        )
    }
    resumePausedMutations() {
        const t = this.getAll().filter(n => n.state.isPaused);
        return Ie.batch( () => Promise.all(t.map(n => n.continue().catch(gt))))
    }
}
,
Wt = new WeakMap,
yt = new WeakMap,
ii = new WeakMap,
_f);
function zi(e) {
    var t;
    return (t = e.options.scope) == null ? void 0 : t.id
}
function gf(e) {
    return {
        onFetch: (t, n) => {
            var d, p, m, f, S;
            const r = t.options
              , o = (m = (p = (d = t.fetchOptions) == null ? void 0 : d.meta) == null ? void 0 : p.fetchMore) == null ? void 0 : m.direction
              , i = ((f = t.state.data) == null ? void 0 : f.pages) || []
              , s = ((S = t.state.data) == null ? void 0 : S.pageParams) || [];
            let l = {
                pages: [],
                pageParams: []
            }
              , a = 0;
            const u = async () => {
                let y = !1;
                const x = v => {
                    Object.defineProperty(v, "signal", {
                        enumerable: !0,
                        get: () => (t.signal.aborted ? y = !0 : t.signal.addEventListener("abort", () => {
                            y = !0
                        }
                        ),
                        t.signal)
                    })
                }
                  , g = yg(t.options, t.fetchOptions)
                  , h = async (v, b, C) => {
                    if (y)
                        return Promise.reject();
                    if (b == null && v.pages.length)
                        return Promise.resolve(v);
                    const k = ( () => {
                        const z = {
                            client: t.client,
                            queryKey: t.queryKey,
                            pageParam: b,
                            direction: C ? "backward" : "forward",
                            meta: t.options.meta
                        };
                        return x(z),
                        z
                    }
                    )()
                      , j = await g(k)
                      , {maxPages: O} = t.options
                      , _ = C ? ab : lb;
                    return {
                        pages: _(v.pages, j, O),
                        pageParams: _(v.pageParams, b, O)
                    }
                }
                ;
                if (o && i.length) {
                    const v = o === "backward"
                      , b = v ? bb : vf
                      , C = {
                        pages: i,
                        pageParams: s
                    }
                      , E = b(r, C);
                    l = await h(C, E, v)
                } else {
                    const v = e ?? i.length;
                    do {
                        const b = a === 0 ? s[0] ?? r.initialPageParam : vf(r, l);
                        if (a > 0 && b == null)
                            break;
                        l = await h(l, b),
                        a++
                    } while (a < v)
                }
                return l
            }
            ;
            t.options.persister ? t.fetchFn = () => {
                var y, x;
                return (x = (y = t.options).persister) == null ? void 0 : x.call(y, u, {
                    client: t.client,
                    queryKey: t.queryKey,
                    meta: t.options.meta,
                    signal: t.signal
                }, n)
            }
            : t.fetchFn = u
        }
    }
}
function vf(e, {pages: t, pageParams: n}) {
    const r = t.length - 1;
    return t.length > 0 ? e.getNextPageParam(t[r], t, n[r], n) : void 0
}
function bb(e, {pages: t, pageParams: n}) {
    var r;
    return t.length > 0 ? (r = e.getPreviousPageParam) == null ? void 0 : r.call(e, t[0], t, n[0], n) : void 0
}
var de, yn, xn, Ur, Vr, wn, Wr, Hr, Of, Cb = (Of = class {
    constructor(e={}) {
        Z(this, de);
        Z(this, yn);
        Z(this, xn);
        Z(this, Ur);
        Z(this, Vr);
        Z(this, wn);
        Z(this, Wr);
        Z(this, Hr);
        U(this, de, e.queryCache || new yb),
        U(this, yn, e.mutationCache || new Sb),
        U(this, xn, e.defaultOptions || {}),
        U(this, Ur, new Map),
        U(this, Vr, new Map),
        U(this, wn, 0)
    }
    mount() {
        vi(this, wn)._++,
        N(this, wn) === 1 && (U(this, Wr, xg.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            N(this, de).onFocus())
        }
        )),
        U(this, Hr, Rs.subscribe(async e => {
            e && (await this.resumePausedMutations(),
            N(this, de).onOnline())
        }
        )))
    }
    unmount() {
        var e, t;
        vi(this, wn)._--,
        N(this, wn) === 0 && ((e = N(this, Wr)) == null || e.call(this),
        U(this, Wr, void 0),
        (t = N(this, Hr)) == null || t.call(this),
        U(this, Hr, void 0))
    }
    isFetching(e) {
        return N(this, de).findAll({
            ...e,
            fetchStatus: "fetching"
        }).length
    }
    isMutating(e) {
        return N(this, yn).findAll({
            ...e,
            status: "pending"
        }).length
    }
    getQueryData(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = N(this, de).get(t.queryHash)) == null ? void 0 : n.state.data
    }
    ensureQueryData(e) {
        const t = this.defaultQueryOptions(e)
          , n = N(this, de).build(this, t)
          , r = n.state.data;
        return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && n.isStaleByTime(eu(t.staleTime, n)) && this.prefetchQuery(t),
        Promise.resolve(r))
    }
    getQueriesData(e) {
        return N(this, de).findAll(e).map( ({queryKey: t, state: n}) => {
            const r = n.data;
            return [t, r]
        }
        )
    }
    setQueryData(e, t, n) {
        const r = this.defaultQueryOptions({
            queryKey: e
        })
          , o = N(this, de).get(r.queryHash)
          , i = o == null ? void 0 : o.state.data
          , s = tb(t, i);
        if (s !== void 0)
            return N(this, de).build(this, r).setData(s, {
                ...n,
                manual: !0
            })
    }
    setQueriesData(e, t, n) {
        return Ie.batch( () => N(this, de).findAll(e).map( ({queryKey: r}) => [r, this.setQueryData(r, t, n)]))
    }
    getQueryState(e) {
        var n;
        const t = this.defaultQueryOptions({
            queryKey: e
        });
        return (n = N(this, de).get(t.queryHash)) == null ? void 0 : n.state
    }
    removeQueries(e) {
        const t = N(this, de);
        Ie.batch( () => {
            t.findAll(e).forEach(n => {
                t.remove(n)
            }
            )
        }
        )
    }
    resetQueries(e, t) {
        const n = N(this, de);
        return Ie.batch( () => (n.findAll(e).forEach(r => {
            r.reset()
        }
        ),
        this.refetchQueries({
            type: "active",
            ...e
        }, t)))
    }
    cancelQueries(e, t={}) {
        const n = {
            revert: !0,
            ...t
        }
          , r = Ie.batch( () => N(this, de).findAll(e).map(o => o.cancel(n)));
        return Promise.all(r).then(gt).catch(gt)
    }
    invalidateQueries(e, t={}) {
        return Ie.batch( () => (N(this, de).findAll(e).forEach(n => {
            n.invalidate()
        }
        ),
        (e == null ? void 0 : e.refetchType) === "none" ? Promise.resolve() : this.refetchQueries({
            ...e,
            type: (e == null ? void 0 : e.refetchType) ?? (e == null ? void 0 : e.type) ?? "active"
        }, t)))
    }
    refetchQueries(e, t={}) {
        const n = {
            ...t,
            cancelRefetch: t.cancelRefetch ?? !0
        }
          , r = Ie.batch( () => N(this, de).findAll(e).filter(o => !o.isDisabled() && !o.isStatic()).map(o => {
            let i = o.fetch(void 0, n);
            return n.throwOnError || (i = i.catch(gt)),
            o.state.fetchStatus === "paused" ? Promise.resolve() : i
        }
        ));
        return Promise.all(r).then(gt)
    }
    fetchQuery(e) {
        const t = this.defaultQueryOptions(e);
        t.retry === void 0 && (t.retry = !1);
        const n = N(this, de).build(this, t);
        return n.isStaleByTime(eu(t.staleTime, n)) ? n.fetch(t) : Promise.resolve(n.state.data)
    }
    prefetchQuery(e) {
        return this.fetchQuery(e).then(gt).catch(gt)
    }
    fetchInfiniteQuery(e) {
        return e.behavior = gf(e.pages),
        this.fetchQuery(e)
    }
    prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(gt).catch(gt)
    }
    ensureInfiniteQueryData(e) {
        return e.behavior = gf(e.pages),
        this.ensureQueryData(e)
    }
    resumePausedMutations() {
        return Rs.isOnline() ? N(this, yn).resumePausedMutations() : Promise.resolve()
    }
    getQueryCache() {
        return N(this, de)
    }
    getMutationCache() {
        return N(this, yn)
    }
    getDefaultOptions() {
        return N(this, xn)
    }
    setDefaultOptions(e) {
        U(this, xn, e)
    }
    setQueryDefaults(e, t) {
        N(this, Ur).set(ni(e), {
            queryKey: e,
            defaultOptions: t
        })
    }
    getQueryDefaults(e) {
        const t = [...N(this, Ur).values()]
          , n = {};
        return t.forEach(r => {
            ri(e, r.queryKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    setMutationDefaults(e, t) {
        N(this, Vr).set(ni(e), {
            mutationKey: e,
            defaultOptions: t
        })
    }
    getMutationDefaults(e) {
        const t = [...N(this, Vr).values()]
          , n = {};
        return t.forEach(r => {
            ri(e, r.mutationKey) && Object.assign(n, r.defaultOptions)
        }
        ),
        n
    }
    defaultQueryOptions(e) {
        if (e._defaulted)
            return e;
        const t = {
            ...N(this, xn).queries,
            ...this.getQueryDefaults(e.queryKey),
            ...e,
            _defaulted: !0
        };
        return t.queryHash || (t.queryHash = vc(t.queryKey, t)),
        t.refetchOnReconnect === void 0 && (t.refetchOnReconnect = t.networkMode !== "always"),
        t.throwOnError === void 0 && (t.throwOnError = !!t.suspense),
        !t.networkMode && t.persister && (t.networkMode = "offlineFirst"),
        t.queryFn === yc && (t.enabled = !1),
        t
    }
    defaultMutationOptions(e) {
        return e != null && e._defaulted ? e : {
            ...N(this, xn).mutations,
            ...(e == null ? void 0 : e.mutationKey) && this.getMutationDefaults(e.mutationKey),
            ...e,
            _defaulted: !0
        }
    }
    clear() {
        N(this, de).clear(),
        N(this, yn).clear()
    }
}
,
de = new WeakMap,
yn = new WeakMap,
xn = new WeakMap,
Ur = new WeakMap,
Vr = new WeakMap,
wn = new WeakMap,
Wr = new WeakMap,
Hr = new WeakMap,
Of), Eb = w.createContext(void 0), kb = ({client: e, children: t}) => (w.useEffect( () => (e.mount(),
() => {
    e.unmount()
}
), [e]),
c.jsx(Eb.Provider, {
    value: e,
    children: t
}));
/**
 * @remix-run/router v1.23.0
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function As() {
    return As = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    As.apply(this, arguments)
}
var Cn;
(function(e) {
    e.Pop = "POP",
    e.Push = "PUSH",
    e.Replace = "REPLACE"
}
)(Cn || (Cn = {}));
const yf = "popstate";
function Nb(e) {
    e === void 0 && (e = {});
    function t(r, o) {
        let {pathname: i, search: s, hash: l} = r.location;
        return nu("", {
            pathname: i,
            search: s,
            hash: l
        }, o.state && o.state.usr || null, o.state && o.state.key || "default")
    }
    function n(r, o) {
        return typeof o == "string" ? o : kg(o)
    }
    return Tb(t, n, null, e)
}
function He(e, t) {
    if (e === !1 || e === null || typeof e > "u")
        throw new Error(t)
}
function Eg(e, t) {
    if (!e) {
        typeof console < "u" && console.warn(t);
        try {
            throw new Error(t)
        } catch {}
    }
}
function Pb() {
    return Math.random().toString(36).substr(2, 8)
}
function xf(e, t) {
    return {
        usr: e.state,
        key: e.key,
        idx: t
    }
}
function nu(e, t, n, r) {
    return n === void 0 && (n = null),
    As({
        pathname: typeof e == "string" ? e : e.pathname,
        search: "",
        hash: ""
    }, typeof t == "string" ? ll(t) : t, {
        state: n,
        key: t && t.key || r || Pb()
    })
}
function kg(e) {
    let {pathname: t="/", search: n="", hash: r=""} = e;
    return n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
}
function ll(e) {
    let t = {};
    if (e) {
        let n = e.indexOf("#");
        n >= 0 && (t.hash = e.substr(n),
        e = e.substr(0, n));
        let r = e.indexOf("?");
        r >= 0 && (t.search = e.substr(r),
        e = e.substr(0, r)),
        e && (t.pathname = e)
    }
    return t
}
function Tb(e, t, n, r) {
    r === void 0 && (r = {});
    let {window: o=document.defaultView, v5Compat: i=!1} = r
      , s = o.history
      , l = Cn.Pop
      , a = null
      , u = d();
    u == null && (u = 0,
    s.replaceState(As({}, s.state, {
        idx: u
    }), ""));
    function d() {
        return (s.state || {
            idx: null
        }).idx
    }
    function p() {
        l = Cn.Pop;
        let x = d()
          , g = x == null ? null : x - u;
        u = x,
        a && a({
            action: l,
            location: y.location,
            delta: g
        })
    }
    function m(x, g) {
        l = Cn.Push;
        let h = nu(y.location, x, g);
        u = d() + 1;
        let v = xf(h, u)
          , b = y.createHref(h);
        try {
            s.pushState(v, "", b)
        } catch (C) {
            if (C instanceof DOMException && C.name === "DataCloneError")
                throw C;
            o.location.assign(b)
        }
        i && a && a({
            action: l,
            location: y.location,
            delta: 1
        })
    }
    function f(x, g) {
        l = Cn.Replace;
        let h = nu(y.location, x, g);
        u = d();
        let v = xf(h, u)
          , b = y.createHref(h);
        s.replaceState(v, "", b),
        i && a && a({
            action: l,
            location: y.location,
            delta: 0
        })
    }
    function S(x) {
        let g = o.location.origin !== "null" ? o.location.origin : o.location.href
          , h = typeof x == "string" ? x : kg(x);
        return h = h.replace(/ $/, "%20"),
        He(g, "No window.location.(origin|href) available to create URL for href: " + h),
        new URL(h,g)
    }
    let y = {
        get action() {
            return l
        },
        get location() {
            return e(o, s)
        },
        listen(x) {
            if (a)
                throw new Error("A history only accepts one active listener");
            return o.addEventListener(yf, p),
            a = x,
            () => {
                o.removeEventListener(yf, p),
                a = null
            }
        },
        createHref(x) {
            return t(o, x)
        },
        createURL: S,
        encodeLocation(x) {
            let g = S(x);
            return {
                pathname: g.pathname,
                search: g.search,
                hash: g.hash
            }
        },
        push: m,
        replace: f,
        go(x) {
            return s.go(x)
        }
    };
    return y
}
var wf;
(function(e) {
    e.data = "data",
    e.deferred = "deferred",
    e.redirect = "redirect",
    e.error = "error"
}
)(wf || (wf = {}));
function jb(e, t, n) {
    return n === void 0 && (n = "/"),
    Rb(e, t, n, !1)
}
function Rb(e, t, n, r) {
    let o = typeof t == "string" ? ll(t) : t
      , i = Tg(o.pathname || "/", n);
    if (i == null)
        return null;
    let s = Ng(e);
    Ab(s);
    let l = null;
    for (let a = 0; l == null && a < s.length; ++a) {
        let u = Ub(i);
        l = $b(s[a], u, r)
    }
    return l
}
function Ng(e, t, n, r) {
    t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = "");
    let o = (i, s, l) => {
        let a = {
            relativePath: l === void 0 ? i.path || "" : l,
            caseSensitive: i.caseSensitive === !0,
            childrenIndex: s,
            route: i
        };
        a.relativePath.startsWith("/") && (He(a.relativePath.startsWith(r), 'Absolute route path "' + a.relativePath + '" nested under path ' + ('"' + r + '" is not valid. An absolute child route path ') + "must start with the combined path of all its parent routes."),
        a.relativePath = a.relativePath.slice(r.length));
        let u = Dr([r, a.relativePath])
          , d = n.concat(a);
        i.children && i.children.length > 0 && (He(i.index !== !0, "Index routes must not have child routes. Please remove " + ('all child routes from route path "' + u + '".')),
        Ng(i.children, t, d, u)),
        !(i.path == null && !i.index) && t.push({
            path: u,
            score: Fb(u, i.index),
            routesMeta: d
        })
    }
    ;
    return e.forEach( (i, s) => {
        var l;
        if (i.path === "" || !((l = i.path) != null && l.includes("?")))
            o(i, s);
        else
            for (let a of Pg(i.path))
                o(i, s, a)
    }
    ),
    t
}
function Pg(e) {
    let t = e.split("/");
    if (t.length === 0)
        return [];
    let[n,...r] = t
      , o = n.endsWith("?")
      , i = n.replace(/\?$/, "");
    if (r.length === 0)
        return o ? [i, ""] : [i];
    let s = Pg(r.join("/"))
      , l = [];
    return l.push(...s.map(a => a === "" ? i : [i, a].join("/"))),
    o && l.push(...s),
    l.map(a => e.startsWith("/") && a === "" ? "/" : a)
}
function Ab(e) {
    e.sort( (t, n) => t.score !== n.score ? n.score - t.score : zb(t.routesMeta.map(r => r.childrenIndex), n.routesMeta.map(r => r.childrenIndex)))
}
const _b = /^:[\w-]+$/
  , Ob = 3
  , Mb = 2
  , Ib = 1
  , Lb = 10
  , Db = -2
  , Sf = e => e === "*";
function Fb(e, t) {
    let n = e.split("/")
      , r = n.length;
    return n.some(Sf) && (r += Db),
    t && (r += Mb),
    n.filter(o => !Sf(o)).reduce( (o, i) => o + (_b.test(i) ? Ob : i === "" ? Ib : Lb), r)
}
function zb(e, t) {
    return e.length === t.length && e.slice(0, -1).every( (r, o) => r === t[o]) ? e[e.length - 1] - t[t.length - 1] : 0
}
function $b(e, t, n) {
    let {routesMeta: r} = e
      , o = {}
      , i = "/"
      , s = [];
    for (let l = 0; l < r.length; ++l) {
        let a = r[l]
          , u = l === r.length - 1
          , d = i === "/" ? t : t.slice(i.length) || "/"
          , p = bf({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: u
        }, d)
          , m = a.route;
        if (!p && u && n && !r[r.length - 1].route.index && (p = bf({
            path: a.relativePath,
            caseSensitive: a.caseSensitive,
            end: !1
        }, d)),
        !p)
            return null;
        Object.assign(o, p.params),
        s.push({
            params: o,
            pathname: Dr([i, p.pathname]),
            pathnameBase: Vb(Dr([i, p.pathnameBase])),
            route: m
        }),
        p.pathnameBase !== "/" && (i = Dr([i, p.pathnameBase]))
    }
    return s
}
function bf(e, t) {
    typeof e == "string" && (e = {
        path: e,
        caseSensitive: !1,
        end: !0
    });
    let[n,r] = Bb(e.path, e.caseSensitive, e.end)
      , o = t.match(n);
    if (!o)
        return null;
    let i = o[0]
      , s = i.replace(/(.)\/+$/, "$1")
      , l = o.slice(1);
    return {
        params: r.reduce( (u, d, p) => {
            let {paramName: m, isOptional: f} = d;
            if (m === "*") {
                let y = l[p] || "";
                s = i.slice(0, i.length - y.length).replace(/(.)\/+$/, "$1")
            }
            const S = l[p];
            return f && !S ? u[m] = void 0 : u[m] = (S || "").replace(/%2F/g, "/"),
            u
        }
        , {}),
        pathname: i,
        pathnameBase: s,
        pattern: e
    }
}
function Bb(e, t, n) {
    t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Eg(e === "*" || !e.endsWith("*") || e.endsWith("/*"), 'Route path "' + e + '" will be treated as if it were ' + ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') + "always follow a `/` in the pattern. To get rid of this warning, " + ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'));
    let r = []
      , o = "^" + e.replace(/\/*\*?$/, "").replace(/^\/*/, "/").replace(/[\\.*+^${}|()[\]]/g, "\\$&").replace(/\/:([\w-]+)(\?)?/g, (s, l, a) => (r.push({
        paramName: l,
        isOptional: a != null
    }),
    a ? "/?([^\\/]+)?" : "/([^\\/]+)"));
    return e.endsWith("*") ? (r.push({
        paramName: "*"
    }),
    o += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$") : n ? o += "\\/*$" : e !== "" && e !== "/" && (o += "(?:(?=\\/|$))"),
    [new RegExp(o,t ? void 0 : "i"), r]
}
function Ub(e) {
    try {
        return e.split("/").map(t => decodeURIComponent(t).replace(/\//g, "%2F")).join("/")
    } catch (t) {
        return Eg(!1, 'The URL path "' + e + '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' + ("encoding (" + t + ").")),
        e
    }
}
function Tg(e, t) {
    if (t === "/")
        return e;
    if (!e.toLowerCase().startsWith(t.toLowerCase()))
        return null;
    let n = t.endsWith("/") ? t.length - 1 : t.length
      , r = e.charAt(n);
    return r && r !== "/" ? null : e.slice(n) || "/"
}
const Dr = e => e.join("/").replace(/\/\/+/g, "/")
  , Vb = e => e.replace(/\/+$/, "").replace(/^\/*/, "/");
function Wb(e) {
    return e != null && typeof e.status == "number" && typeof e.statusText == "string" && typeof e.internal == "boolean" && "data"in e
}
const jg = ["post", "put", "patch", "delete"];
new Set(jg);
const Hb = ["get", ...jg];
new Set(Hb);
/**
 * React Router v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
function _s() {
    return _s = Object.assign ? Object.assign.bind() : function(e) {
        for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n)
                Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r])
        }
        return e
    }
    ,
    _s.apply(this, arguments)
}
const Qb = w.createContext(null)
  , Kb = w.createContext(null)
  , Rg = w.createContext(null)
  , al = w.createContext(null)
  , ul = w.createContext({
    outlet: null,
    matches: [],
    isDataRoute: !1
})
  , Ag = w.createContext(null);
function xc() {
    return w.useContext(al) != null
}
function _g() {
    return xc() || He(!1),
    w.useContext(al).location
}
function Yb(e, t) {
    return Gb(e, t)
}
function Gb(e, t, n, r) {
    xc() || He(!1);
    let {navigator: o} = w.useContext(Rg)
      , {matches: i} = w.useContext(ul)
      , s = i[i.length - 1]
      , l = s ? s.params : {};
    s && s.pathname;
    let a = s ? s.pathnameBase : "/";
    s && s.route;
    let u = _g(), d;
    if (t) {
        var p;
        let x = typeof t == "string" ? ll(t) : t;
        a === "/" || (p = x.pathname) != null && p.startsWith(a) || He(!1),
        d = x
    } else
        d = u;
    let m = d.pathname || "/"
      , f = m;
    if (a !== "/") {
        let x = a.replace(/^\//, "").split("/");
        f = "/" + m.replace(/^\//, "").split("/").slice(x.length).join("/")
    }
    let S = jb(e, {
        pathname: f
    })
      , y = eC(S && S.map(x => Object.assign({}, x, {
        params: Object.assign({}, l, x.params),
        pathname: Dr([a, o.encodeLocation ? o.encodeLocation(x.pathname).pathname : x.pathname]),
        pathnameBase: x.pathnameBase === "/" ? a : Dr([a, o.encodeLocation ? o.encodeLocation(x.pathnameBase).pathname : x.pathnameBase])
    })), i, n, r);
    return t && y ? w.createElement(al.Provider, {
        value: {
            location: _s({
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default"
            }, d),
            navigationType: Cn.Pop
        }
    }, y) : y
}
function qb() {
    let e = oC()
      , t = Wb(e) ? e.status + " " + e.statusText : e instanceof Error ? e.message : JSON.stringify(e)
      , n = e instanceof Error ? e.stack : null
      , o = {
        padding: "0.5rem",
        backgroundColor: "rgba(200,200,200, 0.5)"
    };
    return w.createElement(w.Fragment, null, w.createElement("h2", null, "Unexpected Application Error!"), w.createElement("h3", {
        style: {
            fontStyle: "italic"
        }
    }, t), n ? w.createElement("pre", {
        style: o
    }, n) : null, null)
}
const Xb = w.createElement(qb, null);
class Zb extends w.Component {
    constructor(t) {
        super(t),
        this.state = {
            location: t.location,
            revalidation: t.revalidation,
            error: t.error
        }
    }
    static getDerivedStateFromError(t) {
        return {
            error: t
        }
    }
    static getDerivedStateFromProps(t, n) {
        return n.location !== t.location || n.revalidation !== "idle" && t.revalidation === "idle" ? {
            error: t.error,
            location: t.location,
            revalidation: t.revalidation
        } : {
            error: t.error !== void 0 ? t.error : n.error,
            location: n.location,
            revalidation: t.revalidation || n.revalidation
        }
    }
    componentDidCatch(t, n) {
        console.error("React Router caught the following error during render", t, n)
    }
    render() {
        return this.state.error !== void 0 ? w.createElement(ul.Provider, {
            value: this.props.routeContext
        }, w.createElement(Ag.Provider, {
            value: this.state.error,
            children: this.props.component
        })) : this.props.children
    }
}
function Jb(e) {
    let {routeContext: t, match: n, children: r} = e
      , o = w.useContext(Qb);
    return o && o.static && o.staticContext && (n.route.errorElement || n.route.ErrorBoundary) && (o.staticContext._deepestRenderedBoundaryId = n.route.id),
    w.createElement(ul.Provider, {
        value: t
    }, r)
}
function eC(e, t, n, r) {
    var o;
    if (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null) {
        var i;
        if (!n)
            return null;
        if (n.errors)
            e = n.matches;
        else if ((i = r) != null && i.v7_partialHydration && t.length === 0 && !n.initialized && n.matches.length > 0)
            e = n.matches;
        else
            return null
    }
    let s = e
      , l = (o = n) == null ? void 0 : o.errors;
    if (l != null) {
        let d = s.findIndex(p => p.route.id && (l == null ? void 0 : l[p.route.id]) !== void 0);
        d >= 0 || He(!1),
        s = s.slice(0, Math.min(s.length, d + 1))
    }
    let a = !1
      , u = -1;
    if (n && r && r.v7_partialHydration)
        for (let d = 0; d < s.length; d++) {
            let p = s[d];
            if ((p.route.HydrateFallback || p.route.hydrateFallbackElement) && (u = d),
            p.route.id) {
                let {loaderData: m, errors: f} = n
                  , S = p.route.loader && m[p.route.id] === void 0 && (!f || f[p.route.id] === void 0);
                if (p.route.lazy || S) {
                    a = !0,
                    u >= 0 ? s = s.slice(0, u + 1) : s = [s[0]];
                    break
                }
            }
        }
    return s.reduceRight( (d, p, m) => {
        let f, S = !1, y = null, x = null;
        n && (f = l && p.route.id ? l[p.route.id] : void 0,
        y = p.route.errorElement || Xb,
        a && (u < 0 && m === 0 ? (S = !0,
        x = null) : u === m && (S = !0,
        x = p.route.hydrateFallbackElement || null)));
        let g = t.concat(s.slice(0, m + 1))
          , h = () => {
            let v;
            return f ? v = y : S ? v = x : p.route.Component ? v = w.createElement(p.route.Component, null) : p.route.element ? v = p.route.element : v = d,
            w.createElement(Jb, {
                match: p,
                routeContext: {
                    outlet: d,
                    matches: g,
                    isDataRoute: n != null
                },
                children: v
            })
        }
        ;
        return n && (p.route.ErrorBoundary || p.route.errorElement || m === 0) ? w.createElement(Zb, {
            location: n.location,
            revalidation: n.revalidation,
            component: y,
            error: f,
            children: h(),
            routeContext: {
                outlet: null,
                matches: g,
                isDataRoute: !0
            }
        }) : h()
    }
    , null)
}
var ru = function(e) {
    return e.UseBlocker = "useBlocker",
    e.UseLoaderData = "useLoaderData",
    e.UseActionData = "useActionData",
    e.UseRouteError = "useRouteError",
    e.UseNavigation = "useNavigation",
    e.UseRouteLoaderData = "useRouteLoaderData",
    e.UseMatches = "useMatches",
    e.UseRevalidator = "useRevalidator",
    e.UseNavigateStable = "useNavigate",
    e.UseRouteId = "useRouteId",
    e
}(ru || {});
function tC(e) {
    let t = w.useContext(Kb);
    return t || He(!1),
    t
}
function nC(e) {
    let t = w.useContext(ul);
    return t || He(!1),
    t
}
function rC(e) {
    let t = nC()
      , n = t.matches[t.matches.length - 1];
    return n.route.id || He(!1),
    n.route.id
}
function oC() {
    var e;
    let t = w.useContext(Ag)
      , n = tC(ru.UseRouteError)
      , r = rC(ru.UseRouteError);
    return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r]
}
function iC(e, t) {
    e == null || e.v7_startTransition,
    e == null || e.v7_relativeSplatPath
}
function ou(e) {
    He(!1)
}
function sC(e) {
    let {basename: t="/", children: n=null, location: r, navigationType: o=Cn.Pop, navigator: i, static: s=!1, future: l} = e;
    xc() && He(!1);
    let a = t.replace(/^\/*/, "/")
      , u = w.useMemo( () => ({
        basename: a,
        navigator: i,
        static: s,
        future: _s({
            v7_relativeSplatPath: !1
        }, l)
    }), [a, l, i, s]);
    typeof r == "string" && (r = ll(r));
    let {pathname: d="/", search: p="", hash: m="", state: f=null, key: S="default"} = r
      , y = w.useMemo( () => {
        let x = Tg(d, a);
        return x == null ? null : {
            location: {
                pathname: x,
                search: p,
                hash: m,
                state: f,
                key: S
            },
            navigationType: o
        }
    }
    , [a, d, p, m, f, S, o]);
    return y == null ? null : w.createElement(Rg.Provider, {
        value: u
    }, w.createElement(al.Provider, {
        children: n,
        value: y
    }))
}
function lC(e) {
    let {children: t, location: n} = e;
    return Yb(iu(t), n)
}
new Promise( () => {}
);
function iu(e, t) {
    t === void 0 && (t = []);
    let n = [];
    return w.Children.forEach(e, (r, o) => {
        if (!w.isValidElement(r))
            return;
        let i = [...t, o];
        if (r.type === w.Fragment) {
            n.push.apply(n, iu(r.props.children, i));
            return
        }
        r.type !== ou && He(!1),
        !r.props.index || !r.props.children || He(!1);
        let s = {
            id: r.props.id || i.join("-"),
            caseSensitive: r.props.caseSensitive,
            element: r.props.element,
            Component: r.props.Component,
            index: r.props.index,
            path: r.props.path,
            loader: r.props.loader,
            action: r.props.action,
            errorElement: r.props.errorElement,
            ErrorBoundary: r.props.ErrorBoundary,
            hasErrorBoundary: r.props.ErrorBoundary != null || r.props.errorElement != null,
            shouldRevalidate: r.props.shouldRevalidate,
            handle: r.props.handle,
            lazy: r.props.lazy
        };
        r.props.children && (s.children = iu(r.props.children, i)),
        n.push(s)
    }
    ),
    n
}
/**
 * React Router DOM v6.30.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */
const aC = "6";
try {
    window.__reactRouterVersion = aC
} catch {}
const uC = "startTransition"
  , Cf = du[uC];
function cC(e) {
    let {basename: t, children: n, future: r, window: o} = e
      , i = w.useRef();
    i.current == null && (i.current = Nb({
        window: o,
        v5Compat: !0
    }));
    let s = i.current
      , [l,a] = w.useState({
        action: s.action,
        location: s.location
    })
      , {v7_startTransition: u} = r || {}
      , d = w.useCallback(p => {
        u && Cf ? Cf( () => a(p)) : a(p)
    }
    , [a, u]);
    return w.useLayoutEffect( () => s.listen(d), [s, d]),
    w.useEffect( () => iC(r), [r]),
    w.createElement(sC, {
        basename: t,
        children: n,
        location: l.location,
        navigationType: l.action,
        navigator: s,
        future: r
    })
}
var Ef;
(function(e) {
    e.UseScrollRestoration = "useScrollRestoration",
    e.UseSubmit = "useSubmit",
    e.UseSubmitFetcher = "useSubmitFetcher",
    e.UseFetcher = "useFetcher",
    e.useViewTransitionState = "useViewTransitionState"
}
)(Ef || (Ef = {}));
var kf;
(function(e) {
    e.UseFetcher = "useFetcher",
    e.UseFetchers = "useFetchers",
    e.UseScrollRestoration = "useScrollRestoration"
}
)(kf || (kf = {}));
const dC = Em("inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0", {
    variants: {
        variant: {
            default: "bg-primary text-primary-foreground hover:bg-primary/90",
            destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",
            outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
            secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
            ghost: "hover:bg-accent hover:text-accent-foreground",
            link: "text-primary underline-offset-4 hover:underline"
        },
        size: {
            default: "h-10 px-4 py-2",
            sm: "h-9 rounded-md px-3",
            lg: "h-11 rounded-md px-8",
            icon: "h-10 w-10"
        }
    },
    defaultVariants: {
        variant: "default",
        size: "default"
    }
})
  , to = w.forwardRef( ({className: e, variant: t, size: n, asChild: r=!1, ...o}, i) => {
    const s = r ? W0 : "button";
    return c.jsx(s, {
        className: tt(dC({
            variant: t,
            size: n,
            className: e
        })),
        ref: i,
        ...o
    })
}
);
to.displayName = "Button";
const fC = () => {
    const e = t => {
        var n;
        (n = document.getElementById(t)) == null || n.scrollIntoView({
            behavior: "smooth"
        })
    }
    ;
    return c.jsxs("section", {
        className: "relative min-h-[90vh] flex items-center justify-center overflow-hidden",
        children: [c.jsx("div", {
            className: "absolute inset-0 opacity-5",
            children: c.jsx("div", {
                className: "absolute inset-0",
                style: {
                    backgroundImage: "radial-gradient(circle at 1px 1px, hsl(42 80% 55% / 0.3) 1px, transparent 0)",
                    backgroundSize: "40px 40px"
                }
            })
        }), c.jsxs("div", {
            className: "container relative z-10 px-4 py-20 text-center max-w-5xl",
            children: [c.jsxs("div", {
                className: "inline-flex items-center gap-2 px-4 py-2 mb-8 rounded-full border border-gold-subtle bg-surface-elevated",
                children: [c.jsx(Tm, {
                    className: "w-4 h-4 text-primary"
                }), c.jsx("span", {
                    className: "text-sm font-medium text-primary",
                    children: "Procurement Support & Price Monitoring"
                })]
            }), c.jsxs("h1", {
                className: "font-display text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6",
                children: [c.jsx("span", {
                    className: "text-foreground",
                    children: "We Help Independent Trade Businesses Access "
                }), c.jsx("span", {
                    className: "text-gradient-gold",
                    children: "Corporate-Level Pricing"
                }), c.jsx("span", {
                    className: "text-foreground",
                    children: " — Transparently"
                })]
            }), c.jsx("p", {
                className: "text-lg md:text-xl leading-relaxed text-secondary-foreground max-w-3xl mx-auto mb-8",
                children: "Collective purchasing participation, price visibility, and corporate trade access — without lock-ins or obligations."
            }), c.jsxs("div", {
                className: "flex items-center justify-center gap-3 flex-wrap text-sm text-muted-foreground mb-10",
                children: [c.jsxs("span", {
                    className: "flex items-center gap-1.5",
                    children: [c.jsx(Qx, {
                        className: "w-3.5 h-3.5 text-primary"
                    }), "No lock-ins"]
                }), c.jsx("span", {
                    className: "text-border",
                    children: "•"
                }), c.jsx("span", {
                    children: "No discount = no charge"
                }), c.jsx("span", {
                    className: "text-border",
                    children: "•"
                }), c.jsx("span", {
                    children: "Optional price-change alerts"
                }), c.jsx("span", {
                    className: "text-border",
                    children: "•"
                }), c.jsx("span", {
                    children: "Wholesaler-compliant model"
                })]
            }), c.jsxs("div", {
                className: "flex flex-col sm:flex-row items-center justify-center gap-4 mb-16",
                children: [c.jsx(to, {
                    size: "lg",
                    className: "gradient-gold text-primary-foreground font-semibold px-8 py-6 text-base glow-gold hover:opacity-90 transition-opacity",
                    onClick: () => e("application-form"),
                    children: "Apply to Become a Preferred Contractor"
                }), c.jsx(to, {
                    variant: "outline",
                    size: "lg",
                    className: "border-border text-foreground hover:bg-secondary px-8 py-6 text-base",
                    onClick: () => e("info-form"),
                    children: "Request Information"
                })]
            }), c.jsx("button", {
                onClick: () => {
                    var t;
                    return (t = document.getElementById("what-we-do")) == null ? void 0 : t.scrollIntoView({
                        behavior: "smooth"
                    })
                }
                ,
                className: "animate-bounce text-muted-foreground hover:text-primary transition-colors",
                children: c.jsx(Nm, {
                    className: "w-6 h-6"
                })
            })]
        })]
    })
}
  , pC = ["Participate in consolidated national purchasing", "Access corporate-level pricing tiers (subject to supplier terms)", "Monitor price movements over time", "Compare pricing against existing trade accounts", "Improve quoting visibility and repeat-purchase control"]
  , hC = () => c.jsx("section", {
    id: "what-we-do",
    className: "py-20 bg-surface-overlay",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["What ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Affiliate Warehouse"
            }), " Does"]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-center mb-10 max-w-3xl mx-auto text-lg leading-relaxed",
            children: "Affiliate Warehouse is a procurement support and price-monitoring service designed for Australian trade businesses."
        }), c.jsxs("div", {
            className: "max-w-3xl mx-auto mb-10",
            children: [c.jsx("h3", {
                className: "font-display text-lg font-semibold mb-6 text-foreground",
                children: "We help independent contractors:"
            }), c.jsx("div", {
                className: "space-y-3",
                children: pC.map(e => c.jsxs("div", {
                    className: "flex items-start gap-3 p-4 rounded-lg bg-card border border-border",
                    children: [c.jsx(so, {
                        className: "w-5 h-5 text-primary mt-0.5 shrink-0"
                    }), c.jsx("span", {
                        className: "text-secondary-foreground",
                        children: e
                    })]
                }, e))
            })]
        }), c.jsxs("div", {
            className: "text-center space-y-2",
            children: [c.jsxs("p", {
                className: "text-lg font-semibold text-foreground",
                children: ["This is ", c.jsx("span", {
                    className: "text-primary",
                    children: "collaboration and efficiency"
                }), " — not disruption."]
            }), c.jsx("p", {
                className: "text-muted-foreground",
                children: "All purchasing remains within existing wholesaler systems."
            })]
        })]
    })
})
  , mC = [{
    icon: Pm,
    title: "Apply & Onboard",
    description: "Approved contractors are provided access to Affiliate Warehouse-enabled corporate trade accounts."
}, {
    icon: Yx,
    title: "Purchase Through Existing Systems",
    description: "Orders are placed through participating wholesalers using standard backend systems. All transactions remain job-coded and traceable."
}, {
    icon: jm,
    title: "Consolidated Volume Participation",
    description: "When independent preferred contractors choose to purchase together, consolidated volume may provide access to pricing tiers typically available to larger operators — subject to supplier approval and terms."
}, {
    icon: $x,
    title: "Compare & Monitor",
    description: "Contractors can compare pricing against their original trade accounts at any time. Optional notifications alert users if repeat-purchase pricing increases or decreases."
}]
  , gC = () => c.jsx("section", {
    className: "py-20",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["How It ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Works"
            })]
        }), c.jsx("p", {
            className: "text-muted-foreground text-center mb-12 max-w-2xl mx-auto",
            children: "4 clear steps from application to savings."
        }), c.jsx("div", {
            className: "space-y-4",
            children: mC.map( (e, t) => c.jsxs("div", {
                className: "flex items-start gap-6 p-6 rounded-lg bg-card border border-border hover:border-gold-subtle transition-colors",
                children: [c.jsx("div", {
                    className: "flex items-center justify-center w-12 h-12 rounded-lg gradient-gold shrink-0",
                    children: c.jsx(e.icon, {
                        className: "w-6 h-6 text-primary-foreground"
                    })
                }), c.jsxs("div", {
                    children: [c.jsxs("div", {
                        className: "flex items-center gap-3 mb-2",
                        children: [c.jsxs("span", {
                            className: "text-xs font-bold text-primary uppercase tracking-wider",
                            children: ["Step ", t + 1]
                        }), c.jsx("h3", {
                            className: "font-display text-lg font-semibold",
                            children: e.title
                        })]
                    }), c.jsx("p", {
                        className: "text-secondary-foreground leading-relaxed",
                        children: e.description
                    })]
                })]
            }, e.title))
        })]
    })
})
  , vC = [{
    icon: Xx,
    text: "Monitor repeat purchases"
}, {
    icon: Ux,
    text: "Compare against previous invoices"
}, {
    icon: Fx,
    text: "Optional email alerts for price movements"
}, {
    icon: qx,
    text: "Improve quoting accuracy"
}, {
    icon: Bx,
    text: "Increase cost control visibility"
}]
  , yC = () => c.jsx("section", {
    className: "py-20 bg-surface-overlay",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["Price Tracking &", " ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Notifications"
            })]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-center mb-10 max-w-2xl mx-auto text-lg",
            children: "Affiliate Warehouse provides structured price visibility over time."
        }), c.jsx("div", {
            className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto mb-10",
            children: vC.map(e => c.jsxs("div", {
                className: "flex items-start gap-3 p-4 rounded-lg bg-card border border-border",
                children: [c.jsx(e.icon, {
                    className: "w-5 h-5 text-primary mt-0.5 shrink-0"
                }), c.jsx("span", {
                    className: "text-secondary-foreground",
                    children: e.text
                })]
            }, e.text))
        }), c.jsxs("div", {
            className: "text-center space-y-2",
            children: [c.jsx("p", {
                className: "text-foreground font-semibold",
                children: "You are never required to use Affiliate Warehouse pricing."
            }), c.jsx("p", {
                className: "text-primary font-medium",
                children: "Comparison is always encouraged."
            })]
        })]
    })
})
  , xC = ["Same products", "Same suppliers", "Same backend systems", "No obligation to switch"]
  , wC = () => c.jsx("section", {
    className: "py-20",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["Side-by-Side", " ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Pricing Comparison"
            })]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-center mb-12 max-w-2xl mx-auto text-lg",
            children: "As a Preferred Contractor, you can compare:"
        }), c.jsxs("div", {
            className: "grid md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-10",
            children: [c.jsxs("div", {
                className: "p-8 rounded-lg bg-card border border-border text-center",
                children: [c.jsx("h3", {
                    className: "font-display text-xl font-semibold text-foreground mb-2",
                    children: "Your Existing Trade Account"
                }), c.jsx("p", {
                    className: "text-muted-foreground text-sm",
                    children: "Current pricing & terms"
                })]
            }), c.jsxs("div", {
                className: "p-8 rounded-lg bg-card border border-gold-subtle text-center relative",
                children: [c.jsx("div", {
                    className: "absolute -top-3 left-1/2 -translate-x-1/2",
                    children: c.jsx(Dx, {
                        className: "w-6 h-6 text-primary bg-background rounded-full p-0.5"
                    })
                }), c.jsx("h3", {
                    className: "font-display text-xl font-semibold text-gradient-gold mb-2",
                    children: "Affiliate Warehouse Corporate Account"
                }), c.jsx("p", {
                    className: "text-muted-foreground text-sm",
                    children: "Corporate-level pricing"
                })]
            })]
        }), c.jsx("div", {
            className: "grid sm:grid-cols-2 gap-3 max-w-xl mx-auto mb-10",
            children: xC.map(e => c.jsxs("div", {
                className: "flex items-center gap-3",
                children: [c.jsx(so, {
                    className: "w-5 h-5 text-primary shrink-0"
                }), c.jsx("span", {
                    className: "text-secondary-foreground",
                    children: e
                })]
            }, e))
        }), c.jsxs("p", {
            className: "text-center text-foreground font-semibold text-lg",
            children: ["If pricing is not better — ", c.jsx("span", {
                className: "text-primary",
                children: "continue ordering normally."
            })]
        })]
    })
})
  , SC = ["Calculated only on verified savings", "Billed monthly", "Fully transparent"]
  , bC = () => c.jsx("section", {
    className: "py-20 bg-surface-overlay",
    children: c.jsxs("div", {
        className: "container px-4 max-w-4xl text-center",
        children: [c.jsx(Kx, {
            className: "w-10 h-10 text-primary mx-auto mb-4"
        }), c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold mb-4",
            children: ["Fees &", " ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Aligned Incentives"
            })]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-lg mb-2 max-w-2xl mx-auto",
            children: "Our structure is simple."
        }), c.jsxs("div", {
            className: "grid md:grid-cols-2 gap-6 max-w-2xl mx-auto my-10",
            children: [c.jsxs("div", {
                className: "p-6 rounded-lg bg-card border border-border",
                children: [c.jsx("p", {
                    className: "text-muted-foreground text-sm mb-2",
                    children: "If no verified discount occurs:"
                }), c.jsx("p", {
                    className: "font-display text-2xl font-bold text-foreground",
                    children: "You pay nothing."
                })]
            }), c.jsxs("div", {
                className: "p-6 rounded-lg bg-card border border-gold-subtle",
                children: [c.jsx("p", {
                    className: "text-muted-foreground text-sm mb-2",
                    children: "If a verified discount is achieved:"
                }), c.jsx("p", {
                    className: "font-display text-2xl font-bold text-gradient-gold",
                    children: "Affiliate Warehouse retains 1.1%"
                }), c.jsx("p", {
                    className: "text-foreground font-medium mt-1",
                    children: "You keep the remainder."
                })]
            })]
        }), c.jsxs("div", {
            className: "flex flex-col items-center gap-3 mb-8",
            children: [c.jsx("p", {
                className: "text-muted-foreground text-sm mb-2",
                children: "Fees are:"
            }), SC.map(e => c.jsxs("div", {
                className: "flex items-center gap-2",
                children: [c.jsx(so, {
                    className: "w-4 h-4 text-primary shrink-0"
                }), c.jsx("span", {
                    className: "text-secondary-foreground",
                    children: e
                })]
            }, e))]
        }), c.jsx("p", {
            className: "text-foreground font-semibold text-lg mb-2",
            children: "No discount → No charge."
        }), c.jsx("p", {
            className: "text-primary font-medium mb-8",
            children: "Our incentives are aligned with yours."
        }), c.jsx(to, {
            className: "gradient-gold text-primary-foreground font-semibold px-8 py-6 text-base glow-gold hover:opacity-90 transition-opacity",
            onClick: () => {
                var e;
                return (e = document.getElementById("application-form")) == null ? void 0 : e.scrollIntoView({
                    behavior: "smooth"
                })
            }
            ,
            children: "Apply to Become a Preferred Contractor"
        })]
    })
})
  , CC = ["No contracts", "No minimum spend", "No exclusivity", "No obligation", "Stop using at any time"]
  , EC = () => c.jsx("section", {
    className: "py-20",
    children: c.jsxs("div", {
        className: "container px-4 max-w-4xl text-center",
        children: [c.jsx(Hx, {
            className: "w-10 h-10 text-primary mx-auto mb-4"
        }), c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold mb-10",
            children: ["No ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Lock-Ins"
            })]
        }), c.jsx("div", {
            className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-2xl mx-auto mb-10",
            children: CC.map(e => c.jsxs("div", {
                className: "flex items-center gap-3 p-4 rounded-lg bg-card border border-border",
                children: [c.jsx(sc, {
                    className: "w-5 h-5 text-destructive shrink-0"
                }), c.jsx("span", {
                    className: "text-secondary-foreground font-medium",
                    children: e
                })]
            }, e))
        }), c.jsx("p", {
            className: "text-muted-foreground font-medium",
            children: "Participation is voluntary and non-exclusive."
        })]
    })
})
  , kC = ["Resell goods", "Alter supplier terms", "Circumvent systems", "Force pricing changes"]
  , NC = ["Job-coded", "Fully traceable", "Processed through normal channels"]
  , PC = () => c.jsx("section", {
    className: "py-20 bg-surface-overlay",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("div", {
            className: "flex items-center justify-center gap-3 mb-4",
            children: [c.jsx(Vx, {
                className: "w-8 h-8 text-primary"
            }), c.jsxs("h2", {
                className: "font-display text-3xl md:text-4xl font-bold text-center",
                children: ["Wholesaler Alignment &", " ", c.jsx("span", {
                    className: "text-gradient-gold",
                    children: "Industry Safe Positioning"
                })]
            })]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-center mb-10 max-w-3xl mx-auto text-lg",
            children: "Affiliate Warehouse operates strictly within existing wholesaler systems and terms. All pricing and availability are set solely by wholesalers."
        }), c.jsxs("div", {
            className: "grid md:grid-cols-2 gap-8 max-w-3xl mx-auto mb-8",
            children: [c.jsxs("div", {
                children: [c.jsx("h3", {
                    className: "font-display font-semibold text-lg mb-4 text-foreground",
                    children: "We do not:"
                }), c.jsx("div", {
                    className: "space-y-3",
                    children: kC.map(e => c.jsxs("div", {
                        className: "flex items-start gap-3",
                        children: [c.jsx(sc, {
                            className: "w-5 h-5 text-destructive mt-0.5 shrink-0"
                        }), c.jsx("span", {
                            className: "text-secondary-foreground",
                            children: e
                        })]
                    }, e))
                })]
            }), c.jsxs("div", {
                children: [c.jsx("h3", {
                    className: "font-display font-semibold text-lg mb-4 text-foreground",
                    children: "All purchases remain:"
                }), c.jsx("div", {
                    className: "space-y-3",
                    children: NC.map(e => c.jsxs("div", {
                        className: "flex items-start gap-3",
                        children: [c.jsx(so, {
                            className: "w-5 h-5 text-primary mt-0.5 shrink-0"
                        }), c.jsx("span", {
                            className: "text-secondary-foreground",
                            children: e
                        })]
                    }, e))
                })]
            })]
        }), c.jsxs("p", {
            className: "text-center text-lg font-semibold text-foreground",
            children: ["This model supports ", c.jsx("span", {
                className: "text-primary",
                children: "efficiency and volume alignment"
            }), " without disrupting supplier structures."]
        })]
    })
})
  , TC = ["Purchasing visibility improves", "Volume consistency increases", "Eligibility for higher pricing tiers may improve", "Suppliers gain stronger demand forecasting"]
  , jC = () => c.jsx("section", {
    className: "py-20",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsx(jm, {
            className: "w-10 h-10 text-primary mx-auto mb-4"
        }), c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["Collective Buying", " ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Explained"
            })]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-center mb-4 text-lg max-w-2xl mx-auto",
            children: "Independent contractors remain independent."
        }), c.jsx("p", {
            className: "text-muted-foreground text-center mb-10 max-w-2xl mx-auto",
            children: "When preferred contractors choose to purchase together nationally:"
        }), c.jsx("div", {
            className: "grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-10",
            children: TC.map(e => c.jsxs("div", {
                className: "flex items-start gap-3 p-4 rounded-lg bg-card border border-border",
                children: [c.jsx(so, {
                    className: "w-5 h-5 text-primary mt-0.5 shrink-0"
                }), c.jsx("span", {
                    className: "text-secondary-foreground",
                    children: e
                })]
            }, e))
        }), c.jsxs("p", {
            className: "text-center text-lg font-semibold text-foreground",
            children: ["This is ", c.jsx("span", {
                className: "text-primary",
                children: "structured collaboration"
            }), " — not market disruption."]
        })]
    })
})
  , RC = ["Procurement support service", "Price-monitoring platform", "Non-reseller", "Voluntary participation model"]
  , AC = () => c.jsx("section", {
    className: "py-20 bg-surface-overlay",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("div", {
            className: "flex items-center justify-center gap-3 mb-4",
            children: [c.jsx(Tm, {
                className: "w-8 h-8 text-primary"
            }), c.jsxs("h2", {
                className: "font-display text-3xl md:text-4xl font-bold text-center",
                children: ["Compliance &", " ", c.jsx("span", {
                    className: "text-gradient-gold",
                    children: "Procurement Positioning"
                })]
            })]
        }), c.jsx("p", {
            className: "text-secondary-foreground text-center mb-10 max-w-xl mx-auto text-lg",
            children: "Affiliate Warehouse is a:"
        }), c.jsx("div", {
            className: "grid sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-8",
            children: RC.map(e => c.jsxs("div", {
                className: "flex items-start gap-3 p-4 rounded-lg bg-card border border-border",
                children: [c.jsx(so, {
                    className: "w-5 h-5 text-primary mt-0.5 shrink-0"
                }), c.jsx("span", {
                    className: "text-secondary-foreground",
                    children: e
                })]
            }, e))
        }), c.jsxs("div", {
            className: "text-center space-y-2 text-muted-foreground",
            children: [c.jsx("p", {
                children: "All pricing remains determined by wholesalers."
            }), c.jsx("p", {
                children: "Comparison is encouraged."
            }), c.jsx("p", {
                className: "font-medium",
                children: "Participation is non-exclusive."
            })]
        })]
    })
});
var cl = "Collapsible"
  , [_C,Og] = io(cl)
  , [OC,wc] = _C(cl)
  , Mg = w.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, open: r, defaultOpen: o, disabled: i, onOpenChange: s, ...l} = e
      , [a,u] = Xs({
        prop: r,
        defaultProp: o ?? !1,
        onChange: s,
        caller: cl
    });
    return c.jsx(OC, {
        scope: n,
        disabled: i,
        contentId: $m(),
        open: a,
        onOpenToggle: w.useCallback( () => u(d => !d), [u]),
        children: c.jsx(we.div, {
            "data-state": bc(a),
            "data-disabled": i ? "" : void 0,
            ...l,
            ref: t
        })
    })
}
);
Mg.displayName = cl;
var Ig = "CollapsibleTrigger"
  , Lg = w.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, ...r} = e
      , o = wc(Ig, n);
    return c.jsx(we.button, {
        type: "button",
        "aria-controls": o.contentId,
        "aria-expanded": o.open || !1,
        "data-state": bc(o.open),
        "data-disabled": o.disabled ? "" : void 0,
        disabled: o.disabled,
        ...r,
        ref: t,
        onClick: he(e.onClick, o.onOpenToggle)
    })
}
);
Lg.displayName = Ig;
var Sc = "CollapsibleContent"
  , Dg = w.forwardRef( (e, t) => {
    const {forceMount: n, ...r} = e
      , o = wc(Sc, e.__scopeCollapsible);
    return c.jsx(qs, {
        present: n || o.open,
        children: ({present: i}) => c.jsx(MC, {
            ...r,
            ref: t,
            present: i
        })
    })
}
);
Dg.displayName = Sc;
var MC = w.forwardRef( (e, t) => {
    const {__scopeCollapsible: n, present: r, children: o, ...i} = e
      , s = wc(Sc, n)
      , [l,a] = w.useState(r)
      , u = w.useRef(null)
      , d = Ze(t, u)
      , p = w.useRef(0)
      , m = p.current
      , f = w.useRef(0)
      , S = f.current
      , y = s.open || l
      , x = w.useRef(y)
      , g = w.useRef(void 0);
    return w.useEffect( () => {
        const h = requestAnimationFrame( () => x.current = !1);
        return () => cancelAnimationFrame(h)
    }
    , []),
    Dt( () => {
        const h = u.current;
        if (h) {
            g.current = g.current || {
                transitionDuration: h.style.transitionDuration,
                animationName: h.style.animationName
            },
            h.style.transitionDuration = "0s",
            h.style.animationName = "none";
            const v = h.getBoundingClientRect();
            p.current = v.height,
            f.current = v.width,
            x.current || (h.style.transitionDuration = g.current.transitionDuration,
            h.style.animationName = g.current.animationName),
            a(r)
        }
    }
    , [s.open, r]),
    c.jsx(we.div, {
        "data-state": bc(s.open),
        "data-disabled": s.disabled ? "" : void 0,
        id: s.contentId,
        hidden: !y,
        ...i,
        ref: d,
        style: {
            "--radix-collapsible-content-height": m ? `${m}px` : void 0,
            "--radix-collapsible-content-width": S ? `${S}px` : void 0,
            ...e.style
        },
        children: y && o
    })
}
);
function bc(e) {
    return e ? "open" : "closed"
}
var IC = Mg
  , LC = Lg
  , DC = Dg
  , FC = w.createContext(void 0);
function zC(e) {
    const t = w.useContext(FC);
    return e || t || "ltr"
}
var Nt = "Accordion"
  , $C = ["Home", "End", "ArrowDown", "ArrowUp", "ArrowLeft", "ArrowRight"]
  , [Cc,BC,UC] = Xh(Nt)
  , [dl,gE] = io(Nt, [UC, Og])
  , Ec = Og()
  , Fg = R.forwardRef( (e, t) => {
    const {type: n, ...r} = e
      , o = r
      , i = r;
    return c.jsx(Cc.Provider, {
        scope: e.__scopeAccordion,
        children: n === "multiple" ? c.jsx(QC, {
            ...i,
            ref: t
        }) : c.jsx(HC, {
            ...o,
            ref: t
        })
    })
}
);
Fg.displayName = Nt;
var [zg,VC] = dl(Nt)
  , [$g,WC] = dl(Nt, {
    collapsible: !1
})
  , HC = R.forwardRef( (e, t) => {
    const {value: n, defaultValue: r, onValueChange: o= () => {}
    , collapsible: i=!1, ...s} = e
      , [l,a] = Xs({
        prop: n,
        defaultProp: r ?? "",
        onChange: o,
        caller: Nt
    });
    return c.jsx(zg, {
        scope: e.__scopeAccordion,
        value: R.useMemo( () => l ? [l] : [], [l]),
        onItemOpen: a,
        onItemClose: R.useCallback( () => i && a(""), [i, a]),
        children: c.jsx($g, {
            scope: e.__scopeAccordion,
            collapsible: i,
            children: c.jsx(Bg, {
                ...s,
                ref: t
            })
        })
    })
}
)
  , QC = R.forwardRef( (e, t) => {
    const {value: n, defaultValue: r, onValueChange: o= () => {}
    , ...i} = e
      , [s,l] = Xs({
        prop: n,
        defaultProp: r ?? [],
        onChange: o,
        caller: Nt
    })
      , a = R.useCallback(d => l( (p=[]) => [...p, d]), [l])
      , u = R.useCallback(d => l( (p=[]) => p.filter(m => m !== d)), [l]);
    return c.jsx(zg, {
        scope: e.__scopeAccordion,
        value: s,
        onItemOpen: a,
        onItemClose: u,
        children: c.jsx($g, {
            scope: e.__scopeAccordion,
            collapsible: !0,
            children: c.jsx(Bg, {
                ...i,
                ref: t
            })
        })
    })
}
)
  , [KC,fl] = dl(Nt)
  , Bg = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, disabled: r, dir: o, orientation: i="vertical", ...s} = e
      , l = R.useRef(null)
      , a = Ze(l, t)
      , u = BC(n)
      , p = zC(o) === "ltr"
      , m = he(e.onKeyDown, f => {
        var j;
        if (!$C.includes(f.key))
            return;
        const S = f.target
          , y = u().filter(O => {
            var _;
            return !((_ = O.ref.current) != null && _.disabled)
        }
        )
          , x = y.findIndex(O => O.ref.current === S)
          , g = y.length;
        if (x === -1)
            return;
        f.preventDefault();
        let h = x;
        const v = 0
          , b = g - 1
          , C = () => {
            h = x + 1,
            h > b && (h = v)
        }
          , E = () => {
            h = x - 1,
            h < v && (h = b)
        }
        ;
        switch (f.key) {
        case "Home":
            h = v;
            break;
        case "End":
            h = b;
            break;
        case "ArrowRight":
            i === "horizontal" && (p ? C() : E());
            break;
        case "ArrowDown":
            i === "vertical" && C();
            break;
        case "ArrowLeft":
            i === "horizontal" && (p ? E() : C());
            break;
        case "ArrowUp":
            i === "vertical" && E();
            break
        }
        const k = h % g;
        (j = y[k].ref.current) == null || j.focus()
    }
    );
    return c.jsx(KC, {
        scope: n,
        disabled: r,
        direction: o,
        orientation: i,
        children: c.jsx(Cc.Slot, {
            scope: n,
            children: c.jsx(we.div, {
                ...s,
                "data-orientation": i,
                ref: a,
                onKeyDown: r ? void 0 : m
            })
        })
    })
}
)
  , Os = "AccordionItem"
  , [YC,kc] = dl(Os)
  , Ug = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, value: r, ...o} = e
      , i = fl(Os, n)
      , s = VC(Os, n)
      , l = Ec(n)
      , a = $m()
      , u = r && s.value.includes(r) || !1
      , d = i.disabled || e.disabled;
    return c.jsx(YC, {
        scope: n,
        open: u,
        disabled: d,
        triggerId: a,
        children: c.jsx(IC, {
            "data-orientation": i.orientation,
            "data-state": Yg(u),
            ...l,
            ...o,
            ref: t,
            disabled: d,
            open: u,
            onOpenChange: p => {
                p ? s.onItemOpen(r) : s.onItemClose(r)
            }
        })
    })
}
);
Ug.displayName = Os;
var Vg = "AccordionHeader"
  , Wg = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , o = fl(Nt, n)
      , i = kc(Vg, n);
    return c.jsx(we.h3, {
        "data-orientation": o.orientation,
        "data-state": Yg(i.open),
        "data-disabled": i.disabled ? "" : void 0,
        ...r,
        ref: t
    })
}
);
Wg.displayName = Vg;
var su = "AccordionTrigger"
  , Hg = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , o = fl(Nt, n)
      , i = kc(su, n)
      , s = WC(su, n)
      , l = Ec(n);
    return c.jsx(Cc.ItemSlot, {
        scope: n,
        children: c.jsx(LC, {
            "aria-disabled": i.open && !s.collapsible || void 0,
            "data-orientation": o.orientation,
            id: i.triggerId,
            ...l,
            ...r,
            ref: t
        })
    })
}
);
Hg.displayName = su;
var Qg = "AccordionContent"
  , Kg = R.forwardRef( (e, t) => {
    const {__scopeAccordion: n, ...r} = e
      , o = fl(Nt, n)
      , i = kc(Qg, n)
      , s = Ec(n);
    return c.jsx(DC, {
        role: "region",
        "aria-labelledby": i.triggerId,
        "data-orientation": o.orientation,
        ...s,
        ...r,
        ref: t,
        style: {
            "--radix-accordion-content-height": "var(--radix-collapsible-content-height)",
            "--radix-accordion-content-width": "var(--radix-collapsible-content-width)",
            ...e.style
        }
    })
}
);
Kg.displayName = Qg;
function Yg(e) {
    return e ? "open" : "closed"
}
var GC = Fg
  , qC = Ug
  , XC = Wg
  , Gg = Hg
  , qg = Kg;
const ZC = GC
  , Xg = w.forwardRef( ({className: e, ...t}, n) => c.jsx(qC, {
    ref: n,
    className: tt("border-b", e),
    ...t
}));
Xg.displayName = "AccordionItem";
const Zg = w.forwardRef( ({className: e, children: t, ...n}, r) => c.jsx(XC, {
    className: "flex",
    children: c.jsxs(Gg, {
        ref: r,
        className: tt("flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline [&[data-state=open]>svg]:rotate-180", e),
        ...n,
        children: [t, c.jsx(Nm, {
            className: "h-4 w-4 shrink-0 transition-transform duration-200"
        })]
    })
}));
Zg.displayName = Gg.displayName;
const Jg = w.forwardRef( ({className: e, children: t, ...n}, r) => c.jsx(qg, {
    ref: r,
    className: "overflow-hidden text-sm transition-all data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
    ...n,
    children: c.jsx("div", {
        className: tt("pb-4 pt-0", e),
        children: t
    })
}));
Jg.displayName = qg.displayName;
const JC = [{
    q: "What wholesaler accounts do I get access to?",
    a: "TradeZone, Ideal Electrical, and Voltex (subject to availability and supplier approval)."
}, {
    q: "How does Affiliate Warehouse make money?",
    a: "We retain 1.1% of verified discount only. If no savings occur, there is no fee."
}, {
    q: "Am I locked in?",
    a: "No. There are no contracts, minimums, or exclusivity requirements."
}, {
    q: "How do I know pricing is improving?",
    a: "You can compare purchases against your original trade accounts at any time."
}, {
    q: "Is this compliant with supplier systems?",
    a: "Yes. All purchases occur within standard wholesaler systems with full traceability."
}, {
    q: "What if it stops being useful?",
    a: "You can stop using it at any time."
}, {
    q: "How are better prices achieved?",
    a: "Through consolidated purchasing volume across independent preferred contractors nationally — subject to supplier pricing structures and approval."
}]
  , eE = () => c.jsx("section", {
    className: "py-20",
    children: c.jsxs("div", {
        className: "container px-4 max-w-3xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-12",
            children: ["Frequently Asked ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Questions"
            })]
        }), c.jsx(ZC, {
            type: "single",
            collapsible: !0,
            className: "space-y-3",
            children: JC.map( (e, t) => c.jsxs(Xg, {
                value: `faq-${t}`,
                className: "bg-card border border-border rounded-lg px-6 data-[state=open]:border-gold-subtle",
                children: [c.jsx(Zg, {
                    className: "text-left font-semibold text-foreground hover:text-primary hover:no-underline",
                    children: e.q
                }), c.jsx(Jg, {
                    className: "text-secondary-foreground",
                    children: e.a
                })]
            }, t))
        })]
    })
})
  , tE = [{
    text: "Clear visibility on repeat pricing. It gives us confidence when quoting larger jobs.",
    role: "Electrical Contractor, NSW"
}, {
    text: "Simple to compare accounts side by side. No pressure to switch.",
    role: "HVAC Business Owner, VIC"
}, {
    text: "Structured, transparent, and easy to trial.",
    role: "Solar Installer, QLD"
}]
  , nE = () => c.jsx("section", {
    className: "py-20 bg-surface-overlay",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["Reviews &", " ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Social Proof"
            })]
        }), c.jsx("p", {
            className: "text-muted-foreground text-center mb-12",
            children: "What contractors are saying."
        }), c.jsx("div", {
            className: "grid md:grid-cols-3 gap-6",
            children: tE.map( (e, t) => c.jsxs("div", {
                className: "p-6 rounded-lg bg-card border border-border",
                children: [c.jsx("div", {
                    className: "flex gap-1 mb-4",
                    children: Array.from({
                        length: 5
                    }).map( (n, r) => c.jsx(Gx, {
                        className: "w-4 h-4 fill-primary text-primary"
                    }, r))
                }), c.jsxs("p", {
                    className: "text-secondary-foreground mb-4 leading-relaxed",
                    children: ['"', e.text, '"']
                }), c.jsxs("p", {
                    className: "text-muted-foreground text-sm",
                    children: ["— ", e.role]
                })]
            }, t))
        })]
    })
})
  , ev = w.forwardRef( ({className: e, type: t, ...n}, r) => c.jsx("input", {
    type: t,
    className: tt("flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-base ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:text-sm", e),
    ref: r,
    ...n
}));
ev.displayName = "Input";
const tv = w.forwardRef( ({className: e, ...t}, n) => c.jsx("textarea", {
    className: tt("flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50", e),
    ref: n,
    ...t
}));
tv.displayName = "Textarea";
const Xl = ({id: e, icon: t, title: n, notice: r, fields: o, submitLabel: i, successMessage: s, microcopy: l, accentColor: a}) => {
    const [u,d] = w.useState(!1)
      , [p,m] = w.useState(!1)
      , f = S => {
        S.preventDefault(),
        d(!0),
        setTimeout( () => {
            d(!1),
            m(!0),
            J1.success("Submission received.")
        }
        , 1e3)
    }
    ;
    return p ? c.jsxs("div", {
        id: e,
        className: "p-8 rounded-lg bg-card border border-border flex flex-col items-center justify-center min-h-[300px] text-center",
        children: [t, c.jsx("p", {
            className: "text-secondary-foreground mt-4 leading-relaxed max-w-sm",
            children: s
        })]
    }) : c.jsxs("div", {
        id: e,
        className: "p-8 rounded-lg bg-card border border-border",
        children: [c.jsxs("div", {
            className: "flex items-center gap-3 mb-3",
            children: [t, c.jsx("h3", {
                className: "font-display text-xl font-semibold text-foreground",
                children: n
            })]
        }), c.jsx("p", {
            className: "text-sm text-muted-foreground mb-6 border-l-2 border-primary pl-4",
            children: r
        }), c.jsxs("form", {
            onSubmit: f,
            className: "space-y-4",
            children: [o.map(S => S.textarea ? c.jsxs("div", {
                children: [c.jsx("label", {
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: S.label
                }), c.jsx(tv, {
                    name: S.name,
                    required: S.required !== !1,
                    className: "bg-secondary border-border text-foreground placeholder:text-muted-foreground",
                    rows: 4
                })]
            }, S.name) : c.jsxs("div", {
                children: [c.jsx("label", {
                    className: "block text-sm font-medium text-foreground mb-1.5",
                    children: S.label
                }), c.jsx(ev, {
                    name: S.name,
                    type: S.type || "text",
                    required: S.required !== !1,
                    className: "bg-secondary border-border text-foreground placeholder:text-muted-foreground"
                })]
            }, S.name)), c.jsx(to, {
                type: "submit",
                disabled: u,
                className: "w-full gradient-gold text-primary-foreground font-semibold hover:opacity-90 transition-opacity",
                children: u ? "Submitting..." : i
            }), l && c.jsx("div", {
                className: "text-xs text-muted-foreground space-y-1 pt-2",
                children: l.map( (S, y) => c.jsx("p", {
                    children: S
                }, y))
            })]
        })]
    })
}
  , rE = () => c.jsx("section", {
    className: "py-20",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("h2", {
            className: "font-display text-3xl md:text-4xl font-bold text-center mb-4",
            children: ["Get ", c.jsx("span", {
                className: "text-gradient-gold",
                children: "Started"
            })]
        }), c.jsx("p", {
            className: "text-muted-foreground text-center mb-12",
            children: "Three pathways — choose what's right for you."
        }), c.jsxs("div", {
            className: "grid lg:grid-cols-3 gap-6",
            children: [c.jsx(Xl, {
                id: "application-form",
                icon: c.jsx(Pm, {
                    className: "w-6 h-6 text-primary"
                }),
                title: "Preferred Contractor Application",
                notice: "This is a formal application. Submission does not guarantee approval. Applications are reviewed before shared account access is granted.",
                accentColor: "gold",
                fields: [{
                    name: "business",
                    label: "Business Name"
                }, {
                    name: "contact",
                    label: "Contact Name"
                }, {
                    name: "mobile",
                    label: "Mobile",
                    type: "tel"
                }, {
                    name: "email",
                    label: "Email",
                    type: "email"
                }],
                submitLabel: "Submit Application",
                successMessage: "Thanks — your details have been received. We'll review your application and call you at your scheduled time to walk through the Affiliate Warehouse onboarding process and answer any questions.",
                microcopy: ["No discount, no charge.", "Compare pricing with your existing accounts anytime."]
            }), c.jsx(Xl, {
                id: "info-form",
                icon: c.jsx(Wx, {
                    className: "w-6 h-6 text-blue-400"
                }),
                title: "Information / Call-Back",
                notice: "For businesses seeking more information before submitting a formal application.",
                accentColor: "blue",
                fields: [{
                    name: "name",
                    label: "Name"
                }, {
                    name: "business",
                    label: "Business"
                }, {
                    name: "phone",
                    label: "Phone",
                    type: "tel"
                }, {
                    name: "email",
                    label: "Email",
                    type: "email"
                }],
                submitLabel: "Request Information",
                successMessage: "Thanks for booking in. We'll review your details and give you a call at your selected time to walk you through how Affiliate Warehouse works and answer any questions.",
                microcopy: ["No discount, no charge.", "You're free to compare pricing against your current suppliers."]
            }), c.jsx(Xl, {
                id: "wholesaler-form",
                icon: c.jsx(zx, {
                    className: "w-6 h-6 text-emerald-400"
                }),
                title: "Wholesaler Expression of Interest",
                notice: "For suppliers seeking compliant alignment discussions. Affiliate Warehouse does not resell goods or alter supplier terms.",
                accentColor: "green",
                fields: [{
                    name: "company",
                    label: "Company Name"
                }, {
                    name: "contact",
                    label: "Contact Name"
                }, {
                    name: "email",
                    label: "Email",
                    type: "email"
                }, {
                    name: "phone",
                    label: "Phone",
                    type: "tel"
                }, {
                    name: "message",
                    label: "Optional Message",
                    textarea: !0,
                    required: !1
                }],
                submitLabel: "Submit Expression of Interest",
                successMessage: "Thanks — we've received your details. We'll review the information provided and call you at your scheduled time to discuss the Affiliate Warehouse model and next steps."
            })]
        })]
    })
})
  , oE = () => c.jsx("footer", {
    className: "py-12 border-t border-border",
    children: c.jsxs("div", {
        className: "container px-4 max-w-5xl",
        children: [c.jsxs("div", {
            className: "mb-8 p-6 rounded-lg bg-surface-elevated border border-border text-xs text-muted-foreground space-y-2 leading-relaxed",
            children: [c.jsx("p", {
                children: "Pricing and discounts are set solely by wholesalers and are subject to change."
            }), c.jsx("p", {
                children: "No guaranteed savings apply to all products. Savings vary by product category, supplier, volume consistency, and market conditions."
            }), c.jsx("p", {
                children: "Larger or high-volume product categories typically see stronger pricing outcomes."
            }), c.jsx("p", {
                children: "Fees apply only where verifiable savings occur."
            }), c.jsx("p", {
                children: "Participation is voluntary and non-exclusive."
            })]
        }), c.jsxs("div", {
            className: "flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground",
            children: [c.jsxs("div", {
                children: [c.jsxs("div", {
                    className: "font-display font-bold text-foreground text-lg mb-1",
                    children: [c.jsx("span", {
                        className: "text-gradient-gold",
                        children: "Affiliate"
                    }), " Warehouse"]
                }), c.jsx("p", {
                    className: "text-xs text-muted-foreground",
                    children: "Affiliate Warehouse Pty Ltd | ABN XX XXX XXX XXX"
                }), c.jsx("p", {
                    className: "text-xs text-muted-foreground",
                    children: "Procurement Support & Price Monitoring Service | Australia"
                })]
            }), c.jsxs("p", {
                children: ["© ", new Date().getFullYear(), " Affiliate Warehouse. All rights reserved."]
            })]
        })]
    })
})
  , iE = () => c.jsx("div", {
    className: "fixed bottom-0 left-0 right-0 z-50 p-3 bg-background/95 backdrop-blur border-t border-border md:hidden",
    children: c.jsx(to, {
        className: "w-full gradient-gold text-primary-foreground font-semibold hover:opacity-90 transition-opacity",
        onClick: () => {
            var e;
            return (e = document.getElementById("application-form")) == null ? void 0 : e.scrollIntoView({
                behavior: "smooth"
            })
        }
        ,
        children: "Apply to Become a Preferred Contractor"
    })
})
  , sE = () => c.jsxs("div", {
    className: "min-h-screen bg-background text-foreground",
    children: [c.jsx(fC, {}), c.jsx(hC, {}), c.jsx(gC, {}), c.jsx(yC, {}), c.jsx(wC, {}), c.jsx(bC, {}), c.jsx(EC, {}), c.jsx(PC, {}), c.jsx(jC, {}), c.jsx(AC, {}), c.jsx(eE, {}), c.jsx(nE, {}), c.jsx(rE, {}), c.jsx(oE, {}), c.jsx(iE, {})]
})
  , lE = () => {
    const e = _g();
    return w.useEffect( () => {
        console.error("404 Error: User attempted to access non-existent route:", e.pathname)
    }
    , [e.pathname]),
    c.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-muted",
        children: c.jsxs("div", {
            className: "text-center",
            children: [c.jsx("h1", {
                className: "mb-4 text-4xl font-bold",
                children: "404"
            }), c.jsx("p", {
                className: "mb-4 text-xl text-muted-foreground",
                children: "Oops! Page not found"
            }), c.jsx("a", {
                href: "/",
                className: "text-primary underline hover:text-primary/90",
                children: "Return to Home"
            })]
        })
    })
}
  , aE = new Cb
  , uE = () => c.jsx(kb, {
    client: aE,
    children: c.jsxs(JS, {
        children: [c.jsx(O1, {}), c.jsx(fw, {}), c.jsx(cC, {
            children: c.jsxs(lC, {
                children: [c.jsx(ou, {
                    path: "/",
                    element: c.jsx(sE, {})
                }), c.jsx(ou, {
                    path: "*",
                    element: c.jsx(lE, {})
                })]
            })
        })]
    })
});
Yh(document.getElementById("root")).render(c.jsx(uE, {}));
