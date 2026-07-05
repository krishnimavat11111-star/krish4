function AT(e, i) {
    for (var a = 0; a < i.length; a++) {
        const r = i[a];
        if (typeof r != "string" && !Array.isArray(r)) {
            for (const l in r)
                if (l !== "default" && !(l in e)) {
                    const f = Object.getOwnPropertyDescriptor(r, l);
                    f && Object.defineProperty(e, l, f.get ? f : {
                        enumerable: !0,
                        get: () => r[l]
                    })
                }
        }
    }
    return Object.freeze(Object.defineProperty(e, Symbol.toStringTag, {
        value: "Module"
    }))
}(function() {
    const i = document.createElement("link").relList;
    if (i && i.supports && i.supports("modulepreload")) return;
    for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
    new MutationObserver(l => {
        for (const f of l)
            if (f.type === "childList")
                for (const c of f.addedNodes) c.tagName === "LINK" && c.rel === "modulepreload" && r(c)
    }).observe(document, {
        childList: !0,
        subtree: !0
    });

    function a(l) {
        const f = {};
        return l.integrity && (f.integrity = l.integrity), l.referrerPolicy && (f.referrerPolicy = l.referrerPolicy), l.crossOrigin === "use-credentials" ? f.credentials = "include" : l.crossOrigin === "anonymous" ? f.credentials = "omit" : f.credentials = "same-origin", f
    }

    function r(l) {
        if (l.ep) return;
        l.ep = !0;
        const f = a(l);
        fetch(l.href, f)
    }
})();

function RT(e) {
    return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e
}
var Jc = {
        exports: {}
    },
    Za = {};
var ag;

function CT() {
    if (ag) return Za;
    ag = 1;
    var e = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.fragment");

    function a(r, l, f) {
        var c = null;
        if (f !== void 0 && (c = "" + f), l.key !== void 0 && (c = "" + l.key), "key" in l) {
            f = {};
            for (var h in l) h !== "key" && (f[h] = l[h])
        } else f = l;
        return l = f.ref, {
            $$typeof: e,
            type: r,
            key: c,
            ref: l !== void 0 ? l : null,
            props: f
        }
    }
    return Za.Fragment = i, Za.jsx = a, Za.jsxs = a, Za
}
var rg;

function MT() {
    return rg || (rg = 1, Jc.exports = CT()), Jc.exports
}
var E = MT(),
    tf = {
        exports: {}
    },
    Ia = {},
    ef = {
        exports: {}
    },
    nf = {};
var og;

function OT() {
    return og || (og = 1, (function(e) {
        function i(V, F) {
            var K = V.length;
            V.push(F);
            t: for (; 0 < K;) {
                var et = K - 1 >>> 1,
                    A = V[et];
                if (0 < l(A, F)) V[et] = F, V[K] = A, K = et;
                else break t
            }
        }

        function a(V) {
            return V.length === 0 ? null : V[0]
        }

        function r(V) {
            if (V.length === 0) return null;
            var F = V[0],
                K = V.pop();
            if (K !== F) {
                V[0] = K;
                t: for (var et = 0, A = V.length, G = A >>> 1; et < G;) {
                    var J = 2 * (et + 1) - 1,
                        $ = V[J],
                        ut = J + 1,
                        ht = V[ut];
                    if (0 > l($, K)) ut < A && 0 > l(ht, $) ? (V[et] = ht, V[ut] = K, et = ut) : (V[et] = $, V[J] = K, et = J);
                    else if (ut < A && 0 > l(ht, K)) V[et] = ht, V[ut] = K, et = ut;
                    else break t
                }
            }
            return F
        }

        function l(V, F) {
            var K = V.sortIndex - F.sortIndex;
            return K !== 0 ? K : V.id - F.id
        }
        if (e.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
            var f = performance;
            e.unstable_now = function() {
                return f.now()
            }
        } else {
            var c = Date,
                h = c.now();
            e.unstable_now = function() {
                return c.now() - h
            }
        }
        var p = [],
            m = [],
            y = 1,
            g = null,
            b = 3,
            S = !1,
            w = !1,
            R = !1,
            C = !1,
            D = typeof setTimeout == "function" ? setTimeout : null,
            N = typeof clearTimeout == "function" ? clearTimeout : null,
            j = typeof setImmediate < "u" ? setImmediate : null;

        function L(V) {
            for (var F = a(m); F !== null;) {
                if (F.callback === null) r(m);
                else if (F.startTime <= V) r(m), F.sortIndex = F.expirationTime, i(p, F);
                else break;
                F = a(m)
            }
        }

        function H(V) {
            if (R = !1, L(V), !w)
                if (a(p) !== null) w = !0, X || (X = !0, st());
                else {
                    var F = a(m);
                    F !== null && ct(H, F.startTime - V)
                }
        }
        var X = !1,
            I = -1,
            B = 5,
            Z = -1;

        function W() {
            return C ? !0 : !(e.unstable_now() - Z < B)
        }

        function at() {
            if (C = !1, X) {
                var V = e.unstable_now();
                Z = V;
                var F = !0;
                try {
                    t: {
                        w = !1,
                        R && (R = !1, N(I), I = -1),
                        S = !0;
                        var K = b;
                        try {
                            e: {
                                for (L(V), g = a(p); g !== null && !(g.expirationTime > V && W());) {
                                    var et = g.callback;
                                    if (typeof et == "function") {
                                        g.callback = null, b = g.priorityLevel;
                                        var A = et(g.expirationTime <= V);
                                        if (V = e.unstable_now(), typeof A == "function") {
                                            g.callback = A, L(V), F = !0;
                                            break e
                                        }
                                        g === a(p) && r(p), L(V)
                                    } else r(p);
                                    g = a(p)
                                }
                                if (g !== null) F = !0;
                                else {
                                    var G = a(m);
                                    G !== null && ct(H, G.startTime - V), F = !1
                                }
                            }
                            break t
                        }
                        finally {
                            g = null, b = K, S = !1
                        }
                        F = void 0
                    }
                }
                finally {
                    F ? st() : X = !1
                }
            }
        }
        var st;
        if (typeof j == "function") st = function() {
            j(at)
        };
        else if (typeof MessageChannel < "u") {
            var yt = new MessageChannel,
                tt = yt.port2;
            yt.port1.onmessage = at, st = function() {
                tt.postMessage(null)
            }
        } else st = function() {
            D(at, 0)
        };

        function ct(V, F) {
            I = D(function() {
                V(e.unstable_now())
            }, F)
        }
        e.unstable_IdlePriority = 5, e.unstable_ImmediatePriority = 1, e.unstable_LowPriority = 4, e.unstable_NormalPriority = 3, e.unstable_Profiling = null, e.unstable_UserBlockingPriority = 2, e.unstable_cancelCallback = function(V) {
            V.callback = null
        }, e.unstable_forceFrameRate = function(V) {
            0 > V || 125 < V ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : B = 0 < V ? Math.floor(1e3 / V) : 5
        }, e.unstable_getCurrentPriorityLevel = function() {
            return b
        }, e.unstable_next = function(V) {
            switch (b) {
                case 1:
                case 2:
                case 3:
                    var F = 3;
                    break;
                default:
                    F = b
            }
            var K = b;
            b = F;
            try {
                return V()
            } finally {
                b = K
            }
        }, e.unstable_requestPaint = function() {
            C = !0
        }, e.unstable_runWithPriority = function(V, F) {
            switch (V) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    V = 3
            }
            var K = b;
            b = V;
            try {
                return F()
            } finally {
                b = K
            }
        }, e.unstable_scheduleCallback = function(V, F, K) {
            var et = e.unstable_now();
            switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? et + K : et) : K = et, V) {
                case 1:
                    var A = -1;
                    break;
                case 2:
                    A = 250;
                    break;
                case 5:
                    A = 1073741823;
                    break;
                case 4:
                    A = 1e4;
                    break;
                default:
                    A = 5e3
            }
            return A = K + A, V = {
                id: y++,
                callback: F,
                priorityLevel: V,
                startTime: K,
                expirationTime: A,
                sortIndex: -1
            }, K > et ? (V.sortIndex = K, i(m, V), a(p) === null && V === a(m) && (R ? (N(I), I = -1) : R = !0, ct(H, K - et))) : (V.sortIndex = A, i(p, V), w || S || (w = !0, X || (X = !0, st()))), V
        }, e.unstable_shouldYield = W, e.unstable_wrapCallback = function(V) {
            var F = b;
            return function() {
                var K = b;
                b = F;
                try {
                    return V.apply(this, arguments)
                } finally {
                    b = K
                }
            }
        }
    })(nf)), nf
}
var lg;

function DT() {
    return lg || (lg = 1, ef.exports = OT()), ef.exports
}
var sf = {
        exports: {}
    },
    gt = {};
var ug;

function NT() {
    if (ug) return gt;
    ug = 1;
    var e = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.portal"),
        a = Symbol.for("react.fragment"),
        r = Symbol.for("react.strict_mode"),
        l = Symbol.for("react.profiler"),
        f = Symbol.for("react.consumer"),
        c = Symbol.for("react.context"),
        h = Symbol.for("react.forward_ref"),
        p = Symbol.for("react.suspense"),
        m = Symbol.for("react.memo"),
        y = Symbol.for("react.lazy"),
        g = Symbol.iterator;

    function b(A) {
        return A === null || typeof A != "object" ? null : (A = g && A[g] || A["@@iterator"], typeof A == "function" ? A : null)
    }
    var S = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        w = Object.assign,
        R = {};

    function C(A, G, J) {
        this.props = A, this.context = G, this.refs = R, this.updater = J || S
    }
    C.prototype.isReactComponent = {}, C.prototype.setState = function(A, G) {
        if (typeof A != "object" && typeof A != "function" && A != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, A, G, "setState")
    }, C.prototype.forceUpdate = function(A) {
        this.updater.enqueueForceUpdate(this, A, "forceUpdate")
    };

    function D() {}
    D.prototype = C.prototype;

    function N(A, G, J) {
        this.props = A, this.context = G, this.refs = R, this.updater = J || S
    }
    var j = N.prototype = new D;
    j.constructor = N, w(j, C.prototype), j.isPureReactComponent = !0;
    var L = Array.isArray,
        H = {
            H: null,
            A: null,
            T: null,
            S: null,
            V: null
        },
        X = Object.prototype.hasOwnProperty;

    function I(A, G, J, $, ut, ht) {
        return J = ht.ref, {
            $$typeof: e,
            type: A,
            key: G,
            ref: J !== void 0 ? J : null,
            props: ht
        }
    }

    function B(A, G) {
        return I(A.type, G, void 0, void 0, void 0, A.props)
    }

    function Z(A) {
        return typeof A == "object" && A !== null && A.$$typeof === e
    }

    function W(A) {
        var G = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + A.replace(/[=:]/g, function(J) {
            return G[J]
        })
    }
    var at = /\/+/g;

    function st(A, G) {
        return typeof A == "object" && A !== null && A.key != null ? W("" + A.key) : G.toString(36)
    }

    function yt() {}

    function tt(A) {
        switch (A.status) {
            case "fulfilled":
                return A.value;
            case "rejected":
                throw A.reason;
            default:
                switch (typeof A.status == "string" ? A.then(yt, yt) : (A.status = "pending", A.then(function(G) {
                    A.status === "pending" && (A.status = "fulfilled", A.value = G)
                }, function(G) {
                    A.status === "pending" && (A.status = "rejected", A.reason = G)
                })), A.status) {
                    case "fulfilled":
                        return A.value;
                    case "rejected":
                        throw A.reason
                }
        }
        throw A
    }

    function ct(A, G, J, $, ut) {
        var ht = typeof A;
        (ht === "undefined" || ht === "boolean") && (A = null);
        var lt = !1;
        if (A === null) lt = !0;
        else switch (ht) {
            case "bigint":
            case "string":
            case "number":
                lt = !0;
                break;
            case "object":
                switch (A.$$typeof) {
                    case e:
                    case i:
                        lt = !0;
                        break;
                    case y:
                        return lt = A._init, ct(lt(A._payload), G, J, $, ut)
                }
        }
        if (lt) return ut = ut(A), lt = $ === "" ? "." + st(A, 0) : $, L(ut) ? (J = "", lt != null && (J = lt.replace(at, "$&/") + "/"), ct(ut, G, J, "", function(Mt) {
            return Mt
        })) : ut != null && (Z(ut) && (ut = B(ut, J + (ut.key == null || A && A.key === ut.key ? "" : ("" + ut.key).replace(at, "$&/") + "/") + lt)), G.push(ut)), 1;
        lt = 0;
        var Xt = $ === "" ? "." : $ + ":";
        if (L(A))
            for (var Et = 0; Et < A.length; Et++) $ = A[Et], ht = Xt + st($, Et), lt += ct($, G, J, ht, ut);
        else if (Et = b(A), typeof Et == "function")
            for (A = Et.call(A), Et = 0; !($ = A.next()).done;) $ = $.value, ht = Xt + st($, Et++), lt += ct($, G, J, ht, ut);
        else if (ht === "object") {
            if (typeof A.then == "function") return ct(tt(A), G, J, $, ut);
            throw G = String(A), Error("Objects are not valid as a React child (found: " + (G === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : G) + "). If you meant to render a collection of children, use an array instead.")
        }
        return lt
    }

    function V(A, G, J) {
        if (A == null) return A;
        var $ = [],
            ut = 0;
        return ct(A, $, "", "", function(ht) {
            return G.call(J, ht, ut++)
        }), $
    }

    function F(A) {
        if (A._status === -1) {
            var G = A._result;
            G = G(), G.then(function(J) {
                (A._status === 0 || A._status === -1) && (A._status = 1, A._result = J)
            }, function(J) {
                (A._status === 0 || A._status === -1) && (A._status = 2, A._result = J)
            }), A._status === -1 && (A._status = 0, A._result = G)
        }
        if (A._status === 1) return A._result.default;
        throw A._result
    }
    var K = typeof reportError == "function" ? reportError : function(A) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var G = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
                error: A
            });
            if (!window.dispatchEvent(G)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", A);
            return
        }
        console.error(A)
    };

    function et() {}
    return gt.Children = {
        map: V,
        forEach: function(A, G, J) {
            V(A, function() {
                G.apply(this, arguments)
            }, J)
        },
        count: function(A) {
            var G = 0;
            return V(A, function() {
                G++
            }), G
        },
        toArray: function(A) {
            return V(A, function(G) {
                return G
            }) || []
        },
        only: function(A) {
            if (!Z(A)) throw Error("React.Children.only expected to receive a single React element child.");
            return A
        }
    }, gt.Component = C, gt.Fragment = a, gt.Profiler = l, gt.PureComponent = N, gt.StrictMode = r, gt.Suspense = p, gt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = H, gt.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(A) {
            return H.H.useMemoCache(A)
        }
    }, gt.cache = function(A) {
        return function() {
            return A.apply(null, arguments)
        }
    }, gt.cloneElement = function(A, G, J) {
        if (A == null) throw Error("The argument must be a React element, but you passed " + A + ".");
        var $ = w({}, A.props),
            ut = A.key,
            ht = void 0;
        if (G != null)
            for (lt in G.ref !== void 0 && (ht = void 0), G.key !== void 0 && (ut = "" + G.key), G) !X.call(G, lt) || lt === "key" || lt === "__self" || lt === "__source" || lt === "ref" && G.ref === void 0 || ($[lt] = G[lt]);
        var lt = arguments.length - 2;
        if (lt === 1) $.children = J;
        else if (1 < lt) {
            for (var Xt = Array(lt), Et = 0; Et < lt; Et++) Xt[Et] = arguments[Et + 2];
            $.children = Xt
        }
        return I(A.type, ut, void 0, void 0, ht, $)
    }, gt.createContext = function(A) {
        return A = {
            $$typeof: c,
            _currentValue: A,
            _currentValue2: A,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        }, A.Provider = A, A.Consumer = {
            $$typeof: f,
            _context: A
        }, A
    }, gt.createElement = function(A, G, J) {
        var $, ut = {},
            ht = null;
        if (G != null)
            for ($ in G.key !== void 0 && (ht = "" + G.key), G) X.call(G, $) && $ !== "key" && $ !== "__self" && $ !== "__source" && (ut[$] = G[$]);
        var lt = arguments.length - 2;
        if (lt === 1) ut.children = J;
        else if (1 < lt) {
            for (var Xt = Array(lt), Et = 0; Et < lt; Et++) Xt[Et] = arguments[Et + 2];
            ut.children = Xt
        }
        if (A && A.defaultProps)
            for ($ in lt = A.defaultProps, lt) ut[$] === void 0 && (ut[$] = lt[$]);
        return I(A, ht, void 0, void 0, null, ut)
    }, gt.createRef = function() {
        return {
            current: null
        }
    }, gt.forwardRef = function(A) {
        return {
            $$typeof: h,
            render: A
        }
    }, gt.isValidElement = Z, gt.lazy = function(A) {
        return {
            $$typeof: y,
            _payload: {
                _status: -1,
                _result: A
            },
            _init: F
        }
    }, gt.memo = function(A, G) {
        return {
            $$typeof: m,
            type: A,
            compare: G === void 0 ? null : G
        }
    }, gt.startTransition = function(A) {
        var G = H.T,
            J = {};
        H.T = J;
        try {
            var $ = A(),
                ut = H.S;
            ut !== null && ut(J, $), typeof $ == "object" && $ !== null && typeof $.then == "function" && $.then(et, K)
        } catch (ht) {
            K(ht)
        } finally {
            H.T = G
        }
    }, gt.unstable_useCacheRefresh = function() {
        return H.H.useCacheRefresh()
    }, gt.use = function(A) {
        return H.H.use(A)
    }, gt.useActionState = function(A, G, J) {
        return H.H.useActionState(A, G, J)
    }, gt.useCallback = function(A, G) {
        return H.H.useCallback(A, G)
    }, gt.useContext = function(A) {
        return H.H.useContext(A)
    }, gt.useDebugValue = function() {}, gt.useDeferredValue = function(A, G) {
        return H.H.useDeferredValue(A, G)
    }, gt.useEffect = function(A, G, J) {
        var $ = H.H;
        if (typeof J == "function") throw Error("useEffect CRUD overload is not enabled in this build of React.");
        return $.useEffect(A, G)
    }, gt.useId = function() {
        return H.H.useId()
    }, gt.useImperativeHandle = function(A, G, J) {
        return H.H.useImperativeHandle(A, G, J)
    }, gt.useInsertionEffect = function(A, G) {
        return H.H.useInsertionEffect(A, G)
    }, gt.useLayoutEffect = function(A, G) {
        return H.H.useLayoutEffect(A, G)
    }, gt.useMemo = function(A, G) {
        return H.H.useMemo(A, G)
    }, gt.useOptimistic = function(A, G) {
        return H.H.useOptimistic(A, G)
    }, gt.useReducer = function(A, G, J) {
        return H.H.useReducer(A, G, J)
    }, gt.useRef = function(A) {
        return H.H.useRef(A)
    }, gt.useState = function(A) {
        return H.H.useState(A)
    }, gt.useSyncExternalStore = function(A, G, J) {
        return H.H.useSyncExternalStore(A, G, J)
    }, gt.useTransition = function() {
        return H.H.useTransition()
    }, gt.version = "19.1.0", gt
}
var cg;

function El() {
    return cg || (cg = 1, sf.exports = NT()), sf.exports
}
var af = {
        exports: {}
    },
    fe = {};
var fg;

function jT() {
    if (fg) return fe;
    fg = 1;
    var e = El();

    function i(p) {
        var m = "https://react.dev/errors/" + p;
        if (1 < arguments.length) {
            m += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var y = 2; y < arguments.length; y++) m += "&args[]=" + encodeURIComponent(arguments[y])
        }
        return "Minified React error #" + p + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function a() {}
    var r = {
            d: {
                f: a,
                r: function() {
                    throw Error(i(522))
                },
                D: a,
                C: a,
                L: a,
                m: a,
                X: a,
                S: a,
                M: a
            },
            p: 0,
            findDOMNode: null
        },
        l = Symbol.for("react.portal");

    function f(p, m, y) {
        var g = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: l,
            key: g == null ? null : "" + g,
            children: p,
            containerInfo: m,
            implementation: y
        }
    }
    var c = e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function h(p, m) {
        if (p === "font") return "";
        if (typeof m == "string") return m === "use-credentials" ? m : ""
    }
    return fe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = r, fe.createPortal = function(p, m) {
        var y = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11) throw Error(i(299));
        return f(p, m, null, y)
    }, fe.flushSync = function(p) {
        var m = c.T,
            y = r.p;
        try {
            if (c.T = null, r.p = 2, p) return p()
        } finally {
            c.T = m, r.p = y, r.d.f()
        }
    }, fe.preconnect = function(p, m) {
        typeof p == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, r.d.C(p, m))
    }, fe.prefetchDNS = function(p) {
        typeof p == "string" && r.d.D(p)
    }, fe.preinit = function(p, m) {
        if (typeof p == "string" && m && typeof m.as == "string") {
            var y = m.as,
                g = h(y, m.crossOrigin),
                b = typeof m.integrity == "string" ? m.integrity : void 0,
                S = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
            y === "style" ? r.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
                crossOrigin: g,
                integrity: b,
                fetchPriority: S
            }) : y === "script" && r.d.X(p, {
                crossOrigin: g,
                integrity: b,
                fetchPriority: S,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0
            })
        }
    }, fe.preinitModule = function(p, m) {
        if (typeof p == "string")
            if (typeof m == "object" && m !== null) {
                if (m.as == null || m.as === "script") {
                    var y = h(m.as, m.crossOrigin);
                    r.d.M(p, {
                        crossOrigin: y,
                        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                        nonce: typeof m.nonce == "string" ? m.nonce : void 0
                    })
                }
            } else m == null && r.d.M(p)
    }, fe.preload = function(p, m) {
        if (typeof p == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
            var y = m.as,
                g = h(y, m.crossOrigin);
            r.d.L(p, y, {
                crossOrigin: g,
                integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0,
                type: typeof m.type == "string" ? m.type : void 0,
                fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
                referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
                imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
                imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
                media: typeof m.media == "string" ? m.media : void 0
            })
        }
    }, fe.preloadModule = function(p, m) {
        if (typeof p == "string")
            if (m) {
                var y = h(m.as, m.crossOrigin);
                r.d.m(p, {
                    as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
                    crossOrigin: y,
                    integrity: typeof m.integrity == "string" ? m.integrity : void 0
                })
            } else r.d.m(p)
    }, fe.requestFormReset = function(p) {
        r.d.r(p)
    }, fe.unstable_batchedUpdates = function(p, m) {
        return p(m)
    }, fe.useFormState = function(p, m, y) {
        return c.H.useFormState(p, m, y)
    }, fe.useFormStatus = function() {
        return c.H.useHostTransitionStatus()
    }, fe.version = "19.1.0", fe
}
var dg;

function R0() {
    if (dg) return af.exports;
    dg = 1;

    function e() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
        } catch (i) {
            console.error(i)
        }
    }
    return e(), af.exports = jT(), af.exports
}
var hg;

function _T() {
    if (hg) return Ia;
    hg = 1;
    var e = DT(),
        i = El(),
        a = R0();

    function r(t) {
        var n = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            n += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var s = 2; s < arguments.length; s++) n += "&args[]=" + encodeURIComponent(arguments[s])
        }
        return "Minified React error #" + t + "; visit " + n + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function l(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }

    function f(t) {
        var n = t,
            s = t;
        if (t.alternate)
            for (; n.return;) n = n.return;
        else {
            t = n;
            do n = t, (n.flags & 4098) !== 0 && (s = n.return), t = n.return; while (t)
        }
        return n.tag === 3 ? s : null
    }

    function c(t) {
        if (t.tag === 13) {
            var n = t.memoizedState;
            if (n === null && (t = t.alternate, t !== null && (n = t.memoizedState)), n !== null) return n.dehydrated
        }
        return null
    }

    function h(t) {
        if (f(t) !== t) throw Error(r(188))
    }

    function p(t) {
        var n = t.alternate;
        if (!n) {
            if (n = f(t), n === null) throw Error(r(188));
            return n !== t ? null : t
        }
        for (var s = t, o = n;;) {
            var u = s.return;
            if (u === null) break;
            var d = u.alternate;
            if (d === null) {
                if (o = u.return, o !== null) {
                    s = o;
                    continue
                }
                break
            }
            if (u.child === d.child) {
                for (d = u.child; d;) {
                    if (d === s) return h(u), t;
                    if (d === o) return h(u), n;
                    d = d.sibling
                }
                throw Error(r(188))
            }
            if (s.return !== o.return) s = u, o = d;
            else {
                for (var v = !1, x = u.child; x;) {
                    if (x === s) {
                        v = !0, s = u, o = d;
                        break
                    }
                    if (x === o) {
                        v = !0, o = u, s = d;
                        break
                    }
                    x = x.sibling
                }
                if (!v) {
                    for (x = d.child; x;) {
                        if (x === s) {
                            v = !0, s = d, o = u;
                            break
                        }
                        if (x === o) {
                            v = !0, o = d, s = u;
                            break
                        }
                        x = x.sibling
                    }
                    if (!v) throw Error(r(189))
                }
            }
            if (s.alternate !== o) throw Error(r(190))
        }
        if (s.tag !== 3) throw Error(r(188));
        return s.stateNode.current === s ? t : n
    }

    function m(t) {
        var n = t.tag;
        if (n === 5 || n === 26 || n === 27 || n === 6) return t;
        for (t = t.child; t !== null;) {
            if (n = m(t), n !== null) return n;
            t = t.sibling
        }
        return null
    }
    var y = Object.assign,
        g = Symbol.for("react.element"),
        b = Symbol.for("react.transitional.element"),
        S = Symbol.for("react.portal"),
        w = Symbol.for("react.fragment"),
        R = Symbol.for("react.strict_mode"),
        C = Symbol.for("react.profiler"),
        D = Symbol.for("react.provider"),
        N = Symbol.for("react.consumer"),
        j = Symbol.for("react.context"),
        L = Symbol.for("react.forward_ref"),
        H = Symbol.for("react.suspense"),
        X = Symbol.for("react.suspense_list"),
        I = Symbol.for("react.memo"),
        B = Symbol.for("react.lazy"),
        Z = Symbol.for("react.activity"),
        W = Symbol.for("react.memo_cache_sentinel"),
        at = Symbol.iterator;

    function st(t) {
        return t === null || typeof t != "object" ? null : (t = at && t[at] || t["@@iterator"], typeof t == "function" ? t : null)
    }
    var yt = Symbol.for("react.client.reference");

    function tt(t) {
        if (t == null) return null;
        if (typeof t == "function") return t.$$typeof === yt ? null : t.displayName || t.name || null;
        if (typeof t == "string") return t;
        switch (t) {
            case w:
                return "Fragment";
            case C:
                return "Profiler";
            case R:
                return "StrictMode";
            case H:
                return "Suspense";
            case X:
                return "SuspenseList";
            case Z:
                return "Activity"
        }
        if (typeof t == "object") switch (t.$$typeof) {
            case S:
                return "Portal";
            case j:
                return (t.displayName || "Context") + ".Provider";
            case N:
                return (t._context.displayName || "Context") + ".Consumer";
            case L:
                var n = t.render;
                return t = t.displayName, t || (t = n.displayName || n.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
            case I:
                return n = t.displayName || null, n !== null ? n : tt(t.type) || "Memo";
            case B:
                n = t._payload, t = t._init;
                try {
                    return tt(t(n))
                } catch {}
        }
        return null
    }
    var ct = Array.isArray,
        V = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        F = a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        K = {
            pending: !1,
            data: null,
            method: null,
            action: null
        },
        et = [],
        A = -1;

    function G(t) {
        return {
            current: t
        }
    }

    function J(t) {
        0 > A || (t.current = et[A], et[A] = null, A--)
    }

    function $(t, n) {
        A++, et[A] = t.current, t.current = n
    }
    var ut = G(null),
        ht = G(null),
        lt = G(null),
        Xt = G(null);

    function Et(t, n) {
        switch ($(lt, n), $(ht, t), $(ut, null), n.nodeType) {
            case 9:
            case 11:
                t = (t = n.documentElement) && (t = t.namespaceURI) ? _y(t) : 0;
                break;
            default:
                if (t = n.tagName, n = n.namespaceURI) n = _y(n), t = Vy(n, t);
                else switch (t) {
                    case "svg":
                        t = 1;
                        break;
                    case "math":
                        t = 2;
                        break;
                    default:
                        t = 0
                }
        }
        J(ut), $(ut, t)
    }

    function Mt() {
        J(ut), J(ht), J(lt)
    }

    function Gn(t) {
        t.memoizedState !== null && $(Xt, t);
        var n = ut.current,
            s = Vy(n, t.type);
        n !== s && ($(ht, t), $(ut, s))
    }

    function Fe(t) {
        ht.current === t && (J(ut), J(ht)), Xt.current === t && (J(Xt), Ya._currentValue = K)
    }
    var rn = Object.prototype.hasOwnProperty,
        Sn = e.unstable_scheduleCallback,
        Te = e.unstable_cancelCallback,
        iS = e.unstable_shouldYield,
        sS = e.unstable_requestPaint,
        on = e.unstable_now,
        aS = e.unstable_getCurrentPriorityLevel,
        hh = e.unstable_ImmediatePriority,
        mh = e.unstable_UserBlockingPriority,
        Sr = e.unstable_NormalPriority,
        rS = e.unstable_LowPriority,
        ph = e.unstable_IdlePriority,
        oS = e.log,
        lS = e.unstable_setDisableYieldValue,
        $s = null,
        Ee = null;

    function Yn(t) {
        if (typeof oS == "function" && lS(t), Ee && typeof Ee.setStrictMode == "function") try {
            Ee.setStrictMode($s, t)
        } catch {}
    }
    var Ae = Math.clz32 ? Math.clz32 : fS,
        uS = Math.log,
        cS = Math.LN2;

    function fS(t) {
        return t >>>= 0, t === 0 ? 32 : 31 - (uS(t) / cS | 0) | 0
    }
    var wr = 256,
        Tr = 4194304;

    function Ei(t) {
        var n = t & 42;
        if (n !== 0) return n;
        switch (t & -t) {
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
                return 64;
            case 128:
                return 128;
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
                return t & 4194048;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return t & 62914560;
            case 67108864:
                return 67108864;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 0;
            default:
                return t
        }
    }

    function Er(t, n, s) {
        var o = t.pendingLanes;
        if (o === 0) return 0;
        var u = 0,
            d = t.suspendedLanes,
            v = t.pingedLanes;
        t = t.warmLanes;
        var x = o & 134217727;
        return x !== 0 ? (o = x & ~d, o !== 0 ? u = Ei(o) : (v &= x, v !== 0 ? u = Ei(v) : s || (s = x & ~t, s !== 0 && (u = Ei(s))))) : (x = o & ~d, x !== 0 ? u = Ei(x) : v !== 0 ? u = Ei(v) : s || (s = o & ~t, s !== 0 && (u = Ei(s)))), u === 0 ? 0 : n !== 0 && n !== u && (n & d) === 0 && (d = u & -u, s = n & -n, d >= s || d === 32 && (s & 4194048) !== 0) ? n : u
    }

    function Js(t, n) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & n) === 0
    }

    function dS(t, n) {
        switch (t) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return n + 250;
            case 16:
            case 32:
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
                return n + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return -1;
            case 67108864:
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
        }
    }

    function yh() {
        var t = wr;
        return wr <<= 1, (wr & 4194048) === 0 && (wr = 256), t
    }

    function gh() {
        var t = Tr;
        return Tr <<= 1, (Tr & 62914560) === 0 && (Tr = 4194304), t
    }

    function ql(t) {
        for (var n = [], s = 0; 31 > s; s++) n.push(t);
        return n
    }

    function ta(t, n) {
        t.pendingLanes |= n, n !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0)
    }

    function hS(t, n, s, o, u, d) {
        var v = t.pendingLanes;
        t.pendingLanes = s, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= s, t.entangledLanes &= s, t.errorRecoveryDisabledLanes &= s, t.shellSuspendCounter = 0;
        var x = t.entanglements,
            M = t.expirationTimes,
            P = t.hiddenUpdates;
        for (s = v & ~s; 0 < s;) {
            var q = 31 - Ae(s),
                Q = 1 << q;
            x[q] = 0, M[q] = -1;
            var k = P[q];
            if (k !== null)
                for (P[q] = null, q = 0; q < k.length; q++) {
                    var U = k[q];
                    U !== null && (U.lane &= -536870913)
                }
            s &= ~Q
        }
        o !== 0 && vh(t, o, 0), d !== 0 && u === 0 && t.tag !== 0 && (t.suspendedLanes |= d & ~(v & ~n))
    }

    function vh(t, n, s) {
        t.pendingLanes |= n, t.suspendedLanes &= ~n;
        var o = 31 - Ae(n);
        t.entangledLanes |= n, t.entanglements[o] = t.entanglements[o] | 1073741824 | s & 4194090
    }

    function bh(t, n) {
        var s = t.entangledLanes |= n;
        for (t = t.entanglements; s;) {
            var o = 31 - Ae(s),
                u = 1 << o;
            u & n | t[o] & n && (t[o] |= n), s &= ~u
        }
    }

    function Gl(t) {
        switch (t) {
            case 2:
                t = 1;
                break;
            case 8:
                t = 4;
                break;
            case 32:
                t = 16;
                break;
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
                t = 128;
                break;
            case 268435456:
                t = 134217728;
                break;
            default:
                t = 0
        }
        return t
    }

    function Yl(t) {
        return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function xh() {
        var t = F.p;
        return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : Jy(t.type))
    }

    function mS(t, n) {
        var s = F.p;
        try {
            return F.p = t, n()
        } finally {
            F.p = s
        }
    }
    var Xn = Math.random().toString(36).slice(2),
        ue = "__reactFiber$" + Xn,
        ge = "__reactProps$" + Xn,
        Ji = "__reactContainer$" + Xn,
        Xl = "__reactEvents$" + Xn,
        pS = "__reactListeners$" + Xn,
        yS = "__reactHandles$" + Xn,
        Sh = "__reactResources$" + Xn,
        ea = "__reactMarker$" + Xn;

    function Kl(t) {
        delete t[ue], delete t[ge], delete t[Xl], delete t[pS], delete t[yS]
    }

    function ts(t) {
        var n = t[ue];
        if (n) return n;
        for (var s = t.parentNode; s;) {
            if (n = s[Ji] || s[ue]) {
                if (s = n.alternate, n.child !== null || s !== null && s.child !== null)
                    for (t = ky(t); t !== null;) {
                        if (s = t[ue]) return s;
                        t = ky(t)
                    }
                return n
            }
            t = s, s = t.parentNode
        }
        return null
    }

    function es(t) {
        if (t = t[ue] || t[Ji]) {
            var n = t.tag;
            if (n === 5 || n === 6 || n === 13 || n === 26 || n === 27 || n === 3) return t
        }
        return null
    }

    function na(t) {
        var n = t.tag;
        if (n === 5 || n === 26 || n === 27 || n === 6) return t.stateNode;
        throw Error(r(33))
    }

    function ns(t) {
        var n = t[Sh];
        return n || (n = t[Sh] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }), n
    }

    function te(t) {
        t[ea] = !0
    }
    var wh = new Set,
        Th = {};

    function Ai(t, n) {
        is(t, n), is(t + "Capture", n)
    }

    function is(t, n) {
        for (Th[t] = n, t = 0; t < n.length; t++) wh.add(n[t])
    }
    var gS = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        Eh = {},
        Ah = {};

    function vS(t) {
        return rn.call(Ah, t) ? !0 : rn.call(Eh, t) ? !1 : gS.test(t) ? Ah[t] = !0 : (Eh[t] = !0, !1)
    }

    function Ar(t, n, s) {
        if (vS(n))
            if (s === null) t.removeAttribute(n);
            else {
                switch (typeof s) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        t.removeAttribute(n);
                        return;
                    case "boolean":
                        var o = n.toLowerCase().slice(0, 5);
                        if (o !== "data-" && o !== "aria-") {
                            t.removeAttribute(n);
                            return
                        }
                }
                t.setAttribute(n, "" + s)
            }
    }

    function Rr(t, n, s) {
        if (s === null) t.removeAttribute(n);
        else {
            switch (typeof s) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(n);
                    return
            }
            t.setAttribute(n, "" + s)
        }
    }

    function wn(t, n, s, o) {
        if (o === null) t.removeAttribute(s);
        else {
            switch (typeof o) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(s);
                    return
            }
            t.setAttributeNS(n, s, "" + o)
        }
    }
    var Ql, Rh;

    function ss(t) {
        if (Ql === void 0) try {
            throw Error()
        } catch (s) {
            var n = s.stack.trim().match(/\n( *(at )?)/);
            Ql = n && n[1] || "", Rh = -1 < s.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < s.stack.indexOf("@") ? "@unknown:0:0" : ""
        }
        return `
` + Ql + t + Rh
    }
    var Fl = !1;

    function Zl(t, n) {
        if (!t || Fl) return "";
        Fl = !0;
        var s = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var o = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (n) {
                            var Q = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(Q.prototype, "props", {
                                    set: function() {
                                        throw Error()
                                    }
                                }), typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(Q, [])
                                } catch (U) {
                                    var k = U
                                }
                                Reflect.construct(t, [], Q)
                            } else {
                                try {
                                    Q.call()
                                } catch (U) {
                                    k = U
                                }
                                t.call(Q.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (U) {
                                k = U
                            }(Q = t()) && typeof Q.catch == "function" && Q.catch(function() {})
                        }
                    } catch (U) {
                        if (U && k && typeof U.stack == "string") return [U.stack, k.stack]
                    }
                    return [null, null]
                }
            };
            o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var u = Object.getOwnPropertyDescriptor(o.DetermineComponentFrameRoot, "name");
            u && u.configurable && Object.defineProperty(o.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var d = o.DetermineComponentFrameRoot(),
                v = d[0],
                x = d[1];
            if (v && x) {
                var M = v.split(`
`),
                    P = x.split(`
`);
                for (u = o = 0; o < M.length && !M[o].includes("DetermineComponentFrameRoot");) o++;
                for (; u < P.length && !P[u].includes("DetermineComponentFrameRoot");) u++;
                if (o === M.length || u === P.length)
                    for (o = M.length - 1, u = P.length - 1; 1 <= o && 0 <= u && M[o] !== P[u];) u--;
                for (; 1 <= o && 0 <= u; o--, u--)
                    if (M[o] !== P[u]) {
                        if (o !== 1 || u !== 1)
                            do
                                if (o--, u--, 0 > u || M[o] !== P[u]) {
                                    var q = `
` + M[o].replace(" at new ", " at ");
                                    return t.displayName && q.includes("<anonymous>") && (q = q.replace("<anonymous>", t.displayName)), q
                                }
                        while (1 <= o && 0 <= u);
                        break
                    }
            }
        } finally {
            Fl = !1, Error.prepareStackTrace = s
        }
        return (s = t ? t.displayName || t.name : "") ? ss(s) : ""
    }

    function bS(t) {
        switch (t.tag) {
            case 26:
            case 27:
            case 5:
                return ss(t.type);
            case 16:
                return ss("Lazy");
            case 13:
                return ss("Suspense");
            case 19:
                return ss("SuspenseList");
            case 0:
            case 15:
                return Zl(t.type, !1);
            case 11:
                return Zl(t.type.render, !1);
            case 1:
                return Zl(t.type, !0);
            case 31:
                return ss("Activity");
            default:
                return ""
        }
    }

    function Ch(t) {
        try {
            var n = "";
            do n += bS(t), t = t.return; while (t);
            return n
        } catch (s) {
            return `
Error generating stack: ` + s.message + `
` + s.stack
        }
    }

    function Pe(t) {
        switch (typeof t) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return t;
            case "object":
                return t;
            default:
                return ""
        }
    }

    function Mh(t) {
        var n = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (n === "checkbox" || n === "radio")
    }

    function xS(t) {
        var n = Mh(t) ? "checked" : "value",
            s = Object.getOwnPropertyDescriptor(t.constructor.prototype, n),
            o = "" + t[n];
        if (!t.hasOwnProperty(n) && typeof s < "u" && typeof s.get == "function" && typeof s.set == "function") {
            var u = s.get,
                d = s.set;
            return Object.defineProperty(t, n, {
                configurable: !0,
                get: function() {
                    return u.call(this)
                },
                set: function(v) {
                    o = "" + v, d.call(this, v)
                }
            }), Object.defineProperty(t, n, {
                enumerable: s.enumerable
            }), {
                getValue: function() {
                    return o
                },
                setValue: function(v) {
                    o = "" + v
                },
                stopTracking: function() {
                    t._valueTracker = null, delete t[n]
                }
            }
        }
    }

    function Cr(t) {
        t._valueTracker || (t._valueTracker = xS(t))
    }

    function Oh(t) {
        if (!t) return !1;
        var n = t._valueTracker;
        if (!n) return !0;
        var s = n.getValue(),
            o = "";
        return t && (o = Mh(t) ? t.checked ? "true" : "false" : t.value), t = o, t !== s ? (n.setValue(t), !0) : !1
    }

    function Mr(t) {
        if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var SS = /[\n"\\]/g;

    function ke(t) {
        return t.replace(SS, function(n) {
            return "\\" + n.charCodeAt(0).toString(16) + " "
        })
    }

    function Il(t, n, s, o, u, d, v, x) {
        t.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? t.type = v : t.removeAttribute("type"), n != null ? v === "number" ? (n === 0 && t.value === "" || t.value != n) && (t.value = "" + Pe(n)) : t.value !== "" + Pe(n) && (t.value = "" + Pe(n)) : v !== "submit" && v !== "reset" || t.removeAttribute("value"), n != null ? Wl(t, v, Pe(n)) : s != null ? Wl(t, v, Pe(s)) : o != null && t.removeAttribute("value"), u == null && d != null && (t.defaultChecked = !!d), u != null && (t.checked = u && typeof u != "function" && typeof u != "symbol"), x != null && typeof x != "function" && typeof x != "symbol" && typeof x != "boolean" ? t.name = "" + Pe(x) : t.removeAttribute("name")
    }

    function Dh(t, n, s, o, u, d, v, x) {
        if (d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (t.type = d), n != null || s != null) {
            if (!(d !== "submit" && d !== "reset" || n != null)) return;
            s = s != null ? "" + Pe(s) : "", n = n != null ? "" + Pe(n) : s, x || n === t.value || (t.value = n), t.defaultValue = n
        }
        o = o ? ? u, o = typeof o != "function" && typeof o != "symbol" && !!o, t.checked = x ? t.checked : !!o, t.defaultChecked = !!o, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (t.name = v)
    }

    function Wl(t, n, s) {
        n === "number" && Mr(t.ownerDocument) === t || t.defaultValue === "" + s || (t.defaultValue = "" + s)
    }

    function as(t, n, s, o) {
        if (t = t.options, n) {
            n = {};
            for (var u = 0; u < s.length; u++) n["$" + s[u]] = !0;
            for (s = 0; s < t.length; s++) u = n.hasOwnProperty("$" + t[s].value), t[s].selected !== u && (t[s].selected = u), u && o && (t[s].defaultSelected = !0)
        } else {
            for (s = "" + Pe(s), n = null, u = 0; u < t.length; u++) {
                if (t[u].value === s) {
                    t[u].selected = !0, o && (t[u].defaultSelected = !0);
                    return
                }
                n !== null || t[u].disabled || (n = t[u])
            }
            n !== null && (n.selected = !0)
        }
    }

    function Nh(t, n, s) {
        if (n != null && (n = "" + Pe(n), n !== t.value && (t.value = n), s == null)) {
            t.defaultValue !== n && (t.defaultValue = n);
            return
        }
        t.defaultValue = s != null ? "" + Pe(s) : ""
    }

    function jh(t, n, s, o) {
        if (n == null) {
            if (o != null) {
                if (s != null) throw Error(r(92));
                if (ct(o)) {
                    if (1 < o.length) throw Error(r(93));
                    o = o[0]
                }
                s = o
            }
            s == null && (s = ""), n = s
        }
        s = Pe(n), t.defaultValue = s, o = t.textContent, o === s && o !== "" && o !== null && (t.value = o)
    }

    function rs(t, n) {
        if (n) {
            var s = t.firstChild;
            if (s && s === t.lastChild && s.nodeType === 3) {
                s.nodeValue = n;
                return
            }
        }
        t.textContent = n
    }
    var wS = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function _h(t, n, s) {
        var o = n.indexOf("--") === 0;
        s == null || typeof s == "boolean" || s === "" ? o ? t.setProperty(n, "") : n === "float" ? t.cssFloat = "" : t[n] = "" : o ? t.setProperty(n, s) : typeof s != "number" || s === 0 || wS.has(n) ? n === "float" ? t.cssFloat = s : t[n] = ("" + s).trim() : t[n] = s + "px"
    }

    function Vh(t, n, s) {
        if (n != null && typeof n != "object") throw Error(r(62));
        if (t = t.style, s != null) {
            for (var o in s) !s.hasOwnProperty(o) || n != null && n.hasOwnProperty(o) || (o.indexOf("--") === 0 ? t.setProperty(o, "") : o === "float" ? t.cssFloat = "" : t[o] = "");
            for (var u in n) o = n[u], n.hasOwnProperty(u) && s[u] !== o && _h(t, u, o)
        } else
            for (var d in n) n.hasOwnProperty(d) && _h(t, d, n[d])
    }

    function $l(t) {
        if (t.indexOf("-") === -1) return !1;
        switch (t) {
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
    var TS = new Map([
            ["acceptCharset", "accept-charset"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
            ["crossOrigin", "crossorigin"],
            ["accentHeight", "accent-height"],
            ["alignmentBaseline", "alignment-baseline"],
            ["arabicForm", "arabic-form"],
            ["baselineShift", "baseline-shift"],
            ["capHeight", "cap-height"],
            ["clipPath", "clip-path"],
            ["clipRule", "clip-rule"],
            ["colorInterpolation", "color-interpolation"],
            ["colorInterpolationFilters", "color-interpolation-filters"],
            ["colorProfile", "color-profile"],
            ["colorRendering", "color-rendering"],
            ["dominantBaseline", "dominant-baseline"],
            ["enableBackground", "enable-background"],
            ["fillOpacity", "fill-opacity"],
            ["fillRule", "fill-rule"],
            ["floodColor", "flood-color"],
            ["floodOpacity", "flood-opacity"],
            ["fontFamily", "font-family"],
            ["fontSize", "font-size"],
            ["fontSizeAdjust", "font-size-adjust"],
            ["fontStretch", "font-stretch"],
            ["fontStyle", "font-style"],
            ["fontVariant", "font-variant"],
            ["fontWeight", "font-weight"],
            ["glyphName", "glyph-name"],
            ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
            ["glyphOrientationVertical", "glyph-orientation-vertical"],
            ["horizAdvX", "horiz-adv-x"],
            ["horizOriginX", "horiz-origin-x"],
            ["imageRendering", "image-rendering"],
            ["letterSpacing", "letter-spacing"],
            ["lightingColor", "lighting-color"],
            ["markerEnd", "marker-end"],
            ["markerMid", "marker-mid"],
            ["markerStart", "marker-start"],
            ["overlinePosition", "overline-position"],
            ["overlineThickness", "overline-thickness"],
            ["paintOrder", "paint-order"],
            ["panose-1", "panose-1"],
            ["pointerEvents", "pointer-events"],
            ["renderingIntent", "rendering-intent"],
            ["shapeRendering", "shape-rendering"],
            ["stopColor", "stop-color"],
            ["stopOpacity", "stop-opacity"],
            ["strikethroughPosition", "strikethrough-position"],
            ["strikethroughThickness", "strikethrough-thickness"],
            ["strokeDasharray", "stroke-dasharray"],
            ["strokeDashoffset", "stroke-dashoffset"],
            ["strokeLinecap", "stroke-linecap"],
            ["strokeLinejoin", "stroke-linejoin"],
            ["strokeMiterlimit", "stroke-miterlimit"],
            ["strokeOpacity", "stroke-opacity"],
            ["strokeWidth", "stroke-width"],
            ["textAnchor", "text-anchor"],
            ["textDecoration", "text-decoration"],
            ["textRendering", "text-rendering"],
            ["transformOrigin", "transform-origin"],
            ["underlinePosition", "underline-position"],
            ["underlineThickness", "underline-thickness"],
            ["unicodeBidi", "unicode-bidi"],
            ["unicodeRange", "unicode-range"],
            ["unitsPerEm", "units-per-em"],
            ["vAlphabetic", "v-alphabetic"],
            ["vHanging", "v-hanging"],
            ["vIdeographic", "v-ideographic"],
            ["vMathematical", "v-mathematical"],
            ["vectorEffect", "vector-effect"],
            ["vertAdvY", "vert-adv-y"],
            ["vertOriginX", "vert-origin-x"],
            ["vertOriginY", "vert-origin-y"],
            ["wordSpacing", "word-spacing"],
            ["writingMode", "writing-mode"],
            ["xmlnsXlink", "xmlns:xlink"],
            ["xHeight", "x-height"]
        ]),
        ES = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function Or(t) {
        return ES.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }
    var Jl = null;

    function tu(t) {
        return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t
    }
    var os = null,
        ls = null;

    function zh(t) {
        var n = es(t);
        if (n && (t = n.stateNode)) {
            var s = t[ge] || null;
            t: switch (t = n.stateNode, n.type) {
                case "input":
                    if (Il(t, s.value, s.defaultValue, s.defaultValue, s.checked, s.defaultChecked, s.type, s.name), n = s.name, s.type === "radio" && n != null) {
                        for (s = t; s.parentNode;) s = s.parentNode;
                        for (s = s.querySelectorAll('input[name="' + ke("" + n) + '"][type="radio"]'), n = 0; n < s.length; n++) {
                            var o = s[n];
                            if (o !== t && o.form === t.form) {
                                var u = o[ge] || null;
                                if (!u) throw Error(r(90));
                                Il(o, u.value, u.defaultValue, u.defaultValue, u.checked, u.defaultChecked, u.type, u.name)
                            }
                        }
                        for (n = 0; n < s.length; n++) o = s[n], o.form === t.form && Oh(o)
                    }
                    break t;
                case "textarea":
                    Nh(t, s.value, s.defaultValue);
                    break t;
                case "select":
                    n = s.value, n != null && as(t, !!s.multiple, n, !1)
            }
        }
    }
    var eu = !1;

    function Lh(t, n, s) {
        if (eu) return t(n, s);
        eu = !0;
        try {
            var o = t(n);
            return o
        } finally {
            if (eu = !1, (os !== null || ls !== null) && (po(), os && (n = os, t = ls, ls = os = null, zh(n), t)))
                for (n = 0; n < t.length; n++) zh(t[n])
        }
    }

    function ia(t, n) {
        var s = t.stateNode;
        if (s === null) return null;
        var o = s[ge] || null;
        if (o === null) return null;
        s = o[n];
        t: switch (n) {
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
                (o = !o.disabled) || (t = t.type, o = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !o;
                break t;
            default:
                t = !1
        }
        if (t) return null;
        if (s && typeof s != "function") throw Error(r(231, n, typeof s));
        return s
    }
    var Tn = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        nu = !1;
    if (Tn) try {
        var sa = {};
        Object.defineProperty(sa, "passive", {
            get: function() {
                nu = !0
            }
        }), window.addEventListener("test", sa, sa), window.removeEventListener("test", sa, sa)
    } catch {
        nu = !1
    }
    var Kn = null,
        iu = null,
        Dr = null;

    function Ph() {
        if (Dr) return Dr;
        var t, n = iu,
            s = n.length,
            o, u = "value" in Kn ? Kn.value : Kn.textContent,
            d = u.length;
        for (t = 0; t < s && n[t] === u[t]; t++);
        var v = s - t;
        for (o = 1; o <= v && n[s - o] === u[d - o]; o++);
        return Dr = u.slice(t, 1 < o ? 1 - o : void 0)
    }

    function Nr(t) {
        var n = t.keyCode;
        return "charCode" in t ? (t = t.charCode, t === 0 && n === 13 && (t = 13)) : t = n, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0
    }

    function jr() {
        return !0
    }

    function kh() {
        return !1
    }

    function ve(t) {
        function n(s, o, u, d, v) {
            this._reactName = s, this._targetInst = u, this.type = o, this.nativeEvent = d, this.target = v, this.currentTarget = null;
            for (var x in t) t.hasOwnProperty(x) && (s = t[x], this[x] = s ? s(d) : d[x]);
            return this.isDefaultPrevented = (d.defaultPrevented != null ? d.defaultPrevented : d.returnValue === !1) ? jr : kh, this.isPropagationStopped = kh, this
        }
        return y(n.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var s = this.nativeEvent;
                s && (s.preventDefault ? s.preventDefault() : typeof s.returnValue != "unknown" && (s.returnValue = !1), this.isDefaultPrevented = jr)
            },
            stopPropagation: function() {
                var s = this.nativeEvent;
                s && (s.stopPropagation ? s.stopPropagation() : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0), this.isPropagationStopped = jr)
            },
            persist: function() {},
            isPersistent: jr
        }), n
    }
    var Ri = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(t) {
                return t.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        _r = ve(Ri),
        aa = y({}, Ri, {
            view: 0,
            detail: 0
        }),
        AS = ve(aa),
        su, au, ra, Vr = y({}, aa, {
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
            getModifierState: ou,
            button: 0,
            buttons: 0,
            relatedTarget: function(t) {
                return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
            },
            movementX: function(t) {
                return "movementX" in t ? t.movementX : (t !== ra && (ra && t.type === "mousemove" ? (su = t.screenX - ra.screenX, au = t.screenY - ra.screenY) : au = su = 0, ra = t), su)
            },
            movementY: function(t) {
                return "movementY" in t ? t.movementY : au
            }
        }),
        Bh = ve(Vr),
        RS = y({}, Vr, {
            dataTransfer: 0
        }),
        CS = ve(RS),
        MS = y({}, aa, {
            relatedTarget: 0
        }),
        ru = ve(MS),
        OS = y({}, Ri, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        DS = ve(OS),
        NS = y({}, Ri, {
            clipboardData: function(t) {
                return "clipboardData" in t ? t.clipboardData : window.clipboardData
            }
        }),
        jS = ve(NS),
        _S = y({}, Ri, {
            data: 0
        }),
        Uh = ve(_S),
        VS = {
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
        },
        zS = {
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
        },
        LS = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function PS(t) {
        var n = this.nativeEvent;
        return n.getModifierState ? n.getModifierState(t) : (t = LS[t]) ? !!n[t] : !1
    }

    function ou() {
        return PS
    }
    var kS = y({}, aa, {
            key: function(t) {
                if (t.key) {
                    var n = VS[t.key] || t.key;
                    if (n !== "Unidentified") return n
                }
                return t.type === "keypress" ? (t = Nr(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? zS[t.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: ou,
            charCode: function(t) {
                return t.type === "keypress" ? Nr(t) : 0
            },
            keyCode: function(t) {
                return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            },
            which: function(t) {
                return t.type === "keypress" ? Nr(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            }
        }),
        BS = ve(kS),
        US = y({}, Vr, {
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
        }),
        Hh = ve(US),
        HS = y({}, aa, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: ou
        }),
        qS = ve(HS),
        GS = y({}, Ri, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        YS = ve(GS),
        XS = y({}, Vr, {
            deltaX: function(t) {
                return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
            },
            deltaY: function(t) {
                return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        }),
        KS = ve(XS),
        QS = y({}, Ri, {
            newState: 0,
            oldState: 0
        }),
        FS = ve(QS),
        ZS = [9, 13, 27, 32],
        lu = Tn && "CompositionEvent" in window,
        oa = null;
    Tn && "documentMode" in document && (oa = document.documentMode);
    var IS = Tn && "TextEvent" in window && !oa,
        qh = Tn && (!lu || oa && 8 < oa && 11 >= oa),
        Gh = " ",
        Yh = !1;

    function Xh(t, n) {
        switch (t) {
            case "keyup":
                return ZS.indexOf(n.keyCode) !== -1;
            case "keydown":
                return n.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function Kh(t) {
        return t = t.detail, typeof t == "object" && "data" in t ? t.data : null
    }
    var us = !1;

    function WS(t, n) {
        switch (t) {
            case "compositionend":
                return Kh(n);
            case "keypress":
                return n.which !== 32 ? null : (Yh = !0, Gh);
            case "textInput":
                return t = n.data, t === Gh && Yh ? null : t;
            default:
                return null
        }
    }

    function $S(t, n) {
        if (us) return t === "compositionend" || !lu && Xh(t, n) ? (t = Ph(), Dr = iu = Kn = null, us = !1, t) : null;
        switch (t) {
            case "paste":
                return null;
            case "keypress":
                if (!(n.ctrlKey || n.altKey || n.metaKey) || n.ctrlKey && n.altKey) {
                    if (n.char && 1 < n.char.length) return n.char;
                    if (n.which) return String.fromCharCode(n.which)
                }
                return null;
            case "compositionend":
                return qh && n.locale !== "ko" ? null : n.data;
            default:
                return null
        }
    }
    var JS = {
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

    function Qh(t) {
        var n = t && t.nodeName && t.nodeName.toLowerCase();
        return n === "input" ? !!JS[t.type] : n === "textarea"
    }

    function Fh(t, n, s, o) {
        os ? ls ? ls.push(o) : ls = [o] : os = o, n = So(n, "onChange"), 0 < n.length && (s = new _r("onChange", "change", null, s, o), t.push({
            event: s,
            listeners: n
        }))
    }
    var la = null,
        ua = null;

    function tw(t) {
        My(t, 0)
    }

    function zr(t) {
        var n = na(t);
        if (Oh(n)) return t
    }

    function Zh(t, n) {
        if (t === "change") return n
    }
    var Ih = !1;
    if (Tn) {
        var uu;
        if (Tn) {
            var cu = "oninput" in document;
            if (!cu) {
                var Wh = document.createElement("div");
                Wh.setAttribute("oninput", "return;"), cu = typeof Wh.oninput == "function"
            }
            uu = cu
        } else uu = !1;
        Ih = uu && (!document.documentMode || 9 < document.documentMode)
    }

    function $h() {
        la && (la.detachEvent("onpropertychange", Jh), ua = la = null)
    }

    function Jh(t) {
        if (t.propertyName === "value" && zr(ua)) {
            var n = [];
            Fh(n, ua, t, tu(t)), Lh(tw, n)
        }
    }

    function ew(t, n, s) {
        t === "focusin" ? ($h(), la = n, ua = s, la.attachEvent("onpropertychange", Jh)) : t === "focusout" && $h()
    }

    function nw(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown") return zr(ua)
    }

    function iw(t, n) {
        if (t === "click") return zr(n)
    }

    function sw(t, n) {
        if (t === "input" || t === "change") return zr(n)
    }

    function aw(t, n) {
        return t === n && (t !== 0 || 1 / t === 1 / n) || t !== t && n !== n
    }
    var Re = typeof Object.is == "function" ? Object.is : aw;

    function ca(t, n) {
        if (Re(t, n)) return !0;
        if (typeof t != "object" || t === null || typeof n != "object" || n === null) return !1;
        var s = Object.keys(t),
            o = Object.keys(n);
        if (s.length !== o.length) return !1;
        for (o = 0; o < s.length; o++) {
            var u = s[o];
            if (!rn.call(n, u) || !Re(t[u], n[u])) return !1
        }
        return !0
    }

    function tm(t) {
        for (; t && t.firstChild;) t = t.firstChild;
        return t
    }

    function em(t, n) {
        var s = tm(t);
        t = 0;
        for (var o; s;) {
            if (s.nodeType === 3) {
                if (o = t + s.textContent.length, t <= n && o >= n) return {
                    node: s,
                    offset: n - t
                };
                t = o
            }
            t: {
                for (; s;) {
                    if (s.nextSibling) {
                        s = s.nextSibling;
                        break t
                    }
                    s = s.parentNode
                }
                s = void 0
            }
            s = tm(s)
        }
    }

    function nm(t, n) {
        return t && n ? t === n ? !0 : t && t.nodeType === 3 ? !1 : n && n.nodeType === 3 ? nm(t, n.parentNode) : "contains" in t ? t.contains(n) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(n) & 16) : !1 : !1
    }

    function im(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var n = Mr(t.document); n instanceof t.HTMLIFrameElement;) {
            try {
                var s = typeof n.contentWindow.location.href == "string"
            } catch {
                s = !1
            }
            if (s) t = n.contentWindow;
            else break;
            n = Mr(t.document)
        }
        return n
    }

    function fu(t) {
        var n = t && t.nodeName && t.nodeName.toLowerCase();
        return n && (n === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || n === "textarea" || t.contentEditable === "true")
    }
    var rw = Tn && "documentMode" in document && 11 >= document.documentMode,
        cs = null,
        du = null,
        fa = null,
        hu = !1;

    function sm(t, n, s) {
        var o = s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
        hu || cs == null || cs !== Mr(o) || (o = cs, "selectionStart" in o && fu(o) ? o = {
            start: o.selectionStart,
            end: o.selectionEnd
        } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
            anchorNode: o.anchorNode,
            anchorOffset: o.anchorOffset,
            focusNode: o.focusNode,
            focusOffset: o.focusOffset
        }), fa && ca(fa, o) || (fa = o, o = So(du, "onSelect"), 0 < o.length && (n = new _r("onSelect", "select", null, n, s), t.push({
            event: n,
            listeners: o
        }), n.target = cs)))
    }

    function Ci(t, n) {
        var s = {};
        return s[t.toLowerCase()] = n.toLowerCase(), s["Webkit" + t] = "webkit" + n, s["Moz" + t] = "moz" + n, s
    }
    var fs = {
            animationend: Ci("Animation", "AnimationEnd"),
            animationiteration: Ci("Animation", "AnimationIteration"),
            animationstart: Ci("Animation", "AnimationStart"),
            transitionrun: Ci("Transition", "TransitionRun"),
            transitionstart: Ci("Transition", "TransitionStart"),
            transitioncancel: Ci("Transition", "TransitionCancel"),
            transitionend: Ci("Transition", "TransitionEnd")
        },
        mu = {},
        am = {};
    Tn && (am = document.createElement("div").style, "AnimationEvent" in window || (delete fs.animationend.animation, delete fs.animationiteration.animation, delete fs.animationstart.animation), "TransitionEvent" in window || delete fs.transitionend.transition);

    function Mi(t) {
        if (mu[t]) return mu[t];
        if (!fs[t]) return t;
        var n = fs[t],
            s;
        for (s in n)
            if (n.hasOwnProperty(s) && s in am) return mu[t] = n[s];
        return t
    }
    var rm = Mi("animationend"),
        om = Mi("animationiteration"),
        lm = Mi("animationstart"),
        ow = Mi("transitionrun"),
        lw = Mi("transitionstart"),
        uw = Mi("transitioncancel"),
        um = Mi("transitionend"),
        cm = new Map,
        pu = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    pu.push("scrollEnd");

    function Ze(t, n) {
        cm.set(t, n), Ai(n, [t])
    }
    var fm = new WeakMap;

    function Be(t, n) {
        if (typeof t == "object" && t !== null) {
            var s = fm.get(t);
            return s !== void 0 ? s : (n = {
                value: t,
                source: n,
                stack: Ch(n)
            }, fm.set(t, n), n)
        }
        return {
            value: t,
            source: n,
            stack: Ch(n)
        }
    }
    var Ue = [],
        ds = 0,
        yu = 0;

    function Lr() {
        for (var t = ds, n = yu = ds = 0; n < t;) {
            var s = Ue[n];
            Ue[n++] = null;
            var o = Ue[n];
            Ue[n++] = null;
            var u = Ue[n];
            Ue[n++] = null;
            var d = Ue[n];
            if (Ue[n++] = null, o !== null && u !== null) {
                var v = o.pending;
                v === null ? u.next = u : (u.next = v.next, v.next = u), o.pending = u
            }
            d !== 0 && dm(s, u, d)
        }
    }

    function Pr(t, n, s, o) {
        Ue[ds++] = t, Ue[ds++] = n, Ue[ds++] = s, Ue[ds++] = o, yu |= o, t.lanes |= o, t = t.alternate, t !== null && (t.lanes |= o)
    }

    function gu(t, n, s, o) {
        return Pr(t, n, s, o), kr(t)
    }

    function hs(t, n) {
        return Pr(t, null, null, n), kr(t)
    }

    function dm(t, n, s) {
        t.lanes |= s;
        var o = t.alternate;
        o !== null && (o.lanes |= s);
        for (var u = !1, d = t.return; d !== null;) d.childLanes |= s, o = d.alternate, o !== null && (o.childLanes |= s), d.tag === 22 && (t = d.stateNode, t === null || t._visibility & 1 || (u = !0)), t = d, d = d.return;
        return t.tag === 3 ? (d = t.stateNode, u && n !== null && (u = 31 - Ae(s), t = d.hiddenUpdates, o = t[u], o === null ? t[u] = [n] : o.push(n), n.lane = s | 536870912), d) : null
    }

    function kr(t) {
        if (50 < La) throw La = 0, Tc = null, Error(r(185));
        for (var n = t.return; n !== null;) t = n, n = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var ms = {};

    function cw(t, n, s, o) {
        this.tag = t, this.key = s, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = n, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function Ce(t, n, s, o) {
        return new cw(t, n, s, o)
    }

    function vu(t) {
        return t = t.prototype, !(!t || !t.isReactComponent)
    }

    function En(t, n) {
        var s = t.alternate;
        return s === null ? (s = Ce(t.tag, n, t.key, t.mode), s.elementType = t.elementType, s.type = t.type, s.stateNode = t.stateNode, s.alternate = t, t.alternate = s) : (s.pendingProps = n, s.type = t.type, s.flags = 0, s.subtreeFlags = 0, s.deletions = null), s.flags = t.flags & 65011712, s.childLanes = t.childLanes, s.lanes = t.lanes, s.child = t.child, s.memoizedProps = t.memoizedProps, s.memoizedState = t.memoizedState, s.updateQueue = t.updateQueue, n = t.dependencies, s.dependencies = n === null ? null : {
            lanes: n.lanes,
            firstContext: n.firstContext
        }, s.sibling = t.sibling, s.index = t.index, s.ref = t.ref, s.refCleanup = t.refCleanup, s
    }

    function hm(t, n) {
        t.flags &= 65011714;
        var s = t.alternate;
        return s === null ? (t.childLanes = 0, t.lanes = n, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = s.childLanes, t.lanes = s.lanes, t.child = s.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = s.memoizedProps, t.memoizedState = s.memoizedState, t.updateQueue = s.updateQueue, t.type = s.type, n = s.dependencies, t.dependencies = n === null ? null : {
            lanes: n.lanes,
            firstContext: n.firstContext
        }), t
    }

    function Br(t, n, s, o, u, d) {
        var v = 0;
        if (o = t, typeof t == "function") vu(t) && (v = 1);
        else if (typeof t == "string") v = dT(t, s, ut.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else t: switch (t) {
            case Z:
                return t = Ce(31, s, n, u), t.elementType = Z, t.lanes = d, t;
            case w:
                return Oi(s.children, u, d, n);
            case R:
                v = 8, u |= 24;
                break;
            case C:
                return t = Ce(12, s, n, u | 2), t.elementType = C, t.lanes = d, t;
            case H:
                return t = Ce(13, s, n, u), t.elementType = H, t.lanes = d, t;
            case X:
                return t = Ce(19, s, n, u), t.elementType = X, t.lanes = d, t;
            default:
                if (typeof t == "object" && t !== null) switch (t.$$typeof) {
                    case D:
                    case j:
                        v = 10;
                        break t;
                    case N:
                        v = 9;
                        break t;
                    case L:
                        v = 11;
                        break t;
                    case I:
                        v = 14;
                        break t;
                    case B:
                        v = 16, o = null;
                        break t
                }
                v = 29, s = Error(r(130, t === null ? "null" : typeof t, "")), o = null
        }
        return n = Ce(v, s, n, u), n.elementType = t, n.type = o, n.lanes = d, n
    }

    function Oi(t, n, s, o) {
        return t = Ce(7, t, o, n), t.lanes = s, t
    }

    function bu(t, n, s) {
        return t = Ce(6, t, null, n), t.lanes = s, t
    }

    function xu(t, n, s) {
        return n = Ce(4, t.children !== null ? t.children : [], t.key, n), n.lanes = s, n.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        }, n
    }
    var ps = [],
        ys = 0,
        Ur = null,
        Hr = 0,
        He = [],
        qe = 0,
        Di = null,
        An = 1,
        Rn = "";

    function Ni(t, n) {
        ps[ys++] = Hr, ps[ys++] = Ur, Ur = t, Hr = n
    }

    function mm(t, n, s) {
        He[qe++] = An, He[qe++] = Rn, He[qe++] = Di, Di = t;
        var o = An;
        t = Rn;
        var u = 32 - Ae(o) - 1;
        o &= ~(1 << u), s += 1;
        var d = 32 - Ae(n) + u;
        if (30 < d) {
            var v = u - u % 5;
            d = (o & (1 << v) - 1).toString(32), o >>= v, u -= v, An = 1 << 32 - Ae(n) + u | s << u | o, Rn = d + t
        } else An = 1 << d | s << u | o, Rn = t
    }

    function Su(t) {
        t.return !== null && (Ni(t, 1), mm(t, 1, 0))
    }

    function wu(t) {
        for (; t === Ur;) Ur = ps[--ys], ps[ys] = null, Hr = ps[--ys], ps[ys] = null;
        for (; t === Di;) Di = He[--qe], He[qe] = null, Rn = He[--qe], He[qe] = null, An = He[--qe], He[qe] = null
    }
    var de = null,
        Ut = null,
        Rt = !1,
        ji = null,
        ln = !1,
        Tu = Error(r(519));

    function _i(t) {
        var n = Error(r(418, ""));
        throw ma(Be(n, t)), Tu
    }

    function pm(t) {
        var n = t.stateNode,
            s = t.type,
            o = t.memoizedProps;
        switch (n[ue] = t, n[ge] = o, s) {
            case "dialog":
                wt("cancel", n), wt("close", n);
                break;
            case "iframe":
            case "object":
            case "embed":
                wt("load", n);
                break;
            case "video":
            case "audio":
                for (s = 0; s < ka.length; s++) wt(ka[s], n);
                break;
            case "source":
                wt("error", n);
                break;
            case "img":
            case "image":
            case "link":
                wt("error", n), wt("load", n);
                break;
            case "details":
                wt("toggle", n);
                break;
            case "input":
                wt("invalid", n), Dh(n, o.value, o.defaultValue, o.checked, o.defaultChecked, o.type, o.name, !0), Cr(n);
                break;
            case "select":
                wt("invalid", n);
                break;
            case "textarea":
                wt("invalid", n), jh(n, o.value, o.defaultValue, o.children), Cr(n)
        }
        s = o.children, typeof s != "string" && typeof s != "number" && typeof s != "bigint" || n.textContent === "" + s || o.suppressHydrationWarning === !0 || jy(n.textContent, s) ? (o.popover != null && (wt("beforetoggle", n), wt("toggle", n)), o.onScroll != null && wt("scroll", n), o.onScrollEnd != null && wt("scrollend", n), o.onClick != null && (n.onclick = wo), n = !0) : n = !1, n || _i(t)
    }

    function ym(t) {
        for (de = t.return; de;) switch (de.tag) {
            case 5:
            case 13:
                ln = !1;
                return;
            case 27:
            case 3:
                ln = !0;
                return;
            default:
                de = de.return
        }
    }

    function da(t) {
        if (t !== de) return !1;
        if (!Rt) return ym(t), Rt = !0, !1;
        var n = t.tag,
            s;
        if ((s = n !== 3 && n !== 27) && ((s = n === 5) && (s = t.type, s = !(s !== "form" && s !== "button") || Bc(t.type, t.memoizedProps)), s = !s), s && Ut && _i(t), ym(t), n === 13) {
            if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(r(317));
            t: {
                for (t = t.nextSibling, n = 0; t;) {
                    if (t.nodeType === 8)
                        if (s = t.data, s === "/$") {
                            if (n === 0) {
                                Ut = We(t.nextSibling);
                                break t
                            }
                            n--
                        } else s !== "$" && s !== "$!" && s !== "$?" || n++;
                    t = t.nextSibling
                }
                Ut = null
            }
        } else n === 27 ? (n = Ut, li(t.type) ? (t = Gc, Gc = null, Ut = t) : Ut = n) : Ut = de ? We(t.stateNode.nextSibling) : null;
        return !0
    }

    function ha() {
        Ut = de = null, Rt = !1
    }

    function gm() {
        var t = ji;
        return t !== null && (Se === null ? Se = t : Se.push.apply(Se, t), ji = null), t
    }

    function ma(t) {
        ji === null ? ji = [t] : ji.push(t)
    }
    var Eu = G(null),
        Vi = null,
        Cn = null;

    function Qn(t, n, s) {
        $(Eu, n._currentValue), n._currentValue = s
    }

    function Mn(t) {
        t._currentValue = Eu.current, J(Eu)
    }

    function Au(t, n, s) {
        for (; t !== null;) {
            var o = t.alternate;
            if ((t.childLanes & n) !== n ? (t.childLanes |= n, o !== null && (o.childLanes |= n)) : o !== null && (o.childLanes & n) !== n && (o.childLanes |= n), t === s) break;
            t = t.return
        }
    }

    function Ru(t, n, s, o) {
        var u = t.child;
        for (u !== null && (u.return = t); u !== null;) {
            var d = u.dependencies;
            if (d !== null) {
                var v = u.child;
                d = d.firstContext;
                t: for (; d !== null;) {
                    var x = d;
                    d = u;
                    for (var M = 0; M < n.length; M++)
                        if (x.context === n[M]) {
                            d.lanes |= s, x = d.alternate, x !== null && (x.lanes |= s), Au(d.return, s, t), o || (v = null);
                            break t
                        }
                    d = x.next
                }
            } else if (u.tag === 18) {
                if (v = u.return, v === null) throw Error(r(341));
                v.lanes |= s, d = v.alternate, d !== null && (d.lanes |= s), Au(v, s, t), v = null
            } else v = u.child;
            if (v !== null) v.return = u;
            else
                for (v = u; v !== null;) {
                    if (v === t) {
                        v = null;
                        break
                    }
                    if (u = v.sibling, u !== null) {
                        u.return = v.return, v = u;
                        break
                    }
                    v = v.return
                }
            u = v
        }
    }

    function pa(t, n, s, o) {
        t = null;
        for (var u = n, d = !1; u !== null;) {
            if (!d) {
                if ((u.flags & 524288) !== 0) d = !0;
                else if ((u.flags & 262144) !== 0) break
            }
            if (u.tag === 10) {
                var v = u.alternate;
                if (v === null) throw Error(r(387));
                if (v = v.memoizedProps, v !== null) {
                    var x = u.type;
                    Re(u.pendingProps.value, v.value) || (t !== null ? t.push(x) : t = [x])
                }
            } else if (u === Xt.current) {
                if (v = u.alternate, v === null) throw Error(r(387));
                v.memoizedState.memoizedState !== u.memoizedState.memoizedState && (t !== null ? t.push(Ya) : t = [Ya])
            }
            u = u.return
        }
        t !== null && Ru(n, t, s, o), n.flags |= 262144
    }

    function qr(t) {
        for (t = t.firstContext; t !== null;) {
            if (!Re(t.context._currentValue, t.memoizedValue)) return !0;
            t = t.next
        }
        return !1
    }

    function zi(t) {
        Vi = t, Cn = null, t = t.dependencies, t !== null && (t.firstContext = null)
    }

    function ce(t) {
        return vm(Vi, t)
    }

    function Gr(t, n) {
        return Vi === null && zi(t), vm(t, n)
    }

    function vm(t, n) {
        var s = n._currentValue;
        if (n = {
                context: n,
                memoizedValue: s,
                next: null
            }, Cn === null) {
            if (t === null) throw Error(r(308));
            Cn = n, t.dependencies = {
                lanes: 0,
                firstContext: n
            }, t.flags |= 524288
        } else Cn = Cn.next = n;
        return s
    }
    var fw = typeof AbortController < "u" ? AbortController : function() {
            var t = [],
                n = this.signal = {
                    aborted: !1,
                    addEventListener: function(s, o) {
                        t.push(o)
                    }
                };
            this.abort = function() {
                n.aborted = !0, t.forEach(function(s) {
                    return s()
                })
            }
        },
        dw = e.unstable_scheduleCallback,
        hw = e.unstable_NormalPriority,
        Zt = {
            $$typeof: j,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };

    function Cu() {
        return {
            controller: new fw,
            data: new Map,
            refCount: 0
        }
    }

    function ya(t) {
        t.refCount--, t.refCount === 0 && dw(hw, function() {
            t.controller.abort()
        })
    }
    var ga = null,
        Mu = 0,
        gs = 0,
        vs = null;

    function mw(t, n) {
        if (ga === null) {
            var s = ga = [];
            Mu = 0, gs = Dc(), vs = {
                status: "pending",
                value: void 0,
                then: function(o) {
                    s.push(o)
                }
            }
        }
        return Mu++, n.then(bm, bm), n
    }

    function bm() {
        if (--Mu === 0 && ga !== null) {
            vs !== null && (vs.status = "fulfilled");
            var t = ga;
            ga = null, gs = 0, vs = null;
            for (var n = 0; n < t.length; n++)(0, t[n])()
        }
    }

    function pw(t, n) {
        var s = [],
            o = {
                status: "pending",
                value: null,
                reason: null,
                then: function(u) {
                    s.push(u)
                }
            };
        return t.then(function() {
            o.status = "fulfilled", o.value = n;
            for (var u = 0; u < s.length; u++)(0, s[u])(n)
        }, function(u) {
            for (o.status = "rejected", o.reason = u, u = 0; u < s.length; u++)(0, s[u])(void 0)
        }), o
    }
    var xm = V.S;
    V.S = function(t, n) {
        typeof n == "object" && n !== null && typeof n.then == "function" && mw(t, n), xm !== null && xm(t, n)
    };
    var Li = G(null);

    function Ou() {
        var t = Li.current;
        return t !== null ? t : Pt.pooledCache
    }

    function Yr(t, n) {
        n === null ? $(Li, Li.current) : $(Li, n.pool)
    }

    function Sm() {
        var t = Ou();
        return t === null ? null : {
            parent: Zt._currentValue,
            pool: t
        }
    }
    var va = Error(r(460)),
        wm = Error(r(474)),
        Xr = Error(r(542)),
        Du = {
            then: function() {}
        };

    function Tm(t) {
        return t = t.status, t === "fulfilled" || t === "rejected"
    }

    function Kr() {}

    function Em(t, n, s) {
        switch (s = t[s], s === void 0 ? t.push(n) : s !== n && (n.then(Kr, Kr), n = s), n.status) {
            case "fulfilled":
                return n.value;
            case "rejected":
                throw t = n.reason, Rm(t), t;
            default:
                if (typeof n.status == "string") n.then(Kr, Kr);
                else {
                    if (t = Pt, t !== null && 100 < t.shellSuspendCounter) throw Error(r(482));
                    t = n, t.status = "pending", t.then(function(o) {
                        if (n.status === "pending") {
                            var u = n;
                            u.status = "fulfilled", u.value = o
                        }
                    }, function(o) {
                        if (n.status === "pending") {
                            var u = n;
                            u.status = "rejected", u.reason = o
                        }
                    })
                }
                switch (n.status) {
                    case "fulfilled":
                        return n.value;
                    case "rejected":
                        throw t = n.reason, Rm(t), t
                }
                throw ba = n, va
        }
    }
    var ba = null;

    function Am() {
        if (ba === null) throw Error(r(459));
        var t = ba;
        return ba = null, t
    }

    function Rm(t) {
        if (t === va || t === Xr) throw Error(r(483))
    }
    var Fn = !1;

    function Nu(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }

    function ju(t, n) {
        t = t.updateQueue, n.updateQueue === t && (n.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }

    function Zn(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function In(t, n, s) {
        var o = t.updateQueue;
        if (o === null) return null;
        if (o = o.shared, (Ot & 2) !== 0) {
            var u = o.pending;
            return u === null ? n.next = n : (n.next = u.next, u.next = n), o.pending = n, n = kr(t), dm(t, null, s), n
        }
        return Pr(t, o, n, s), kr(t)
    }

    function xa(t, n, s) {
        if (n = n.updateQueue, n !== null && (n = n.shared, (s & 4194048) !== 0)) {
            var o = n.lanes;
            o &= t.pendingLanes, s |= o, n.lanes = s, bh(t, s)
        }
    }

    function _u(t, n) {
        var s = t.updateQueue,
            o = t.alternate;
        if (o !== null && (o = o.updateQueue, s === o)) {
            var u = null,
                d = null;
            if (s = s.firstBaseUpdate, s !== null) {
                do {
                    var v = {
                        lane: s.lane,
                        tag: s.tag,
                        payload: s.payload,
                        callback: null,
                        next: null
                    };
                    d === null ? u = d = v : d = d.next = v, s = s.next
                } while (s !== null);
                d === null ? u = d = n : d = d.next = n
            } else u = d = n;
            s = {
                baseState: o.baseState,
                firstBaseUpdate: u,
                lastBaseUpdate: d,
                shared: o.shared,
                callbacks: o.callbacks
            }, t.updateQueue = s;
            return
        }
        t = s.lastBaseUpdate, t === null ? s.firstBaseUpdate = n : t.next = n, s.lastBaseUpdate = n
    }
    var Vu = !1;

    function Sa() {
        if (Vu) {
            var t = vs;
            if (t !== null) throw t
        }
    }

    function wa(t, n, s, o) {
        Vu = !1;
        var u = t.updateQueue;
        Fn = !1;
        var d = u.firstBaseUpdate,
            v = u.lastBaseUpdate,
            x = u.shared.pending;
        if (x !== null) {
            u.shared.pending = null;
            var M = x,
                P = M.next;
            M.next = null, v === null ? d = P : v.next = P, v = M;
            var q = t.alternate;
            q !== null && (q = q.updateQueue, x = q.lastBaseUpdate, x !== v && (x === null ? q.firstBaseUpdate = P : x.next = P, q.lastBaseUpdate = M))
        }
        if (d !== null) {
            var Q = u.baseState;
            v = 0, q = P = M = null, x = d;
            do {
                var k = x.lane & -536870913,
                    U = k !== x.lane;
                if (U ? (Tt & k) === k : (o & k) === k) {
                    k !== 0 && k === gs && (Vu = !0), q !== null && (q = q.next = {
                        lane: 0,
                        tag: x.tag,
                        payload: x.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var pt = t,
                            dt = x;k = n;
                        var _t = s;
                        switch (dt.tag) {
                            case 1:
                                if (pt = dt.payload, typeof pt == "function") {
                                    Q = pt.call(_t, Q, k);
                                    break t
                                }
                                Q = pt;
                                break t;
                            case 3:
                                pt.flags = pt.flags & -65537 | 128;
                            case 0:
                                if (pt = dt.payload, k = typeof pt == "function" ? pt.call(_t, Q, k) : pt, k == null) break t;
                                Q = y({}, Q, k);
                                break t;
                            case 2:
                                Fn = !0
                        }
                    }
                    k = x.callback, k !== null && (t.flags |= 64, U && (t.flags |= 8192), U = u.callbacks, U === null ? u.callbacks = [k] : U.push(k))
                } else U = {
                    lane: k,
                    tag: x.tag,
                    payload: x.payload,
                    callback: x.callback,
                    next: null
                }, q === null ? (P = q = U, M = Q) : q = q.next = U, v |= k;
                if (x = x.next, x === null) {
                    if (x = u.shared.pending, x === null) break;
                    U = x, x = U.next, U.next = null, u.lastBaseUpdate = U, u.shared.pending = null
                }
            } while (!0);
            q === null && (M = Q), u.baseState = M, u.firstBaseUpdate = P, u.lastBaseUpdate = q, d === null && (u.shared.lanes = 0), si |= v, t.lanes = v, t.memoizedState = Q
        }
    }

    function Cm(t, n) {
        if (typeof t != "function") throw Error(r(191, t));
        t.call(n)
    }

    function Mm(t, n) {
        var s = t.callbacks;
        if (s !== null)
            for (t.callbacks = null, t = 0; t < s.length; t++) Cm(s[t], n)
    }
    var bs = G(null),
        Qr = G(0);

    function Om(t, n) {
        t = zn, $(Qr, t), $(bs, n), zn = t | n.baseLanes
    }

    function zu() {
        $(Qr, zn), $(bs, bs.current)
    }

    function Lu() {
        zn = Qr.current, J(bs), J(Qr)
    }
    var Wn = 0,
        vt = null,
        Nt = null,
        Kt = null,
        Fr = !1,
        xs = !1,
        Pi = !1,
        Zr = 0,
        Ta = 0,
        Ss = null,
        yw = 0;

    function Gt() {
        throw Error(r(321))
    }

    function Pu(t, n) {
        if (n === null) return !1;
        for (var s = 0; s < n.length && s < t.length; s++)
            if (!Re(t[s], n[s])) return !1;
        return !0
    }

    function ku(t, n, s, o, u, d) {
        return Wn = d, vt = n, n.memoizedState = null, n.updateQueue = null, n.lanes = 0, V.H = t === null || t.memoizedState === null ? dp : hp, Pi = !1, d = s(o, u), Pi = !1, xs && (d = Nm(n, s, o, u)), Dm(t), d
    }

    function Dm(t) {
        V.H = eo;
        var n = Nt !== null && Nt.next !== null;
        if (Wn = 0, Kt = Nt = vt = null, Fr = !1, Ta = 0, Ss = null, n) throw Error(r(300));
        t === null || ee || (t = t.dependencies, t !== null && qr(t) && (ee = !0))
    }

    function Nm(t, n, s, o) {
        vt = t;
        var u = 0;
        do {
            if (xs && (Ss = null), Ta = 0, xs = !1, 25 <= u) throw Error(r(301));
            if (u += 1, Kt = Nt = null, t.updateQueue != null) {
                var d = t.updateQueue;
                d.lastEffect = null, d.events = null, d.stores = null, d.memoCache != null && (d.memoCache.index = 0)
            }
            V.H = Tw, d = n(s, o)
        } while (xs);
        return d
    }

    function gw() {
        var t = V.H,
            n = t.useState()[0];
        return n = typeof n.then == "function" ? Ea(n) : n, t = t.useState()[0], (Nt !== null ? Nt.memoizedState : null) !== t && (vt.flags |= 1024), n
    }

    function Bu() {
        var t = Zr !== 0;
        return Zr = 0, t
    }

    function Uu(t, n, s) {
        n.updateQueue = t.updateQueue, n.flags &= -2053, t.lanes &= ~s
    }

    function Hu(t) {
        if (Fr) {
            for (t = t.memoizedState; t !== null;) {
                var n = t.queue;
                n !== null && (n.pending = null), t = t.next
            }
            Fr = !1
        }
        Wn = 0, Kt = Nt = vt = null, xs = !1, Ta = Zr = 0, Ss = null
    }

    function be() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Kt === null ? vt.memoizedState = Kt = t : Kt = Kt.next = t, Kt
    }

    function Qt() {
        if (Nt === null) {
            var t = vt.alternate;
            t = t !== null ? t.memoizedState : null
        } else t = Nt.next;
        var n = Kt === null ? vt.memoizedState : Kt.next;
        if (n !== null) Kt = n, Nt = t;
        else {
            if (t === null) throw vt.alternate === null ? Error(r(467)) : Error(r(310));
            Nt = t, t = {
                memoizedState: Nt.memoizedState,
                baseState: Nt.baseState,
                baseQueue: Nt.baseQueue,
                queue: Nt.queue,
                next: null
            }, Kt === null ? vt.memoizedState = Kt = t : Kt = Kt.next = t
        }
        return Kt
    }

    function qu() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }

    function Ea(t) {
        var n = Ta;
        return Ta += 1, Ss === null && (Ss = []), t = Em(Ss, t, n), n = vt, (Kt === null ? n.memoizedState : Kt.next) === null && (n = n.alternate, V.H = n === null || n.memoizedState === null ? dp : hp), t
    }

    function Ir(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function") return Ea(t);
            if (t.$$typeof === j) return ce(t)
        }
        throw Error(r(438, String(t)))
    }

    function Gu(t) {
        var n = null,
            s = vt.updateQueue;
        if (s !== null && (n = s.memoCache), n == null) {
            var o = vt.alternate;
            o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (n = {
                data: o.data.map(function(u) {
                    return u.slice()
                }),
                index: 0
            })))
        }
        if (n == null && (n = {
                data: [],
                index: 0
            }), s === null && (s = qu(), vt.updateQueue = s), s.memoCache = n, s = n.data[n.index], s === void 0)
            for (s = n.data[n.index] = Array(t), o = 0; o < t; o++) s[o] = W;
        return n.index++, s
    }

    function On(t, n) {
        return typeof n == "function" ? n(t) : n
    }

    function Wr(t) {
        var n = Qt();
        return Yu(n, Nt, t)
    }

    function Yu(t, n, s) {
        var o = t.queue;
        if (o === null) throw Error(r(311));
        o.lastRenderedReducer = s;
        var u = t.baseQueue,
            d = o.pending;
        if (d !== null) {
            if (u !== null) {
                var v = u.next;
                u.next = d.next, d.next = v
            }
            n.baseQueue = u = d, o.pending = null
        }
        if (d = t.baseState, u === null) t.memoizedState = d;
        else {
            n = u.next;
            var x = v = null,
                M = null,
                P = n,
                q = !1;
            do {
                var Q = P.lane & -536870913;
                if (Q !== P.lane ? (Tt & Q) === Q : (Wn & Q) === Q) {
                    var k = P.revertLane;
                    if (k === 0) M !== null && (M = M.next = {
                        lane: 0,
                        revertLane: 0,
                        action: P.action,
                        hasEagerState: P.hasEagerState,
                        eagerState: P.eagerState,
                        next: null
                    }), Q === gs && (q = !0);
                    else if ((Wn & k) === k) {
                        P = P.next, k === gs && (q = !0);
                        continue
                    } else Q = {
                        lane: 0,
                        revertLane: P.revertLane,
                        action: P.action,
                        hasEagerState: P.hasEagerState,
                        eagerState: P.eagerState,
                        next: null
                    }, M === null ? (x = M = Q, v = d) : M = M.next = Q, vt.lanes |= k, si |= k;
                    Q = P.action, Pi && s(d, Q), d = P.hasEagerState ? P.eagerState : s(d, Q)
                } else k = {
                    lane: Q,
                    revertLane: P.revertLane,
                    action: P.action,
                    hasEagerState: P.hasEagerState,
                    eagerState: P.eagerState,
                    next: null
                }, M === null ? (x = M = k, v = d) : M = M.next = k, vt.lanes |= Q, si |= Q;
                P = P.next
            } while (P !== null && P !== n);
            if (M === null ? v = d : M.next = x, !Re(d, t.memoizedState) && (ee = !0, q && (s = vs, s !== null))) throw s;
            t.memoizedState = d, t.baseState = v, t.baseQueue = M, o.lastRenderedState = d
        }
        return u === null && (o.lanes = 0), [t.memoizedState, o.dispatch]
    }

    function Xu(t) {
        var n = Qt(),
            s = n.queue;
        if (s === null) throw Error(r(311));
        s.lastRenderedReducer = t;
        var o = s.dispatch,
            u = s.pending,
            d = n.memoizedState;
        if (u !== null) {
            s.pending = null;
            var v = u = u.next;
            do d = t(d, v.action), v = v.next; while (v !== u);
            Re(d, n.memoizedState) || (ee = !0), n.memoizedState = d, n.baseQueue === null && (n.baseState = d), s.lastRenderedState = d
        }
        return [d, o]
    }

    function jm(t, n, s) {
        var o = vt,
            u = Qt(),
            d = Rt;
        if (d) {
            if (s === void 0) throw Error(r(407));
            s = s()
        } else s = n();
        var v = !Re((Nt || u).memoizedState, s);
        v && (u.memoizedState = s, ee = !0), u = u.queue;
        var x = zm.bind(null, o, u, t);
        if (Aa(2048, 8, x, [t]), u.getSnapshot !== n || v || Kt !== null && Kt.memoizedState.tag & 1) {
            if (o.flags |= 2048, ws(9, $r(), Vm.bind(null, o, u, s, n), null), Pt === null) throw Error(r(349));
            d || (Wn & 124) !== 0 || _m(o, n, s)
        }
        return s
    }

    function _m(t, n, s) {
        t.flags |= 16384, t = {
            getSnapshot: n,
            value: s
        }, n = vt.updateQueue, n === null ? (n = qu(), vt.updateQueue = n, n.stores = [t]) : (s = n.stores, s === null ? n.stores = [t] : s.push(t))
    }

    function Vm(t, n, s, o) {
        n.value = s, n.getSnapshot = o, Lm(n) && Pm(t)
    }

    function zm(t, n, s) {
        return s(function() {
            Lm(n) && Pm(t)
        })
    }

    function Lm(t) {
        var n = t.getSnapshot;
        t = t.value;
        try {
            var s = n();
            return !Re(t, s)
        } catch {
            return !0
        }
    }

    function Pm(t) {
        var n = hs(t, 2);
        n !== null && je(n, t, 2)
    }

    function Ku(t) {
        var n = be();
        if (typeof t == "function") {
            var s = t;
            if (t = s(), Pi) {
                Yn(!0);
                try {
                    s()
                } finally {
                    Yn(!1)
                }
            }
        }
        return n.memoizedState = n.baseState = t, n.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: On,
            lastRenderedState: t
        }, n
    }

    function km(t, n, s, o) {
        return t.baseState = s, Yu(t, Nt, typeof o == "function" ? o : On)
    }

    function vw(t, n, s, o, u) {
        if (to(t)) throw Error(r(485));
        if (t = n.action, t !== null) {
            var d = {
                payload: u,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(v) {
                    d.listeners.push(v)
                }
            };
            V.T !== null ? s(!0) : d.isTransition = !1, o(d), s = n.pending, s === null ? (d.next = n.pending = d, Bm(n, d)) : (d.next = s.next, n.pending = s.next = d)
        }
    }

    function Bm(t, n) {
        var s = n.action,
            o = n.payload,
            u = t.state;
        if (n.isTransition) {
            var d = V.T,
                v = {};
            V.T = v;
            try {
                var x = s(u, o),
                    M = V.S;
                M !== null && M(v, x), Um(t, n, x)
            } catch (P) {
                Qu(t, n, P)
            } finally {
                V.T = d
            }
        } else try {
            d = s(u, o), Um(t, n, d)
        } catch (P) {
            Qu(t, n, P)
        }
    }

    function Um(t, n, s) {
        s !== null && typeof s == "object" && typeof s.then == "function" ? s.then(function(o) {
            Hm(t, n, o)
        }, function(o) {
            return Qu(t, n, o)
        }) : Hm(t, n, s)
    }

    function Hm(t, n, s) {
        n.status = "fulfilled", n.value = s, qm(n), t.state = s, n = t.pending, n !== null && (s = n.next, s === n ? t.pending = null : (s = s.next, n.next = s, Bm(t, s)))
    }

    function Qu(t, n, s) {
        var o = t.pending;
        if (t.pending = null, o !== null) {
            o = o.next;
            do n.status = "rejected", n.reason = s, qm(n), n = n.next; while (n !== o)
        }
        t.action = null
    }

    function qm(t) {
        t = t.listeners;
        for (var n = 0; n < t.length; n++)(0, t[n])()
    }

    function Gm(t, n) {
        return n
    }

    function Ym(t, n) {
        if (Rt) {
            var s = Pt.formState;
            if (s !== null) {
                t: {
                    var o = vt;
                    if (Rt) {
                        if (Ut) {
                            e: {
                                for (var u = Ut, d = ln; u.nodeType !== 8;) {
                                    if (!d) {
                                        u = null;
                                        break e
                                    }
                                    if (u = We(u.nextSibling), u === null) {
                                        u = null;
                                        break e
                                    }
                                }
                                d = u.data,
                                u = d === "F!" || d === "F" ? u : null
                            }
                            if (u) {
                                Ut = We(u.nextSibling), o = u.data === "F!";
                                break t
                            }
                        }
                        _i(o)
                    }
                    o = !1
                }
                o && (n = s[0])
            }
        }
        return s = be(), s.memoizedState = s.baseState = n, o = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Gm,
            lastRenderedState: n
        }, s.queue = o, s = up.bind(null, vt, o), o.dispatch = s, o = Ku(!1), d = $u.bind(null, vt, !1, o.queue), o = be(), u = {
            state: n,
            dispatch: null,
            action: t,
            pending: null
        }, o.queue = u, s = vw.bind(null, vt, u, d, s), u.dispatch = s, o.memoizedState = t, [n, s, !1]
    }

    function Xm(t) {
        var n = Qt();
        return Km(n, Nt, t)
    }

    function Km(t, n, s) {
        if (n = Yu(t, n, Gm)[0], t = Wr(On)[0], typeof n == "object" && n !== null && typeof n.then == "function") try {
            var o = Ea(n)
        } catch (v) {
            throw v === va ? Xr : v
        } else o = n;
        n = Qt();
        var u = n.queue,
            d = u.dispatch;
        return s !== n.memoizedState && (vt.flags |= 2048, ws(9, $r(), bw.bind(null, u, s), null)), [o, d, t]
    }

    function bw(t, n) {
        t.action = n
    }

    function Qm(t) {
        var n = Qt(),
            s = Nt;
        if (s !== null) return Km(n, s, t);
        Qt(), n = n.memoizedState, s = Qt();
        var o = s.queue.dispatch;
        return s.memoizedState = t, [n, o, !1]
    }

    function ws(t, n, s, o) {
        return t = {
            tag: t,
            create: s,
            deps: o,
            inst: n,
            next: null
        }, n = vt.updateQueue, n === null && (n = qu(), vt.updateQueue = n), s = n.lastEffect, s === null ? n.lastEffect = t.next = t : (o = s.next, s.next = t, t.next = o, n.lastEffect = t), t
    }

    function $r() {
        return {
            destroy: void 0,
            resource: void 0
        }
    }

    function Fm() {
        return Qt().memoizedState
    }

    function Jr(t, n, s, o) {
        var u = be();
        o = o === void 0 ? null : o, vt.flags |= t, u.memoizedState = ws(1 | n, $r(), s, o)
    }

    function Aa(t, n, s, o) {
        var u = Qt();
        o = o === void 0 ? null : o;
        var d = u.memoizedState.inst;
        Nt !== null && o !== null && Pu(o, Nt.memoizedState.deps) ? u.memoizedState = ws(n, d, s, o) : (vt.flags |= t, u.memoizedState = ws(1 | n, d, s, o))
    }

    function Zm(t, n) {
        Jr(8390656, 8, t, n)
    }

    function Im(t, n) {
        Aa(2048, 8, t, n)
    }

    function Wm(t, n) {
        return Aa(4, 2, t, n)
    }

    function $m(t, n) {
        return Aa(4, 4, t, n)
    }

    function Jm(t, n) {
        if (typeof n == "function") {
            t = t();
            var s = n(t);
            return function() {
                typeof s == "function" ? s() : n(null)
            }
        }
        if (n != null) return t = t(), n.current = t,
            function() {
                n.current = null
            }
    }

    function tp(t, n, s) {
        s = s != null ? s.concat([t]) : null, Aa(4, 4, Jm.bind(null, n, t), s)
    }

    function Fu() {}

    function ep(t, n) {
        var s = Qt();
        n = n === void 0 ? null : n;
        var o = s.memoizedState;
        return n !== null && Pu(n, o[1]) ? o[0] : (s.memoizedState = [t, n], t)
    }

    function np(t, n) {
        var s = Qt();
        n = n === void 0 ? null : n;
        var o = s.memoizedState;
        if (n !== null && Pu(n, o[1])) return o[0];
        if (o = t(), Pi) {
            Yn(!0);
            try {
                t()
            } finally {
                Yn(!1)
            }
        }
        return s.memoizedState = [o, n], o
    }

    function Zu(t, n, s) {
        return s === void 0 || (Wn & 1073741824) !== 0 ? t.memoizedState = n : (t.memoizedState = s, t = ay(), vt.lanes |= t, si |= t, s)
    }

    function ip(t, n, s, o) {
        return Re(s, n) ? s : bs.current !== null ? (t = Zu(t, s, o), Re(t, n) || (ee = !0), t) : (Wn & 42) === 0 ? (ee = !0, t.memoizedState = s) : (t = ay(), vt.lanes |= t, si |= t, n)
    }

    function sp(t, n, s, o, u) {
        var d = F.p;
        F.p = d !== 0 && 8 > d ? d : 8;
        var v = V.T,
            x = {};
        V.T = x, $u(t, !1, n, s);
        try {
            var M = u(),
                P = V.S;
            if (P !== null && P(x, M), M !== null && typeof M == "object" && typeof M.then == "function") {
                var q = pw(M, o);
                Ra(t, n, q, Ne(t))
            } else Ra(t, n, o, Ne(t))
        } catch (Q) {
            Ra(t, n, {
                then: function() {},
                status: "rejected",
                reason: Q
            }, Ne())
        } finally {
            F.p = d, V.T = v
        }
    }

    function xw() {}

    function Iu(t, n, s, o) {
        if (t.tag !== 5) throw Error(r(476));
        var u = ap(t).queue;
        sp(t, u, n, K, s === null ? xw : function() {
            return rp(t), s(o)
        })
    }

    function ap(t) {
        var n = t.memoizedState;
        if (n !== null) return n;
        n = {
            memoizedState: K,
            baseState: K,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: On,
                lastRenderedState: K
            },
            next: null
        };
        var s = {};
        return n.next = {
            memoizedState: s,
            baseState: s,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: On,
                lastRenderedState: s
            },
            next: null
        }, t.memoizedState = n, t = t.alternate, t !== null && (t.memoizedState = n), n
    }

    function rp(t) {
        var n = ap(t).next.queue;
        Ra(t, n, {}, Ne())
    }

    function Wu() {
        return ce(Ya)
    }

    function op() {
        return Qt().memoizedState
    }

    function lp() {
        return Qt().memoizedState
    }

    function Sw(t) {
        for (var n = t.return; n !== null;) {
            switch (n.tag) {
                case 24:
                case 3:
                    var s = Ne();
                    t = Zn(s);
                    var o = In(n, t, s);
                    o !== null && (je(o, n, s), xa(o, n, s)), n = {
                        cache: Cu()
                    }, t.payload = n;
                    return
            }
            n = n.return
        }
    }

    function ww(t, n, s) {
        var o = Ne();
        s = {
            lane: o,
            revertLane: 0,
            action: s,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, to(t) ? cp(n, s) : (s = gu(t, n, s, o), s !== null && (je(s, t, o), fp(s, n, o)))
    }

    function up(t, n, s) {
        var o = Ne();
        Ra(t, n, s, o)
    }

    function Ra(t, n, s, o) {
        var u = {
            lane: o,
            revertLane: 0,
            action: s,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (to(t)) cp(n, u);
        else {
            var d = t.alternate;
            if (t.lanes === 0 && (d === null || d.lanes === 0) && (d = n.lastRenderedReducer, d !== null)) try {
                var v = n.lastRenderedState,
                    x = d(v, s);
                if (u.hasEagerState = !0, u.eagerState = x, Re(x, v)) return Pr(t, n, u, 0), Pt === null && Lr(), !1
            } catch {}
            if (s = gu(t, n, u, o), s !== null) return je(s, t, o), fp(s, n, o), !0
        }
        return !1
    }

    function $u(t, n, s, o) {
        if (o = {
                lane: 2,
                revertLane: Dc(),
                action: o,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, to(t)) {
            if (n) throw Error(r(479))
        } else n = gu(t, s, o, 2), n !== null && je(n, t, 2)
    }

    function to(t) {
        var n = t.alternate;
        return t === vt || n !== null && n === vt
    }

    function cp(t, n) {
        xs = Fr = !0;
        var s = t.pending;
        s === null ? n.next = n : (n.next = s.next, s.next = n), t.pending = n
    }

    function fp(t, n, s) {
        if ((s & 4194048) !== 0) {
            var o = n.lanes;
            o &= t.pendingLanes, s |= o, n.lanes = s, bh(t, s)
        }
    }
    var eo = {
            readContext: ce,
            use: Ir,
            useCallback: Gt,
            useContext: Gt,
            useEffect: Gt,
            useImperativeHandle: Gt,
            useLayoutEffect: Gt,
            useInsertionEffect: Gt,
            useMemo: Gt,
            useReducer: Gt,
            useRef: Gt,
            useState: Gt,
            useDebugValue: Gt,
            useDeferredValue: Gt,
            useTransition: Gt,
            useSyncExternalStore: Gt,
            useId: Gt,
            useHostTransitionStatus: Gt,
            useFormState: Gt,
            useActionState: Gt,
            useOptimistic: Gt,
            useMemoCache: Gt,
            useCacheRefresh: Gt
        },
        dp = {
            readContext: ce,
            use: Ir,
            useCallback: function(t, n) {
                return be().memoizedState = [t, n === void 0 ? null : n], t
            },
            useContext: ce,
            useEffect: Zm,
            useImperativeHandle: function(t, n, s) {
                s = s != null ? s.concat([t]) : null, Jr(4194308, 4, Jm.bind(null, n, t), s)
            },
            useLayoutEffect: function(t, n) {
                return Jr(4194308, 4, t, n)
            },
            useInsertionEffect: function(t, n) {
                Jr(4, 2, t, n)
            },
            useMemo: function(t, n) {
                var s = be();
                n = n === void 0 ? null : n;
                var o = t();
                if (Pi) {
                    Yn(!0);
                    try {
                        t()
                    } finally {
                        Yn(!1)
                    }
                }
                return s.memoizedState = [o, n], o
            },
            useReducer: function(t, n, s) {
                var o = be();
                if (s !== void 0) {
                    var u = s(n);
                    if (Pi) {
                        Yn(!0);
                        try {
                            s(n)
                        } finally {
                            Yn(!1)
                        }
                    }
                } else u = n;
                return o.memoizedState = o.baseState = u, t = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: t,
                    lastRenderedState: u
                }, o.queue = t, t = t.dispatch = ww.bind(null, vt, t), [o.memoizedState, t]
            },
            useRef: function(t) {
                var n = be();
                return t = {
                    current: t
                }, n.memoizedState = t
            },
            useState: function(t) {
                t = Ku(t);
                var n = t.queue,
                    s = up.bind(null, vt, n);
                return n.dispatch = s, [t.memoizedState, s]
            },
            useDebugValue: Fu,
            useDeferredValue: function(t, n) {
                var s = be();
                return Zu(s, t, n)
            },
            useTransition: function() {
                var t = Ku(!1);
                return t = sp.bind(null, vt, t.queue, !0, !1), be().memoizedState = t, [!1, t]
            },
            useSyncExternalStore: function(t, n, s) {
                var o = vt,
                    u = be();
                if (Rt) {
                    if (s === void 0) throw Error(r(407));
                    s = s()
                } else {
                    if (s = n(), Pt === null) throw Error(r(349));
                    (Tt & 124) !== 0 || _m(o, n, s)
                }
                u.memoizedState = s;
                var d = {
                    value: s,
                    getSnapshot: n
                };
                return u.queue = d, Zm(zm.bind(null, o, d, t), [t]), o.flags |= 2048, ws(9, $r(), Vm.bind(null, o, d, s, n), null), s
            },
            useId: function() {
                var t = be(),
                    n = Pt.identifierPrefix;
                if (Rt) {
                    var s = Rn,
                        o = An;
                    s = (o & ~(1 << 32 - Ae(o) - 1)).toString(32) + s, n = "«" + n + "R" + s, s = Zr++, 0 < s && (n += "H" + s.toString(32)), n += "»"
                } else s = yw++, n = "«" + n + "r" + s.toString(32) + "»";
                return t.memoizedState = n
            },
            useHostTransitionStatus: Wu,
            useFormState: Ym,
            useActionState: Ym,
            useOptimistic: function(t) {
                var n = be();
                n.memoizedState = n.baseState = t;
                var s = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return n.queue = s, n = $u.bind(null, vt, !0, s), s.dispatch = n, [t, n]
            },
            useMemoCache: Gu,
            useCacheRefresh: function() {
                return be().memoizedState = Sw.bind(null, vt)
            }
        },
        hp = {
            readContext: ce,
            use: Ir,
            useCallback: ep,
            useContext: ce,
            useEffect: Im,
            useImperativeHandle: tp,
            useInsertionEffect: Wm,
            useLayoutEffect: $m,
            useMemo: np,
            useReducer: Wr,
            useRef: Fm,
            useState: function() {
                return Wr(On)
            },
            useDebugValue: Fu,
            useDeferredValue: function(t, n) {
                var s = Qt();
                return ip(s, Nt.memoizedState, t, n)
            },
            useTransition: function() {
                var t = Wr(On)[0],
                    n = Qt().memoizedState;
                return [typeof t == "boolean" ? t : Ea(t), n]
            },
            useSyncExternalStore: jm,
            useId: op,
            useHostTransitionStatus: Wu,
            useFormState: Xm,
            useActionState: Xm,
            useOptimistic: function(t, n) {
                var s = Qt();
                return km(s, Nt, t, n)
            },
            useMemoCache: Gu,
            useCacheRefresh: lp
        },
        Tw = {
            readContext: ce,
            use: Ir,
            useCallback: ep,
            useContext: ce,
            useEffect: Im,
            useImperativeHandle: tp,
            useInsertionEffect: Wm,
            useLayoutEffect: $m,
            useMemo: np,
            useReducer: Xu,
            useRef: Fm,
            useState: function() {
                return Xu(On)
            },
            useDebugValue: Fu,
            useDeferredValue: function(t, n) {
                var s = Qt();
                return Nt === null ? Zu(s, t, n) : ip(s, Nt.memoizedState, t, n)
            },
            useTransition: function() {
                var t = Xu(On)[0],
                    n = Qt().memoizedState;
                return [typeof t == "boolean" ? t : Ea(t), n]
            },
            useSyncExternalStore: jm,
            useId: op,
            useHostTransitionStatus: Wu,
            useFormState: Qm,
            useActionState: Qm,
            useOptimistic: function(t, n) {
                var s = Qt();
                return Nt !== null ? km(s, Nt, t, n) : (s.baseState = t, [t, s.queue.dispatch])
            },
            useMemoCache: Gu,
            useCacheRefresh: lp
        },
        Ts = null,
        Ca = 0;

    function no(t) {
        var n = Ca;
        return Ca += 1, Ts === null && (Ts = []), Em(Ts, t, n)
    }

    function Ma(t, n) {
        n = n.props.ref, t.ref = n !== void 0 ? n : null
    }

    function io(t, n) {
        throw n.$$typeof === g ? Error(r(525)) : (t = Object.prototype.toString.call(n), Error(r(31, t === "[object Object]" ? "object with keys {" + Object.keys(n).join(", ") + "}" : t)))
    }

    function mp(t) {
        var n = t._init;
        return n(t._payload)
    }

    function pp(t) {
        function n(_, O) {
            if (t) {
                var z = _.deletions;
                z === null ? (_.deletions = [O], _.flags |= 16) : z.push(O)
            }
        }

        function s(_, O) {
            if (!t) return null;
            for (; O !== null;) n(_, O), O = O.sibling;
            return null
        }

        function o(_) {
            for (var O = new Map; _ !== null;) _.key !== null ? O.set(_.key, _) : O.set(_.index, _), _ = _.sibling;
            return O
        }

        function u(_, O) {
            return _ = En(_, O), _.index = 0, _.sibling = null, _
        }

        function d(_, O, z) {
            return _.index = z, t ? (z = _.alternate, z !== null ? (z = z.index, z < O ? (_.flags |= 67108866, O) : z) : (_.flags |= 67108866, O)) : (_.flags |= 1048576, O)
        }

        function v(_) {
            return t && _.alternate === null && (_.flags |= 67108866), _
        }

        function x(_, O, z, Y) {
            return O === null || O.tag !== 6 ? (O = bu(z, _.mode, Y), O.return = _, O) : (O = u(O, z), O.return = _, O)
        }

        function M(_, O, z, Y) {
            var rt = z.type;
            return rt === w ? q(_, O, z.props.children, Y, z.key) : O !== null && (O.elementType === rt || typeof rt == "object" && rt !== null && rt.$$typeof === B && mp(rt) === O.type) ? (O = u(O, z.props), Ma(O, z), O.return = _, O) : (O = Br(z.type, z.key, z.props, null, _.mode, Y), Ma(O, z), O.return = _, O)
        }

        function P(_, O, z, Y) {
            return O === null || O.tag !== 4 || O.stateNode.containerInfo !== z.containerInfo || O.stateNode.implementation !== z.implementation ? (O = xu(z, _.mode, Y), O.return = _, O) : (O = u(O, z.children || []), O.return = _, O)
        }

        function q(_, O, z, Y, rt) {
            return O === null || O.tag !== 7 ? (O = Oi(z, _.mode, Y, rt), O.return = _, O) : (O = u(O, z), O.return = _, O)
        }

        function Q(_, O, z) {
            if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint") return O = bu("" + O, _.mode, z), O.return = _, O;
            if (typeof O == "object" && O !== null) {
                switch (O.$$typeof) {
                    case b:
                        return z = Br(O.type, O.key, O.props, null, _.mode, z), Ma(z, O), z.return = _, z;
                    case S:
                        return O = xu(O, _.mode, z), O.return = _, O;
                    case B:
                        var Y = O._init;
                        return O = Y(O._payload), Q(_, O, z)
                }
                if (ct(O) || st(O)) return O = Oi(O, _.mode, z, null), O.return = _, O;
                if (typeof O.then == "function") return Q(_, no(O), z);
                if (O.$$typeof === j) return Q(_, Gr(_, O), z);
                io(_, O)
            }
            return null
        }

        function k(_, O, z, Y) {
            var rt = O !== null ? O.key : null;
            if (typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint") return rt !== null ? null : x(_, O, "" + z, Y);
            if (typeof z == "object" && z !== null) {
                switch (z.$$typeof) {
                    case b:
                        return z.key === rt ? M(_, O, z, Y) : null;
                    case S:
                        return z.key === rt ? P(_, O, z, Y) : null;
                    case B:
                        return rt = z._init, z = rt(z._payload), k(_, O, z, Y)
                }
                if (ct(z) || st(z)) return rt !== null ? null : q(_, O, z, Y, null);
                if (typeof z.then == "function") return k(_, O, no(z), Y);
                if (z.$$typeof === j) return k(_, O, Gr(_, z), Y);
                io(_, z)
            }
            return null
        }

        function U(_, O, z, Y, rt) {
            if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint") return _ = _.get(z) || null, x(O, _, "" + Y, rt);
            if (typeof Y == "object" && Y !== null) {
                switch (Y.$$typeof) {
                    case b:
                        return _ = _.get(Y.key === null ? z : Y.key) || null, M(O, _, Y, rt);
                    case S:
                        return _ = _.get(Y.key === null ? z : Y.key) || null, P(O, _, Y, rt);
                    case B:
                        var xt = Y._init;
                        return Y = xt(Y._payload), U(_, O, z, Y, rt)
                }
                if (ct(Y) || st(Y)) return _ = _.get(z) || null, q(O, _, Y, rt, null);
                if (typeof Y.then == "function") return U(_, O, z, no(Y), rt);
                if (Y.$$typeof === j) return U(_, O, z, Gr(O, Y), rt);
                io(O, Y)
            }
            return null
        }

        function pt(_, O, z, Y) {
            for (var rt = null, xt = null, ft = O, mt = O = 0, ie = null; ft !== null && mt < z.length; mt++) {
                ft.index > mt ? (ie = ft, ft = null) : ie = ft.sibling;
                var At = k(_, ft, z[mt], Y);
                if (At === null) {
                    ft === null && (ft = ie);
                    break
                }
                t && ft && At.alternate === null && n(_, ft), O = d(At, O, mt), xt === null ? rt = At : xt.sibling = At, xt = At, ft = ie
            }
            if (mt === z.length) return s(_, ft), Rt && Ni(_, mt), rt;
            if (ft === null) {
                for (; mt < z.length; mt++) ft = Q(_, z[mt], Y), ft !== null && (O = d(ft, O, mt), xt === null ? rt = ft : xt.sibling = ft, xt = ft);
                return Rt && Ni(_, mt), rt
            }
            for (ft = o(ft); mt < z.length; mt++) ie = U(ft, _, mt, z[mt], Y), ie !== null && (t && ie.alternate !== null && ft.delete(ie.key === null ? mt : ie.key), O = d(ie, O, mt), xt === null ? rt = ie : xt.sibling = ie, xt = ie);
            return t && ft.forEach(function(hi) {
                return n(_, hi)
            }), Rt && Ni(_, mt), rt
        }

        function dt(_, O, z, Y) {
            if (z == null) throw Error(r(151));
            for (var rt = null, xt = null, ft = O, mt = O = 0, ie = null, At = z.next(); ft !== null && !At.done; mt++, At = z.next()) {
                ft.index > mt ? (ie = ft, ft = null) : ie = ft.sibling;
                var hi = k(_, ft, At.value, Y);
                if (hi === null) {
                    ft === null && (ft = ie);
                    break
                }
                t && ft && hi.alternate === null && n(_, ft), O = d(hi, O, mt), xt === null ? rt = hi : xt.sibling = hi, xt = hi, ft = ie
            }
            if (At.done) return s(_, ft), Rt && Ni(_, mt), rt;
            if (ft === null) {
                for (; !At.done; mt++, At = z.next()) At = Q(_, At.value, Y), At !== null && (O = d(At, O, mt), xt === null ? rt = At : xt.sibling = At, xt = At);
                return Rt && Ni(_, mt), rt
            }
            for (ft = o(ft); !At.done; mt++, At = z.next()) At = U(ft, _, mt, At.value, Y), At !== null && (t && At.alternate !== null && ft.delete(At.key === null ? mt : At.key), O = d(At, O, mt), xt === null ? rt = At : xt.sibling = At, xt = At);
            return t && ft.forEach(function(ET) {
                return n(_, ET)
            }), Rt && Ni(_, mt), rt
        }

        function _t(_, O, z, Y) {
            if (typeof z == "object" && z !== null && z.type === w && z.key === null && (z = z.props.children), typeof z == "object" && z !== null) {
                switch (z.$$typeof) {
                    case b:
                        t: {
                            for (var rt = z.key; O !== null;) {
                                if (O.key === rt) {
                                    if (rt = z.type, rt === w) {
                                        if (O.tag === 7) {
                                            s(_, O.sibling), Y = u(O, z.props.children), Y.return = _, _ = Y;
                                            break t
                                        }
                                    } else if (O.elementType === rt || typeof rt == "object" && rt !== null && rt.$$typeof === B && mp(rt) === O.type) {
                                        s(_, O.sibling), Y = u(O, z.props), Ma(Y, z), Y.return = _, _ = Y;
                                        break t
                                    }
                                    s(_, O);
                                    break
                                } else n(_, O);
                                O = O.sibling
                            }
                            z.type === w ? (Y = Oi(z.props.children, _.mode, Y, z.key), Y.return = _, _ = Y) : (Y = Br(z.type, z.key, z.props, null, _.mode, Y), Ma(Y, z), Y.return = _, _ = Y)
                        }
                        return v(_);
                    case S:
                        t: {
                            for (rt = z.key; O !== null;) {
                                if (O.key === rt)
                                    if (O.tag === 4 && O.stateNode.containerInfo === z.containerInfo && O.stateNode.implementation === z.implementation) {
                                        s(_, O.sibling), Y = u(O, z.children || []), Y.return = _, _ = Y;
                                        break t
                                    } else {
                                        s(_, O);
                                        break
                                    }
                                else n(_, O);
                                O = O.sibling
                            }
                            Y = xu(z, _.mode, Y),
                            Y.return = _,
                            _ = Y
                        }
                        return v(_);
                    case B:
                        return rt = z._init, z = rt(z._payload), _t(_, O, z, Y)
                }
                if (ct(z)) return pt(_, O, z, Y);
                if (st(z)) {
                    if (rt = st(z), typeof rt != "function") throw Error(r(150));
                    return z = rt.call(z), dt(_, O, z, Y)
                }
                if (typeof z.then == "function") return _t(_, O, no(z), Y);
                if (z.$$typeof === j) return _t(_, O, Gr(_, z), Y);
                io(_, z)
            }
            return typeof z == "string" && z !== "" || typeof z == "number" || typeof z == "bigint" ? (z = "" + z, O !== null && O.tag === 6 ? (s(_, O.sibling), Y = u(O, z), Y.return = _, _ = Y) : (s(_, O), Y = bu(z, _.mode, Y), Y.return = _, _ = Y), v(_)) : s(_, O)
        }
        return function(_, O, z, Y) {
            try {
                Ca = 0;
                var rt = _t(_, O, z, Y);
                return Ts = null, rt
            } catch (ft) {
                if (ft === va || ft === Xr) throw ft;
                var xt = Ce(29, ft, null, _.mode);
                return xt.lanes = Y, xt.return = _, xt
            }
        }
    }
    var Es = pp(!0),
        yp = pp(!1),
        Ge = G(null),
        un = null;

    function $n(t) {
        var n = t.alternate;
        $(It, It.current & 1), $(Ge, t), un === null && (n === null || bs.current !== null || n.memoizedState !== null) && (un = t)
    }

    function gp(t) {
        if (t.tag === 22) {
            if ($(It, It.current), $(Ge, t), un === null) {
                var n = t.alternate;
                n !== null && n.memoizedState !== null && (un = t)
            }
        } else Jn()
    }

    function Jn() {
        $(It, It.current), $(Ge, Ge.current)
    }

    function Dn(t) {
        J(Ge), un === t && (un = null), J(It)
    }
    var It = G(0);

    function so(t) {
        for (var n = t; n !== null;) {
            if (n.tag === 13) {
                var s = n.memoizedState;
                if (s !== null && (s = s.dehydrated, s === null || s.data === "$?" || qc(s))) return n
            } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
                if ((n.flags & 128) !== 0) return n
            } else if (n.child !== null) {
                n.child.return = n, n = n.child;
                continue
            }
            if (n === t) break;
            for (; n.sibling === null;) {
                if (n.return === null || n.return === t) return null;
                n = n.return
            }
            n.sibling.return = n.return, n = n.sibling
        }
        return null
    }

    function Ju(t, n, s, o) {
        n = t.memoizedState, s = s(o, n), s = s == null ? n : y({}, n, s), t.memoizedState = s, t.lanes === 0 && (t.updateQueue.baseState = s)
    }
    var tc = {
        enqueueSetState: function(t, n, s) {
            t = t._reactInternals;
            var o = Ne(),
                u = Zn(o);
            u.payload = n, s != null && (u.callback = s), n = In(t, u, o), n !== null && (je(n, t, o), xa(n, t, o))
        },
        enqueueReplaceState: function(t, n, s) {
            t = t._reactInternals;
            var o = Ne(),
                u = Zn(o);
            u.tag = 1, u.payload = n, s != null && (u.callback = s), n = In(t, u, o), n !== null && (je(n, t, o), xa(n, t, o))
        },
        enqueueForceUpdate: function(t, n) {
            t = t._reactInternals;
            var s = Ne(),
                o = Zn(s);
            o.tag = 2, n != null && (o.callback = n), n = In(t, o, s), n !== null && (je(n, t, s), xa(n, t, s))
        }
    };

    function vp(t, n, s, o, u, d, v) {
        return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(o, d, v) : n.prototype && n.prototype.isPureReactComponent ? !ca(s, o) || !ca(u, d) : !0
    }

    function bp(t, n, s, o) {
        t = n.state, typeof n.componentWillReceiveProps == "function" && n.componentWillReceiveProps(s, o), typeof n.UNSAFE_componentWillReceiveProps == "function" && n.UNSAFE_componentWillReceiveProps(s, o), n.state !== t && tc.enqueueReplaceState(n, n.state, null)
    }

    function ki(t, n) {
        var s = n;
        if ("ref" in n) {
            s = {};
            for (var o in n) o !== "ref" && (s[o] = n[o])
        }
        if (t = t.defaultProps) {
            s === n && (s = y({}, s));
            for (var u in t) s[u] === void 0 && (s[u] = t[u])
        }
        return s
    }
    var ao = typeof reportError == "function" ? reportError : function(t) {
        if (typeof window == "object" && typeof window.ErrorEvent == "function") {
            var n = new window.ErrorEvent("error", {
                bubbles: !0,
                cancelable: !0,
                message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                error: t
            });
            if (!window.dispatchEvent(n)) return
        } else if (typeof process == "object" && typeof process.emit == "function") {
            process.emit("uncaughtException", t);
            return
        }
        console.error(t)
    };

    function xp(t) {
        ao(t)
    }

    function Sp(t) {
        console.error(t)
    }

    function wp(t) {
        ao(t)
    }

    function ro(t, n) {
        try {
            var s = t.onUncaughtError;
            s(n.value, {
                componentStack: n.stack
            })
        } catch (o) {
            setTimeout(function() {
                throw o
            })
        }
    }

    function Tp(t, n, s) {
        try {
            var o = t.onCaughtError;
            o(s.value, {
                componentStack: s.stack,
                errorBoundary: n.tag === 1 ? n.stateNode : null
            })
        } catch (u) {
            setTimeout(function() {
                throw u
            })
        }
    }

    function ec(t, n, s) {
        return s = Zn(s), s.tag = 3, s.payload = {
            element: null
        }, s.callback = function() {
            ro(t, n)
        }, s
    }

    function Ep(t) {
        return t = Zn(t), t.tag = 3, t
    }

    function Ap(t, n, s, o) {
        var u = s.type.getDerivedStateFromError;
        if (typeof u == "function") {
            var d = o.value;
            t.payload = function() {
                return u(d)
            }, t.callback = function() {
                Tp(n, s, o)
            }
        }
        var v = s.stateNode;
        v !== null && typeof v.componentDidCatch == "function" && (t.callback = function() {
            Tp(n, s, o), typeof u != "function" && (ai === null ? ai = new Set([this]) : ai.add(this));
            var x = o.stack;
            this.componentDidCatch(o.value, {
                componentStack: x !== null ? x : ""
            })
        })
    }

    function Ew(t, n, s, o, u) {
        if (s.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
            if (n = s.alternate, n !== null && pa(n, s, u, !0), s = Ge.current, s !== null) {
                switch (s.tag) {
                    case 13:
                        return un === null ? Ac() : s.alternate === null && Ht === 0 && (Ht = 3), s.flags &= -257, s.flags |= 65536, s.lanes = u, o === Du ? s.flags |= 16384 : (n = s.updateQueue, n === null ? s.updateQueue = new Set([o]) : n.add(o), Cc(t, o, u)), !1;
                    case 22:
                        return s.flags |= 65536, o === Du ? s.flags |= 16384 : (n = s.updateQueue, n === null ? (n = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([o])
                        }, s.updateQueue = n) : (s = n.retryQueue, s === null ? n.retryQueue = new Set([o]) : s.add(o)), Cc(t, o, u)), !1
                }
                throw Error(r(435, s.tag))
            }
            return Cc(t, o, u), Ac(), !1
        }
        if (Rt) return n = Ge.current, n !== null ? ((n.flags & 65536) === 0 && (n.flags |= 256), n.flags |= 65536, n.lanes = u, o !== Tu && (t = Error(r(422), {
            cause: o
        }), ma(Be(t, s)))) : (o !== Tu && (n = Error(r(423), {
            cause: o
        }), ma(Be(n, s))), t = t.current.alternate, t.flags |= 65536, u &= -u, t.lanes |= u, o = Be(o, s), u = ec(t.stateNode, o, u), _u(t, u), Ht !== 4 && (Ht = 2)), !1;
        var d = Error(r(520), {
            cause: o
        });
        if (d = Be(d, s), za === null ? za = [d] : za.push(d), Ht !== 4 && (Ht = 2), n === null) return !0;
        o = Be(o, s), s = n;
        do {
            switch (s.tag) {
                case 3:
                    return s.flags |= 65536, t = u & -u, s.lanes |= t, t = ec(s.stateNode, o, t), _u(s, t), !1;
                case 1:
                    if (n = s.type, d = s.stateNode, (s.flags & 128) === 0 && (typeof n.getDerivedStateFromError == "function" || d !== null && typeof d.componentDidCatch == "function" && (ai === null || !ai.has(d)))) return s.flags |= 65536, u &= -u, s.lanes |= u, u = Ep(u), Ap(u, t, s, o), _u(s, u), !1
            }
            s = s.return
        } while (s !== null);
        return !1
    }
    var Rp = Error(r(461)),
        ee = !1;

    function se(t, n, s, o) {
        n.child = t === null ? yp(n, null, s, o) : Es(n, t.child, s, o)
    }

    function Cp(t, n, s, o, u) {
        s = s.render;
        var d = n.ref;
        if ("ref" in o) {
            var v = {};
            for (var x in o) x !== "ref" && (v[x] = o[x])
        } else v = o;
        return zi(n), o = ku(t, n, s, v, d, u), x = Bu(), t !== null && !ee ? (Uu(t, n, u), Nn(t, n, u)) : (Rt && x && Su(n), n.flags |= 1, se(t, n, o, u), n.child)
    }

    function Mp(t, n, s, o, u) {
        if (t === null) {
            var d = s.type;
            return typeof d == "function" && !vu(d) && d.defaultProps === void 0 && s.compare === null ? (n.tag = 15, n.type = d, Op(t, n, d, o, u)) : (t = Br(s.type, null, o, n, n.mode, u), t.ref = n.ref, t.return = n, n.child = t)
        }
        if (d = t.child, !uc(t, u)) {
            var v = d.memoizedProps;
            if (s = s.compare, s = s !== null ? s : ca, s(v, o) && t.ref === n.ref) return Nn(t, n, u)
        }
        return n.flags |= 1, t = En(d, o), t.ref = n.ref, t.return = n, n.child = t
    }

    function Op(t, n, s, o, u) {
        if (t !== null) {
            var d = t.memoizedProps;
            if (ca(d, o) && t.ref === n.ref)
                if (ee = !1, n.pendingProps = o = d, uc(t, u))(t.flags & 131072) !== 0 && (ee = !0);
                else return n.lanes = t.lanes, Nn(t, n, u)
        }
        return nc(t, n, s, o, u)
    }

    function Dp(t, n, s) {
        var o = n.pendingProps,
            u = o.children,
            d = t !== null ? t.memoizedState : null;
        if (o.mode === "hidden") {
            if ((n.flags & 128) !== 0) {
                if (o = d !== null ? d.baseLanes | s : s, t !== null) {
                    for (u = n.child = t.child, d = 0; u !== null;) d = d | u.lanes | u.childLanes, u = u.sibling;
                    n.childLanes = d & ~o
                } else n.childLanes = 0, n.child = null;
                return Np(t, n, o, s)
            }
            if ((s & 536870912) !== 0) n.memoizedState = {
                baseLanes: 0,
                cachePool: null
            }, t !== null && Yr(n, d !== null ? d.cachePool : null), d !== null ? Om(n, d) : zu(), gp(n);
            else return n.lanes = n.childLanes = 536870912, Np(t, n, d !== null ? d.baseLanes | s : s, s)
        } else d !== null ? (Yr(n, d.cachePool), Om(n, d), Jn(), n.memoizedState = null) : (t !== null && Yr(n, null), zu(), Jn());
        return se(t, n, u, s), n.child
    }

    function Np(t, n, s, o) {
        var u = Ou();
        return u = u === null ? null : {
            parent: Zt._currentValue,
            pool: u
        }, n.memoizedState = {
            baseLanes: s,
            cachePool: u
        }, t !== null && Yr(n, null), zu(), gp(n), t !== null && pa(t, n, o, !0), null
    }

    function oo(t, n) {
        var s = n.ref;
        if (s === null) t !== null && t.ref !== null && (n.flags |= 4194816);
        else {
            if (typeof s != "function" && typeof s != "object") throw Error(r(284));
            (t === null || t.ref !== s) && (n.flags |= 4194816)
        }
    }

    function nc(t, n, s, o, u) {
        return zi(n), s = ku(t, n, s, o, void 0, u), o = Bu(), t !== null && !ee ? (Uu(t, n, u), Nn(t, n, u)) : (Rt && o && Su(n), n.flags |= 1, se(t, n, s, u), n.child)
    }

    function jp(t, n, s, o, u, d) {
        return zi(n), n.updateQueue = null, s = Nm(n, o, s, u), Dm(t), o = Bu(), t !== null && !ee ? (Uu(t, n, d), Nn(t, n, d)) : (Rt && o && Su(n), n.flags |= 1, se(t, n, s, d), n.child)
    }

    function _p(t, n, s, o, u) {
        if (zi(n), n.stateNode === null) {
            var d = ms,
                v = s.contextType;
            typeof v == "object" && v !== null && (d = ce(v)), d = new s(o, d), n.memoizedState = d.state !== null && d.state !== void 0 ? d.state : null, d.updater = tc, n.stateNode = d, d._reactInternals = n, d = n.stateNode, d.props = o, d.state = n.memoizedState, d.refs = {}, Nu(n), v = s.contextType, d.context = typeof v == "object" && v !== null ? ce(v) : ms, d.state = n.memoizedState, v = s.getDerivedStateFromProps, typeof v == "function" && (Ju(n, s, v, o), d.state = n.memoizedState), typeof s.getDerivedStateFromProps == "function" || typeof d.getSnapshotBeforeUpdate == "function" || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (v = d.state, typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount(), v !== d.state && tc.enqueueReplaceState(d, d.state, null), wa(n, o, d, u), Sa(), d.state = n.memoizedState), typeof d.componentDidMount == "function" && (n.flags |= 4194308), o = !0
        } else if (t === null) {
            d = n.stateNode;
            var x = n.memoizedProps,
                M = ki(s, x);
            d.props = M;
            var P = d.context,
                q = s.contextType;
            v = ms, typeof q == "object" && q !== null && (v = ce(q));
            var Q = s.getDerivedStateFromProps;
            q = typeof Q == "function" || typeof d.getSnapshotBeforeUpdate == "function", x = n.pendingProps !== x, q || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (x || P !== v) && bp(n, d, o, v), Fn = !1;
            var k = n.memoizedState;
            d.state = k, wa(n, o, d, u), Sa(), P = n.memoizedState, x || k !== P || Fn ? (typeof Q == "function" && (Ju(n, s, Q, o), P = n.memoizedState), (M = Fn || vp(n, s, M, o, k, P, v)) ? (q || typeof d.UNSAFE_componentWillMount != "function" && typeof d.componentWillMount != "function" || (typeof d.componentWillMount == "function" && d.componentWillMount(), typeof d.UNSAFE_componentWillMount == "function" && d.UNSAFE_componentWillMount()), typeof d.componentDidMount == "function" && (n.flags |= 4194308)) : (typeof d.componentDidMount == "function" && (n.flags |= 4194308), n.memoizedProps = o, n.memoizedState = P), d.props = o, d.state = P, d.context = v, o = M) : (typeof d.componentDidMount == "function" && (n.flags |= 4194308), o = !1)
        } else {
            d = n.stateNode, ju(t, n), v = n.memoizedProps, q = ki(s, v), d.props = q, Q = n.pendingProps, k = d.context, P = s.contextType, M = ms, typeof P == "object" && P !== null && (M = ce(P)), x = s.getDerivedStateFromProps, (P = typeof x == "function" || typeof d.getSnapshotBeforeUpdate == "function") || typeof d.UNSAFE_componentWillReceiveProps != "function" && typeof d.componentWillReceiveProps != "function" || (v !== Q || k !== M) && bp(n, d, o, M), Fn = !1, k = n.memoizedState, d.state = k, wa(n, o, d, u), Sa();
            var U = n.memoizedState;
            v !== Q || k !== U || Fn || t !== null && t.dependencies !== null && qr(t.dependencies) ? (typeof x == "function" && (Ju(n, s, x, o), U = n.memoizedState), (q = Fn || vp(n, s, q, o, k, U, M) || t !== null && t.dependencies !== null && qr(t.dependencies)) ? (P || typeof d.UNSAFE_componentWillUpdate != "function" && typeof d.componentWillUpdate != "function" || (typeof d.componentWillUpdate == "function" && d.componentWillUpdate(o, U, M), typeof d.UNSAFE_componentWillUpdate == "function" && d.UNSAFE_componentWillUpdate(o, U, M)), typeof d.componentDidUpdate == "function" && (n.flags |= 4), typeof d.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024)) : (typeof d.componentDidUpdate != "function" || v === t.memoizedProps && k === t.memoizedState || (n.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || v === t.memoizedProps && k === t.memoizedState || (n.flags |= 1024), n.memoizedProps = o, n.memoizedState = U), d.props = o, d.state = U, d.context = M, o = q) : (typeof d.componentDidUpdate != "function" || v === t.memoizedProps && k === t.memoizedState || (n.flags |= 4), typeof d.getSnapshotBeforeUpdate != "function" || v === t.memoizedProps && k === t.memoizedState || (n.flags |= 1024), o = !1)
        }
        return d = o, oo(t, n), o = (n.flags & 128) !== 0, d || o ? (d = n.stateNode, s = o && typeof s.getDerivedStateFromError != "function" ? null : d.render(), n.flags |= 1, t !== null && o ? (n.child = Es(n, t.child, null, u), n.child = Es(n, null, s, u)) : se(t, n, s, u), n.memoizedState = d.state, t = n.child) : t = Nn(t, n, u), t
    }

    function Vp(t, n, s, o) {
        return ha(), n.flags |= 256, se(t, n, s, o), n.child
    }
    var ic = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };

    function sc(t) {
        return {
            baseLanes: t,
            cachePool: Sm()
        }
    }

    function ac(t, n, s) {
        return t = t !== null ? t.childLanes & ~s : 0, n && (t |= Ye), t
    }

    function zp(t, n, s) {
        var o = n.pendingProps,
            u = !1,
            d = (n.flags & 128) !== 0,
            v;
        if ((v = d) || (v = t !== null && t.memoizedState === null ? !1 : (It.current & 2) !== 0), v && (u = !0, n.flags &= -129), v = (n.flags & 32) !== 0, n.flags &= -33, t === null) {
            if (Rt) {
                if (u ? $n(n) : Jn(), Rt) {
                    var x = Ut,
                        M;
                    if (M = x) {
                        t: {
                            for (M = x, x = ln; M.nodeType !== 8;) {
                                if (!x) {
                                    x = null;
                                    break t
                                }
                                if (M = We(M.nextSibling), M === null) {
                                    x = null;
                                    break t
                                }
                            }
                            x = M
                        }
                        x !== null ? (n.memoizedState = {
                            dehydrated: x,
                            treeContext: Di !== null ? {
                                id: An,
                                overflow: Rn
                            } : null,
                            retryLane: 536870912,
                            hydrationErrors: null
                        }, M = Ce(18, null, null, 0), M.stateNode = x, M.return = n, n.child = M, de = n, Ut = null, M = !0) : M = !1
                    }
                    M || _i(n)
                }
                if (x = n.memoizedState, x !== null && (x = x.dehydrated, x !== null)) return qc(x) ? n.lanes = 32 : n.lanes = 536870912, null;
                Dn(n)
            }
            return x = o.children, o = o.fallback, u ? (Jn(), u = n.mode, x = lo({
                mode: "hidden",
                children: x
            }, u), o = Oi(o, u, s, null), x.return = n, o.return = n, x.sibling = o, n.child = x, u = n.child, u.memoizedState = sc(s), u.childLanes = ac(t, v, s), n.memoizedState = ic, o) : ($n(n), rc(n, x))
        }
        if (M = t.memoizedState, M !== null && (x = M.dehydrated, x !== null)) {
            if (d) n.flags & 256 ? ($n(n), n.flags &= -257, n = oc(t, n, s)) : n.memoizedState !== null ? (Jn(), n.child = t.child, n.flags |= 128, n = null) : (Jn(), u = o.fallback, x = n.mode, o = lo({
                mode: "visible",
                children: o.children
            }, x), u = Oi(u, x, s, null), u.flags |= 2, o.return = n, u.return = n, o.sibling = u, n.child = o, Es(n, t.child, null, s), o = n.child, o.memoizedState = sc(s), o.childLanes = ac(t, v, s), n.memoizedState = ic, n = u);
            else if ($n(n), qc(x)) {
                if (v = x.nextSibling && x.nextSibling.dataset, v) var P = v.dgst;
                v = P, o = Error(r(419)), o.stack = "", o.digest = v, ma({
                    value: o,
                    source: null,
                    stack: null
                }), n = oc(t, n, s)
            } else if (ee || pa(t, n, s, !1), v = (s & t.childLanes) !== 0, ee || v) {
                if (v = Pt, v !== null && (o = s & -s, o = (o & 42) !== 0 ? 1 : Gl(o), o = (o & (v.suspendedLanes | s)) !== 0 ? 0 : o, o !== 0 && o !== M.retryLane)) throw M.retryLane = o, hs(t, o), je(v, t, o), Rp;
                x.data === "$?" || Ac(), n = oc(t, n, s)
            } else x.data === "$?" ? (n.flags |= 192, n.child = t.child, n = null) : (t = M.treeContext, Ut = We(x.nextSibling), de = n, Rt = !0, ji = null, ln = !1, t !== null && (He[qe++] = An, He[qe++] = Rn, He[qe++] = Di, An = t.id, Rn = t.overflow, Di = n), n = rc(n, o.children), n.flags |= 4096);
            return n
        }
        return u ? (Jn(), u = o.fallback, x = n.mode, M = t.child, P = M.sibling, o = En(M, {
            mode: "hidden",
            children: o.children
        }), o.subtreeFlags = M.subtreeFlags & 65011712, P !== null ? u = En(P, u) : (u = Oi(u, x, s, null), u.flags |= 2), u.return = n, o.return = n, o.sibling = u, n.child = o, o = u, u = n.child, x = t.child.memoizedState, x === null ? x = sc(s) : (M = x.cachePool, M !== null ? (P = Zt._currentValue, M = M.parent !== P ? {
            parent: P,
            pool: P
        } : M) : M = Sm(), x = {
            baseLanes: x.baseLanes | s,
            cachePool: M
        }), u.memoizedState = x, u.childLanes = ac(t, v, s), n.memoizedState = ic, o) : ($n(n), s = t.child, t = s.sibling, s = En(s, {
            mode: "visible",
            children: o.children
        }), s.return = n, s.sibling = null, t !== null && (v = n.deletions, v === null ? (n.deletions = [t], n.flags |= 16) : v.push(t)), n.child = s, n.memoizedState = null, s)
    }

    function rc(t, n) {
        return n = lo({
            mode: "visible",
            children: n
        }, t.mode), n.return = t, t.child = n
    }

    function lo(t, n) {
        return t = Ce(22, t, null, n), t.lanes = 0, t.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }, t
    }

    function oc(t, n, s) {
        return Es(n, t.child, null, s), t = rc(n, n.pendingProps.children), t.flags |= 2, n.memoizedState = null, t
    }

    function Lp(t, n, s) {
        t.lanes |= n;
        var o = t.alternate;
        o !== null && (o.lanes |= n), Au(t.return, n, s)
    }

    function lc(t, n, s, o, u) {
        var d = t.memoizedState;
        d === null ? t.memoizedState = {
            isBackwards: n,
            rendering: null,
            renderingStartTime: 0,
            last: o,
            tail: s,
            tailMode: u
        } : (d.isBackwards = n, d.rendering = null, d.renderingStartTime = 0, d.last = o, d.tail = s, d.tailMode = u)
    }

    function Pp(t, n, s) {
        var o = n.pendingProps,
            u = o.revealOrder,
            d = o.tail;
        if (se(t, n, o.children, s), o = It.current, (o & 2) !== 0) o = o & 1 | 2, n.flags |= 128;
        else {
            if (t !== null && (t.flags & 128) !== 0) t: for (t = n.child; t !== null;) {
                if (t.tag === 13) t.memoizedState !== null && Lp(t, s, n);
                else if (t.tag === 19) Lp(t, s, n);
                else if (t.child !== null) {
                    t.child.return = t, t = t.child;
                    continue
                }
                if (t === n) break t;
                for (; t.sibling === null;) {
                    if (t.return === null || t.return === n) break t;
                    t = t.return
                }
                t.sibling.return = t.return, t = t.sibling
            }
            o &= 1
        }
        switch ($(It, o), u) {
            case "forwards":
                for (s = n.child, u = null; s !== null;) t = s.alternate, t !== null && so(t) === null && (u = s), s = s.sibling;
                s = u, s === null ? (u = n.child, n.child = null) : (u = s.sibling, s.sibling = null), lc(n, !1, u, s, d);
                break;
            case "backwards":
                for (s = null, u = n.child, n.child = null; u !== null;) {
                    if (t = u.alternate, t !== null && so(t) === null) {
                        n.child = u;
                        break
                    }
                    t = u.sibling, u.sibling = s, s = u, u = t
                }
                lc(n, !0, s, null, d);
                break;
            case "together":
                lc(n, !1, null, null, void 0);
                break;
            default:
                n.memoizedState = null
        }
        return n.child
    }

    function Nn(t, n, s) {
        if (t !== null && (n.dependencies = t.dependencies), si |= n.lanes, (s & n.childLanes) === 0)
            if (t !== null) {
                if (pa(t, n, s, !1), (s & n.childLanes) === 0) return null
            } else return null;
        if (t !== null && n.child !== t.child) throw Error(r(153));
        if (n.child !== null) {
            for (t = n.child, s = En(t, t.pendingProps), n.child = s, s.return = n; t.sibling !== null;) t = t.sibling, s = s.sibling = En(t, t.pendingProps), s.return = n;
            s.sibling = null
        }
        return n.child
    }

    function uc(t, n) {
        return (t.lanes & n) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && qr(t)))
    }

    function Aw(t, n, s) {
        switch (n.tag) {
            case 3:
                Et(n, n.stateNode.containerInfo), Qn(n, Zt, t.memoizedState.cache), ha();
                break;
            case 27:
            case 5:
                Gn(n);
                break;
            case 4:
                Et(n, n.stateNode.containerInfo);
                break;
            case 10:
                Qn(n, n.type, n.memoizedProps.value);
                break;
            case 13:
                var o = n.memoizedState;
                if (o !== null) return o.dehydrated !== null ? ($n(n), n.flags |= 128, null) : (s & n.child.childLanes) !== 0 ? zp(t, n, s) : ($n(n), t = Nn(t, n, s), t !== null ? t.sibling : null);
                $n(n);
                break;
            case 19:
                var u = (t.flags & 128) !== 0;
                if (o = (s & n.childLanes) !== 0, o || (pa(t, n, s, !1), o = (s & n.childLanes) !== 0), u) {
                    if (o) return Pp(t, n, s);
                    n.flags |= 128
                }
                if (u = n.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), $(It, It.current), o) break;
                return null;
            case 22:
            case 23:
                return n.lanes = 0, Dp(t, n, s);
            case 24:
                Qn(n, Zt, t.memoizedState.cache)
        }
        return Nn(t, n, s)
    }

    function kp(t, n, s) {
        if (t !== null)
            if (t.memoizedProps !== n.pendingProps) ee = !0;
            else {
                if (!uc(t, s) && (n.flags & 128) === 0) return ee = !1, Aw(t, n, s);
                ee = (t.flags & 131072) !== 0
            }
        else ee = !1, Rt && (n.flags & 1048576) !== 0 && mm(n, Hr, n.index);
        switch (n.lanes = 0, n.tag) {
            case 16:
                t: {
                    t = n.pendingProps;
                    var o = n.elementType,
                        u = o._init;
                    if (o = u(o._payload), n.type = o, typeof o == "function") vu(o) ? (t = ki(o, t), n.tag = 1, n = _p(null, n, o, t, s)) : (n.tag = 0, n = nc(null, n, o, t, s));
                    else {
                        if (o != null) {
                            if (u = o.$$typeof, u === L) {
                                n.tag = 11, n = Cp(null, n, o, t, s);
                                break t
                            } else if (u === I) {
                                n.tag = 14, n = Mp(null, n, o, t, s);
                                break t
                            }
                        }
                        throw n = tt(o) || o, Error(r(306, n, ""))
                    }
                }
                return n;
            case 0:
                return nc(t, n, n.type, n.pendingProps, s);
            case 1:
                return o = n.type, u = ki(o, n.pendingProps), _p(t, n, o, u, s);
            case 3:
                t: {
                    if (Et(n, n.stateNode.containerInfo), t === null) throw Error(r(387));o = n.pendingProps;
                    var d = n.memoizedState;u = d.element,
                    ju(t, n),
                    wa(n, o, null, s);
                    var v = n.memoizedState;
                    if (o = v.cache, Qn(n, Zt, o), o !== d.cache && Ru(n, [Zt], s, !0), Sa(), o = v.element, d.isDehydrated)
                        if (d = {
                                element: o,
                                isDehydrated: !1,
                                cache: v.cache
                            }, n.updateQueue.baseState = d, n.memoizedState = d, n.flags & 256) {
                            n = Vp(t, n, o, s);
                            break t
                        } else if (o !== u) {
                        u = Be(Error(r(424)), n), ma(u), n = Vp(t, n, o, s);
                        break t
                    } else
                        for (t = n.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Ut = We(t.firstChild), de = n, Rt = !0, ji = null, ln = !0, s = yp(n, null, o, s), n.child = s; s;) s.flags = s.flags & -3 | 4096, s = s.sibling;
                    else {
                        if (ha(), o === u) {
                            n = Nn(t, n, s);
                            break t
                        }
                        se(t, n, o, s)
                    }
                    n = n.child
                }
                return n;
            case 26:
                return oo(t, n), t === null ? (s = qy(n.type, null, n.pendingProps, null)) ? n.memoizedState = s : Rt || (s = n.type, t = n.pendingProps, o = To(lt.current).createElement(s), o[ue] = n, o[ge] = t, re(o, s, t), te(o), n.stateNode = o) : n.memoizedState = qy(n.type, t.memoizedProps, n.pendingProps, t.memoizedState), null;
            case 27:
                return Gn(n), t === null && Rt && (o = n.stateNode = By(n.type, n.pendingProps, lt.current), de = n, ln = !0, u = Ut, li(n.type) ? (Gc = u, Ut = We(o.firstChild)) : Ut = u), se(t, n, n.pendingProps.children, s), oo(t, n), t === null && (n.flags |= 4194304), n.child;
            case 5:
                return t === null && Rt && ((u = o = Ut) && (o = Jw(o, n.type, n.pendingProps, ln), o !== null ? (n.stateNode = o, de = n, Ut = We(o.firstChild), ln = !1, u = !0) : u = !1), u || _i(n)), Gn(n), u = n.type, d = n.pendingProps, v = t !== null ? t.memoizedProps : null, o = d.children, Bc(u, d) ? o = null : v !== null && Bc(u, v) && (n.flags |= 32), n.memoizedState !== null && (u = ku(t, n, gw, null, null, s), Ya._currentValue = u), oo(t, n), se(t, n, o, s), n.child;
            case 6:
                return t === null && Rt && ((t = s = Ut) && (s = tT(s, n.pendingProps, ln), s !== null ? (n.stateNode = s, de = n, Ut = null, t = !0) : t = !1), t || _i(n)), null;
            case 13:
                return zp(t, n, s);
            case 4:
                return Et(n, n.stateNode.containerInfo), o = n.pendingProps, t === null ? n.child = Es(n, null, o, s) : se(t, n, o, s), n.child;
            case 11:
                return Cp(t, n, n.type, n.pendingProps, s);
            case 7:
                return se(t, n, n.pendingProps, s), n.child;
            case 8:
                return se(t, n, n.pendingProps.children, s), n.child;
            case 12:
                return se(t, n, n.pendingProps.children, s), n.child;
            case 10:
                return o = n.pendingProps, Qn(n, n.type, o.value), se(t, n, o.children, s), n.child;
            case 9:
                return u = n.type._context, o = n.pendingProps.children, zi(n), u = ce(u), o = o(u), n.flags |= 1, se(t, n, o, s), n.child;
            case 14:
                return Mp(t, n, n.type, n.pendingProps, s);
            case 15:
                return Op(t, n, n.type, n.pendingProps, s);
            case 19:
                return Pp(t, n, s);
            case 31:
                return o = n.pendingProps, s = n.mode, o = {
                    mode: o.mode,
                    children: o.children
                }, t === null ? (s = lo(o, s), s.ref = n.ref, n.child = s, s.return = n, n = s) : (s = En(t.child, o), s.ref = n.ref, n.child = s, s.return = n, n = s), n;
            case 22:
                return Dp(t, n, s);
            case 24:
                return zi(n), o = ce(Zt), t === null ? (u = Ou(), u === null && (u = Pt, d = Cu(), u.pooledCache = d, d.refCount++, d !== null && (u.pooledCacheLanes |= s), u = d), n.memoizedState = {
                    parent: o,
                    cache: u
                }, Nu(n), Qn(n, Zt, u)) : ((t.lanes & s) !== 0 && (ju(t, n), wa(n, null, null, s), Sa()), u = t.memoizedState, d = n.memoizedState, u.parent !== o ? (u = {
                    parent: o,
                    cache: o
                }, n.memoizedState = u, n.lanes === 0 && (n.memoizedState = n.updateQueue.baseState = u), Qn(n, Zt, o)) : (o = d.cache, Qn(n, Zt, o), o !== u.cache && Ru(n, [Zt], s, !0))), se(t, n, n.pendingProps.children, s), n.child;
            case 29:
                throw n.pendingProps
        }
        throw Error(r(156, n.tag))
    }

    function jn(t) {
        t.flags |= 4
    }

    function Bp(t, n) {
        if (n.type !== "stylesheet" || (n.state.loading & 4) !== 0) t.flags &= -16777217;
        else if (t.flags |= 16777216, !Qy(n)) {
            if (n = Ge.current, n !== null && ((Tt & 4194048) === Tt ? un !== null : (Tt & 62914560) !== Tt && (Tt & 536870912) === 0 || n !== un)) throw ba = Du, wm;
            t.flags |= 8192
        }
    }

    function uo(t, n) {
        n !== null && (t.flags |= 4), t.flags & 16384 && (n = t.tag !== 22 ? gh() : 536870912, t.lanes |= n, Ms |= n)
    }

    function Oa(t, n) {
        if (!Rt) switch (t.tailMode) {
            case "hidden":
                n = t.tail;
                for (var s = null; n !== null;) n.alternate !== null && (s = n), n = n.sibling;
                s === null ? t.tail = null : s.sibling = null;
                break;
            case "collapsed":
                s = t.tail;
                for (var o = null; s !== null;) s.alternate !== null && (o = s), s = s.sibling;
                o === null ? n || t.tail === null ? t.tail = null : t.tail.sibling = null : o.sibling = null
        }
    }

    function Bt(t) {
        var n = t.alternate !== null && t.alternate.child === t.child,
            s = 0,
            o = 0;
        if (n)
            for (var u = t.child; u !== null;) s |= u.lanes | u.childLanes, o |= u.subtreeFlags & 65011712, o |= u.flags & 65011712, u.return = t, u = u.sibling;
        else
            for (u = t.child; u !== null;) s |= u.lanes | u.childLanes, o |= u.subtreeFlags, o |= u.flags, u.return = t, u = u.sibling;
        return t.subtreeFlags |= o, t.childLanes = s, n
    }

    function Rw(t, n, s) {
        var o = n.pendingProps;
        switch (wu(n), n.tag) {
            case 31:
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return Bt(n), null;
            case 1:
                return Bt(n), null;
            case 3:
                return s = n.stateNode, o = null, t !== null && (o = t.memoizedState.cache), n.memoizedState.cache !== o && (n.flags |= 2048), Mn(Zt), Mt(), s.pendingContext && (s.context = s.pendingContext, s.pendingContext = null), (t === null || t.child === null) && (da(n) ? jn(n) : t === null || t.memoizedState.isDehydrated && (n.flags & 256) === 0 || (n.flags |= 1024, gm())), Bt(n), null;
            case 26:
                return s = n.memoizedState, t === null ? (jn(n), s !== null ? (Bt(n), Bp(n, s)) : (Bt(n), n.flags &= -16777217)) : s ? s !== t.memoizedState ? (jn(n), Bt(n), Bp(n, s)) : (Bt(n), n.flags &= -16777217) : (t.memoizedProps !== o && jn(n), Bt(n), n.flags &= -16777217), null;
            case 27:
                Fe(n), s = lt.current;
                var u = n.type;
                if (t !== null && n.stateNode != null) t.memoizedProps !== o && jn(n);
                else {
                    if (!o) {
                        if (n.stateNode === null) throw Error(r(166));
                        return Bt(n), null
                    }
                    t = ut.current, da(n) ? pm(n) : (t = By(u, o, s), n.stateNode = t, jn(n))
                }
                return Bt(n), null;
            case 5:
                if (Fe(n), s = n.type, t !== null && n.stateNode != null) t.memoizedProps !== o && jn(n);
                else {
                    if (!o) {
                        if (n.stateNode === null) throw Error(r(166));
                        return Bt(n), null
                    }
                    if (t = ut.current, da(n)) pm(n);
                    else {
                        switch (u = To(lt.current), t) {
                            case 1:
                                t = u.createElementNS("http://www.w3.org/2000/svg", s);
                                break;
                            case 2:
                                t = u.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                                break;
                            default:
                                switch (s) {
                                    case "svg":
                                        t = u.createElementNS("http://www.w3.org/2000/svg", s);
                                        break;
                                    case "math":
                                        t = u.createElementNS("http://www.w3.org/1998/Math/MathML", s);
                                        break;
                                    case "script":
                                        t = u.createElement("div"), t.innerHTML = "<script><\/script>", t = t.removeChild(t.firstChild);
                                        break;
                                    case "select":
                                        t = typeof o.is == "string" ? u.createElement("select", {
                                            is: o.is
                                        }) : u.createElement("select"), o.multiple ? t.multiple = !0 : o.size && (t.size = o.size);
                                        break;
                                    default:
                                        t = typeof o.is == "string" ? u.createElement(s, {
                                            is: o.is
                                        }) : u.createElement(s)
                                }
                        }
                        t[ue] = n, t[ge] = o;
                        t: for (u = n.child; u !== null;) {
                            if (u.tag === 5 || u.tag === 6) t.appendChild(u.stateNode);
                            else if (u.tag !== 4 && u.tag !== 27 && u.child !== null) {
                                u.child.return = u, u = u.child;
                                continue
                            }
                            if (u === n) break t;
                            for (; u.sibling === null;) {
                                if (u.return === null || u.return === n) break t;
                                u = u.return
                            }
                            u.sibling.return = u.return, u = u.sibling
                        }
                        n.stateNode = t;
                        t: switch (re(t, s, o), s) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                t = !!o.autoFocus;
                                break t;
                            case "img":
                                t = !0;
                                break t;
                            default:
                                t = !1
                        }
                        t && jn(n)
                    }
                }
                return Bt(n), n.flags &= -16777217, null;
            case 6:
                if (t && n.stateNode != null) t.memoizedProps !== o && jn(n);
                else {
                    if (typeof o != "string" && n.stateNode === null) throw Error(r(166));
                    if (t = lt.current, da(n)) {
                        if (t = n.stateNode, s = n.memoizedProps, o = null, u = de, u !== null) switch (u.tag) {
                            case 27:
                            case 5:
                                o = u.memoizedProps
                        }
                        t[ue] = n, t = !!(t.nodeValue === s || o !== null && o.suppressHydrationWarning === !0 || jy(t.nodeValue, s)), t || _i(n)
                    } else t = To(t).createTextNode(o), t[ue] = n, n.stateNode = t
                }
                return Bt(n), null;
            case 13:
                if (o = n.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                    if (u = da(n), o !== null && o.dehydrated !== null) {
                        if (t === null) {
                            if (!u) throw Error(r(318));
                            if (u = n.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(r(317));
                            u[ue] = n
                        } else ha(), (n.flags & 128) === 0 && (n.memoizedState = null), n.flags |= 4;
                        Bt(n), u = !1
                    } else u = gm(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = u), u = !0;
                    if (!u) return n.flags & 256 ? (Dn(n), n) : (Dn(n), null)
                }
                if (Dn(n), (n.flags & 128) !== 0) return n.lanes = s, n;
                if (s = o !== null, t = t !== null && t.memoizedState !== null, s) {
                    o = n.child, u = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (u = o.alternate.memoizedState.cachePool.pool);
                    var d = null;
                    o.memoizedState !== null && o.memoizedState.cachePool !== null && (d = o.memoizedState.cachePool.pool), d !== u && (o.flags |= 2048)
                }
                return s !== t && s && (n.child.flags |= 8192), uo(n, n.updateQueue), Bt(n), null;
            case 4:
                return Mt(), t === null && Vc(n.stateNode.containerInfo), Bt(n), null;
            case 10:
                return Mn(n.type), Bt(n), null;
            case 19:
                if (J(It), u = n.memoizedState, u === null) return Bt(n), null;
                if (o = (n.flags & 128) !== 0, d = u.rendering, d === null)
                    if (o) Oa(u, !1);
                    else {
                        if (Ht !== 0 || t !== null && (t.flags & 128) !== 0)
                            for (t = n.child; t !== null;) {
                                if (d = so(t), d !== null) {
                                    for (n.flags |= 128, Oa(u, !1), t = d.updateQueue, n.updateQueue = t, uo(n, t), n.subtreeFlags = 0, t = s, s = n.child; s !== null;) hm(s, t), s = s.sibling;
                                    return $(It, It.current & 1 | 2), n.child
                                }
                                t = t.sibling
                            }
                        u.tail !== null && on() > ho && (n.flags |= 128, o = !0, Oa(u, !1), n.lanes = 4194304)
                    }
                else {
                    if (!o)
                        if (t = so(d), t !== null) {
                            if (n.flags |= 128, o = !0, t = t.updateQueue, n.updateQueue = t, uo(n, t), Oa(u, !0), u.tail === null && u.tailMode === "hidden" && !d.alternate && !Rt) return Bt(n), null
                        } else 2 * on() - u.renderingStartTime > ho && s !== 536870912 && (n.flags |= 128, o = !0, Oa(u, !1), n.lanes = 4194304);
                    u.isBackwards ? (d.sibling = n.child, n.child = d) : (t = u.last, t !== null ? t.sibling = d : n.child = d, u.last = d)
                }
                return u.tail !== null ? (n = u.tail, u.rendering = n, u.tail = n.sibling, u.renderingStartTime = on(), n.sibling = null, t = It.current, $(It, o ? t & 1 | 2 : t & 1), n) : (Bt(n), null);
            case 22:
            case 23:
                return Dn(n), Lu(), o = n.memoizedState !== null, t !== null ? t.memoizedState !== null !== o && (n.flags |= 8192) : o && (n.flags |= 8192), o ? (s & 536870912) !== 0 && (n.flags & 128) === 0 && (Bt(n), n.subtreeFlags & 6 && (n.flags |= 8192)) : Bt(n), s = n.updateQueue, s !== null && uo(n, s.retryQueue), s = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), o = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (o = n.memoizedState.cachePool.pool), o !== s && (n.flags |= 2048), t !== null && J(Li), null;
            case 24:
                return s = null, t !== null && (s = t.memoizedState.cache), n.memoizedState.cache !== s && (n.flags |= 2048), Mn(Zt), Bt(n), null;
            case 25:
                return null;
            case 30:
                return null
        }
        throw Error(r(156, n.tag))
    }

    function Cw(t, n) {
        switch (wu(n), n.tag) {
            case 1:
                return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
            case 3:
                return Mn(Zt), Mt(), t = n.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (n.flags = t & -65537 | 128, n) : null;
            case 26:
            case 27:
            case 5:
                return Fe(n), null;
            case 13:
                if (Dn(n), t = n.memoizedState, t !== null && t.dehydrated !== null) {
                    if (n.alternate === null) throw Error(r(340));
                    ha()
                }
                return t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
            case 19:
                return J(It), null;
            case 4:
                return Mt(), null;
            case 10:
                return Mn(n.type), null;
            case 22:
            case 23:
                return Dn(n), Lu(), t !== null && J(Li), t = n.flags, t & 65536 ? (n.flags = t & -65537 | 128, n) : null;
            case 24:
                return Mn(Zt), null;
            case 25:
                return null;
            default:
                return null
        }
    }

    function Up(t, n) {
        switch (wu(n), n.tag) {
            case 3:
                Mn(Zt), Mt();
                break;
            case 26:
            case 27:
            case 5:
                Fe(n);
                break;
            case 4:
                Mt();
                break;
            case 13:
                Dn(n);
                break;
            case 19:
                J(It);
                break;
            case 10:
                Mn(n.type);
                break;
            case 22:
            case 23:
                Dn(n), Lu(), t !== null && J(Li);
                break;
            case 24:
                Mn(Zt)
        }
    }

    function Da(t, n) {
        try {
            var s = n.updateQueue,
                o = s !== null ? s.lastEffect : null;
            if (o !== null) {
                var u = o.next;
                s = u;
                do {
                    if ((s.tag & t) === t) {
                        o = void 0;
                        var d = s.create,
                            v = s.inst;
                        o = d(), v.destroy = o
                    }
                    s = s.next
                } while (s !== u)
            }
        } catch (x) {
            Vt(n, n.return, x)
        }
    }

    function ti(t, n, s) {
        try {
            var o = n.updateQueue,
                u = o !== null ? o.lastEffect : null;
            if (u !== null) {
                var d = u.next;
                o = d;
                do {
                    if ((o.tag & t) === t) {
                        var v = o.inst,
                            x = v.destroy;
                        if (x !== void 0) {
                            v.destroy = void 0, u = n;
                            var M = s,
                                P = x;
                            try {
                                P()
                            } catch (q) {
                                Vt(u, M, q)
                            }
                        }
                    }
                    o = o.next
                } while (o !== d)
            }
        } catch (q) {
            Vt(n, n.return, q)
        }
    }

    function Hp(t) {
        var n = t.updateQueue;
        if (n !== null) {
            var s = t.stateNode;
            try {
                Mm(n, s)
            } catch (o) {
                Vt(t, t.return, o)
            }
        }
    }

    function qp(t, n, s) {
        s.props = ki(t.type, t.memoizedProps), s.state = t.memoizedState;
        try {
            s.componentWillUnmount()
        } catch (o) {
            Vt(t, n, o)
        }
    }

    function Na(t, n) {
        try {
            var s = t.ref;
            if (s !== null) {
                switch (t.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var o = t.stateNode;
                        break;
                    case 30:
                        o = t.stateNode;
                        break;
                    default:
                        o = t.stateNode
                }
                typeof s == "function" ? t.refCleanup = s(o) : s.current = o
            }
        } catch (u) {
            Vt(t, n, u)
        }
    }

    function cn(t, n) {
        var s = t.ref,
            o = t.refCleanup;
        if (s !== null)
            if (typeof o == "function") try {
                o()
            } catch (u) {
                Vt(t, n, u)
            } finally {
                t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null)
            } else if (typeof s == "function") try {
                s(null)
            } catch (u) {
                Vt(t, n, u)
            } else s.current = null
    }

    function Gp(t) {
        var n = t.type,
            s = t.memoizedProps,
            o = t.stateNode;
        try {
            t: switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    s.autoFocus && o.focus();
                    break t;
                case "img":
                    s.src ? o.src = s.src : s.srcSet && (o.srcset = s.srcSet)
            }
        }
        catch (u) {
            Vt(t, t.return, u)
        }
    }

    function cc(t, n, s) {
        try {
            var o = t.stateNode;
            Fw(o, t.type, s, n), o[ge] = n
        } catch (u) {
            Vt(t, t.return, u)
        }
    }

    function Yp(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && li(t.type) || t.tag === 4
    }

    function fc(t) {
        t: for (;;) {
            for (; t.sibling === null;) {
                if (t.return === null || Yp(t.return)) return null;
                t = t.return
            }
            for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
                if (t.tag === 27 && li(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
                t.child.return = t, t = t.child
            }
            if (!(t.flags & 2)) return t.stateNode
        }
    }

    function dc(t, n, s) {
        var o = t.tag;
        if (o === 5 || o === 6) t = t.stateNode, n ? (s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s).insertBefore(t, n) : (n = s.nodeType === 9 ? s.body : s.nodeName === "HTML" ? s.ownerDocument.body : s, n.appendChild(t), s = s._reactRootContainer, s != null || n.onclick !== null || (n.onclick = wo));
        else if (o !== 4 && (o === 27 && li(t.type) && (s = t.stateNode, n = null), t = t.child, t !== null))
            for (dc(t, n, s), t = t.sibling; t !== null;) dc(t, n, s), t = t.sibling
    }

    function co(t, n, s) {
        var o = t.tag;
        if (o === 5 || o === 6) t = t.stateNode, n ? s.insertBefore(t, n) : s.appendChild(t);
        else if (o !== 4 && (o === 27 && li(t.type) && (s = t.stateNode), t = t.child, t !== null))
            for (co(t, n, s), t = t.sibling; t !== null;) co(t, n, s), t = t.sibling
    }

    function Xp(t) {
        var n = t.stateNode,
            s = t.memoizedProps;
        try {
            for (var o = t.type, u = n.attributes; u.length;) n.removeAttributeNode(u[0]);
            re(n, o, s), n[ue] = t, n[ge] = s
        } catch (d) {
            Vt(t, t.return, d)
        }
    }
    var _n = !1,
        Yt = !1,
        hc = !1,
        Kp = typeof WeakSet == "function" ? WeakSet : Set,
        ne = null;

    function Mw(t, n) {
        if (t = t.containerInfo, Pc = Oo, t = im(t), fu(t)) {
            if ("selectionStart" in t) var s = {
                start: t.selectionStart,
                end: t.selectionEnd
            };
            else t: {
                s = (s = t.ownerDocument) && s.defaultView || window;
                var o = s.getSelection && s.getSelection();
                if (o && o.rangeCount !== 0) {
                    s = o.anchorNode;
                    var u = o.anchorOffset,
                        d = o.focusNode;
                    o = o.focusOffset;
                    try {
                        s.nodeType, d.nodeType
                    } catch {
                        s = null;
                        break t
                    }
                    var v = 0,
                        x = -1,
                        M = -1,
                        P = 0,
                        q = 0,
                        Q = t,
                        k = null;
                    e: for (;;) {
                        for (var U; Q !== s || u !== 0 && Q.nodeType !== 3 || (x = v + u), Q !== d || o !== 0 && Q.nodeType !== 3 || (M = v + o), Q.nodeType === 3 && (v += Q.nodeValue.length), (U = Q.firstChild) !== null;) k = Q, Q = U;
                        for (;;) {
                            if (Q === t) break e;
                            if (k === s && ++P === u && (x = v), k === d && ++q === o && (M = v), (U = Q.nextSibling) !== null) break;
                            Q = k, k = Q.parentNode
                        }
                        Q = U
                    }
                    s = x === -1 || M === -1 ? null : {
                        start: x,
                        end: M
                    }
                } else s = null
            }
            s = s || {
                start: 0,
                end: 0
            }
        } else s = null;
        for (kc = {
                focusedElem: t,
                selectionRange: s
            }, Oo = !1, ne = n; ne !== null;)
            if (n = ne, t = n.child, (n.subtreeFlags & 1024) !== 0 && t !== null) t.return = n, ne = t;
            else
                for (; ne !== null;) {
                    switch (n = ne, d = n.alternate, t = n.flags, n.tag) {
                        case 0:
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((t & 1024) !== 0 && d !== null) {
                                t = void 0, s = n, u = d.memoizedProps, d = d.memoizedState, o = s.stateNode;
                                try {
                                    var pt = ki(s.type, u, s.elementType === s.type);
                                    t = o.getSnapshotBeforeUpdate(pt, d), o.__reactInternalSnapshotBeforeUpdate = t
                                } catch (dt) {
                                    Vt(s, s.return, dt)
                                }
                            }
                            break;
                        case 3:
                            if ((t & 1024) !== 0) {
                                if (t = n.stateNode.containerInfo, s = t.nodeType, s === 9) Hc(t);
                                else if (s === 1) switch (t.nodeName) {
                                    case "HEAD":
                                    case "HTML":
                                    case "BODY":
                                        Hc(t);
                                        break;
                                    default:
                                        t.textContent = ""
                                }
                            }
                            break;
                        case 5:
                        case 26:
                        case 27:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            if ((t & 1024) !== 0) throw Error(r(163))
                    }
                    if (t = n.sibling, t !== null) {
                        t.return = n.return, ne = t;
                        break
                    }
                    ne = n.return
                }
    }

    function Qp(t, n, s) {
        var o = s.flags;
        switch (s.tag) {
            case 0:
            case 11:
            case 15:
                ei(t, s), o & 4 && Da(5, s);
                break;
            case 1:
                if (ei(t, s), o & 4)
                    if (t = s.stateNode, n === null) try {
                        t.componentDidMount()
                    } catch (v) {
                        Vt(s, s.return, v)
                    } else {
                        var u = ki(s.type, n.memoizedProps);
                        n = n.memoizedState;
                        try {
                            t.componentDidUpdate(u, n, t.__reactInternalSnapshotBeforeUpdate)
                        } catch (v) {
                            Vt(s, s.return, v)
                        }
                    }
                o & 64 && Hp(s), o & 512 && Na(s, s.return);
                break;
            case 3:
                if (ei(t, s), o & 64 && (t = s.updateQueue, t !== null)) {
                    if (n = null, s.child !== null) switch (s.child.tag) {
                        case 27:
                        case 5:
                            n = s.child.stateNode;
                            break;
                        case 1:
                            n = s.child.stateNode
                    }
                    try {
                        Mm(t, n)
                    } catch (v) {
                        Vt(s, s.return, v)
                    }
                }
                break;
            case 27:
                n === null && o & 4 && Xp(s);
            case 26:
            case 5:
                ei(t, s), n === null && o & 4 && Gp(s), o & 512 && Na(s, s.return);
                break;
            case 12:
                ei(t, s);
                break;
            case 13:
                ei(t, s), o & 4 && Ip(t, s), o & 64 && (t = s.memoizedState, t !== null && (t = t.dehydrated, t !== null && (s = Pw.bind(null, s), eT(t, s))));
                break;
            case 22:
                if (o = s.memoizedState !== null || _n, !o) {
                    n = n !== null && n.memoizedState !== null || Yt, u = _n;
                    var d = Yt;
                    _n = o, (Yt = n) && !d ? ni(t, s, (s.subtreeFlags & 8772) !== 0) : ei(t, s), _n = u, Yt = d
                }
                break;
            case 30:
                break;
            default:
                ei(t, s)
        }
    }

    function Fp(t) {
        var n = t.alternate;
        n !== null && (t.alternate = null, Fp(n)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (n = t.stateNode, n !== null && Kl(n)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
    }
    var kt = null,
        xe = !1;

    function Vn(t, n, s) {
        for (s = s.child; s !== null;) Zp(t, n, s), s = s.sibling
    }

    function Zp(t, n, s) {
        if (Ee && typeof Ee.onCommitFiberUnmount == "function") try {
            Ee.onCommitFiberUnmount($s, s)
        } catch {}
        switch (s.tag) {
            case 26:
                Yt || cn(s, n), Vn(t, n, s), s.memoizedState ? s.memoizedState.count-- : s.stateNode && (s = s.stateNode, s.parentNode.removeChild(s));
                break;
            case 27:
                Yt || cn(s, n);
                var o = kt,
                    u = xe;
                li(s.type) && (kt = s.stateNode, xe = !1), Vn(t, n, s), Ua(s.stateNode), kt = o, xe = u;
                break;
            case 5:
                Yt || cn(s, n);
            case 6:
                if (o = kt, u = xe, kt = null, Vn(t, n, s), kt = o, xe = u, kt !== null)
                    if (xe) try {
                        (kt.nodeType === 9 ? kt.body : kt.nodeName === "HTML" ? kt.ownerDocument.body : kt).removeChild(s.stateNode)
                    } catch (d) {
                        Vt(s, n, d)
                    } else try {
                        kt.removeChild(s.stateNode)
                    } catch (d) {
                        Vt(s, n, d)
                    }
                break;
            case 18:
                kt !== null && (xe ? (t = kt, Py(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, s.stateNode), Fa(t)) : Py(kt, s.stateNode));
                break;
            case 4:
                o = kt, u = xe, kt = s.stateNode.containerInfo, xe = !0, Vn(t, n, s), kt = o, xe = u;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                Yt || ti(2, s, n), Yt || ti(4, s, n), Vn(t, n, s);
                break;
            case 1:
                Yt || (cn(s, n), o = s.stateNode, typeof o.componentWillUnmount == "function" && qp(s, n, o)), Vn(t, n, s);
                break;
            case 21:
                Vn(t, n, s);
                break;
            case 22:
                Yt = (o = Yt) || s.memoizedState !== null, Vn(t, n, s), Yt = o;
                break;
            default:
                Vn(t, n, s)
        }
    }

    function Ip(t, n) {
        if (n.memoizedState === null && (t = n.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
            Fa(t)
        } catch (s) {
            Vt(n, n.return, s)
        }
    }

    function Ow(t) {
        switch (t.tag) {
            case 13:
            case 19:
                var n = t.stateNode;
                return n === null && (n = t.stateNode = new Kp), n;
            case 22:
                return t = t.stateNode, n = t._retryCache, n === null && (n = t._retryCache = new Kp), n;
            default:
                throw Error(r(435, t.tag))
        }
    }

    function mc(t, n) {
        var s = Ow(t);
        n.forEach(function(o) {
            var u = kw.bind(null, t, o);
            s.has(o) || (s.add(o), o.then(u, u))
        })
    }

    function Me(t, n) {
        var s = n.deletions;
        if (s !== null)
            for (var o = 0; o < s.length; o++) {
                var u = s[o],
                    d = t,
                    v = n,
                    x = v;
                t: for (; x !== null;) {
                    switch (x.tag) {
                        case 27:
                            if (li(x.type)) {
                                kt = x.stateNode, xe = !1;
                                break t
                            }
                            break;
                        case 5:
                            kt = x.stateNode, xe = !1;
                            break t;
                        case 3:
                        case 4:
                            kt = x.stateNode.containerInfo, xe = !0;
                            break t
                    }
                    x = x.return
                }
                if (kt === null) throw Error(r(160));
                Zp(d, v, u), kt = null, xe = !1, d = u.alternate, d !== null && (d.return = null), u.return = null
            }
        if (n.subtreeFlags & 13878)
            for (n = n.child; n !== null;) Wp(n, t), n = n.sibling
    }
    var Ie = null;

    function Wp(t, n) {
        var s = t.alternate,
            o = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                Me(n, t), Oe(t), o & 4 && (ti(3, t, t.return), Da(3, t), ti(5, t, t.return));
                break;
            case 1:
                Me(n, t), Oe(t), o & 512 && (Yt || s === null || cn(s, s.return)), o & 64 && _n && (t = t.updateQueue, t !== null && (o = t.callbacks, o !== null && (s = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = s === null ? o : s.concat(o))));
                break;
            case 26:
                var u = Ie;
                if (Me(n, t), Oe(t), o & 512 && (Yt || s === null || cn(s, s.return)), o & 4) {
                    var d = s !== null ? s.memoizedState : null;
                    if (o = t.memoizedState, s === null)
                        if (o === null)
                            if (t.stateNode === null) {
                                t: {
                                    o = t.type,
                                    s = t.memoizedProps,
                                    u = u.ownerDocument || u;e: switch (o) {
                                        case "title":
                                            d = u.getElementsByTagName("title")[0], (!d || d[ea] || d[ue] || d.namespaceURI === "http://www.w3.org/2000/svg" || d.hasAttribute("itemprop")) && (d = u.createElement(o), u.head.insertBefore(d, u.querySelector("head > title"))), re(d, o, s), d[ue] = t, te(d), o = d;
                                            break t;
                                        case "link":
                                            var v = Xy("link", "href", u).get(o + (s.href || ""));
                                            if (v) {
                                                for (var x = 0; x < v.length; x++)
                                                    if (d = v[x], d.getAttribute("href") === (s.href == null || s.href === "" ? null : s.href) && d.getAttribute("rel") === (s.rel == null ? null : s.rel) && d.getAttribute("title") === (s.title == null ? null : s.title) && d.getAttribute("crossorigin") === (s.crossOrigin == null ? null : s.crossOrigin)) {
                                                        v.splice(x, 1);
                                                        break e
                                                    }
                                            }
                                            d = u.createElement(o), re(d, o, s), u.head.appendChild(d);
                                            break;
                                        case "meta":
                                            if (v = Xy("meta", "content", u).get(o + (s.content || ""))) {
                                                for (x = 0; x < v.length; x++)
                                                    if (d = v[x], d.getAttribute("content") === (s.content == null ? null : "" + s.content) && d.getAttribute("name") === (s.name == null ? null : s.name) && d.getAttribute("property") === (s.property == null ? null : s.property) && d.getAttribute("http-equiv") === (s.httpEquiv == null ? null : s.httpEquiv) && d.getAttribute("charset") === (s.charSet == null ? null : s.charSet)) {
                                                        v.splice(x, 1);
                                                        break e
                                                    }
                                            }
                                            d = u.createElement(o), re(d, o, s), u.head.appendChild(d);
                                            break;
                                        default:
                                            throw Error(r(468, o))
                                    }
                                    d[ue] = t,
                                    te(d),
                                    o = d
                                }
                                t.stateNode = o
                            }
                    else Ky(u, t.type, t.stateNode);
                    else t.stateNode = Yy(u, o, t.memoizedProps);
                    else d !== o ? (d === null ? s.stateNode !== null && (s = s.stateNode, s.parentNode.removeChild(s)) : d.count--, o === null ? Ky(u, t.type, t.stateNode) : Yy(u, o, t.memoizedProps)) : o === null && t.stateNode !== null && cc(t, t.memoizedProps, s.memoizedProps)
                }
                break;
            case 27:
                Me(n, t), Oe(t), o & 512 && (Yt || s === null || cn(s, s.return)), s !== null && o & 4 && cc(t, t.memoizedProps, s.memoizedProps);
                break;
            case 5:
                if (Me(n, t), Oe(t), o & 512 && (Yt || s === null || cn(s, s.return)), t.flags & 32) {
                    u = t.stateNode;
                    try {
                        rs(u, "")
                    } catch (U) {
                        Vt(t, t.return, U)
                    }
                }
                o & 4 && t.stateNode != null && (u = t.memoizedProps, cc(t, u, s !== null ? s.memoizedProps : u)), o & 1024 && (hc = !0);
                break;
            case 6:
                if (Me(n, t), Oe(t), o & 4) {
                    if (t.stateNode === null) throw Error(r(162));
                    o = t.memoizedProps, s = t.stateNode;
                    try {
                        s.nodeValue = o
                    } catch (U) {
                        Vt(t, t.return, U)
                    }
                }
                break;
            case 3:
                if (Ro = null, u = Ie, Ie = Eo(n.containerInfo), Me(n, t), Ie = u, Oe(t), o & 4 && s !== null && s.memoizedState.isDehydrated) try {
                    Fa(n.containerInfo)
                } catch (U) {
                    Vt(t, t.return, U)
                }
                hc && (hc = !1, $p(t));
                break;
            case 4:
                o = Ie, Ie = Eo(t.stateNode.containerInfo), Me(n, t), Oe(t), Ie = o;
                break;
            case 12:
                Me(n, t), Oe(t);
                break;
            case 13:
                Me(n, t), Oe(t), t.child.flags & 8192 && t.memoizedState !== null != (s !== null && s.memoizedState !== null) && (xc = on()), o & 4 && (o = t.updateQueue, o !== null && (t.updateQueue = null, mc(t, o)));
                break;
            case 22:
                u = t.memoizedState !== null;
                var M = s !== null && s.memoizedState !== null,
                    P = _n,
                    q = Yt;
                if (_n = P || u, Yt = q || M, Me(n, t), Yt = q, _n = P, Oe(t), o & 8192) t: for (n = t.stateNode, n._visibility = u ? n._visibility & -2 : n._visibility | 1, u && (s === null || M || _n || Yt || Bi(t)), s = null, n = t;;) {
                    if (n.tag === 5 || n.tag === 26) {
                        if (s === null) {
                            M = s = n;
                            try {
                                if (d = M.stateNode, u) v = d.style, typeof v.setProperty == "function" ? v.setProperty("display", "none", "important") : v.display = "none";
                                else {
                                    x = M.stateNode;
                                    var Q = M.memoizedProps.style,
                                        k = Q != null && Q.hasOwnProperty("display") ? Q.display : null;
                                    x.style.display = k == null || typeof k == "boolean" ? "" : ("" + k).trim()
                                }
                            } catch (U) {
                                Vt(M, M.return, U)
                            }
                        }
                    } else if (n.tag === 6) {
                        if (s === null) {
                            M = n;
                            try {
                                M.stateNode.nodeValue = u ? "" : M.memoizedProps
                            } catch (U) {
                                Vt(M, M.return, U)
                            }
                        }
                    } else if ((n.tag !== 22 && n.tag !== 23 || n.memoizedState === null || n === t) && n.child !== null) {
                        n.child.return = n, n = n.child;
                        continue
                    }
                    if (n === t) break t;
                    for (; n.sibling === null;) {
                        if (n.return === null || n.return === t) break t;
                        s === n && (s = null), n = n.return
                    }
                    s === n && (s = null), n.sibling.return = n.return, n = n.sibling
                }
                o & 4 && (o = t.updateQueue, o !== null && (s = o.retryQueue, s !== null && (o.retryQueue = null, mc(t, s))));
                break;
            case 19:
                Me(n, t), Oe(t), o & 4 && (o = t.updateQueue, o !== null && (t.updateQueue = null, mc(t, o)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                Me(n, t), Oe(t)
        }
    }

    function Oe(t) {
        var n = t.flags;
        if (n & 2) {
            try {
                for (var s, o = t.return; o !== null;) {
                    if (Yp(o)) {
                        s = o;
                        break
                    }
                    o = o.return
                }
                if (s == null) throw Error(r(160));
                switch (s.tag) {
                    case 27:
                        var u = s.stateNode,
                            d = fc(t);
                        co(t, d, u);
                        break;
                    case 5:
                        var v = s.stateNode;
                        s.flags & 32 && (rs(v, ""), s.flags &= -33);
                        var x = fc(t);
                        co(t, x, v);
                        break;
                    case 3:
                    case 4:
                        var M = s.stateNode.containerInfo,
                            P = fc(t);
                        dc(t, P, M);
                        break;
                    default:
                        throw Error(r(161))
                }
            } catch (q) {
                Vt(t, t.return, q)
            }
            t.flags &= -3
        }
        n & 4096 && (t.flags &= -4097)
    }

    function $p(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null;) {
                var n = t;
                $p(n), n.tag === 5 && n.flags & 1024 && n.stateNode.reset(), t = t.sibling
            }
    }

    function ei(t, n) {
        if (n.subtreeFlags & 8772)
            for (n = n.child; n !== null;) Qp(t, n.alternate, n), n = n.sibling
    }

    function Bi(t) {
        for (t = t.child; t !== null;) {
            var n = t;
            switch (n.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    ti(4, n, n.return), Bi(n);
                    break;
                case 1:
                    cn(n, n.return);
                    var s = n.stateNode;
                    typeof s.componentWillUnmount == "function" && qp(n, n.return, s), Bi(n);
                    break;
                case 27:
                    Ua(n.stateNode);
                case 26:
                case 5:
                    cn(n, n.return), Bi(n);
                    break;
                case 22:
                    n.memoizedState === null && Bi(n);
                    break;
                case 30:
                    Bi(n);
                    break;
                default:
                    Bi(n)
            }
            t = t.sibling
        }
    }

    function ni(t, n, s) {
        for (s = s && (n.subtreeFlags & 8772) !== 0, n = n.child; n !== null;) {
            var o = n.alternate,
                u = t,
                d = n,
                v = d.flags;
            switch (d.tag) {
                case 0:
                case 11:
                case 15:
                    ni(u, d, s), Da(4, d);
                    break;
                case 1:
                    if (ni(u, d, s), o = d, u = o.stateNode, typeof u.componentDidMount == "function") try {
                        u.componentDidMount()
                    } catch (P) {
                        Vt(o, o.return, P)
                    }
                    if (o = d, u = o.updateQueue, u !== null) {
                        var x = o.stateNode;
                        try {
                            var M = u.shared.hiddenCallbacks;
                            if (M !== null)
                                for (u.shared.hiddenCallbacks = null, u = 0; u < M.length; u++) Cm(M[u], x)
                        } catch (P) {
                            Vt(o, o.return, P)
                        }
                    }
                    s && v & 64 && Hp(d), Na(d, d.return);
                    break;
                case 27:
                    Xp(d);
                case 26:
                case 5:
                    ni(u, d, s), s && o === null && v & 4 && Gp(d), Na(d, d.return);
                    break;
                case 12:
                    ni(u, d, s);
                    break;
                case 13:
                    ni(u, d, s), s && v & 4 && Ip(u, d);
                    break;
                case 22:
                    d.memoizedState === null && ni(u, d, s), Na(d, d.return);
                    break;
                case 30:
                    break;
                default:
                    ni(u, d, s)
            }
            n = n.sibling
        }
    }

    function pc(t, n) {
        var s = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (s = t.memoizedState.cachePool.pool), t = null, n.memoizedState !== null && n.memoizedState.cachePool !== null && (t = n.memoizedState.cachePool.pool), t !== s && (t != null && t.refCount++, s != null && ya(s))
    }

    function yc(t, n) {
        t = null, n.alternate !== null && (t = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== t && (n.refCount++, t != null && ya(t))
    }

    function fn(t, n, s, o) {
        if (n.subtreeFlags & 10256)
            for (n = n.child; n !== null;) Jp(t, n, s, o), n = n.sibling
    }

    function Jp(t, n, s, o) {
        var u = n.flags;
        switch (n.tag) {
            case 0:
            case 11:
            case 15:
                fn(t, n, s, o), u & 2048 && Da(9, n);
                break;
            case 1:
                fn(t, n, s, o);
                break;
            case 3:
                fn(t, n, s, o), u & 2048 && (t = null, n.alternate !== null && (t = n.alternate.memoizedState.cache), n = n.memoizedState.cache, n !== t && (n.refCount++, t != null && ya(t)));
                break;
            case 12:
                if (u & 2048) {
                    fn(t, n, s, o), t = n.stateNode;
                    try {
                        var d = n.memoizedProps,
                            v = d.id,
                            x = d.onPostCommit;
                        typeof x == "function" && x(v, n.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                    } catch (M) {
                        Vt(n, n.return, M)
                    }
                } else fn(t, n, s, o);
                break;
            case 13:
                fn(t, n, s, o);
                break;
            case 23:
                break;
            case 22:
                d = n.stateNode, v = n.alternate, n.memoizedState !== null ? d._visibility & 2 ? fn(t, n, s, o) : ja(t, n) : d._visibility & 2 ? fn(t, n, s, o) : (d._visibility |= 2, As(t, n, s, o, (n.subtreeFlags & 10256) !== 0)), u & 2048 && pc(v, n);
                break;
            case 24:
                fn(t, n, s, o), u & 2048 && yc(n.alternate, n);
                break;
            default:
                fn(t, n, s, o)
        }
    }

    function As(t, n, s, o, u) {
        for (u = u && (n.subtreeFlags & 10256) !== 0, n = n.child; n !== null;) {
            var d = t,
                v = n,
                x = s,
                M = o,
                P = v.flags;
            switch (v.tag) {
                case 0:
                case 11:
                case 15:
                    As(d, v, x, M, u), Da(8, v);
                    break;
                case 23:
                    break;
                case 22:
                    var q = v.stateNode;
                    v.memoizedState !== null ? q._visibility & 2 ? As(d, v, x, M, u) : ja(d, v) : (q._visibility |= 2, As(d, v, x, M, u)), u && P & 2048 && pc(v.alternate, v);
                    break;
                case 24:
                    As(d, v, x, M, u), u && P & 2048 && yc(v.alternate, v);
                    break;
                default:
                    As(d, v, x, M, u)
            }
            n = n.sibling
        }
    }

    function ja(t, n) {
        if (n.subtreeFlags & 10256)
            for (n = n.child; n !== null;) {
                var s = t,
                    o = n,
                    u = o.flags;
                switch (o.tag) {
                    case 22:
                        ja(s, o), u & 2048 && pc(o.alternate, o);
                        break;
                    case 24:
                        ja(s, o), u & 2048 && yc(o.alternate, o);
                        break;
                    default:
                        ja(s, o)
                }
                n = n.sibling
            }
    }
    var _a = 8192;

    function Rs(t) {
        if (t.subtreeFlags & _a)
            for (t = t.child; t !== null;) ty(t), t = t.sibling
    }

    function ty(t) {
        switch (t.tag) {
            case 26:
                Rs(t), t.flags & _a && t.memoizedState !== null && mT(Ie, t.memoizedState, t.memoizedProps);
                break;
            case 5:
                Rs(t);
                break;
            case 3:
            case 4:
                var n = Ie;
                Ie = Eo(t.stateNode.containerInfo), Rs(t), Ie = n;
                break;
            case 22:
                t.memoizedState === null && (n = t.alternate, n !== null && n.memoizedState !== null ? (n = _a, _a = 16777216, Rs(t), _a = n) : Rs(t));
                break;
            default:
                Rs(t)
        }
    }

    function ey(t) {
        var n = t.alternate;
        if (n !== null && (t = n.child, t !== null)) {
            n.child = null;
            do n = t.sibling, t.sibling = null, t = n; while (t !== null)
        }
    }

    function Va(t) {
        var n = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (n !== null)
                for (var s = 0; s < n.length; s++) {
                    var o = n[s];
                    ne = o, iy(o, t)
                }
            ey(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;) ny(t), t = t.sibling
    }

    function ny(t) {
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                Va(t), t.flags & 2048 && ti(9, t, t.return);
                break;
            case 3:
                Va(t);
                break;
            case 12:
                Va(t);
                break;
            case 22:
                var n = t.stateNode;
                t.memoizedState !== null && n._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (n._visibility &= -3, fo(t)) : Va(t);
                break;
            default:
                Va(t)
        }
    }

    function fo(t) {
        var n = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (n !== null)
                for (var s = 0; s < n.length; s++) {
                    var o = n[s];
                    ne = o, iy(o, t)
                }
            ey(t)
        }
        for (t = t.child; t !== null;) {
            switch (n = t, n.tag) {
                case 0:
                case 11:
                case 15:
                    ti(8, n, n.return), fo(n);
                    break;
                case 22:
                    s = n.stateNode, s._visibility & 2 && (s._visibility &= -3, fo(n));
                    break;
                default:
                    fo(n)
            }
            t = t.sibling
        }
    }

    function iy(t, n) {
        for (; ne !== null;) {
            var s = ne;
            switch (s.tag) {
                case 0:
                case 11:
                case 15:
                    ti(8, s, n);
                    break;
                case 23:
                case 22:
                    if (s.memoizedState !== null && s.memoizedState.cachePool !== null) {
                        var o = s.memoizedState.cachePool.pool;
                        o != null && o.refCount++
                    }
                    break;
                case 24:
                    ya(s.memoizedState.cache)
            }
            if (o = s.child, o !== null) o.return = s, ne = o;
            else t: for (s = t; ne !== null;) {
                o = ne;
                var u = o.sibling,
                    d = o.return;
                if (Fp(o), o === s) {
                    ne = null;
                    break t
                }
                if (u !== null) {
                    u.return = d, ne = u;
                    break t
                }
                ne = d
            }
        }
    }
    var Dw = {
            getCacheForType: function(t) {
                var n = ce(Zt),
                    s = n.data.get(t);
                return s === void 0 && (s = t(), n.data.set(t, s)), s
            }
        },
        Nw = typeof WeakMap == "function" ? WeakMap : Map,
        Ot = 0,
        Pt = null,
        St = null,
        Tt = 0,
        Dt = 0,
        De = null,
        ii = !1,
        Cs = !1,
        gc = !1,
        zn = 0,
        Ht = 0,
        si = 0,
        Ui = 0,
        vc = 0,
        Ye = 0,
        Ms = 0,
        za = null,
        Se = null,
        bc = !1,
        xc = 0,
        ho = 1 / 0,
        mo = null,
        ai = null,
        ae = 0,
        ri = null,
        Os = null,
        Ds = 0,
        Sc = 0,
        wc = null,
        sy = null,
        La = 0,
        Tc = null;

    function Ne() {
        if ((Ot & 2) !== 0 && Tt !== 0) return Tt & -Tt;
        if (V.T !== null) {
            var t = gs;
            return t !== 0 ? t : Dc()
        }
        return xh()
    }

    function ay() {
        Ye === 0 && (Ye = (Tt & 536870912) === 0 || Rt ? yh() : 536870912);
        var t = Ge.current;
        return t !== null && (t.flags |= 32), Ye
    }

    function je(t, n, s) {
        (t === Pt && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) && (Ns(t, 0), oi(t, Tt, Ye, !1)), ta(t, s), ((Ot & 2) === 0 || t !== Pt) && (t === Pt && ((Ot & 2) === 0 && (Ui |= s), Ht === 4 && oi(t, Tt, Ye, !1)), dn(t))
    }

    function ry(t, n, s) {
        if ((Ot & 6) !== 0) throw Error(r(327));
        var o = !s && (n & 124) === 0 && (n & t.expiredLanes) === 0 || Js(t, n),
            u = o ? Vw(t, n) : Rc(t, n, !0),
            d = o;
        do {
            if (u === 0) {
                Cs && !o && oi(t, n, 0, !1);
                break
            } else {
                if (s = t.current.alternate, d && !jw(s)) {
                    u = Rc(t, n, !1), d = !1;
                    continue
                }
                if (u === 2) {
                    if (d = n, t.errorRecoveryDisabledLanes & d) var v = 0;
                    else v = t.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
                    if (v !== 0) {
                        n = v;
                        t: {
                            var x = t;u = za;
                            var M = x.current.memoizedState.isDehydrated;
                            if (M && (Ns(x, v).flags |= 256), v = Rc(x, v, !1), v !== 2) {
                                if (gc && !M) {
                                    x.errorRecoveryDisabledLanes |= d, Ui |= d, u = 4;
                                    break t
                                }
                                d = Se, Se = u, d !== null && (Se === null ? Se = d : Se.push.apply(Se, d))
                            }
                            u = v
                        }
                        if (d = !1, u !== 2) continue
                    }
                }
                if (u === 1) {
                    Ns(t, 0), oi(t, n, 0, !0);
                    break
                }
                t: {
                    switch (o = t, d = u, d) {
                        case 0:
                        case 1:
                            throw Error(r(345));
                        case 4:
                            if ((n & 4194048) !== n) break;
                        case 6:
                            oi(o, n, Ye, !ii);
                            break t;
                        case 2:
                            Se = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(r(329))
                    }
                    if ((n & 62914560) === n && (u = xc + 300 - on(), 10 < u)) {
                        if (oi(o, n, Ye, !ii), Er(o, 0, !0) !== 0) break t;
                        o.timeoutHandle = zy(oy.bind(null, o, s, Se, mo, bc, n, Ye, Ui, Ms, ii, d, 2, -0, 0), u);
                        break t
                    }
                    oy(o, s, Se, mo, bc, n, Ye, Ui, Ms, ii, d, 0, -0, 0)
                }
            }
            break
        } while (!0);
        dn(t)
    }

    function oy(t, n, s, o, u, d, v, x, M, P, q, Q, k, U) {
        if (t.timeoutHandle = -1, Q = n.subtreeFlags, (Q & 8192 || (Q & 16785408) === 16785408) && (Ga = {
                stylesheets: null,
                count: 0,
                unsuspend: hT
            }, ty(n), Q = pT(), Q !== null)) {
            t.cancelPendingCommit = Q(my.bind(null, t, n, d, s, o, u, v, x, M, q, 1, k, U)), oi(t, d, v, !P);
            return
        }
        my(t, n, d, s, o, u, v, x, M)
    }

    function jw(t) {
        for (var n = t;;) {
            var s = n.tag;
            if ((s === 0 || s === 11 || s === 15) && n.flags & 16384 && (s = n.updateQueue, s !== null && (s = s.stores, s !== null)))
                for (var o = 0; o < s.length; o++) {
                    var u = s[o],
                        d = u.getSnapshot;
                    u = u.value;
                    try {
                        if (!Re(d(), u)) return !1
                    } catch {
                        return !1
                    }
                }
            if (s = n.child, n.subtreeFlags & 16384 && s !== null) s.return = n, n = s;
            else {
                if (n === t) break;
                for (; n.sibling === null;) {
                    if (n.return === null || n.return === t) return !0;
                    n = n.return
                }
                n.sibling.return = n.return, n = n.sibling
            }
        }
        return !0
    }

    function oi(t, n, s, o) {
        n &= ~vc, n &= ~Ui, t.suspendedLanes |= n, t.pingedLanes &= ~n, o && (t.warmLanes |= n), o = t.expirationTimes;
        for (var u = n; 0 < u;) {
            var d = 31 - Ae(u),
                v = 1 << d;
            o[d] = -1, u &= ~v
        }
        s !== 0 && vh(t, s, n)
    }

    function po() {
        return (Ot & 6) === 0 ? (Pa(0), !1) : !0
    }

    function Ec() {
        if (St !== null) {
            if (Dt === 0) var t = St.return;
            else t = St, Cn = Vi = null, Hu(t), Ts = null, Ca = 0, t = St;
            for (; t !== null;) Up(t.alternate, t), t = t.return;
            St = null
        }
    }

    function Ns(t, n) {
        var s = t.timeoutHandle;
        s !== -1 && (t.timeoutHandle = -1, Iw(s)), s = t.cancelPendingCommit, s !== null && (t.cancelPendingCommit = null, s()), Ec(), Pt = t, St = s = En(t.current, null), Tt = n, Dt = 0, De = null, ii = !1, Cs = Js(t, n), gc = !1, Ms = Ye = vc = Ui = si = Ht = 0, Se = za = null, bc = !1, (n & 8) !== 0 && (n |= n & 32);
        var o = t.entangledLanes;
        if (o !== 0)
            for (t = t.entanglements, o &= n; 0 < o;) {
                var u = 31 - Ae(o),
                    d = 1 << u;
                n |= t[u], o &= ~d
            }
        return zn = n, Lr(), s
    }

    function ly(t, n) {
        vt = null, V.H = eo, n === va || n === Xr ? (n = Am(), Dt = 3) : n === wm ? (n = Am(), Dt = 4) : Dt = n === Rp ? 8 : n !== null && typeof n == "object" && typeof n.then == "function" ? 6 : 1, De = n, St === null && (Ht = 1, ro(t, Be(n, t.current)))
    }

    function uy() {
        var t = V.H;
        return V.H = eo, t === null ? eo : t
    }

    function cy() {
        var t = V.A;
        return V.A = Dw, t
    }

    function Ac() {
        Ht = 4, ii || (Tt & 4194048) !== Tt && Ge.current !== null || (Cs = !0), (si & 134217727) === 0 && (Ui & 134217727) === 0 || Pt === null || oi(Pt, Tt, Ye, !1)
    }

    function Rc(t, n, s) {
        var o = Ot;
        Ot |= 2;
        var u = uy(),
            d = cy();
        (Pt !== t || Tt !== n) && (mo = null, Ns(t, n)), n = !1;
        var v = Ht;
        t: do try {
                if (Dt !== 0 && St !== null) {
                    var x = St,
                        M = De;
                    switch (Dt) {
                        case 8:
                            Ec(), v = 6;
                            break t;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            Ge.current === null && (n = !0);
                            var P = Dt;
                            if (Dt = 0, De = null, js(t, x, M, P), s && Cs) {
                                v = 0;
                                break t
                            }
                            break;
                        default:
                            P = Dt, Dt = 0, De = null, js(t, x, M, P)
                    }
                }
                _w(), v = Ht;
                break
            } catch (q) {
                ly(t, q)
            }
            while (!0);
            return n && t.shellSuspendCounter++, Cn = Vi = null, Ot = o, V.H = u, V.A = d, St === null && (Pt = null, Tt = 0, Lr()), v
    }

    function _w() {
        for (; St !== null;) fy(St)
    }

    function Vw(t, n) {
        var s = Ot;
        Ot |= 2;
        var o = uy(),
            u = cy();
        Pt !== t || Tt !== n ? (mo = null, ho = on() + 500, Ns(t, n)) : Cs = Js(t, n);
        t: do try {
                if (Dt !== 0 && St !== null) {
                    n = St;
                    var d = De;
                    e: switch (Dt) {
                        case 1:
                            Dt = 0, De = null, js(t, n, d, 1);
                            break;
                        case 2:
                        case 9:
                            if (Tm(d)) {
                                Dt = 0, De = null, dy(n);
                                break
                            }
                            n = function() {
                                Dt !== 2 && Dt !== 9 || Pt !== t || (Dt = 7), dn(t)
                            }, d.then(n, n);
                            break t;
                        case 3:
                            Dt = 7;
                            break t;
                        case 4:
                            Dt = 5;
                            break t;
                        case 7:
                            Tm(d) ? (Dt = 0, De = null, dy(n)) : (Dt = 0, De = null, js(t, n, d, 7));
                            break;
                        case 5:
                            var v = null;
                            switch (St.tag) {
                                case 26:
                                    v = St.memoizedState;
                                case 5:
                                case 27:
                                    var x = St;
                                    if (!v || Qy(v)) {
                                        Dt = 0, De = null;
                                        var M = x.sibling;
                                        if (M !== null) St = M;
                                        else {
                                            var P = x.return;
                                            P !== null ? (St = P, yo(P)) : St = null
                                        }
                                        break e
                                    }
                            }
                            Dt = 0, De = null, js(t, n, d, 5);
                            break;
                        case 6:
                            Dt = 0, De = null, js(t, n, d, 6);
                            break;
                        case 8:
                            Ec(), Ht = 6;
                            break t;
                        default:
                            throw Error(r(462))
                    }
                }
                zw();
                break
            } catch (q) {
                ly(t, q)
            }
            while (!0);
            return Cn = Vi = null, V.H = o, V.A = u, Ot = s, St !== null ? 0 : (Pt = null, Tt = 0, Lr(), Ht)
    }

    function zw() {
        for (; St !== null && !iS();) fy(St)
    }

    function fy(t) {
        var n = kp(t.alternate, t, zn);
        t.memoizedProps = t.pendingProps, n === null ? yo(t) : St = n
    }

    function dy(t) {
        var n = t,
            s = n.alternate;
        switch (n.tag) {
            case 15:
            case 0:
                n = jp(s, n, n.pendingProps, n.type, void 0, Tt);
                break;
            case 11:
                n = jp(s, n, n.pendingProps, n.type.render, n.ref, Tt);
                break;
            case 5:
                Hu(n);
            default:
                Up(s, n), n = St = hm(n, zn), n = kp(s, n, zn)
        }
        t.memoizedProps = t.pendingProps, n === null ? yo(t) : St = n
    }

    function js(t, n, s, o) {
        Cn = Vi = null, Hu(n), Ts = null, Ca = 0;
        var u = n.return;
        try {
            if (Ew(t, u, n, s, Tt)) {
                Ht = 1, ro(t, Be(s, t.current)), St = null;
                return
            }
        } catch (d) {
            if (u !== null) throw St = u, d;
            Ht = 1, ro(t, Be(s, t.current)), St = null;
            return
        }
        n.flags & 32768 ? (Rt || o === 1 ? t = !0 : Cs || (Tt & 536870912) !== 0 ? t = !1 : (ii = t = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = Ge.current, o !== null && o.tag === 13 && (o.flags |= 16384))), hy(n, t)) : yo(n)
    }

    function yo(t) {
        var n = t;
        do {
            if ((n.flags & 32768) !== 0) {
                hy(n, ii);
                return
            }
            t = n.return;
            var s = Rw(n.alternate, n, zn);
            if (s !== null) {
                St = s;
                return
            }
            if (n = n.sibling, n !== null) {
                St = n;
                return
            }
            St = n = t
        } while (n !== null);
        Ht === 0 && (Ht = 5)
    }

    function hy(t, n) {
        do {
            var s = Cw(t.alternate, t);
            if (s !== null) {
                s.flags &= 32767, St = s;
                return
            }
            if (s = t.return, s !== null && (s.flags |= 32768, s.subtreeFlags = 0, s.deletions = null), !n && (t = t.sibling, t !== null)) {
                St = t;
                return
            }
            St = t = s
        } while (t !== null);
        Ht = 6, St = null
    }

    function my(t, n, s, o, u, d, v, x, M) {
        t.cancelPendingCommit = null;
        do go(); while (ae !== 0);
        if ((Ot & 6) !== 0) throw Error(r(327));
        if (n !== null) {
            if (n === t.current) throw Error(r(177));
            if (d = n.lanes | n.childLanes, d |= yu, hS(t, s, d, v, x, M), t === Pt && (St = Pt = null, Tt = 0), Os = n, ri = t, Ds = s, Sc = d, wc = u, sy = o, (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Bw(Sr, function() {
                    return by(), null
                })) : (t.callbackNode = null, t.callbackPriority = 0), o = (n.flags & 13878) !== 0, (n.subtreeFlags & 13878) !== 0 || o) {
                o = V.T, V.T = null, u = F.p, F.p = 2, v = Ot, Ot |= 4;
                try {
                    Mw(t, n, s)
                } finally {
                    Ot = v, F.p = u, V.T = o
                }
            }
            ae = 1, py(), yy(), gy()
        }
    }

    function py() {
        if (ae === 1) {
            ae = 0;
            var t = ri,
                n = Os,
                s = (n.flags & 13878) !== 0;
            if ((n.subtreeFlags & 13878) !== 0 || s) {
                s = V.T, V.T = null;
                var o = F.p;
                F.p = 2;
                var u = Ot;
                Ot |= 4;
                try {
                    Wp(n, t);
                    var d = kc,
                        v = im(t.containerInfo),
                        x = d.focusedElem,
                        M = d.selectionRange;
                    if (v !== x && x && x.ownerDocument && nm(x.ownerDocument.documentElement, x)) {
                        if (M !== null && fu(x)) {
                            var P = M.start,
                                q = M.end;
                            if (q === void 0 && (q = P), "selectionStart" in x) x.selectionStart = P, x.selectionEnd = Math.min(q, x.value.length);
                            else {
                                var Q = x.ownerDocument || document,
                                    k = Q && Q.defaultView || window;
                                if (k.getSelection) {
                                    var U = k.getSelection(),
                                        pt = x.textContent.length,
                                        dt = Math.min(M.start, pt),
                                        _t = M.end === void 0 ? dt : Math.min(M.end, pt);
                                    !U.extend && dt > _t && (v = _t, _t = dt, dt = v);
                                    var _ = em(x, dt),
                                        O = em(x, _t);
                                    if (_ && O && (U.rangeCount !== 1 || U.anchorNode !== _.node || U.anchorOffset !== _.offset || U.focusNode !== O.node || U.focusOffset !== O.offset)) {
                                        var z = Q.createRange();
                                        z.setStart(_.node, _.offset), U.removeAllRanges(), dt > _t ? (U.addRange(z), U.extend(O.node, O.offset)) : (z.setEnd(O.node, O.offset), U.addRange(z))
                                    }
                                }
                            }
                        }
                        for (Q = [], U = x; U = U.parentNode;) U.nodeType === 1 && Q.push({
                            element: U,
                            left: U.scrollLeft,
                            top: U.scrollTop
                        });
                        for (typeof x.focus == "function" && x.focus(), x = 0; x < Q.length; x++) {
                            var Y = Q[x];
                            Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top
                        }
                    }
                    Oo = !!Pc, kc = Pc = null
                } finally {
                    Ot = u, F.p = o, V.T = s
                }
            }
            t.current = n, ae = 2
        }
    }

    function yy() {
        if (ae === 2) {
            ae = 0;
            var t = ri,
                n = Os,
                s = (n.flags & 8772) !== 0;
            if ((n.subtreeFlags & 8772) !== 0 || s) {
                s = V.T, V.T = null;
                var o = F.p;
                F.p = 2;
                var u = Ot;
                Ot |= 4;
                try {
                    Qp(t, n.alternate, n)
                } finally {
                    Ot = u, F.p = o, V.T = s
                }
            }
            ae = 3
        }
    }

    function gy() {
        if (ae === 4 || ae === 3) {
            ae = 0, sS();
            var t = ri,
                n = Os,
                s = Ds,
                o = sy;
            (n.subtreeFlags & 10256) !== 0 || (n.flags & 10256) !== 0 ? ae = 5 : (ae = 0, Os = ri = null, vy(t, t.pendingLanes));
            var u = t.pendingLanes;
            if (u === 0 && (ai = null), Yl(s), n = n.stateNode, Ee && typeof Ee.onCommitFiberRoot == "function") try {
                Ee.onCommitFiberRoot($s, n, void 0, (n.current.flags & 128) === 128)
            } catch {}
            if (o !== null) {
                n = V.T, u = F.p, F.p = 2, V.T = null;
                try {
                    for (var d = t.onRecoverableError, v = 0; v < o.length; v++) {
                        var x = o[v];
                        d(x.value, {
                            componentStack: x.stack
                        })
                    }
                } finally {
                    V.T = n, F.p = u
                }
            }(Ds & 3) !== 0 && go(), dn(t), u = t.pendingLanes, (s & 4194090) !== 0 && (u & 42) !== 0 ? t === Tc ? La++ : (La = 0, Tc = t) : La = 0, Pa(0)
        }
    }

    function vy(t, n) {
        (t.pooledCacheLanes &= n) === 0 && (n = t.pooledCache, n != null && (t.pooledCache = null, ya(n)))
    }

    function go(t) {
        return py(), yy(), gy(), by()
    }

    function by() {
        if (ae !== 5) return !1;
        var t = ri,
            n = Sc;
        Sc = 0;
        var s = Yl(Ds),
            o = V.T,
            u = F.p;
        try {
            F.p = 32 > s ? 32 : s, V.T = null, s = wc, wc = null;
            var d = ri,
                v = Ds;
            if (ae = 0, Os = ri = null, Ds = 0, (Ot & 6) !== 0) throw Error(r(331));
            var x = Ot;
            if (Ot |= 4, ny(d.current), Jp(d, d.current, v, s), Ot = x, Pa(0, !1), Ee && typeof Ee.onPostCommitFiberRoot == "function") try {
                Ee.onPostCommitFiberRoot($s, d)
            } catch {}
            return !0
        } finally {
            F.p = u, V.T = o, vy(t, n)
        }
    }

    function xy(t, n, s) {
        n = Be(s, n), n = ec(t.stateNode, n, 2), t = In(t, n, 2), t !== null && (ta(t, 2), dn(t))
    }

    function Vt(t, n, s) {
        if (t.tag === 3) xy(t, t, s);
        else
            for (; n !== null;) {
                if (n.tag === 3) {
                    xy(n, t, s);
                    break
                } else if (n.tag === 1) {
                    var o = n.stateNode;
                    if (typeof n.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (ai === null || !ai.has(o))) {
                        t = Be(s, t), s = Ep(2), o = In(n, s, 2), o !== null && (Ap(s, o, n, t), ta(o, 2), dn(o));
                        break
                    }
                }
                n = n.return
            }
    }

    function Cc(t, n, s) {
        var o = t.pingCache;
        if (o === null) {
            o = t.pingCache = new Nw;
            var u = new Set;
            o.set(n, u)
        } else u = o.get(n), u === void 0 && (u = new Set, o.set(n, u));
        u.has(s) || (gc = !0, u.add(s), t = Lw.bind(null, t, n, s), n.then(t, t))
    }

    function Lw(t, n, s) {
        var o = t.pingCache;
        o !== null && o.delete(n), t.pingedLanes |= t.suspendedLanes & s, t.warmLanes &= ~s, Pt === t && (Tt & s) === s && (Ht === 4 || Ht === 3 && (Tt & 62914560) === Tt && 300 > on() - xc ? (Ot & 2) === 0 && Ns(t, 0) : vc |= s, Ms === Tt && (Ms = 0)), dn(t)
    }

    function Sy(t, n) {
        n === 0 && (n = gh()), t = hs(t, n), t !== null && (ta(t, n), dn(t))
    }

    function Pw(t) {
        var n = t.memoizedState,
            s = 0;
        n !== null && (s = n.retryLane), Sy(t, s)
    }

    function kw(t, n) {
        var s = 0;
        switch (t.tag) {
            case 13:
                var o = t.stateNode,
                    u = t.memoizedState;
                u !== null && (s = u.retryLane);
                break;
            case 19:
                o = t.stateNode;
                break;
            case 22:
                o = t.stateNode._retryCache;
                break;
            default:
                throw Error(r(314))
        }
        o !== null && o.delete(n), Sy(t, s)
    }

    function Bw(t, n) {
        return Sn(t, n)
    }
    var vo = null,
        _s = null,
        Mc = !1,
        bo = !1,
        Oc = !1,
        Hi = 0;

    function dn(t) {
        t !== _s && t.next === null && (_s === null ? vo = _s = t : _s = _s.next = t), bo = !0, Mc || (Mc = !0, Hw())
    }

    function Pa(t, n) {
        if (!Oc && bo) {
            Oc = !0;
            do
                for (var s = !1, o = vo; o !== null;) {
                    if (t !== 0) {
                        var u = o.pendingLanes;
                        if (u === 0) var d = 0;
                        else {
                            var v = o.suspendedLanes,
                                x = o.pingedLanes;
                            d = (1 << 31 - Ae(42 | t) + 1) - 1, d &= u & ~(v & ~x), d = d & 201326741 ? d & 201326741 | 1 : d ? d | 2 : 0
                        }
                        d !== 0 && (s = !0, Ay(o, d))
                    } else d = Tt, d = Er(o, o === Pt ? d : 0, o.cancelPendingCommit !== null || o.timeoutHandle !== -1), (d & 3) === 0 || Js(o, d) || (s = !0, Ay(o, d));
                    o = o.next
                }
            while (s);
            Oc = !1
        }
    }

    function Uw() {
        wy()
    }

    function wy() {
        bo = Mc = !1;
        var t = 0;
        Hi !== 0 && (Zw() && (t = Hi), Hi = 0);
        for (var n = on(), s = null, o = vo; o !== null;) {
            var u = o.next,
                d = Ty(o, n);
            d === 0 ? (o.next = null, s === null ? vo = u : s.next = u, u === null && (_s = s)) : (s = o, (t !== 0 || (d & 3) !== 0) && (bo = !0)), o = u
        }
        Pa(t)
    }

    function Ty(t, n) {
        for (var s = t.suspendedLanes, o = t.pingedLanes, u = t.expirationTimes, d = t.pendingLanes & -62914561; 0 < d;) {
            var v = 31 - Ae(d),
                x = 1 << v,
                M = u[v];
            M === -1 ? ((x & s) === 0 || (x & o) !== 0) && (u[v] = dS(x, n)) : M <= n && (t.expiredLanes |= x), d &= ~x
        }
        if (n = Pt, s = Tt, s = Er(t, t === n ? s : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), o = t.callbackNode, s === 0 || t === n && (Dt === 2 || Dt === 9) || t.cancelPendingCommit !== null) return o !== null && o !== null && Te(o), t.callbackNode = null, t.callbackPriority = 0;
        if ((s & 3) === 0 || Js(t, s)) {
            if (n = s & -s, n === t.callbackPriority) return n;
            switch (o !== null && Te(o), Yl(s)) {
                case 2:
                case 8:
                    s = mh;
                    break;
                case 32:
                    s = Sr;
                    break;
                case 268435456:
                    s = ph;
                    break;
                default:
                    s = Sr
            }
            return o = Ey.bind(null, t), s = Sn(s, o), t.callbackPriority = n, t.callbackNode = s, n
        }
        return o !== null && o !== null && Te(o), t.callbackPriority = 2, t.callbackNode = null, 2
    }

    function Ey(t, n) {
        if (ae !== 0 && ae !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
        var s = t.callbackNode;
        if (go() && t.callbackNode !== s) return null;
        var o = Tt;
        return o = Er(t, t === Pt ? o : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), o === 0 ? null : (ry(t, o, n), Ty(t, on()), t.callbackNode != null && t.callbackNode === s ? Ey.bind(null, t) : null)
    }

    function Ay(t, n) {
        if (go()) return null;
        ry(t, n, !0)
    }

    function Hw() {
        Ww(function() {
            (Ot & 6) !== 0 ? Sn(hh, Uw) : wy()
        })
    }

    function Dc() {
        return Hi === 0 && (Hi = yh()), Hi
    }

    function Ry(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Or("" + t)
    }

    function Cy(t, n) {
        var s = n.ownerDocument.createElement("input");
        return s.name = n.name, s.value = n.value, t.id && s.setAttribute("form", t.id), n.parentNode.insertBefore(s, n), t = new FormData(t), s.parentNode.removeChild(s), t
    }

    function qw(t, n, s, o, u) {
        if (n === "submit" && s && s.stateNode === u) {
            var d = Ry((u[ge] || null).action),
                v = o.submitter;
            v && (n = (n = v[ge] || null) ? Ry(n.formAction) : v.getAttribute("formAction"), n !== null && (d = n, v = null));
            var x = new _r("action", "action", null, o, u);
            t.push({
                event: x,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (o.defaultPrevented) {
                            if (Hi !== 0) {
                                var M = v ? Cy(u, v) : new FormData(u);
                                Iu(s, {
                                    pending: !0,
                                    data: M,
                                    method: u.method,
                                    action: d
                                }, null, M)
                            }
                        } else typeof d == "function" && (x.preventDefault(), M = v ? Cy(u, v) : new FormData(u), Iu(s, {
                            pending: !0,
                            data: M,
                            method: u.method,
                            action: d
                        }, d, M))
                    },
                    currentTarget: u
                }]
            })
        }
    }
    for (var Nc = 0; Nc < pu.length; Nc++) {
        var jc = pu[Nc],
            Gw = jc.toLowerCase(),
            Yw = jc[0].toUpperCase() + jc.slice(1);
        Ze(Gw, "on" + Yw)
    }
    Ze(rm, "onAnimationEnd"), Ze(om, "onAnimationIteration"), Ze(lm, "onAnimationStart"), Ze("dblclick", "onDoubleClick"), Ze("focusin", "onFocus"), Ze("focusout", "onBlur"), Ze(ow, "onTransitionRun"), Ze(lw, "onTransitionStart"), Ze(uw, "onTransitionCancel"), Ze(um, "onTransitionEnd"), is("onMouseEnter", ["mouseout", "mouseover"]), is("onMouseLeave", ["mouseout", "mouseover"]), is("onPointerEnter", ["pointerout", "pointerover"]), is("onPointerLeave", ["pointerout", "pointerover"]), Ai("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), Ai("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), Ai("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), Ai("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), Ai("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), Ai("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var ka = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        Xw = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ka));

    function My(t, n) {
        n = (n & 4) !== 0;
        for (var s = 0; s < t.length; s++) {
            var o = t[s],
                u = o.event;
            o = o.listeners;
            t: {
                var d = void 0;
                if (n)
                    for (var v = o.length - 1; 0 <= v; v--) {
                        var x = o[v],
                            M = x.instance,
                            P = x.currentTarget;
                        if (x = x.listener, M !== d && u.isPropagationStopped()) break t;
                        d = x, u.currentTarget = P;
                        try {
                            d(u)
                        } catch (q) {
                            ao(q)
                        }
                        u.currentTarget = null, d = M
                    } else
                        for (v = 0; v < o.length; v++) {
                            if (x = o[v], M = x.instance, P = x.currentTarget, x = x.listener, M !== d && u.isPropagationStopped()) break t;
                            d = x, u.currentTarget = P;
                            try {
                                d(u)
                            } catch (q) {
                                ao(q)
                            }
                            u.currentTarget = null, d = M
                        }
            }
        }
    }

    function wt(t, n) {
        var s = n[Xl];
        s === void 0 && (s = n[Xl] = new Set);
        var o = t + "__bubble";
        s.has(o) || (Oy(n, t, 2, !1), s.add(o))
    }

    function _c(t, n, s) {
        var o = 0;
        n && (o |= 4), Oy(s, t, o, n)
    }
    var xo = "_reactListening" + Math.random().toString(36).slice(2);

    function Vc(t) {
        if (!t[xo]) {
            t[xo] = !0, wh.forEach(function(s) {
                s !== "selectionchange" && (Xw.has(s) || _c(s, !1, t), _c(s, !0, t))
            });
            var n = t.nodeType === 9 ? t : t.ownerDocument;
            n === null || n[xo] || (n[xo] = !0, _c("selectionchange", !1, n))
        }
    }

    function Oy(t, n, s, o) {
        switch (Jy(n)) {
            case 2:
                var u = vT;
                break;
            case 8:
                u = bT;
                break;
            default:
                u = Fc
        }
        s = u.bind(null, n, s, t), u = void 0, !nu || n !== "touchstart" && n !== "touchmove" && n !== "wheel" || (u = !0), o ? u !== void 0 ? t.addEventListener(n, s, {
            capture: !0,
            passive: u
        }) : t.addEventListener(n, s, !0) : u !== void 0 ? t.addEventListener(n, s, {
            passive: u
        }) : t.addEventListener(n, s, !1)
    }

    function zc(t, n, s, o, u) {
        var d = o;
        if ((n & 1) === 0 && (n & 2) === 0 && o !== null) t: for (;;) {
            if (o === null) return;
            var v = o.tag;
            if (v === 3 || v === 4) {
                var x = o.stateNode.containerInfo;
                if (x === u) break;
                if (v === 4)
                    for (v = o.return; v !== null;) {
                        var M = v.tag;
                        if ((M === 3 || M === 4) && v.stateNode.containerInfo === u) return;
                        v = v.return
                    }
                for (; x !== null;) {
                    if (v = ts(x), v === null) return;
                    if (M = v.tag, M === 5 || M === 6 || M === 26 || M === 27) {
                        o = d = v;
                        continue t
                    }
                    x = x.parentNode
                }
            }
            o = o.return
        }
        Lh(function() {
            var P = d,
                q = tu(s),
                Q = [];
            t: {
                var k = cm.get(t);
                if (k !== void 0) {
                    var U = _r,
                        pt = t;
                    switch (t) {
                        case "keypress":
                            if (Nr(s) === 0) break t;
                        case "keydown":
                        case "keyup":
                            U = BS;
                            break;
                        case "focusin":
                            pt = "focus", U = ru;
                            break;
                        case "focusout":
                            pt = "blur", U = ru;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            U = ru;
                            break;
                        case "click":
                            if (s.button === 2) break t;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            U = Bh;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            U = CS;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            U = qS;
                            break;
                        case rm:
                        case om:
                        case lm:
                            U = DS;
                            break;
                        case um:
                            U = YS;
                            break;
                        case "scroll":
                        case "scrollend":
                            U = AS;
                            break;
                        case "wheel":
                            U = KS;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            U = jS;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            U = Hh;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            U = FS
                    }
                    var dt = (n & 4) !== 0,
                        _t = !dt && (t === "scroll" || t === "scrollend"),
                        _ = dt ? k !== null ? k + "Capture" : null : k;
                    dt = [];
                    for (var O = P, z; O !== null;) {
                        var Y = O;
                        if (z = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || z === null || _ === null || (Y = ia(O, _), Y != null && dt.push(Ba(O, Y, z))), _t) break;
                        O = O.return
                    }
                    0 < dt.length && (k = new U(k, pt, null, s, q), Q.push({
                        event: k,
                        listeners: dt
                    }))
                }
            }
            if ((n & 7) === 0) {
                t: {
                    if (k = t === "mouseover" || t === "pointerover", U = t === "mouseout" || t === "pointerout", k && s !== Jl && (pt = s.relatedTarget || s.fromElement) && (ts(pt) || pt[Ji])) break t;
                    if ((U || k) && (k = q.window === q ? q : (k = q.ownerDocument) ? k.defaultView || k.parentWindow : window, U ? (pt = s.relatedTarget || s.toElement, U = P, pt = pt ? ts(pt) : null, pt !== null && (_t = f(pt), dt = pt.tag, pt !== _t || dt !== 5 && dt !== 27 && dt !== 6) && (pt = null)) : (U = null, pt = P), U !== pt)) {
                        if (dt = Bh, Y = "onMouseLeave", _ = "onMouseEnter", O = "mouse", (t === "pointerout" || t === "pointerover") && (dt = Hh, Y = "onPointerLeave", _ = "onPointerEnter", O = "pointer"), _t = U == null ? k : na(U), z = pt == null ? k : na(pt), k = new dt(Y, O + "leave", U, s, q), k.target = _t, k.relatedTarget = z, Y = null, ts(q) === P && (dt = new dt(_, O + "enter", pt, s, q), dt.target = z, dt.relatedTarget = _t, Y = dt), _t = Y, U && pt) e: {
                            for (dt = U, _ = pt, O = 0, z = dt; z; z = Vs(z)) O++;
                            for (z = 0, Y = _; Y; Y = Vs(Y)) z++;
                            for (; 0 < O - z;) dt = Vs(dt),
                            O--;
                            for (; 0 < z - O;) _ = Vs(_),
                            z--;
                            for (; O--;) {
                                if (dt === _ || _ !== null && dt === _.alternate) break e;
                                dt = Vs(dt), _ = Vs(_)
                            }
                            dt = null
                        }
                        else dt = null;
                        U !== null && Dy(Q, k, U, dt, !1), pt !== null && _t !== null && Dy(Q, _t, pt, dt, !0)
                    }
                }
                t: {
                    if (k = P ? na(P) : window, U = k.nodeName && k.nodeName.toLowerCase(), U === "select" || U === "input" && k.type === "file") var rt = Zh;
                    else if (Qh(k))
                        if (Ih) rt = sw;
                        else {
                            rt = nw;
                            var xt = ew
                        }
                    else U = k.nodeName,
                    !U || U.toLowerCase() !== "input" || k.type !== "checkbox" && k.type !== "radio" ? P && $l(P.elementType) && (rt = Zh) : rt = iw;
                    if (rt && (rt = rt(t, P))) {
                        Fh(Q, rt, s, q);
                        break t
                    }
                    xt && xt(t, k, P),
                    t === "focusout" && P && k.type === "number" && P.memoizedProps.value != null && Wl(k, "number", k.value)
                }
                switch (xt = P ? na(P) : window, t) {
                    case "focusin":
                        (Qh(xt) || xt.contentEditable === "true") && (cs = xt, du = P, fa = null);
                        break;
                    case "focusout":
                        fa = du = cs = null;
                        break;
                    case "mousedown":
                        hu = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        hu = !1, sm(Q, s, q);
                        break;
                    case "selectionchange":
                        if (rw) break;
                    case "keydown":
                    case "keyup":
                        sm(Q, s, q)
                }
                var ft;
                if (lu) t: {
                    switch (t) {
                        case "compositionstart":
                            var mt = "onCompositionStart";
                            break t;
                        case "compositionend":
                            mt = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            mt = "onCompositionUpdate";
                            break t
                    }
                    mt = void 0
                }
                else us ? Xh(t, s) && (mt = "onCompositionEnd") : t === "keydown" && s.keyCode === 229 && (mt = "onCompositionStart");mt && (qh && s.locale !== "ko" && (us || mt !== "onCompositionStart" ? mt === "onCompositionEnd" && us && (ft = Ph()) : (Kn = q, iu = "value" in Kn ? Kn.value : Kn.textContent, us = !0)), xt = So(P, mt), 0 < xt.length && (mt = new Uh(mt, t, null, s, q), Q.push({
                    event: mt,
                    listeners: xt
                }), ft ? mt.data = ft : (ft = Kh(s), ft !== null && (mt.data = ft)))),
                (ft = IS ? WS(t, s) : $S(t, s)) && (mt = So(P, "onBeforeInput"), 0 < mt.length && (xt = new Uh("onBeforeInput", "beforeinput", null, s, q), Q.push({
                    event: xt,
                    listeners: mt
                }), xt.data = ft)),
                qw(Q, t, P, s, q)
            }
            My(Q, n)
        })
    }

    function Ba(t, n, s) {
        return {
            instance: t,
            listener: n,
            currentTarget: s
        }
    }

    function So(t, n) {
        for (var s = n + "Capture", o = []; t !== null;) {
            var u = t,
                d = u.stateNode;
            if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || d === null || (u = ia(t, s), u != null && o.unshift(Ba(t, u, d)), u = ia(t, n), u != null && o.push(Ba(t, u, d))), t.tag === 3) return o;
            t = t.return
        }
        return []
    }

    function Vs(t) {
        if (t === null) return null;
        do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }

    function Dy(t, n, s, o, u) {
        for (var d = n._reactName, v = []; s !== null && s !== o;) {
            var x = s,
                M = x.alternate,
                P = x.stateNode;
            if (x = x.tag, M !== null && M === o) break;
            x !== 5 && x !== 26 && x !== 27 || P === null || (M = P, u ? (P = ia(s, d), P != null && v.unshift(Ba(s, P, M))) : u || (P = ia(s, d), P != null && v.push(Ba(s, P, M)))), s = s.return
        }
        v.length !== 0 && t.push({
            event: n,
            listeners: v
        })
    }
    var Kw = /\r\n?/g,
        Qw = /\u0000|\uFFFD/g;

    function Ny(t) {
        return (typeof t == "string" ? t : "" + t).replace(Kw, `
`).replace(Qw, "")
    }

    function jy(t, n) {
        return n = Ny(n), Ny(t) === n
    }

    function wo() {}

    function jt(t, n, s, o, u, d) {
        switch (s) {
            case "children":
                typeof o == "string" ? n === "body" || n === "textarea" && o === "" || rs(t, o) : (typeof o == "number" || typeof o == "bigint") && n !== "body" && rs(t, "" + o);
                break;
            case "className":
                Rr(t, "class", o);
                break;
            case "tabIndex":
                Rr(t, "tabindex", o);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                Rr(t, s, o);
                break;
            case "style":
                Vh(t, o, d);
                break;
            case "data":
                if (n !== "object") {
                    Rr(t, "data", o);
                    break
                }
            case "src":
            case "href":
                if (o === "" && (n !== "a" || s !== "href")) {
                    t.removeAttribute(s);
                    break
                }
                if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
                    t.removeAttribute(s);
                    break
                }
                o = Or("" + o), t.setAttribute(s, o);
                break;
            case "action":
            case "formAction":
                if (typeof o == "function") {
                    t.setAttribute(s, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else typeof d == "function" && (s === "formAction" ? (n !== "input" && jt(t, n, "name", u.name, u, null), jt(t, n, "formEncType", u.formEncType, u, null), jt(t, n, "formMethod", u.formMethod, u, null), jt(t, n, "formTarget", u.formTarget, u, null)) : (jt(t, n, "encType", u.encType, u, null), jt(t, n, "method", u.method, u, null), jt(t, n, "target", u.target, u, null)));
                if (o == null || typeof o == "symbol" || typeof o == "boolean") {
                    t.removeAttribute(s);
                    break
                }
                o = Or("" + o), t.setAttribute(s, o);
                break;
            case "onClick":
                o != null && (t.onclick = wo);
                break;
            case "onScroll":
                o != null && wt("scroll", t);
                break;
            case "onScrollEnd":
                o != null && wt("scrollend", t);
                break;
            case "dangerouslySetInnerHTML":
                if (o != null) {
                    if (typeof o != "object" || !("__html" in o)) throw Error(r(61));
                    if (s = o.__html, s != null) {
                        if (u.children != null) throw Error(r(60));
                        t.innerHTML = s
                    }
                }
                break;
            case "multiple":
                t.multiple = o && typeof o != "function" && typeof o != "symbol";
                break;
            case "muted":
                t.muted = o && typeof o != "function" && typeof o != "symbol";
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
                break;
            case "autoFocus":
                break;
            case "xlinkHref":
                if (o == null || typeof o == "function" || typeof o == "boolean" || typeof o == "symbol") {
                    t.removeAttribute("xlink:href");
                    break
                }
                s = Or("" + o), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", s);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                o != null && typeof o != "function" && typeof o != "symbol" ? t.setAttribute(s, "" + o) : t.removeAttribute(s);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                o && typeof o != "function" && typeof o != "symbol" ? t.setAttribute(s, "") : t.removeAttribute(s);
                break;
            case "capture":
            case "download":
                o === !0 ? t.setAttribute(s, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? t.setAttribute(s, o) : t.removeAttribute(s);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? t.setAttribute(s, o) : t.removeAttribute(s);
                break;
            case "rowSpan":
            case "start":
                o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? t.removeAttribute(s) : t.setAttribute(s, o);
                break;
            case "popover":
                wt("beforetoggle", t), wt("toggle", t), Ar(t, "popover", o);
                break;
            case "xlinkActuate":
                wn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", o);
                break;
            case "xlinkArcrole":
                wn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", o);
                break;
            case "xlinkRole":
                wn(t, "http://www.w3.org/1999/xlink", "xlink:role", o);
                break;
            case "xlinkShow":
                wn(t, "http://www.w3.org/1999/xlink", "xlink:show", o);
                break;
            case "xlinkTitle":
                wn(t, "http://www.w3.org/1999/xlink", "xlink:title", o);
                break;
            case "xlinkType":
                wn(t, "http://www.w3.org/1999/xlink", "xlink:type", o);
                break;
            case "xmlBase":
                wn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", o);
                break;
            case "xmlLang":
                wn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", o);
                break;
            case "xmlSpace":
                wn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", o);
                break;
            case "is":
                Ar(t, "is", o);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < s.length) || s[0] !== "o" && s[0] !== "O" || s[1] !== "n" && s[1] !== "N") && (s = TS.get(s) || s, Ar(t, s, o))
        }
    }

    function Lc(t, n, s, o, u, d) {
        switch (s) {
            case "style":
                Vh(t, o, d);
                break;
            case "dangerouslySetInnerHTML":
                if (o != null) {
                    if (typeof o != "object" || !("__html" in o)) throw Error(r(61));
                    if (s = o.__html, s != null) {
                        if (u.children != null) throw Error(r(60));
                        t.innerHTML = s
                    }
                }
                break;
            case "children":
                typeof o == "string" ? rs(t, o) : (typeof o == "number" || typeof o == "bigint") && rs(t, "" + o);
                break;
            case "onScroll":
                o != null && wt("scroll", t);
                break;
            case "onScrollEnd":
                o != null && wt("scrollend", t);
                break;
            case "onClick":
                o != null && (t.onclick = wo);
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                if (!Th.hasOwnProperty(s)) t: {
                    if (s[0] === "o" && s[1] === "n" && (u = s.endsWith("Capture"), n = s.slice(2, u ? s.length - 7 : void 0), d = t[ge] || null, d = d != null ? d[s] : null, typeof d == "function" && t.removeEventListener(n, d, u), typeof o == "function")) {
                        typeof d != "function" && d !== null && (s in t ? t[s] = null : t.hasAttribute(s) && t.removeAttribute(s)), t.addEventListener(n, o, u);
                        break t
                    }
                    s in t ? t[s] = o : o === !0 ? t.setAttribute(s, "") : Ar(t, s, o)
                }
        }
    }

    function re(t, n, s) {
        switch (n) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                wt("error", t), wt("load", t);
                var o = !1,
                    u = !1,
                    d;
                for (d in s)
                    if (s.hasOwnProperty(d)) {
                        var v = s[d];
                        if (v != null) switch (d) {
                            case "src":
                                o = !0;
                                break;
                            case "srcSet":
                                u = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(r(137, n));
                            default:
                                jt(t, n, d, v, s, null)
                        }
                    }
                u && jt(t, n, "srcSet", s.srcSet, s, null), o && jt(t, n, "src", s.src, s, null);
                return;
            case "input":
                wt("invalid", t);
                var x = d = v = u = null,
                    M = null,
                    P = null;
                for (o in s)
                    if (s.hasOwnProperty(o)) {
                        var q = s[o];
                        if (q != null) switch (o) {
                            case "name":
                                u = q;
                                break;
                            case "type":
                                v = q;
                                break;
                            case "checked":
                                M = q;
                                break;
                            case "defaultChecked":
                                P = q;
                                break;
                            case "value":
                                d = q;
                                break;
                            case "defaultValue":
                                x = q;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (q != null) throw Error(r(137, n));
                                break;
                            default:
                                jt(t, n, o, q, s, null)
                        }
                    }
                Dh(t, d, x, M, P, v, u, !1), Cr(t);
                return;
            case "select":
                wt("invalid", t), o = v = d = null;
                for (u in s)
                    if (s.hasOwnProperty(u) && (x = s[u], x != null)) switch (u) {
                        case "value":
                            d = x;
                            break;
                        case "defaultValue":
                            v = x;
                            break;
                        case "multiple":
                            o = x;
                        default:
                            jt(t, n, u, x, s, null)
                    }
                n = d, s = v, t.multiple = !!o, n != null ? as(t, !!o, n, !1) : s != null && as(t, !!o, s, !0);
                return;
            case "textarea":
                wt("invalid", t), d = u = o = null;
                for (v in s)
                    if (s.hasOwnProperty(v) && (x = s[v], x != null)) switch (v) {
                        case "value":
                            o = x;
                            break;
                        case "defaultValue":
                            u = x;
                            break;
                        case "children":
                            d = x;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (x != null) throw Error(r(91));
                            break;
                        default:
                            jt(t, n, v, x, s, null)
                    }
                jh(t, o, u, d), Cr(t);
                return;
            case "option":
                for (M in s) s.hasOwnProperty(M) && (o = s[M], o != null) && (M === "selected" ? t.selected = o && typeof o != "function" && typeof o != "symbol" : jt(t, n, M, o, s, null));
                return;
            case "dialog":
                wt("beforetoggle", t), wt("toggle", t), wt("cancel", t), wt("close", t);
                break;
            case "iframe":
            case "object":
                wt("load", t);
                break;
            case "video":
            case "audio":
                for (o = 0; o < ka.length; o++) wt(ka[o], t);
                break;
            case "image":
                wt("error", t), wt("load", t);
                break;
            case "details":
                wt("toggle", t);
                break;
            case "embed":
            case "source":
            case "link":
                wt("error", t), wt("load", t);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (P in s)
                    if (s.hasOwnProperty(P) && (o = s[P], o != null)) switch (P) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(r(137, n));
                        default:
                            jt(t, n, P, o, s, null)
                    }
                return;
            default:
                if ($l(n)) {
                    for (q in s) s.hasOwnProperty(q) && (o = s[q], o !== void 0 && Lc(t, n, q, o, s, void 0));
                    return
                }
        }
        for (x in s) s.hasOwnProperty(x) && (o = s[x], o != null && jt(t, n, x, o, s, null))
    }

    function Fw(t, n, s, o) {
        switch (n) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "input":
                var u = null,
                    d = null,
                    v = null,
                    x = null,
                    M = null,
                    P = null,
                    q = null;
                for (U in s) {
                    var Q = s[U];
                    if (s.hasOwnProperty(U) && Q != null) switch (U) {
                        case "checked":
                            break;
                        case "value":
                            break;
                        case "defaultValue":
                            M = Q;
                        default:
                            o.hasOwnProperty(U) || jt(t, n, U, null, o, Q)
                    }
                }
                for (var k in o) {
                    var U = o[k];
                    if (Q = s[k], o.hasOwnProperty(k) && (U != null || Q != null)) switch (k) {
                        case "type":
                            d = U;
                            break;
                        case "name":
                            u = U;
                            break;
                        case "checked":
                            P = U;
                            break;
                        case "defaultChecked":
                            q = U;
                            break;
                        case "value":
                            v = U;
                            break;
                        case "defaultValue":
                            x = U;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (U != null) throw Error(r(137, n));
                            break;
                        default:
                            U !== Q && jt(t, n, k, U, o, Q)
                    }
                }
                Il(t, v, x, M, P, q, d, u);
                return;
            case "select":
                U = v = x = k = null;
                for (d in s)
                    if (M = s[d], s.hasOwnProperty(d) && M != null) switch (d) {
                        case "value":
                            break;
                        case "multiple":
                            U = M;
                        default:
                            o.hasOwnProperty(d) || jt(t, n, d, null, o, M)
                    }
                for (u in o)
                    if (d = o[u], M = s[u], o.hasOwnProperty(u) && (d != null || M != null)) switch (u) {
                        case "value":
                            k = d;
                            break;
                        case "defaultValue":
                            x = d;
                            break;
                        case "multiple":
                            v = d;
                        default:
                            d !== M && jt(t, n, u, d, o, M)
                    }
                n = x, s = v, o = U, k != null ? as(t, !!s, k, !1) : !!o != !!s && (n != null ? as(t, !!s, n, !0) : as(t, !!s, s ? [] : "", !1));
                return;
            case "textarea":
                U = k = null;
                for (x in s)
                    if (u = s[x], s.hasOwnProperty(x) && u != null && !o.hasOwnProperty(x)) switch (x) {
                        case "value":
                            break;
                        case "children":
                            break;
                        default:
                            jt(t, n, x, null, o, u)
                    }
                for (v in o)
                    if (u = o[v], d = s[v], o.hasOwnProperty(v) && (u != null || d != null)) switch (v) {
                        case "value":
                            k = u;
                            break;
                        case "defaultValue":
                            U = u;
                            break;
                        case "children":
                            break;
                        case "dangerouslySetInnerHTML":
                            if (u != null) throw Error(r(91));
                            break;
                        default:
                            u !== d && jt(t, n, v, u, o, d)
                    }
                Nh(t, k, U);
                return;
            case "option":
                for (var pt in s) k = s[pt], s.hasOwnProperty(pt) && k != null && !o.hasOwnProperty(pt) && (pt === "selected" ? t.selected = !1 : jt(t, n, pt, null, o, k));
                for (M in o) k = o[M], U = s[M], o.hasOwnProperty(M) && k !== U && (k != null || U != null) && (M === "selected" ? t.selected = k && typeof k != "function" && typeof k != "symbol" : jt(t, n, M, k, o, U));
                return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
                for (var dt in s) k = s[dt], s.hasOwnProperty(dt) && k != null && !o.hasOwnProperty(dt) && jt(t, n, dt, null, o, k);
                for (P in o)
                    if (k = o[P], U = s[P], o.hasOwnProperty(P) && k !== U && (k != null || U != null)) switch (P) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (k != null) throw Error(r(137, n));
                            break;
                        default:
                            jt(t, n, P, k, o, U)
                    }
                return;
            default:
                if ($l(n)) {
                    for (var _t in s) k = s[_t], s.hasOwnProperty(_t) && k !== void 0 && !o.hasOwnProperty(_t) && Lc(t, n, _t, void 0, o, k);
                    for (q in o) k = o[q], U = s[q], !o.hasOwnProperty(q) || k === U || k === void 0 && U === void 0 || Lc(t, n, q, k, o, U);
                    return
                }
        }
        for (var _ in s) k = s[_], s.hasOwnProperty(_) && k != null && !o.hasOwnProperty(_) && jt(t, n, _, null, o, k);
        for (Q in o) k = o[Q], U = s[Q], !o.hasOwnProperty(Q) || k === U || k == null && U == null || jt(t, n, Q, k, o, U)
    }
    var Pc = null,
        kc = null;

    function To(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }

    function _y(t) {
        switch (t) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }

    function Vy(t, n) {
        if (t === 0) switch (n) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
        }
        return t === 1 && n === "foreignObject" ? 0 : t
    }

    function Bc(t, n) {
        return t === "textarea" || t === "noscript" || typeof n.children == "string" || typeof n.children == "number" || typeof n.children == "bigint" || typeof n.dangerouslySetInnerHTML == "object" && n.dangerouslySetInnerHTML !== null && n.dangerouslySetInnerHTML.__html != null
    }
    var Uc = null;

    function Zw() {
        var t = window.event;
        return t && t.type === "popstate" ? t === Uc ? !1 : (Uc = t, !0) : (Uc = null, !1)
    }
    var zy = typeof setTimeout == "function" ? setTimeout : void 0,
        Iw = typeof clearTimeout == "function" ? clearTimeout : void 0,
        Ly = typeof Promise == "function" ? Promise : void 0,
        Ww = typeof queueMicrotask == "function" ? queueMicrotask : typeof Ly < "u" ? function(t) {
            return Ly.resolve(null).then(t).catch($w)
        } : zy;

    function $w(t) {
        setTimeout(function() {
            throw t
        })
    }

    function li(t) {
        return t === "head"
    }

    function Py(t, n) {
        var s = n,
            o = 0,
            u = 0;
        do {
            var d = s.nextSibling;
            if (t.removeChild(s), d && d.nodeType === 8)
                if (s = d.data, s === "/$") {
                    if (0 < o && 8 > o) {
                        s = o;
                        var v = t.ownerDocument;
                        if (s & 1 && Ua(v.documentElement), s & 2 && Ua(v.body), s & 4)
                            for (s = v.head, Ua(s), v = s.firstChild; v;) {
                                var x = v.nextSibling,
                                    M = v.nodeName;
                                v[ea] || M === "SCRIPT" || M === "STYLE" || M === "LINK" && v.rel.toLowerCase() === "stylesheet" || s.removeChild(v), v = x
                            }
                    }
                    if (u === 0) {
                        t.removeChild(d), Fa(n);
                        return
                    }
                    u--
                } else s === "$" || s === "$?" || s === "$!" ? u++ : o = s.charCodeAt(0) - 48;
            else o = 0;
            s = d
        } while (s);
        Fa(n)
    }

    function Hc(t) {
        var n = t.firstChild;
        for (n && n.nodeType === 10 && (n = n.nextSibling); n;) {
            var s = n;
            switch (n = n.nextSibling, s.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    Hc(s), Kl(s);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (s.rel.toLowerCase() === "stylesheet") continue
            }
            t.removeChild(s)
        }
    }

    function Jw(t, n, s, o) {
        for (; t.nodeType === 1;) {
            var u = s;
            if (t.nodeName.toLowerCase() !== n.toLowerCase()) {
                if (!o && (t.nodeName !== "INPUT" || t.type !== "hidden")) break
            } else if (o) {
                if (!t[ea]) switch (n) {
                    case "meta":
                        if (!t.hasAttribute("itemprop")) break;
                        return t;
                    case "link":
                        if (d = t.getAttribute("rel"), d === "stylesheet" && t.hasAttribute("data-precedence")) break;
                        if (d !== u.rel || t.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || t.getAttribute("title") !== (u.title == null ? null : u.title)) break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence")) break;
                        return t;
                    case "script":
                        if (d = t.getAttribute("src"), (d !== (u.src == null ? null : u.src) || t.getAttribute("type") !== (u.type == null ? null : u.type) || t.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && d && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
                        return t;
                    default:
                        return t
                }
            } else if (n === "input" && t.type === "hidden") {
                var d = u.name == null ? null : "" + u.name;
                if (u.type === "hidden" && t.getAttribute("name") === d) return t
            } else return t;
            if (t = We(t.nextSibling), t === null) break
        }
        return null
    }

    function tT(t, n, s) {
        if (n === "") return null;
        for (; t.nodeType !== 3;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !s || (t = We(t.nextSibling), t === null)) return null;
        return t
    }

    function qc(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState === "complete"
    }

    function eT(t, n) {
        var s = t.ownerDocument;
        if (t.data !== "$?" || s.readyState === "complete") n();
        else {
            var o = function() {
                n(), s.removeEventListener("DOMContentLoaded", o)
            };
            s.addEventListener("DOMContentLoaded", o), t._reactRetry = o
        }
    }

    function We(t) {
        for (; t != null; t = t.nextSibling) {
            var n = t.nodeType;
            if (n === 1 || n === 3) break;
            if (n === 8) {
                if (n = t.data, n === "$" || n === "$!" || n === "$?" || n === "F!" || n === "F") break;
                if (n === "/$") return null
            }
        }
        return t
    }
    var Gc = null;

    function ky(t) {
        t = t.previousSibling;
        for (var n = 0; t;) {
            if (t.nodeType === 8) {
                var s = t.data;
                if (s === "$" || s === "$!" || s === "$?") {
                    if (n === 0) return t;
                    n--
                } else s === "/$" && n++
            }
            t = t.previousSibling
        }
        return null
    }

    function By(t, n, s) {
        switch (n = To(s), t) {
            case "html":
                if (t = n.documentElement, !t) throw Error(r(452));
                return t;
            case "head":
                if (t = n.head, !t) throw Error(r(453));
                return t;
            case "body":
                if (t = n.body, !t) throw Error(r(454));
                return t;
            default:
                throw Error(r(451))
        }
    }

    function Ua(t) {
        for (var n = t.attributes; n.length;) t.removeAttributeNode(n[0]);
        Kl(t)
    }
    var Xe = new Map,
        Uy = new Set;

    function Eo(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var Ln = F.d;
    F.d = {
        f: nT,
        r: iT,
        D: sT,
        C: aT,
        L: rT,
        m: oT,
        X: uT,
        S: lT,
        M: cT
    };

    function nT() {
        var t = Ln.f(),
            n = po();
        return t || n
    }

    function iT(t) {
        var n = es(t);
        n !== null && n.tag === 5 && n.type === "form" ? rp(n) : Ln.r(t)
    }
    var zs = typeof document > "u" ? null : document;

    function Hy(t, n, s) {
        var o = zs;
        if (o && typeof n == "string" && n) {
            var u = ke(n);
            u = 'link[rel="' + t + '"][href="' + u + '"]', typeof s == "string" && (u += '[crossorigin="' + s + '"]'), Uy.has(u) || (Uy.add(u), t = {
                rel: t,
                crossOrigin: s,
                href: n
            }, o.querySelector(u) === null && (n = o.createElement("link"), re(n, "link", t), te(n), o.head.appendChild(n)))
        }
    }

    function sT(t) {
        Ln.D(t), Hy("dns-prefetch", t, null)
    }

    function aT(t, n) {
        Ln.C(t, n), Hy("preconnect", t, n)
    }

    function rT(t, n, s) {
        Ln.L(t, n, s);
        var o = zs;
        if (o && t && n) {
            var u = 'link[rel="preload"][as="' + ke(n) + '"]';
            n === "image" && s && s.imageSrcSet ? (u += '[imagesrcset="' + ke(s.imageSrcSet) + '"]', typeof s.imageSizes == "string" && (u += '[imagesizes="' + ke(s.imageSizes) + '"]')) : u += '[href="' + ke(t) + '"]';
            var d = u;
            switch (n) {
                case "style":
                    d = Ls(t);
                    break;
                case "script":
                    d = Ps(t)
            }
            Xe.has(d) || (t = y({
                rel: "preload",
                href: n === "image" && s && s.imageSrcSet ? void 0 : t,
                as: n
            }, s), Xe.set(d, t), o.querySelector(u) !== null || n === "style" && o.querySelector(Ha(d)) || n === "script" && o.querySelector(qa(d)) || (n = o.createElement("link"), re(n, "link", t), te(n), o.head.appendChild(n)))
        }
    }

    function oT(t, n) {
        Ln.m(t, n);
        var s = zs;
        if (s && t) {
            var o = n && typeof n.as == "string" ? n.as : "script",
                u = 'link[rel="modulepreload"][as="' + ke(o) + '"][href="' + ke(t) + '"]',
                d = u;
            switch (o) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    d = Ps(t)
            }
            if (!Xe.has(d) && (t = y({
                    rel: "modulepreload",
                    href: t
                }, n), Xe.set(d, t), s.querySelector(u) === null)) {
                switch (o) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (s.querySelector(qa(d))) return
                }
                o = s.createElement("link"), re(o, "link", t), te(o), s.head.appendChild(o)
            }
        }
    }

    function lT(t, n, s) {
        Ln.S(t, n, s);
        var o = zs;
        if (o && t) {
            var u = ns(o).hoistableStyles,
                d = Ls(t);
            n = n || "default";
            var v = u.get(d);
            if (!v) {
                var x = {
                    loading: 0,
                    preload: null
                };
                if (v = o.querySelector(Ha(d))) x.loading = 5;
                else {
                    t = y({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": n
                    }, s), (s = Xe.get(d)) && Yc(t, s);
                    var M = v = o.createElement("link");
                    te(M), re(M, "link", t), M._p = new Promise(function(P, q) {
                        M.onload = P, M.onerror = q
                    }), M.addEventListener("load", function() {
                        x.loading |= 1
                    }), M.addEventListener("error", function() {
                        x.loading |= 2
                    }), x.loading |= 4, Ao(v, n, o)
                }
                v = {
                    type: "stylesheet",
                    instance: v,
                    count: 1,
                    state: x
                }, u.set(d, v)
            }
        }
    }

    function uT(t, n) {
        Ln.X(t, n);
        var s = zs;
        if (s && t) {
            var o = ns(s).hoistableScripts,
                u = Ps(t),
                d = o.get(u);
            d || (d = s.querySelector(qa(u)), d || (t = y({
                src: t,
                async: !0
            }, n), (n = Xe.get(u)) && Xc(t, n), d = s.createElement("script"), te(d), re(d, "link", t), s.head.appendChild(d)), d = {
                type: "script",
                instance: d,
                count: 1,
                state: null
            }, o.set(u, d))
        }
    }

    function cT(t, n) {
        Ln.M(t, n);
        var s = zs;
        if (s && t) {
            var o = ns(s).hoistableScripts,
                u = Ps(t),
                d = o.get(u);
            d || (d = s.querySelector(qa(u)), d || (t = y({
                src: t,
                async: !0,
                type: "module"
            }, n), (n = Xe.get(u)) && Xc(t, n), d = s.createElement("script"), te(d), re(d, "link", t), s.head.appendChild(d)), d = {
                type: "script",
                instance: d,
                count: 1,
                state: null
            }, o.set(u, d))
        }
    }

    function qy(t, n, s, o) {
        var u = (u = lt.current) ? Eo(u) : null;
        if (!u) throw Error(r(446));
        switch (t) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof s.precedence == "string" && typeof s.href == "string" ? (n = Ls(s.href), s = ns(u).hoistableStyles, o = s.get(n), o || (o = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                }, s.set(n, o)), o) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (s.rel === "stylesheet" && typeof s.href == "string" && typeof s.precedence == "string") {
                    t = Ls(s.href);
                    var d = ns(u).hoistableStyles,
                        v = d.get(t);
                    if (v || (u = u.ownerDocument || u, v = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, d.set(t, v), (d = u.querySelector(Ha(t))) && !d._p && (v.instance = d, v.state.loading = 5), Xe.has(t) || (s = {
                            rel: "preload",
                            as: "style",
                            href: s.href,
                            crossOrigin: s.crossOrigin,
                            integrity: s.integrity,
                            media: s.media,
                            hrefLang: s.hrefLang,
                            referrerPolicy: s.referrerPolicy
                        }, Xe.set(t, s), d || fT(u, t, s, v.state))), n && o === null) throw Error(r(528, ""));
                    return v
                }
                if (n && o !== null) throw Error(r(529, ""));
                return null;
            case "script":
                return n = s.async, s = s.src, typeof s == "string" && n && typeof n != "function" && typeof n != "symbol" ? (n = Ps(s), s = ns(u).hoistableScripts, o = s.get(n), o || (o = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                }, s.set(n, o)), o) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(r(444, t))
        }
    }

    function Ls(t) {
        return 'href="' + ke(t) + '"'
    }

    function Ha(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }

    function Gy(t) {
        return y({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }

    function fT(t, n, s, o) {
        t.querySelector('link[rel="preload"][as="style"][' + n + "]") ? o.loading = 1 : (n = t.createElement("link"), o.preload = n, n.addEventListener("load", function() {
            return o.loading |= 1
        }), n.addEventListener("error", function() {
            return o.loading |= 2
        }), re(n, "link", s), te(n), t.head.appendChild(n))
    }

    function Ps(t) {
        return '[src="' + ke(t) + '"]'
    }

    function qa(t) {
        return "script[async]" + t
    }

    function Yy(t, n, s) {
        if (n.count++, n.instance === null) switch (n.type) {
            case "style":
                var o = t.querySelector('style[data-href~="' + ke(s.href) + '"]');
                if (o) return n.instance = o, te(o), o;
                var u = y({}, s, {
                    "data-href": s.href,
                    "data-precedence": s.precedence,
                    href: null,
                    precedence: null
                });
                return o = (t.ownerDocument || t).createElement("style"), te(o), re(o, "style", u), Ao(o, s.precedence, t), n.instance = o;
            case "stylesheet":
                u = Ls(s.href);
                var d = t.querySelector(Ha(u));
                if (d) return n.state.loading |= 4, n.instance = d, te(d), d;
                o = Gy(s), (u = Xe.get(u)) && Yc(o, u), d = (t.ownerDocument || t).createElement("link"), te(d);
                var v = d;
                return v._p = new Promise(function(x, M) {
                    v.onload = x, v.onerror = M
                }), re(d, "link", o), n.state.loading |= 4, Ao(d, s.precedence, t), n.instance = d;
            case "script":
                return d = Ps(s.src), (u = t.querySelector(qa(d))) ? (n.instance = u, te(u), u) : (o = s, (u = Xe.get(d)) && (o = y({}, s), Xc(o, u)), t = t.ownerDocument || t, u = t.createElement("script"), te(u), re(u, "link", o), t.head.appendChild(u), n.instance = u);
            case "void":
                return null;
            default:
                throw Error(r(443, n.type))
        } else n.type === "stylesheet" && (n.state.loading & 4) === 0 && (o = n.instance, n.state.loading |= 4, Ao(o, s.precedence, t));
        return n.instance
    }

    function Ao(t, n, s) {
        for (var o = s.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), u = o.length ? o[o.length - 1] : null, d = u, v = 0; v < o.length; v++) {
            var x = o[v];
            if (x.dataset.precedence === n) d = x;
            else if (d !== u) break
        }
        d ? d.parentNode.insertBefore(t, d.nextSibling) : (n = s.nodeType === 9 ? s.head : s, n.insertBefore(t, n.firstChild))
    }

    function Yc(t, n) {
        t.crossOrigin == null && (t.crossOrigin = n.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy), t.title == null && (t.title = n.title)
    }

    function Xc(t, n) {
        t.crossOrigin == null && (t.crossOrigin = n.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = n.referrerPolicy), t.integrity == null && (t.integrity = n.integrity)
    }
    var Ro = null;

    function Xy(t, n, s) {
        if (Ro === null) {
            var o = new Map,
                u = Ro = new Map;
            u.set(s, o)
        } else u = Ro, o = u.get(s), o || (o = new Map, u.set(s, o));
        if (o.has(t)) return o;
        for (o.set(t, null), s = s.getElementsByTagName(t), u = 0; u < s.length; u++) {
            var d = s[u];
            if (!(d[ea] || d[ue] || t === "link" && d.getAttribute("rel") === "stylesheet") && d.namespaceURI !== "http://www.w3.org/2000/svg") {
                var v = d.getAttribute(n) || "";
                v = t + v;
                var x = o.get(v);
                x ? x.push(d) : o.set(v, [d])
            }
        }
        return o
    }

    function Ky(t, n, s) {
        t = t.ownerDocument || t, t.head.insertBefore(s, n === "title" ? t.querySelector("head > title") : null)
    }

    function dT(t, n, s) {
        if (s === 1 || n.itemProp != null) return !1;
        switch (t) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof n.precedence != "string" || typeof n.href != "string" || n.href === "") break;
                return !0;
            case "link":
                if (typeof n.rel != "string" || typeof n.href != "string" || n.href === "" || n.onLoad || n.onError) break;
                return n.rel === "stylesheet" ? (t = n.disabled, typeof n.precedence == "string" && t == null) : !0;
            case "script":
                if (n.async && typeof n.async != "function" && typeof n.async != "symbol" && !n.onLoad && !n.onError && n.src && typeof n.src == "string") return !0
        }
        return !1
    }

    function Qy(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }
    var Ga = null;

    function hT() {}

    function mT(t, n, s) {
        if (Ga === null) throw Error(r(475));
        var o = Ga;
        if (n.type === "stylesheet" && (typeof s.media != "string" || matchMedia(s.media).matches !== !1) && (n.state.loading & 4) === 0) {
            if (n.instance === null) {
                var u = Ls(s.href),
                    d = t.querySelector(Ha(u));
                if (d) {
                    t = d._p, t !== null && typeof t == "object" && typeof t.then == "function" && (o.count++, o = Co.bind(o), t.then(o, o)), n.state.loading |= 4, n.instance = d, te(d);
                    return
                }
                d = t.ownerDocument || t, s = Gy(s), (u = Xe.get(u)) && Yc(s, u), d = d.createElement("link"), te(d);
                var v = d;
                v._p = new Promise(function(x, M) {
                    v.onload = x, v.onerror = M
                }), re(d, "link", s), n.instance = d
            }
            o.stylesheets === null && (o.stylesheets = new Map), o.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (o.count++, n = Co.bind(o), t.addEventListener("load", n), t.addEventListener("error", n))
        }
    }

    function pT() {
        if (Ga === null) throw Error(r(475));
        var t = Ga;
        return t.stylesheets && t.count === 0 && Kc(t, t.stylesheets), 0 < t.count ? function(n) {
            var s = setTimeout(function() {
                if (t.stylesheets && Kc(t, t.stylesheets), t.unsuspend) {
                    var o = t.unsuspend;
                    t.unsuspend = null, o()
                }
            }, 6e4);
            return t.unsuspend = n,
                function() {
                    t.unsuspend = null, clearTimeout(s)
                }
        } : null
    }

    function Co() {
        if (this.count--, this.count === 0) {
            if (this.stylesheets) Kc(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null, t()
            }
        }
    }
    var Mo = null;

    function Kc(t, n) {
        t.stylesheets = null, t.unsuspend !== null && (t.count++, Mo = new Map, n.forEach(yT, t), Mo = null, Co.call(t))
    }

    function yT(t, n) {
        if (!(n.state.loading & 4)) {
            var s = Mo.get(t);
            if (s) var o = s.get(null);
            else {
                s = new Map, Mo.set(t, s);
                for (var u = t.querySelectorAll("link[data-precedence],style[data-precedence]"), d = 0; d < u.length; d++) {
                    var v = u[d];
                    (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (s.set(v.dataset.precedence, v), o = v)
                }
                o && s.set(null, o)
            }
            u = n.instance, v = u.getAttribute("data-precedence"), d = s.get(v) || o, d === o && s.set(null, u), s.set(v, u), this.count++, o = Co.bind(this), u.addEventListener("load", o), u.addEventListener("error", o), d ? d.parentNode.insertBefore(u, d.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(u, t.firstChild)), n.state.loading |= 4
        }
    }
    var Ya = {
        $$typeof: j,
        Provider: null,
        Consumer: null,
        _currentValue: K,
        _currentValue2: K,
        _threadCount: 0
    };

    function gT(t, n, s, o, u, d, v, x) {
        this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = ql(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = ql(0), this.hiddenUpdates = ql(null), this.identifierPrefix = o, this.onUncaughtError = u, this.onCaughtError = d, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = x, this.incompleteTransitions = new Map
    }

    function Fy(t, n, s, o, u, d, v, x, M, P, q, Q) {
        return t = new gT(t, n, s, v, x, M, P, Q), n = 1, d === !0 && (n |= 24), d = Ce(3, null, null, n), t.current = d, d.stateNode = t, n = Cu(), n.refCount++, t.pooledCache = n, n.refCount++, d.memoizedState = {
            element: o,
            isDehydrated: s,
            cache: n
        }, Nu(d), t
    }

    function Zy(t) {
        return t ? (t = ms, t) : ms
    }

    function Iy(t, n, s, o, u, d) {
        u = Zy(u), o.context === null ? o.context = u : o.pendingContext = u, o = Zn(n), o.payload = {
            element: s
        }, d = d === void 0 ? null : d, d !== null && (o.callback = d), s = In(t, o, n), s !== null && (je(s, t, n), xa(s, t, n))
    }

    function Wy(t, n) {
        if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
            var s = t.retryLane;
            t.retryLane = s !== 0 && s < n ? s : n
        }
    }

    function Qc(t, n) {
        Wy(t, n), (t = t.alternate) && Wy(t, n)
    }

    function $y(t) {
        if (t.tag === 13) {
            var n = hs(t, 67108864);
            n !== null && je(n, t, 67108864), Qc(t, 67108864)
        }
    }
    var Oo = !0;

    function vT(t, n, s, o) {
        var u = V.T;
        V.T = null;
        var d = F.p;
        try {
            F.p = 2, Fc(t, n, s, o)
        } finally {
            F.p = d, V.T = u
        }
    }

    function bT(t, n, s, o) {
        var u = V.T;
        V.T = null;
        var d = F.p;
        try {
            F.p = 8, Fc(t, n, s, o)
        } finally {
            F.p = d, V.T = u
        }
    }

    function Fc(t, n, s, o) {
        if (Oo) {
            var u = Zc(o);
            if (u === null) zc(t, n, o, Do, s), tg(t, o);
            else if (ST(u, t, n, s, o)) o.stopPropagation();
            else if (tg(t, o), n & 4 && -1 < xT.indexOf(t)) {
                for (; u !== null;) {
                    var d = es(u);
                    if (d !== null) switch (d.tag) {
                        case 3:
                            if (d = d.stateNode, d.current.memoizedState.isDehydrated) {
                                var v = Ei(d.pendingLanes);
                                if (v !== 0) {
                                    var x = d;
                                    for (x.pendingLanes |= 2, x.entangledLanes |= 2; v;) {
                                        var M = 1 << 31 - Ae(v);
                                        x.entanglements[1] |= M, v &= ~M
                                    }
                                    dn(d), (Ot & 6) === 0 && (ho = on() + 500, Pa(0))
                                }
                            }
                            break;
                        case 13:
                            x = hs(d, 2), x !== null && je(x, d, 2), po(), Qc(d, 2)
                    }
                    if (d = Zc(o), d === null && zc(t, n, o, Do, s), d === u) break;
                    u = d
                }
                u !== null && o.stopPropagation()
            } else zc(t, n, o, null, s)
        }
    }

    function Zc(t) {
        return t = tu(t), Ic(t)
    }
    var Do = null;

    function Ic(t) {
        if (Do = null, t = ts(t), t !== null) {
            var n = f(t);
            if (n === null) t = null;
            else {
                var s = n.tag;
                if (s === 13) {
                    if (t = c(n), t !== null) return t;
                    t = null
                } else if (s === 3) {
                    if (n.stateNode.current.memoizedState.isDehydrated) return n.tag === 3 ? n.stateNode.containerInfo : null;
                    t = null
                } else n !== t && (t = null)
            }
        }
        return Do = t, null
    }

    function Jy(t) {
        switch (t) {
            case "beforetoggle":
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
            case "toggle":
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
                return 2;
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
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (aS()) {
                    case hh:
                        return 2;
                    case mh:
                        return 8;
                    case Sr:
                    case rS:
                        return 32;
                    case ph:
                        return 268435456;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var Wc = !1,
        ui = null,
        ci = null,
        fi = null,
        Xa = new Map,
        Ka = new Map,
        di = [],
        xT = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function tg(t, n) {
        switch (t) {
            case "focusin":
            case "focusout":
                ui = null;
                break;
            case "dragenter":
            case "dragleave":
                ci = null;
                break;
            case "mouseover":
            case "mouseout":
                fi = null;
                break;
            case "pointerover":
            case "pointerout":
                Xa.delete(n.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                Ka.delete(n.pointerId)
        }
    }

    function Qa(t, n, s, o, u, d) {
        return t === null || t.nativeEvent !== d ? (t = {
            blockedOn: n,
            domEventName: s,
            eventSystemFlags: o,
            nativeEvent: d,
            targetContainers: [u]
        }, n !== null && (n = es(n), n !== null && $y(n)), t) : (t.eventSystemFlags |= o, n = t.targetContainers, u !== null && n.indexOf(u) === -1 && n.push(u), t)
    }

    function ST(t, n, s, o, u) {
        switch (n) {
            case "focusin":
                return ui = Qa(ui, t, n, s, o, u), !0;
            case "dragenter":
                return ci = Qa(ci, t, n, s, o, u), !0;
            case "mouseover":
                return fi = Qa(fi, t, n, s, o, u), !0;
            case "pointerover":
                var d = u.pointerId;
                return Xa.set(d, Qa(Xa.get(d) || null, t, n, s, o, u)), !0;
            case "gotpointercapture":
                return d = u.pointerId, Ka.set(d, Qa(Ka.get(d) || null, t, n, s, o, u)), !0
        }
        return !1
    }

    function eg(t) {
        var n = ts(t.target);
        if (n !== null) {
            var s = f(n);
            if (s !== null) {
                if (n = s.tag, n === 13) {
                    if (n = c(s), n !== null) {
                        t.blockedOn = n, mS(t.priority, function() {
                            if (s.tag === 13) {
                                var o = Ne();
                                o = Gl(o);
                                var u = hs(s, o);
                                u !== null && je(u, s, o), Qc(s, o)
                            }
                        });
                        return
                    }
                } else if (n === 3 && s.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }

    function No(t) {
        if (t.blockedOn !== null) return !1;
        for (var n = t.targetContainers; 0 < n.length;) {
            var s = Zc(t.nativeEvent);
            if (s === null) {
                s = t.nativeEvent;
                var o = new s.constructor(s.type, s);
                Jl = o, s.target.dispatchEvent(o), Jl = null
            } else return n = es(s), n !== null && $y(n), t.blockedOn = s, !1;
            n.shift()
        }
        return !0
    }

    function ng(t, n, s) {
        No(t) && s.delete(n)
    }

    function wT() {
        Wc = !1, ui !== null && No(ui) && (ui = null), ci !== null && No(ci) && (ci = null), fi !== null && No(fi) && (fi = null), Xa.forEach(ng), Ka.forEach(ng)
    }

    function jo(t, n) {
        t.blockedOn === n && (t.blockedOn = null, Wc || (Wc = !0, e.unstable_scheduleCallback(e.unstable_NormalPriority, wT)))
    }
    var _o = null;

    function ig(t) {
        _o !== t && (_o = t, e.unstable_scheduleCallback(e.unstable_NormalPriority, function() {
            _o === t && (_o = null);
            for (var n = 0; n < t.length; n += 3) {
                var s = t[n],
                    o = t[n + 1],
                    u = t[n + 2];
                if (typeof o != "function") {
                    if (Ic(o || s) === null) continue;
                    break
                }
                var d = es(s);
                d !== null && (t.splice(n, 3), n -= 3, Iu(d, {
                    pending: !0,
                    data: u,
                    method: s.method,
                    action: o
                }, o, u))
            }
        }))
    }

    function Fa(t) {
        function n(M) {
            return jo(M, t)
        }
        ui !== null && jo(ui, t), ci !== null && jo(ci, t), fi !== null && jo(fi, t), Xa.forEach(n), Ka.forEach(n);
        for (var s = 0; s < di.length; s++) {
            var o = di[s];
            o.blockedOn === t && (o.blockedOn = null)
        }
        for (; 0 < di.length && (s = di[0], s.blockedOn === null);) eg(s), s.blockedOn === null && di.shift();
        if (s = (t.ownerDocument || t).$$reactFormReplay, s != null)
            for (o = 0; o < s.length; o += 3) {
                var u = s[o],
                    d = s[o + 1],
                    v = u[ge] || null;
                if (typeof d == "function") v || ig(s);
                else if (v) {
                    var x = null;
                    if (d && d.hasAttribute("formAction")) {
                        if (u = d, v = d[ge] || null) x = v.formAction;
                        else if (Ic(u) !== null) continue
                    } else x = v.action;
                    typeof x == "function" ? s[o + 1] = x : (s.splice(o, 3), o -= 3), ig(s)
                }
            }
    }

    function $c(t) {
        this._internalRoot = t
    }
    Vo.prototype.render = $c.prototype.render = function(t) {
        var n = this._internalRoot;
        if (n === null) throw Error(r(409));
        var s = n.current,
            o = Ne();
        Iy(s, o, t, n, null, null)
    }, Vo.prototype.unmount = $c.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var n = t.containerInfo;
            Iy(t.current, 2, null, t, null, null), po(), n[Ji] = null
        }
    };

    function Vo(t) {
        this._internalRoot = t
    }
    Vo.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var n = xh();
            t = {
                blockedOn: null,
                target: t,
                priority: n
            };
            for (var s = 0; s < di.length && n !== 0 && n < di[s].priority; s++);
            di.splice(s, 0, t), s === 0 && eg(t)
        }
    };
    var sg = i.version;
    if (sg !== "19.1.0") throw Error(r(527, sg, "19.1.0"));
    F.findDOMNode = function(t) {
        var n = t._reactInternals;
        if (n === void 0) throw typeof t.render == "function" ? Error(r(188)) : (t = Object.keys(t).join(","), Error(r(268, t)));
        return t = p(n), t = t !== null ? m(t) : null, t = t === null ? null : t.stateNode, t
    };
    var TT = {
        bundleType: 0,
        version: "19.1.0",
        rendererPackageName: "react-dom",
        currentDispatcherRef: V,
        reconcilerVersion: "19.1.0"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var zo = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!zo.isDisabled && zo.supportsFiber) try {
            $s = zo.inject(TT), Ee = zo
        } catch {}
    }
    return Ia.createRoot = function(t, n) {
        if (!l(t)) throw Error(r(299));
        var s = !1,
            o = "",
            u = xp,
            d = Sp,
            v = wp,
            x = null;
        return n != null && (n.unstable_strictMode === !0 && (s = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onUncaughtError !== void 0 && (u = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (v = n.onRecoverableError), n.unstable_transitionCallbacks !== void 0 && (x = n.unstable_transitionCallbacks)), n = Fy(t, 1, !1, null, null, s, o, u, d, v, x, null), t[Ji] = n.current, Vc(t), new $c(n)
    }, Ia.hydrateRoot = function(t, n, s) {
        if (!l(t)) throw Error(r(299));
        var o = !1,
            u = "",
            d = xp,
            v = Sp,
            x = wp,
            M = null,
            P = null;
        return s != null && (s.unstable_strictMode === !0 && (o = !0), s.identifierPrefix !== void 0 && (u = s.identifierPrefix), s.onUncaughtError !== void 0 && (d = s.onUncaughtError), s.onCaughtError !== void 0 && (v = s.onCaughtError), s.onRecoverableError !== void 0 && (x = s.onRecoverableError), s.unstable_transitionCallbacks !== void 0 && (M = s.unstable_transitionCallbacks), s.formState !== void 0 && (P = s.formState)), n = Fy(t, 1, !0, n, s ? ? null, o, u, d, v, x, M, P), n.context = Zy(null), s = n.current, o = Ne(), o = Gl(o), u = Zn(o), u.callback = null, In(s, u, o), s = o, n.current.lanes = s, ta(n, s), dn(n), t[Ji] = n.current, Vc(t), new Vo(n)
    }, Ia.version = "19.1.0", Ia
}
var mg;

function VT() {
    if (mg) return tf.exports;
    mg = 1;

    function e() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e)
        } catch (i) {
            console.error(i)
        }
    }
    return e(), tf.exports = _T(), tf.exports
}
var zT = VT(),
    Al = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(e) {
            return this.listeners.add(e), this.onSubscribe(), () => {
                this.listeners.delete(e), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    LT = class extends Al {#
        t;#
        e;#
        n;
        constructor() {
            super(), this.#n = e => {
                if (typeof window < "u" && window.addEventListener) {
                    const i = () => e();
                    return window.addEventListener("visibilitychange", i, !1), () => {
                        window.removeEventListener("visibilitychange", i)
                    }
                }
            }
        }
        onSubscribe() {
            this.#e || this.setEventListener(this.#n)
        }
        onUnsubscribe() {
            this.hasListeners() || (this.#e ? .(), this.#e = void 0)
        }
        setEventListener(e) {
            this.#n = e, this.#e ? .(), this.#e = e(i => {
                typeof i == "boolean" ? this.setFocused(i) : this.onFocus()
            })
        }
        setFocused(e) {
            this.#t !== e && (this.#t = e, this.onFocus())
        }
        onFocus() {
            const e = this.isFocused();
            this.listeners.forEach(i => {
                i(e)
            })
        }
        isFocused() {
            return typeof this.#t == "boolean" ? this.#t : globalThis.document ? .visibilityState !== "hidden"
        }
    },
    C0 = new LT,
    PT = {
        setTimeout: (e, i) => setTimeout(e, i),
        clearTimeout: e => clearTimeout(e),
        setInterval: (e, i) => setInterval(e, i),
        clearInterval: e => clearInterval(e)
    },
    kT = class {#
        t = PT;#
        e = !1;
        setTimeoutProvider(e) {
            this.#t = e
        }
        setTimeout(e, i) {
            return this.#t.setTimeout(e, i)
        }
        clearTimeout(e) {
            this.#t.clearTimeout(e)
        }
        setInterval(e, i) {
            return this.#t.setInterval(e, i)
        }
        clearInterval(e) {
            this.#t.clearInterval(e)
        }
    },
    Nf = new kT;

function BT(e) {
    setTimeout(e, 0)
}
var UT = typeof window > "u" || "Deno" in globalThis;

function tn() {}

function HT(e, i) {
    return typeof e == "function" ? e(i) : e
}

function qT(e) {
    return typeof e == "number" && e >= 0 && e !== 1 / 0
}

function GT(e, i) {
    return Math.max(e + (i || 0) - Date.now(), 0)
}

function jf(e, i) {
    return typeof e == "function" ? e(i) : e
}

function YT(e, i) {
    return typeof e == "function" ? e(i) : e
}

function pg(e, i) {
    const {
        type: a = "all",
        exact: r,
        fetchStatus: l,
        predicate: f,
        queryKey: c,
        stale: h
    } = e;
    if (c) {
        if (r) {
            if (i.queryHash !== yd(c, i.options)) return !1
        } else if (!or(i.queryKey, c)) return !1
    }
    if (a !== "all") {
        const p = i.isActive();
        if (a === "active" && !p || a === "inactive" && p) return !1
    }
    return !(typeof h == "boolean" && i.isStale() !== h || l && l !== i.state.fetchStatus || f && !f(i))
}

function yg(e, i) {
    const {
        exact: a,
        status: r,
        predicate: l,
        mutationKey: f
    } = e;
    if (f) {
        if (!i.options.mutationKey) return !1;
        if (a) {
            if (rr(i.options.mutationKey) !== rr(f)) return !1
        } else if (!or(i.options.mutationKey, f)) return !1
    }
    return !(r && i.state.status !== r || l && !l(i))
}

function yd(e, i) {
    return (i ? .queryKeyHashFn || rr)(e)
}

function rr(e) {
    return JSON.stringify(e, (i, a) => _f(a) ? Object.keys(a).sort().reduce((r, l) => (r[l] = a[l], r), {}) : a)
}

function or(e, i) {
    return e === i ? !0 : typeof e != typeof i ? !1 : e && i && typeof e == "object" && typeof i == "object" ? Object.keys(i).every(a => or(e[a], i[a])) : !1
}
var XT = Object.prototype.hasOwnProperty;

function M0(e, i, a = 0) {
    if (e === i) return e;
    if (a > 500) return i;
    const r = gg(e) && gg(i);
    if (!r && !(_f(e) && _f(i))) return i;
    const f = (r ? e : Object.keys(e)).length,
        c = r ? i : Object.keys(i),
        h = c.length,
        p = r ? new Array(h) : {};
    let m = 0;
    for (let y = 0; y < h; y++) {
        const g = r ? y : c[y],
            b = e[g],
            S = i[g];
        if (b === S) {
            p[g] = b, (r ? y < f : XT.call(e, g)) && m++;
            continue
        }
        if (b === null || S === null || typeof b != "object" || typeof S != "object") {
            p[g] = S;
            continue
        }
        const w = M0(b, S, a + 1);
        p[g] = w, w === b && m++
    }
    return f === h && m === f ? e : p
}

function gg(e) {
    return Array.isArray(e) && e.length === Object.keys(e).length
}

function _f(e) {
    if (!vg(e)) return !1;
    const i = e.constructor;
    if (i === void 0) return !0;
    const a = i.prototype;
    return !(!vg(a) || !a.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(e) !== Object.prototype)
}

function vg(e) {
    return Object.prototype.toString.call(e) === "[object Object]"
}

function KT(e) {
    return new Promise(i => {
        Nf.setTimeout(i, e)
    })
}

function QT(e, i, a) {
    return typeof a.structuralSharing == "function" ? a.structuralSharing(e, i) : a.structuralSharing !== !1 ? M0(e, i) : i
}

function FT(e, i, a = 0) {
    const r = [...e, i];
    return a && r.length > a ? r.slice(1) : r
}

function ZT(e, i, a = 0) {
    const r = [i, ...e];
    return a && r.length > a ? r.slice(0, -1) : r
}
var gd = Symbol();

function O0(e, i) {
    return !e.queryFn && i ? .initialPromise ? () => i.initialPromise : !e.queryFn || e.queryFn === gd ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`)) : e.queryFn
}

function IT(e, i, a) {
    let r = !1,
        l;
    return Object.defineProperty(e, "signal", {
        enumerable: !0,
        get: () => (l ? ? = i(), r || (r = !0, l.aborted ? a() : l.addEventListener("abort", a, {
            once: !0
        })), l)
    }), e
}
var D0 = (() => {
    let e = () => UT;
    return {
        isServer() {
            return e()
        },
        setIsServer(i) {
            e = i
        }
    }
})();

function WT() {
    let e, i;
    const a = new Promise((l, f) => {
        e = l, i = f
    });
    a.status = "pending", a.catch(() => {});

    function r(l) {
        Object.assign(a, l), delete a.resolve, delete a.reject
    }
    return a.resolve = l => {
        r({
            status: "fulfilled",
            value: l
        }), e(l)
    }, a.reject = l => {
        r({
            status: "rejected",
            reason: l
        }), i(l)
    }, a
}
var $T = BT;

function JT() {
    let e = [],
        i = 0,
        a = h => {
            h()
        },
        r = h => {
            h()
        },
        l = $T;
    const f = h => {
            i ? e.push(h) : l(() => {
                a(h)
            })
        },
        c = () => {
            const h = e;
            e = [], h.length && l(() => {
                r(() => {
                    h.forEach(p => {
                        a(p)
                    })
                })
            })
        };
    return {
        batch: h => {
            let p;
            i++;
            try {
                p = h()
            } finally {
                i--, i || c()
            }
            return p
        },
        batchCalls: h => (...p) => {
            f(() => {
                h(...p)
            })
        },
        schedule: f,
        setNotifyFunction: h => {
            a = h
        },
        setBatchNotifyFunction: h => {
            r = h
        },
        setScheduler: h => {
            l = h
        }
    }
}
var he = JT(),
    t2 = class extends Al {#
        t = !0;#
        e;#
        n;
        constructor() {
            super(), this.#n = e => {
                if (typeof window < "u" && window.addEventListener) {
                    const i = () => e(!0),
                        a = () => e(!1);
                    return window.addEventListener("online", i, !1), window.addEventListener("offline", a, !1), () => {
                        window.removeEventListener("online", i), window.removeEventListener("offline", a)
                    }
                }
            }
        }
        onSubscribe() {
            this.#e || this.setEventListener(this.#n)
        }
        onUnsubscribe() {
            this.hasListeners() || (this.#e ? .(), this.#e = void 0)
        }
        setEventListener(e) {
            this.#n = e, this.#e ? .(), this.#e = e(this.setOnline.bind(this))
        }
        setOnline(e) {
            this.#t !== e && (this.#t = e, this.listeners.forEach(a => {
                a(e)
            }))
        }
        isOnline() {
            return this.#t
        }
    },
    rl = new t2;

function e2(e) {
    return Math.min(1e3 * 2 ** e, 3e4)
}

function N0(e) {
    return (e ? ? "online") === "online" ? rl.isOnline() : !0
}
var Vf = class extends Error {
    constructor(e) {
        super("CancelledError"), this.revert = e ? .revert, this.silent = e ? .silent
    }
};

function j0(e) {
    let i = !1,
        a = 0,
        r;
    const l = WT(),
        f = () => l.status !== "pending",
        c = R => {
            if (!f()) {
                const C = new Vf(R);
                b(C), e.onCancel ? .(C)
            }
        },
        h = () => {
            i = !0
        },
        p = () => {
            i = !1
        },
        m = () => C0.isFocused() && (e.networkMode === "always" || rl.isOnline()) && e.canRun(),
        y = () => N0(e.networkMode) && e.canRun(),
        g = R => {
            f() || (r ? .(), l.resolve(R))
        },
        b = R => {
            f() || (r ? .(), l.reject(R))
        },
        S = () => new Promise(R => {
            r = C => {
                (f() || m()) && R(C)
            }, e.onPause ? .()
        }).then(() => {
            r = void 0, f() || e.onContinue ? .()
        }),
        w = () => {
            if (f()) return;
            let R;
            const C = a === 0 ? e.initialPromise : void 0;
            try {
                R = C ? ? e.fn()
            } catch (D) {
                R = Promise.reject(D)
            }
            Promise.resolve(R).then(g).catch(D => {
                if (f()) return;
                const N = e.retry ? ? (D0.isServer() ? 0 : 3),
                    j = e.retryDelay ? ? e2,
                    L = typeof j == "function" ? j(a, D) : j,
                    H = N === !0 || typeof N == "number" && a < N || typeof N == "function" && N(a, D);
                if (i || !H) {
                    b(D);
                    return
                }
                a++, e.onFail ? .(a, D), KT(L).then(() => m() ? void 0 : S()).then(() => {
                    i ? b(D) : w()
                })
            })
        };
    return {
        promise: l,
        status: () => l.status,
        cancel: c,
        continue: () => (r ? .(), l),
        cancelRetry: h,
        continueRetry: p,
        canStart: y,
        start: () => (y() ? w() : S().then(w), l)
    }
}
var _0 = class {#
    t;
    destroy() {
        this.clearGcTimeout()
    }
    scheduleGc() {
        this.clearGcTimeout(), qT(this.gcTime) && (this.#t = Nf.setTimeout(() => {
            this.optionalRemove()
        }, this.gcTime))
    }
    updateGcTime(e) {
        this.gcTime = Math.max(this.gcTime || 0, e ? ? (D0.isServer() ? 1 / 0 : 300 * 1e3))
    }
    clearGcTimeout() {
        this.#t !== void 0 && (Nf.clearTimeout(this.#t), this.#t = void 0)
    }
};

function n2(e) {
    return {
        onFetch: (i, a) => {
            const r = i.options,
                l = i.fetchOptions ? .meta ? .fetchMore ? .direction,
                f = i.state.data ? .pages || [],
                c = i.state.data ? .pageParams || [];
            let h = {
                    pages: [],
                    pageParams: []
                },
                p = 0;
            const m = async () => {
                let y = !1;
                const g = w => {
                        IT(w, () => i.signal, () => y = !0)
                    },
                    b = O0(i.options, i.fetchOptions),
                    S = async (w, R, C) => {
                        if (y) return Promise.reject(i.signal.reason);
                        if (R == null && w.pages.length) return Promise.resolve(w);
                        const N = (() => {
                                const X = {
                                    client: i.client,
                                    queryKey: i.queryKey,
                                    pageParam: R,
                                    direction: C ? "backward" : "forward",
                                    meta: i.options.meta
                                };
                                return g(X), X
                            })(),
                            j = await b(N),
                            {
                                maxPages: L
                            } = i.options,
                            H = C ? ZT : FT;
                        return {
                            pages: H(w.pages, j, L),
                            pageParams: H(w.pageParams, R, L)
                        }
                    };
                if (l && f.length) {
                    const w = l === "backward",
                        R = w ? i2 : bg,
                        C = {
                            pages: f,
                            pageParams: c
                        },
                        D = R(r, C);
                    h = await S(C, D, w)
                } else {
                    const w = e ? ? f.length;
                    do {
                        const R = p === 0 ? c[0] ? ? r.initialPageParam : bg(r, h);
                        if (p > 0 && R == null) break;
                        h = await S(h, R), p++
                    } while (p < w)
                }
                return h
            };
            i.options.persister ? i.fetchFn = () => i.options.persister ? .(m, {
                client: i.client,
                queryKey: i.queryKey,
                meta: i.options.meta,
                signal: i.signal
            }, a) : i.fetchFn = m
        }
    }
}

function bg(e, {
    pages: i,
    pageParams: a
}) {
    const r = i.length - 1;
    return i.length > 0 ? e.getNextPageParam(i[r], i, a[r], a) : void 0
}

function i2(e, {
    pages: i,
    pageParams: a
}) {
    return i.length > 0 ? e.getPreviousPageParam ? .(i[0], i, a[0], a) : void 0
}
var s2 = class extends _0 {#
    t;#
    e;#
    n;#
    s;#
    a;#
    i;#
    l;#
    r;
    constructor(e) {
        super(), this.#r = !1, this.#l = e.defaultOptions, this.setOptions(e.options), this.observers = [], this.#a = e.client, this.#s = this.#a.getQueryCache(), this.queryKey = e.queryKey, this.queryHash = e.queryHash, this.#e = Sg(this.options), this.state = e.state ? ? this.#e, this.scheduleGc()
    }
    get meta() {
        return this.options.meta
    }
    get queryType() {
        return this.#t
    }
    get promise() {
        return this.#i ? .promise
    }
    setOptions(e) {
        if (this.options = { ...this.#l,
                ...e
            }, e ? ._type && (this.#t = e._type), this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
            const i = Sg(this.options);
            i.data !== void 0 && (this.setState(xg(i.data, i.dataUpdatedAt)), this.#e = i)
        }
    }
    optionalRemove() {
        !this.observers.length && this.state.fetchStatus === "idle" && this.#s.remove(this)
    }
    setData(e, i) {
        const a = QT(this.state.data, e, this.options);
        return this.#o({
            data: a,
            type: "success",
            dataUpdatedAt: i ? .updatedAt,
            manual: i ? .manual
        }), a
    }
    setState(e) {
        this.#o({
            type: "setState",
            state: e
        })
    }
    cancel(e) {
        const i = this.#i ? .promise;
        return this.#i ? .cancel(e), i ? i.then(tn).catch(tn) : Promise.resolve()
    }
    destroy() {
        super.destroy(), this.cancel({
            silent: !0
        })
    }
    get resetState() {
        return this.#e
    }
    reset() {
        this.destroy(), this.setState(this.resetState)
    }
    isActive() {
        return this.observers.some(e => YT(e.options.enabled, this) !== !1)
    }
    isDisabled() {
        return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === gd || !this.isFetched()
    }
    isFetched() {
        return this.state.dataUpdateCount + this.state.errorUpdateCount > 0
    }
    isStatic() {
        return this.getObserversCount() > 0 ? this.observers.some(e => jf(e.options.staleTime, this) === "static") : !1
    }
    isStale() {
        return this.getObserversCount() > 0 ? this.observers.some(e => e.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
    }
    isStaleByTime(e = 0) {
        return this.state.data === void 0 ? !0 : e === "static" ? !1 : this.state.isInvalidated ? !0 : !GT(this.state.dataUpdatedAt, e)
    }
    onFocus() {
        this.observers.find(i => i.shouldFetchOnWindowFocus()) ? .refetch({
            cancelRefetch: !1
        }), this.#i ? .continue()
    }
    onOnline() {
        this.observers.find(i => i.shouldFetchOnReconnect()) ? .refetch({
            cancelRefetch: !1
        }), this.#i ? .continue()
    }
    addObserver(e) {
        this.observers.includes(e) || (this.observers.push(e), this.clearGcTimeout(), this.#s.notify({
            type: "observerAdded",
            query: this,
            observer: e
        }))
    }
    removeObserver(e) {
        this.observers.includes(e) && (this.observers = this.observers.filter(i => i !== e), this.observers.length || (this.#i && (this.#r || this.#u() ? this.#i.cancel({
            revert: !0
        }) : this.#i.cancelRetry()), this.scheduleGc()), this.#s.notify({
            type: "observerRemoved",
            query: this,
            observer: e
        }))
    }
    getObserversCount() {
        return this.observers.length
    }#
    u() {
        return this.state.fetchStatus === "paused" && this.state.status === "pending"
    }
    invalidate() {
        this.state.isInvalidated || this.#o({
            type: "invalidate"
        })
    }
    async fetch(e, i) {
        if (this.state.fetchStatus !== "idle" && this.#i ? .status() !== "rejected") {
            if (this.state.data !== void 0 && i ? .cancelRefetch) this.cancel({
                silent: !0
            });
            else if (this.#i) return this.#i.continueRetry(), this.#i.promise
        }
        if (e && this.setOptions(e), !this.options.queryFn) {
            const p = this.observers.find(m => m.options.queryFn);
            p && this.setOptions(p.options)
        }
        const a = new AbortController,
            r = p => {
                Object.defineProperty(p, "signal", {
                    enumerable: !0,
                    get: () => (this.#r = !0, a.signal)
                })
            },
            l = () => {
                const p = O0(this.options, i),
                    y = (() => {
                        const g = {
                            client: this.#a,
                            queryKey: this.queryKey,
                            meta: this.meta
                        };
                        return r(g), g
                    })();
                return this.#r = !1, this.options.persister ? this.options.persister(p, y, this) : p(y)
            },
            c = (() => {
                const p = {
                    fetchOptions: i,
                    options: this.options,
                    queryKey: this.queryKey,
                    client: this.#a,
                    state: this.state,
                    fetchFn: l
                };
                return r(p), p
            })();
        (this.#t === "infinite" ? n2(this.options.pages) : this.options.behavior) ? .onFetch(c, this), this.#n = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== c.fetchOptions ? .meta) && this.#o({
            type: "fetch",
            meta: c.fetchOptions ? .meta
        }), this.#i = j0({
            initialPromise: i ? .initialPromise,
            fn: c.fetchFn,
            onCancel: p => {
                p instanceof Vf && p.revert && this.setState({ ...this.#n,
                    fetchStatus: "idle"
                }), a.abort()
            },
            onFail: (p, m) => {
                this.#o({
                    type: "failed",
                    failureCount: p,
                    error: m
                })
            },
            onPause: () => {
                this.#o({
                    type: "pause"
                })
            },
            onContinue: () => {
                this.#o({
                    type: "continue"
                })
            },
            retry: c.options.retry,
            retryDelay: c.options.retryDelay,
            networkMode: c.options.networkMode,
            canRun: () => !0
        });
        try {
            const p = await this.#i.start();
            if (p === void 0) throw new Error(`${this.queryHash} data is undefined`);
            return this.setData(p), this.#s.config.onSuccess ? .(p, this), this.#s.config.onSettled ? .(p, this.state.error, this), p
        } catch (p) {
            if (p instanceof Vf) {
                if (p.silent) return this.#i.promise;
                if (p.revert) {
                    if (this.state.data === void 0) throw p;
                    return this.state.data
                }
            }
            throw this.#o({
                type: "error",
                error: p
            }), this.#s.config.onError ? .(p, this), this.#s.config.onSettled ? .(this.state.data, p, this), p
        } finally {
            this.scheduleGc()
        }
    }#
    o(e) {
        const i = a => {
            switch (e.type) {
                case "failed":
                    return { ...a,
                        fetchFailureCount: e.failureCount,
                        fetchFailureReason: e.error
                    };
                case "pause":
                    return { ...a,
                        fetchStatus: "paused"
                    };
                case "continue":
                    return { ...a,
                        fetchStatus: "fetching"
                    };
                case "fetch":
                    return { ...a,
                        ...a2(a.data, this.options),
                        fetchMeta: e.meta ? ? null
                    };
                case "success":
                    const r = { ...a,
                        ...xg(e.data, e.dataUpdatedAt),
                        dataUpdateCount: a.dataUpdateCount + 1,
                        ...!e.manual && {
                            fetchStatus: "idle",
                            fetchFailureCount: 0,
                            fetchFailureReason: null
                        }
                    };
                    return this.#n = e.manual ? r : void 0, r;
                case "error":
                    const l = e.error;
                    return { ...a,
                        error: l,
                        errorUpdateCount: a.errorUpdateCount + 1,
                        errorUpdatedAt: Date.now(),
                        fetchFailureCount: a.fetchFailureCount + 1,
                        fetchFailureReason: l,
                        fetchStatus: "idle",
                        status: "error",
                        isInvalidated: !0
                    };
                case "invalidate":
                    return { ...a,
                        isInvalidated: !0
                    };
                case "setState":
                    return { ...a,
                        ...e.state
                    }
            }
        };
        this.state = i(this.state), he.batch(() => {
            this.observers.forEach(a => {
                a.onQueryUpdate()
            }), this.#s.notify({
                query: this,
                type: "updated",
                action: e
            })
        })
    }
};

function a2(e, i) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: N0(i.networkMode) ? "fetching" : "paused",
        ...e === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function xg(e, i) {
    return {
        data: e,
        dataUpdatedAt: i ? ? Date.now(),
        error: null,
        isInvalidated: !1,
        status: "success"
    }
}

function Sg(e) {
    const i = typeof e.initialData == "function" ? e.initialData() : e.initialData,
        a = i !== void 0,
        r = a ? typeof e.initialDataUpdatedAt == "function" ? e.initialDataUpdatedAt() : e.initialDataUpdatedAt : 0;
    return {
        data: i,
        dataUpdateCount: 0,
        dataUpdatedAt: a ? r ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: a ? "success" : "pending",
        fetchStatus: "idle"
    }
}
var r2 = class extends _0 {#
    t;#
    e;#
    n;#
    s;
    constructor(e) {
        super(), this.#t = e.client, this.mutationId = e.mutationId, this.#n = e.mutationCache, this.#e = [], this.state = e.state || o2(), this.setOptions(e.options), this.scheduleGc()
    }
    setOptions(e) {
        this.options = e, this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(e) {
        this.#e.includes(e) || (this.#e.push(e), this.clearGcTimeout(), this.#n.notify({
            type: "observerAdded",
            mutation: this,
            observer: e
        }))
    }
    removeObserver(e) {
        this.#e = this.#e.filter(i => i !== e), this.scheduleGc(), this.#n.notify({
            type: "observerRemoved",
            mutation: this,
            observer: e
        })
    }
    optionalRemove() {
        this.#e.length || (this.state.status === "pending" ? this.scheduleGc() : this.#n.remove(this))
    }
    continue () {
        return this.#s ? .continue() ? ? this.execute(this.state.variables)
    }
    async execute(e) {
        const i = () => {
                this.#a({
                    type: "continue"
                })
            },
            a = {
                client: this.#t,
                meta: this.options.meta,
                mutationKey: this.options.mutationKey
            };
        this.#s = j0({
            fn: () => this.options.mutationFn ? this.options.mutationFn(e, a) : Promise.reject(new Error("No mutationFn found")),
            onFail: (f, c) => {
                this.#a({
                    type: "failed",
                    failureCount: f,
                    error: c
                })
            },
            onPause: () => {
                this.#a({
                    type: "pause"
                })
            },
            onContinue: i,
            retry: this.options.retry ? ? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => this.#n.canRun(this)
        });
        const r = this.state.status === "pending",
            l = !this.#s.canStart();
        try {
            if (r) i();
            else {
                this.#a({
                    type: "pending",
                    variables: e,
                    isPaused: l
                }), this.#n.config.onMutate && await this.#n.config.onMutate(e, this, a);
                const c = await this.options.onMutate ? .(e, a);
                c !== this.state.context && this.#a({
                    type: "pending",
                    context: c,
                    variables: e,
                    isPaused: l
                })
            }
            const f = await this.#s.start();
            return await this.#n.config.onSuccess ? .(f, e, this.state.context, this, a), await this.options.onSuccess ? .(f, e, this.state.context, a), await this.#n.config.onSettled ? .(f, null, this.state.variables, this.state.context, this, a), await this.options.onSettled ? .(f, null, e, this.state.context, a), this.#a({
                type: "success",
                data: f
            }), f
        } catch (f) {
            try {
                await this.#n.config.onError ? .(f, e, this.state.context, this, a)
            } catch (c) {
                Promise.reject(c)
            }
            try {
                await this.options.onError ? .(f, e, this.state.context, a)
            } catch (c) {
                Promise.reject(c)
            }
            try {
                await this.#n.config.onSettled ? .(void 0, f, this.state.variables, this.state.context, this, a)
            } catch (c) {
                Promise.reject(c)
            }
            try {
                await this.options.onSettled ? .(void 0, f, e, this.state.context, a)
            } catch (c) {
                Promise.reject(c)
            }
            throw this.#a({
                type: "error",
                error: f
            }), f
        } finally {
            this.#n.runNext(this)
        }
    }#
    a(e) {
        const i = a => {
            switch (e.type) {
                case "failed":
                    return { ...a,
                        failureCount: e.failureCount,
                        failureReason: e.error
                    };
                case "pause":
                    return { ...a,
                        isPaused: !0
                    };
                case "continue":
                    return { ...a,
                        isPaused: !1
                    };
                case "pending":
                    return { ...a,
                        context: e.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: e.isPaused,
                        status: "pending",
                        variables: e.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...a,
                        data: e.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...a,
                        data: void 0,
                        error: e.error,
                        failureCount: a.failureCount + 1,
                        failureReason: e.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = i(this.state), he.batch(() => {
            this.#e.forEach(a => {
                a.onMutationUpdate(e)
            }), this.#n.notify({
                mutation: this,
                type: "updated",
                action: e
            })
        })
    }
};

function o2() {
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
var l2 = class extends Al {
    constructor(e = {}) {
        super(), this.config = e, this.#t = new Set, this.#e = new Map, this.#n = 0
    }#
    t;#
    e;#
    n;
    build(e, i, a) {
        const r = new r2({
            client: e,
            mutationCache: this,
            mutationId: ++this.#n,
            options: e.defaultMutationOptions(i),
            state: a
        });
        return this.add(r), r
    }
    add(e) {
        this.#t.add(e);
        const i = Lo(e);
        if (typeof i == "string") {
            const a = this.#e.get(i);
            a ? a.push(e) : this.#e.set(i, [e])
        }
        this.notify({
            type: "added",
            mutation: e
        })
    }
    remove(e) {
        if (this.#t.delete(e)) {
            const i = Lo(e);
            if (typeof i == "string") {
                const a = this.#e.get(i);
                if (a)
                    if (a.length > 1) {
                        const r = a.indexOf(e);
                        r !== -1 && a.splice(r, 1)
                    } else a[0] === e && this.#e.delete(i)
            }
        }
        this.notify({
            type: "removed",
            mutation: e
        })
    }
    canRun(e) {
        const i = Lo(e);
        if (typeof i == "string") {
            const r = this.#e.get(i) ? .find(l => l.state.status === "pending");
            return !r || r === e
        } else return !0
    }
    runNext(e) {
        const i = Lo(e);
        return typeof i == "string" ? this.#e.get(i) ? .find(r => r !== e && r.state.isPaused) ? .continue() ? ? Promise.resolve() : Promise.resolve()
    }
    clear() {
        he.batch(() => {
            this.#t.forEach(e => {
                this.notify({
                    type: "removed",
                    mutation: e
                })
            }), this.#t.clear(), this.#e.clear()
        })
    }
    getAll() {
        return Array.from(this.#t)
    }
    find(e) {
        const i = {
            exact: !0,
            ...e
        };
        return this.getAll().find(a => yg(i, a))
    }
    findAll(e = {}) {
        return this.getAll().filter(i => yg(e, i))
    }
    notify(e) {
        he.batch(() => {
            this.listeners.forEach(i => {
                i(e)
            })
        })
    }
    resumePausedMutations() {
        const e = this.getAll().filter(i => i.state.isPaused);
        return he.batch(() => Promise.all(e.map(i => i.continue().catch(tn))))
    }
};

function Lo(e) {
    return e.options.scope ? .id
}
var u2 = class extends Al {
        constructor(e = {}) {
            super(), this.config = e, this.#t = new Map
        }#
        t;
        build(e, i, a) {
            const r = i.queryKey,
                l = i.queryHash ? ? yd(r, i);
            let f = this.get(l);
            return f || (f = new s2({
                client: e,
                queryKey: r,
                queryHash: l,
                options: e.defaultQueryOptions(i),
                state: a,
                defaultOptions: e.getQueryDefaults(r)
            }), this.add(f)), f
        }
        add(e) {
            this.#t.has(e.queryHash) || (this.#t.set(e.queryHash, e), this.notify({
                type: "added",
                query: e
            }))
        }
        remove(e) {
            const i = this.#t.get(e.queryHash);
            i && (e.destroy(), i === e && this.#t.delete(e.queryHash), this.notify({
                type: "removed",
                query: e
            }))
        }
        clear() {
            he.batch(() => {
                this.getAll().forEach(e => {
                    this.remove(e)
                })
            })
        }
        get(e) {
            return this.#t.get(e)
        }
        getAll() {
            return [...this.#t.values()]
        }
        find(e) {
            const i = {
                exact: !0,
                ...e
            };
            return this.getAll().find(a => pg(i, a))
        }
        findAll(e = {}) {
            const i = this.getAll();
            return Object.keys(e).length > 0 ? i.filter(a => pg(e, a)) : i
        }
        notify(e) {
            he.batch(() => {
                this.listeners.forEach(i => {
                    i(e)
                })
            })
        }
        onFocus() {
            he.batch(() => {
                this.getAll().forEach(e => {
                    e.onFocus()
                })
            })
        }
        onOnline() {
            he.batch(() => {
                this.getAll().forEach(e => {
                    e.onOnline()
                })
            })
        }
    },
    c2 = class {#
        t;#
        e;#
        n;#
        s;#
        a;#
        i;#
        l;#
        r;
        constructor(e = {}) {
            this.#t = e.queryCache || new u2, this.#e = e.mutationCache || new l2, this.#n = e.defaultOptions || {}, this.#s = new Map, this.#a = new Map, this.#i = 0
        }
        mount() {
            this.#i++, this.#i === 1 && (this.#l = C0.subscribe(async e => {
                e && (await this.resumePausedMutations(), this.#t.onFocus())
            }), this.#r = rl.subscribe(async e => {
                e && (await this.resumePausedMutations(), this.#t.onOnline())
            }))
        }
        unmount() {
            this.#i--, this.#i === 0 && (this.#l ? .(), this.#l = void 0, this.#r ? .(), this.#r = void 0)
        }
        isFetching(e) {
            return this.#t.findAll({ ...e,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(e) {
            return this.#e.findAll({ ...e,
                status: "pending"
            }).length
        }
        getQueryData(e) {
            const i = this.defaultQueryOptions({
                queryKey: e
            });
            return this.#t.get(i.queryHash) ? .state.data
        }
        ensureQueryData(e) {
            const i = this.defaultQueryOptions(e),
                a = this.#t.build(this, i),
                r = a.state.data;
            return r === void 0 ? this.fetchQuery(e) : (e.revalidateIfStale && a.isStaleByTime(jf(i.staleTime, a)) && this.prefetchQuery(i), Promise.resolve(r))
        }
        getQueriesData(e) {
            return this.#t.findAll(e).map(({
                queryKey: i,
                state: a
            }) => {
                const r = a.data;
                return [i, r]
            })
        }
        setQueryData(e, i, a) {
            const r = this.defaultQueryOptions({
                    queryKey: e
                }),
                f = this.#t.get(r.queryHash) ? .state.data,
                c = HT(i, f);
            if (c !== void 0) return this.#t.build(this, r).setData(c, { ...a,
                manual: !0
            })
        }
        setQueriesData(e, i, a) {
            return he.batch(() => this.#t.findAll(e).map(({
                queryKey: r
            }) => [r, this.setQueryData(r, i, a)]))
        }
        getQueryState(e) {
            const i = this.defaultQueryOptions({
                queryKey: e
            });
            return this.#t.get(i.queryHash) ? .state
        }
        removeQueries(e) {
            const i = this.#t;
            he.batch(() => {
                i.findAll(e).forEach(a => {
                    i.remove(a)
                })
            })
        }
        resetQueries(e, i) {
            const a = this.#t;
            return he.batch(() => (a.findAll(e).forEach(r => {
                r.reset()
            }), this.refetchQueries({
                type: "active",
                ...e
            }, i)))
        }
        cancelQueries(e, i = {}) {
            const a = {
                    revert: !0,
                    ...i
                },
                r = he.batch(() => this.#t.findAll(e).map(l => l.cancel(a)));
            return Promise.all(r).then(tn).catch(tn)
        }
        invalidateQueries(e, i = {}) {
            return he.batch(() => (this.#t.findAll(e).forEach(a => {
                a.invalidate()
            }), e ? .refetchType === "none" ? Promise.resolve() : this.refetchQueries({ ...e,
                type: e ? .refetchType ? ? e ? .type ? ? "active"
            }, i)))
        }
        refetchQueries(e, i = {}) {
            const a = { ...i,
                    cancelRefetch: i.cancelRefetch ? ? !0
                },
                r = he.batch(() => this.#t.findAll(e).filter(l => !l.isDisabled() && !l.isStatic()).map(l => {
                    let f = l.fetch(void 0, a);
                    return a.throwOnError || (f = f.catch(tn)), l.state.fetchStatus === "paused" ? Promise.resolve() : f
                }));
            return Promise.all(r).then(tn)
        }
        fetchQuery(e) {
            const i = this.defaultQueryOptions(e);
            i.retry === void 0 && (i.retry = !1);
            const a = this.#t.build(this, i);
            return a.isStaleByTime(jf(i.staleTime, a)) ? a.fetch(i) : Promise.resolve(a.state.data)
        }
        prefetchQuery(e) {
            return this.fetchQuery(e).then(tn).catch(tn)
        }
        fetchInfiniteQuery(e) {
            return e._type = "infinite", this.fetchQuery(e)
        }
        prefetchInfiniteQuery(e) {
            return this.fetchInfiniteQuery(e).then(tn).catch(tn)
        }
        ensureInfiniteQueryData(e) {
            return e._type = "infinite", this.ensureQueryData(e)
        }
        resumePausedMutations() {
            return rl.isOnline() ? this.#e.resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return this.#t
        }
        getMutationCache() {
            return this.#e
        }
        getDefaultOptions() {
            return this.#n
        }
        setDefaultOptions(e) {
            this.#n = e
        }
        setQueryDefaults(e, i) {
            this.#s.set(rr(e), {
                queryKey: e,
                defaultOptions: i
            })
        }
        getQueryDefaults(e) {
            const i = [...this.#s.values()],
                a = {};
            return i.forEach(r => {
                or(e, r.queryKey) && Object.assign(a, r.defaultOptions)
            }), a
        }
        setMutationDefaults(e, i) {
            this.#a.set(rr(e), {
                mutationKey: e,
                defaultOptions: i
            })
        }
        getMutationDefaults(e) {
            const i = [...this.#a.values()],
                a = {};
            return i.forEach(r => {
                or(e, r.mutationKey) && Object.assign(a, r.defaultOptions)
            }), a
        }
        defaultQueryOptions(e) {
            if (e._defaulted) return e;
            const i = { ...this.#n.queries,
                ...this.getQueryDefaults(e.queryKey),
                ...e,
                _defaulted: !0
            };
            return i.queryHash || (i.queryHash = yd(i.queryKey, i)), i.refetchOnReconnect === void 0 && (i.refetchOnReconnect = i.networkMode !== "always"), i.throwOnError === void 0 && (i.throwOnError = !!i.suspense), !i.networkMode && i.persister && (i.networkMode = "offlineFirst"), i.queryFn === gd && (i.enabled = !1), i
        }
        defaultMutationOptions(e) {
            return e ? ._defaulted ? e : { ...this.#n.mutations,
                ...e ? .mutationKey && this.getMutationDefaults(e.mutationKey),
                ...e,
                _defaulted : !0
            }
        }
        clear() {
            this.#t.clear(), this.#e.clear()
        }
    },
    T = El();
const yi = RT(T),
    vd = AT({
        __proto__: null,
        default: yi
    }, [T]);
var f2 = T.createContext(void 0),
    d2 = ({
        client: e,
        children: i
    }) => (T.useEffect(() => (e.mount(), () => {
        e.unmount()
    }), [e]), E.jsx(f2.Provider, {
        value: e,
        children: i
    }));

function h2(e, i) {
    if (e instanceof RegExp) return {
        keys: !1,
        pattern: e
    };
    var a, r, l, f, c = [],
        h = "",
        p = e.split("/");
    for (p[0] || p.shift(); l = p.shift();) a = l[0], a === "*" ? (c.push(a), h += l[1] === "?" ? "(?:/(.*))?" : "/(.*)") : a === ":" ? (r = l.indexOf("?", 1), f = l.indexOf(".", 1), c.push(l.substring(1, ~r ? r : ~f ? f : l.length)), h += ~r && !~f ? "(?:/([^/]+?))?" : "/([^/]+?)", ~f && (h += (~r ? "?" : "") + "\\" + l.substring(f))) : h += "/" + l;
    return {
        keys: c,
        pattern: new RegExp("^" + h + (i ? "(?=$|/)" : "/?$"), "i")
    }
}
var rf = {
        exports: {}
    },
    of = {};
var wg;

function m2() {
    if (wg) return of;
    wg = 1;
    var e = El();

    function i(g, b) {
        return g === b && (g !== 0 || 1 / g === 1 / b) || g !== g && b !== b
    }
    var a = typeof Object.is == "function" ? Object.is : i,
        r = e.useState,
        l = e.useEffect,
        f = e.useLayoutEffect,
        c = e.useDebugValue;

    function h(g, b) {
        var S = b(),
            w = r({
                inst: {
                    value: S,
                    getSnapshot: b
                }
            }),
            R = w[0].inst,
            C = w[1];
        return f(function() {
            R.value = S, R.getSnapshot = b, p(R) && C({
                inst: R
            })
        }, [g, S, b]), l(function() {
            return p(R) && C({
                inst: R
            }), g(function() {
                p(R) && C({
                    inst: R
                })
            })
        }, [g]), c(S), S
    }

    function p(g) {
        var b = g.getSnapshot;
        g = g.value;
        try {
            var S = b();
            return !a(g, S)
        } catch {
            return !0
        }
    }

    function m(g, b) {
        return b()
    }
    var y = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? m : h;
    return of.useSyncExternalStore = e.useSyncExternalStore !== void 0 ? e.useSyncExternalStore : y, of
}
var Tg;

function p2() {
    return Tg || (Tg = 1, rf.exports = m2()), rf.exports
}
var y2 = p2();
const g2 = vd.useInsertionEffect,
    v2 = typeof window < "u" && typeof window.document < "u" && typeof window.document.createElement < "u",
    b2 = v2 ? T.useLayoutEffect : T.useEffect,
    x2 = g2 || b2,
    V0 = e => {
        const i = T.useRef([e, (...a) => i[0](...a)]).current;
        return x2(() => {
            i[0] = e
        }), i[1]
    },
    S2 = "popstate",
    bd = "pushState",
    xd = "replaceState",
    w2 = "hashchange",
    Eg = [S2, bd, xd, w2],
    T2 = e => {
        for (const i of Eg) addEventListener(i, e);
        return () => {
            for (const i of Eg) removeEventListener(i, e)
        }
    },
    z0 = (e, i) => y2.useSyncExternalStore(T2, e, i),
    Ag = () => location.search,
    E2 = ({
        ssrSearch: e
    } = {}) => z0(Ag, e != null ? () => e : Ag),
    Rg = () => location.pathname,
    A2 = ({
        ssrPath: e
    } = {}) => z0(Rg, e != null ? () => e : Rg),
    R2 = (e, {
        replace: i = !1,
        state: a = null
    } = {}) => history[i ? xd : bd](a, "", e),
    C2 = (e = {}) => [A2(e), R2],
    Cg = Symbol.for("wouter_v3");
if (typeof history < "u" && typeof window[Cg] > "u") {
    for (const e of [bd, xd]) {
        const i = history[e];
        history[e] = function() {
            const a = i.apply(this, arguments),
                r = new Event(e);
            return r.arguments = arguments, dispatchEvent(r), a
        }
    }
    Object.defineProperty(window, Cg, {
        value: !0
    })
}
const M2 = (e, i) => i.toLowerCase().indexOf(e.toLowerCase()) ? "~" + i : i.slice(e.length) || "/",
    L0 = (e = "") => e === "/" ? "" : e,
    O2 = (e, i) => e[0] === "~" ? e.slice(1) : L0(i) + e,
    D2 = (e = "", i) => M2(Mg(L0(e)), Mg(i)),
    Mg = e => {
        try {
            return decodeURI(e)
        } catch {
            return e
        }
    },
    P0 = {
        hook: C2,
        searchHook: E2,
        parser: h2,
        base: "",
        ssrPath: void 0,
        ssrSearch: void 0,
        ssrContext: void 0,
        hrefs: e => e,
        aroundNav: (e, i, a) => e(i, a)
    },
    k0 = T.createContext(P0),
    hr = () => T.useContext(k0),
    B0 = {},
    U0 = T.createContext(B0),
    N2 = () => T.useContext(U0),
    Rl = e => {
        const [i, a] = e.hook(e);
        return [D2(e.base, i), V0((r, l) => e.aroundNav(a, O2(r, e.base), l))]
    },
    j2 = () => Rl(hr()),
    H0 = (e, i, a, r) => {
        const {
            pattern: l,
            keys: f
        } = i instanceof RegExp ? {
            keys: !1,
            pattern: i
        } : e(i || "*", r), c = l.exec(a) || [], [h, ...p] = c;
        return h !== void 0 ? [!0, (() => {
            const m = f !== !1 ? Object.fromEntries(f.map((g, b) => [g, p[b]])) : c.groups;
            let y = { ...p
            };
            return m && Object.assign(y, m), y
        })(), ...r ? [h] : []] : [!1, null]
    },
    _2 = ({
        children: e,
        ...i
    }) => {
        const a = hr(),
            r = i.hook ? P0 : a;
        let l = r;
        const [f, c = i.ssrSearch ? ? ""] = i.ssrPath ? .split("?") ? ? [];
        f && (i.ssrSearch = c, i.ssrPath = f), i.hrefs = i.hrefs ? ? i.hook ? .hrefs, i.searchHook = i.searchHook ? ? i.hook ? .searchHook;
        let h = T.useRef({}),
            p = h.current,
            m = p;
        for (let y in r) {
            const g = y === "base" ? r[y] + (i[y] ? ? "") : i[y] ? ? r[y];
            p === m && g !== m[y] && (h.current = m = { ...m
            }), m[y] = g, (g !== r[y] || g !== l[y]) && (l = m)
        }
        return T.createElement(k0.Provider, {
            value: l,
            children: e
        })
    },
    Og = ({
        children: e,
        component: i
    }, a) => i ? T.createElement(i, {
        params: a
    }) : typeof e == "function" ? e(a) : e,
    V2 = e => {
        let i = T.useRef(B0);
        const a = i.current;
        return i.current = Object.keys(e).length !== Object.keys(a).length || Object.entries(e).some(([r, l]) => l !== a[r]) ? e : a
    },
    Wa = ({
        path: e,
        nest: i,
        match: a,
        ...r
    }) => {
        const l = hr(),
            [f] = Rl(l),
            [c, h, p] = a ? ? H0(l.parser, e, f, i),
            m = V2({ ...N2(),
                ...h
            });
        if (!c) return null;
        const y = p ? T.createElement(_2, {
            base: p
        }, Og(r, m)) : Og(r, m);
        return T.createElement(U0.Provider, {
            value: m,
            children: y
        })
    },
    me = T.forwardRef((e, i) => {
        const a = hr(),
            [r, l] = Rl(a),
            {
                to: f = "",
                href: c = f,
                onClick: h,
                asChild: p,
                children: m,
                className: y,
                replace: g,
                state: b,
                transition: S,
                ...w
            } = e,
            R = V0(D => {
                D.ctrlKey || D.metaKey || D.altKey || D.shiftKey || D.button !== 0 || (h ? .(D), D.defaultPrevented || (D.preventDefault(), l(c, e)))
            }),
            C = a.hrefs(c[0] === "~" ? c.slice(1) : a.base + c, a);
        return p && T.isValidElement(m) ? T.cloneElement(m, {
            onClick: R,
            href: C
        }) : T.createElement("a", { ...w,
            onClick: R,
            href: C,
            className: y ? .call ? y(r === c) : y,
            children: m,
            ref: i
        })
    }),
    q0 = e => Array.isArray(e) ? e.flatMap(i => q0(i && i.type === T.Fragment ? i.props.children : i)) : [e],
    z2 = ({
        children: e,
        location: i
    }) => {
        const a = hr(),
            [r] = Rl(a);
        for (const l of q0(e)) {
            let f = 0;
            if (T.isValidElement(l) && (f = H0(a.parser, l.props.path, i || r, l.props.nest))[0]) return T.cloneElement(l, {
                match: f
            })
        }
        return null
    },
    L2 = 1,
    P2 = 1e6;
let lf = 0;

function k2() {
    return lf = (lf + 1) % Number.MAX_SAFE_INTEGER, lf.toString()
}
const uf = new Map,
    Dg = e => {
        if (uf.has(e)) return;
        const i = setTimeout(() => {
            uf.delete(e), er({
                type: "REMOVE_TOAST",
                toastId: e
            })
        }, P2);
        uf.set(e, i)
    },
    B2 = (e, i) => {
        switch (i.type) {
            case "ADD_TOAST":
                return { ...e,
                    toasts: [i.toast, ...e.toasts].slice(0, L2)
                };
            case "UPDATE_TOAST":
                return { ...e,
                    toasts: e.toasts.map(a => a.id === i.toast.id ? { ...a,
                        ...i.toast
                    } : a)
                };
            case "DISMISS_TOAST":
                {
                    const {
                        toastId: a
                    } = i;
                    return a ? Dg(a) : e.toasts.forEach(r => {
                        Dg(r.id)
                    }),
                    { ...e,
                        toasts: e.toasts.map(r => r.id === a || a === void 0 ? { ...r,
                            open: !1
                        } : r)
                    }
                }
            case "REMOVE_TOAST":
                return i.toastId === void 0 ? { ...e,
                    toasts: []
                } : { ...e,
                    toasts: e.toasts.filter(a => a.id !== i.toastId)
                }
        }
    },
    Fo = [];
let Zo = {
    toasts: []
};

function er(e) {
    Zo = B2(Zo, e), Fo.forEach(i => {
        i(Zo)
    })
}

function U2({ ...e
}) {
    const i = k2(),
        a = l => er({
            type: "UPDATE_TOAST",
            toast: { ...l,
                id: i
            }
        }),
        r = () => er({
            type: "DISMISS_TOAST",
            toastId: i
        });
    return er({
        type: "ADD_TOAST",
        toast: { ...e,
            id: i,
            open: !0,
            onOpenChange: l => {
                l || r()
            }
        }
    }), {
        id: i,
        dismiss: r,
        update: a
    }
}

function H2() {
    const [e, i] = T.useState(Zo);
    return T.useEffect(() => (Fo.push(i), () => {
        const a = Fo.indexOf(i);
        a > -1 && Fo.splice(a, 1)
    }), [e]), { ...e,
        toast: U2,
        dismiss: a => er({
            type: "DISMISS_TOAST",
            toastId: a
        })
    }
}
var Cl = R0();

function Jt(e, i, {
    checkForDefaultPrevented: a = !0
} = {}) {
    return function(l) {
        if (e ? .(l), a === !1 || !l.defaultPrevented) return i ? .(l)
    }
}

function Ng(e, i) {
    if (typeof e == "function") return e(i);
    e != null && (e.current = i)
}

function q2(...e) {
    return i => {
        let a = !1;
        const r = e.map(l => {
            const f = Ng(l, i);
            return !a && typeof f == "function" && (a = !0), f
        });
        if (a) return () => {
            for (let l = 0; l < r.length; l++) {
                const f = r[l];
                typeof f == "function" ? f() : Ng(e[l], null)
            }
        }
    }
}

function nn(...e) {
    return T.useCallback(q2(...e), e)
}

function Ml(e, i = []) {
    let a = [];

    function r(f, c) {
        const h = T.createContext(c);
        h.displayName = f + "Context";
        const p = a.length;
        a = [...a, c];
        const m = g => {
            const {
                scope: b,
                children: S,
                ...w
            } = g, R = b ? .[e] ? .[p] || h, C = T.useMemo(() => w, Object.values(w));
            return E.jsx(R.Provider, {
                value: C,
                children: S
            })
        };
        m.displayName = f + "Provider";

        function y(g, b) {
            const S = b ? .[e] ? .[p] || h,
                w = T.useContext(S);
            if (w) return w;
            if (c !== void 0) return c;
            throw new Error(`\`${g}\` must be used within \`${f}\``)
        }
        return [m, y]
    }
    const l = () => {
        const f = a.map(c => T.createContext(c));
        return function(h) {
            const p = h ? .[e] || f;
            return T.useMemo(() => ({
                [`__scope${e}`]: { ...h,
                    [e]: p
                }
            }), [h, p])
        }
    };
    return l.scopeName = e, [r, G2(l, ...i)]
}

function G2(...e) {
    const i = e[0];
    if (e.length === 1) return i;
    const a = () => {
        const r = e.map(l => ({
            useScope: l(),
            scopeName: l.scopeName
        }));
        return function(f) {
            const c = r.reduce((h, {
                useScope: p,
                scopeName: m
            }) => {
                const g = p(f)[`__scope${m}`];
                return { ...h,
                    ...g
                }
            }, {});
            return T.useMemo(() => ({
                [`__scope${i.scopeName}`]: c
            }), [c])
        }
    };
    return a.scopeName = i.scopeName, a
}

function zf(e) {
    const i = T.forwardRef((a, r) => {
        let {
            children: l,
            ...f
        } = a, c = null, h = !1;
        const p = [];
        jg(l) && typeof Po == "function" && (l = Po(l._payload)), T.Children.forEach(l, b => {
            if (F2(b)) {
                h = !0;
                const S = b;
                let w = "child" in S.props ? S.props.child : S.props.children;
                jg(w) && typeof Po == "function" && (w = Po(w._payload)), c = X2(S, w), p.push(c ? .props ? .children)
            } else p.push(b)
        }), c ? c = T.cloneElement(c, void 0, p) : !h && T.Children.count(l) === 1 && T.isValidElement(l) && (c = l);
        const m = c ? Q2(c) : void 0,
            y = nn(r, m);
        if (!c) {
            if (l || l === 0) throw new Error(h ? $2(e) : W2(e));
            return l
        }
        const g = K2(f, c.props ? ? {});
        return c.type !== T.Fragment && (g.ref = r ? y : m), T.cloneElement(c, g)
    });
    return i.displayName = `${e}.Slot`, i
}
var G0 = Symbol.for("radix.slottable");

function Y2(e) {
    const i = a => "child" in a ? a.children(a.child) : a.children;
    return i.displayName = `${e}.Slottable`, i.__radixId = G0, i
}
var X2 = (e, i) => {
    if ("child" in e.props) {
        const a = e.props.child;
        return T.isValidElement(a) ? T.cloneElement(a, void 0, e.props.children(a.props.children)) : null
    }
    return T.isValidElement(i) ? i : null
};

function K2(e, i) {
    const a = { ...i
    };
    for (const r in i) {
        const l = e[r],
            f = i[r];
        /^on[A-Z]/.test(r) ? l && f ? a[r] = (...h) => {
            const p = f(...h);
            return l(...h), p
        } : l && (a[r] = l) : r === "style" ? a[r] = { ...l,
            ...f
        } : r === "className" && (a[r] = [l, f].filter(Boolean).join(" "))
    }
    return { ...e,
        ...a
    }
}

function Q2(e) {
    let i = Object.getOwnPropertyDescriptor(e.props, "ref") ? .get,
        a = i && "isReactWarning" in i && i.isReactWarning;
    return a ? e.ref : (i = Object.getOwnPropertyDescriptor(e, "ref") ? .get, a = i && "isReactWarning" in i && i.isReactWarning, a ? e.props.ref : e.props.ref || e.ref)
}

function F2(e) {
    return T.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === G0
}
var Z2 = Symbol.for("react.lazy");

function jg(e) {
    return e != null && typeof e == "object" && "$$typeof" in e && e.$$typeof === Z2 && "_payload" in e && I2(e._payload)
}

function I2(e) {
    return typeof e == "object" && e !== null && "then" in e
}
var W2 = e => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`,
    $2 = e => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`,
    Po = vd[" use ".trim().toString()];

function J2(e) {
    const i = e + "CollectionProvider",
        [a, r] = Ml(i),
        [l, f] = a(i, {
            collectionRef: {
                current: null
            },
            itemMap: new Map
        }),
        c = R => {
            const {
                scope: C,
                children: D
            } = R, N = T.useRef(null), j = T.useRef(new Map).current;
            return E.jsx(l, {
                scope: C,
                itemMap: j,
                collectionRef: N,
                children: D
            })
        };
    c.displayName = i;
    const h = e + "CollectionSlot",
        p = zf(h),
        m = T.forwardRef((R, C) => {
            const {
                scope: D,
                children: N
            } = R, j = f(h, D), L = nn(C, j.collectionRef);
            return E.jsx(p, {
                ref: L,
                children: N
            })
        });
    m.displayName = h;
    const y = e + "CollectionItemSlot",
        g = "data-radix-collection-item",
        b = zf(y),
        S = T.forwardRef((R, C) => {
            const {
                scope: D,
                children: N,
                ...j
            } = R, L = T.useRef(null), H = nn(C, L), X = f(y, D);
            return T.useEffect(() => (X.itemMap.set(L, {
                ref: L,
                ...j
            }), () => {
                X.itemMap.delete(L)
            })), E.jsx(b, {
                [g]: "",
                ref: H,
                children: N
            })
        });
    S.displayName = y;

    function w(R) {
        const C = f(e + "CollectionConsumer", R);
        return T.useCallback(() => {
            const N = C.collectionRef.current;
            if (!N) return [];
            const j = Array.from(N.querySelectorAll(`[${g}]`));
            return Array.from(C.itemMap.values()).sort((X, I) => j.indexOf(X.ref.current) - j.indexOf(I.ref.current))
        }, [C.collectionRef, C.itemMap])
    }
    return [{
        Provider: c,
        Slot: m,
        ItemSlot: S
    }, w, r]
}
var tE = ["a", "button", "div", "form", "h2", "h3", "img", "input", "label", "li", "nav", "ol", "p", "select", "span", "svg", "ul"],
    we = tE.reduce((e, i) => {
        const a = zf(`Primitive.${i}`),
            r = T.forwardRef((l, f) => {
                const {
                    asChild: c,
                    ...h
                } = l, p = c ? a : i;
                return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), E.jsx(p, { ...h,
                    ref: f
                })
            });
        return r.displayName = `Primitive.${i}`, { ...e,
            [i]: r
        }
    }, {});

function Y0(e, i) {
    e && Cl.flushSync(() => e.dispatchEvent(i))
}

function gi(e) {
    const i = T.useRef(e);
    return T.useEffect(() => {
        i.current = e
    }), T.useMemo(() => ((...a) => i.current ? .(...a)), [])
}

function eE(e, i = globalThis ? .document) {
    const a = gi(e);
    T.useEffect(() => {
        const r = l => {
            l.key === "Escape" && a(l)
        };
        return i.addEventListener("keydown", r, {
            capture: !0
        }), () => i.removeEventListener("keydown", r, {
            capture: !0
        })
    }, [a, i])
}
var nE = "DismissableLayer",
    Lf = "dismissableLayer.update",
    iE = "dismissableLayer.pointerDownOutside",
    sE = "dismissableLayer.focusOutside",
    _g, X0 = T.createContext({
        layers: new Set,
        layersWithOutsidePointerEventsDisabled: new Set,
        branches: new Set,
        dismissableSurfaces: new Set
    }),
    Sd = T.forwardRef((e, i) => {
        const {
            disableOutsidePointerEvents: a = !1,
            deferPointerDownOutside: r = !1,
            onEscapeKeyDown: l,
            onPointerDownOutside: f,
            onFocusOutside: c,
            onInteractOutside: h,
            onDismiss: p,
            ...m
        } = e, y = T.useContext(X0), [g, b] = T.useState(null), S = g ? .ownerDocument ? ? globalThis ? .document, [, w] = T.useState({}), R = nn(i, Z => b(Z)), C = Array.from(y.layers), [D] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), N = C.indexOf(D), j = g ? C.indexOf(g) : -1, L = y.layersWithOutsidePointerEventsDisabled.size > 0, H = j >= N, X = T.useRef(!1), I = rE(Z => {
            const W = Z.target;
            if (!(W instanceof Node)) return;
            const at = [...y.branches].some(st => st.contains(W));
            !H || at || (f ? .(Z), h ? .(Z), Z.defaultPrevented || p ? .())
        }, {
            ownerDocument: S,
            deferPointerDownOutside: r,
            isDeferredPointerDownOutsideRef: X,
            dismissableSurfaces: y.dismissableSurfaces
        }), B = oE(Z => {
            if (r && X.current) return;
            const W = Z.target;
            [...y.branches].some(st => st.contains(W)) || (c ? .(Z), h ? .(Z), Z.defaultPrevented || p ? .())
        }, S);
        return eE(Z => {
            j === y.layers.size - 1 && (l ? .(Z), !Z.defaultPrevented && p && (Z.preventDefault(), p()))
        }, S), T.useEffect(() => {
            if (g) return a && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (_g = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(g)), y.layers.add(g), Vg(), () => {
                a && (y.layersWithOutsidePointerEventsDisabled.delete(g), y.layersWithOutsidePointerEventsDisabled.size === 0 && (S.body.style.pointerEvents = _g))
            }
        }, [g, S, a, y]), T.useEffect(() => () => {
            g && (y.layers.delete(g), y.layersWithOutsidePointerEventsDisabled.delete(g), Vg())
        }, [g, y]), T.useEffect(() => {
            const Z = () => w({});
            return document.addEventListener(Lf, Z), () => document.removeEventListener(Lf, Z)
        }, []), E.jsx(we.div, { ...m,
            ref: R,
            style: {
                pointerEvents: L ? H ? "auto" : "none" : void 0,
                ...e.style
            },
            onFocusCapture: Jt(e.onFocusCapture, B.onFocusCapture),
            onBlurCapture: Jt(e.onBlurCapture, B.onBlurCapture),
            onPointerDownCapture: Jt(e.onPointerDownCapture, I.onPointerDownCapture)
        })
    });
Sd.displayName = nE;
var aE = "DismissableLayerBranch",
    K0 = T.forwardRef((e, i) => {
        const a = T.useContext(X0),
            r = T.useRef(null),
            l = nn(i, r);
        return T.useEffect(() => {
            const f = r.current;
            if (f) return a.branches.add(f), () => {
                a.branches.delete(f)
            }
        }, [a.branches]), E.jsx(we.div, { ...e,
            ref: l
        })
    });
K0.displayName = aE;

function rE(e, i) {
    const {
        ownerDocument: a = globalThis ? .document,
        deferPointerDownOutside: r = !1,
        isDeferredPointerDownOutsideRef: l,
        dismissableSurfaces: f
    } = i, c = gi(e), h = T.useRef(!1), p = T.useRef(!1), m = T.useRef(new Map), y = T.useRef(() => {});
    return T.useEffect(() => {
        function g() {
            p.current = !1, l.current = !1, m.current.clear()
        }

        function b() {
            return Array.from(m.current.values()).some(Boolean)
        }

        function S(N) {
            if (!p.current) return;
            const j = N.target;
            j instanceof Node && [...f].some(H => H.contains(j)) || m.current.set(N.type, !0), N.type === "click" && window.setTimeout(() => {
                p.current && y.current()
            }, 0)
        }

        function w(N) {
            p.current && m.current.set(N.type, !1)
        }
        const R = N => {
                if (N.target && !h.current) {
                    let j = function() {
                        a.removeEventListener("click", y.current);
                        const H = b();
                        g(), H || Q0(iE, c, L, {
                            discrete: !0
                        })
                    };
                    const L = {
                        originalEvent: N
                    };
                    p.current = !0, l.current = r && N.button === 0, m.current.clear(), !r || N.button !== 0 ? j() : (a.removeEventListener("click", y.current), y.current = j, a.addEventListener("click", y.current, {
                        once: !0
                    }))
                } else a.removeEventListener("click", y.current), g();
                h.current = !1
            },
            C = ["pointerup", "mousedown", "mouseup", "touchstart", "touchend", "click"];
        for (const N of C) a.addEventListener(N, S, !0), a.addEventListener(N, w);
        const D = window.setTimeout(() => {
            a.addEventListener("pointerdown", R)
        }, 0);
        return () => {
            window.clearTimeout(D), a.removeEventListener("pointerdown", R), a.removeEventListener("click", y.current);
            for (const N of C) a.removeEventListener(N, S, !0), a.removeEventListener(N, w)
        }
    }, [a, c, r, l, f]), {
        onPointerDownCapture: () => h.current = !0
    }
}

function oE(e, i = globalThis ? .document) {
    const a = gi(e),
        r = T.useRef(!1);
    return T.useEffect(() => {
        const l = f => {
            f.target && !r.current && Q0(sE, a, {
                originalEvent: f
            }, {
                discrete: !1
            })
        };
        return i.addEventListener("focusin", l), () => i.removeEventListener("focusin", l)
    }, [i, a]), {
        onFocusCapture: () => r.current = !0,
        onBlurCapture: () => r.current = !1
    }
}

function Vg() {
    const e = new CustomEvent(Lf);
    document.dispatchEvent(e)
}

function Q0(e, i, a, {
    discrete: r
}) {
    const l = a.originalEvent.target,
        f = new CustomEvent(e, {
            bubbles: !1,
            cancelable: !0,
            detail: a
        });
    i && l.addEventListener(e, i, {
        once: !0
    }), r ? Y0(l, f) : l.dispatchEvent(f)
}
var lE = Sd,
    uE = K0,
    Bn = globalThis ? .document ? T.useLayoutEffect : () => {},
    cE = "Portal",
    wd = T.forwardRef((e, i) => {
        const {
            container: a,
            ...r
        } = e, [l, f] = T.useState(!1);
        Bn(() => f(!0), []);
        const c = a || l && globalThis ? .document ? .body;
        return c ? Cl.createPortal(E.jsx(we.div, { ...r,
            ref: i
        }), c) : null
    });
wd.displayName = cE;

function fE(e, i) {
    return T.useReducer((a, r) => i[a][r] ? ? a, e)
}
var Ol = e => {
    const {
        present: i,
        children: a
    } = e, r = dE(i), l = typeof a == "function" ? a({
        present: r.isPresent
    }) : T.Children.only(a), f = hE(r.ref, mE(l));
    return typeof a == "function" || r.isPresent ? T.cloneElement(l, {
        ref: f
    }) : null
};
Ol.displayName = "Presence";

function dE(e) {
    const [i, a] = T.useState(), r = T.useRef(null), l = T.useRef(e), f = T.useRef("none"), c = e ? "mounted" : "unmounted", [h, p] = fE(c, {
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
    return T.useEffect(() => {
        const m = ko(r.current);
        f.current = h === "mounted" ? m : "none"
    }, [h]), Bn(() => {
        const m = r.current,
            y = l.current;
        if (y !== e) {
            const b = f.current,
                S = ko(m);
            e ? p("MOUNT") : S === "none" || m ? .display === "none" ? p("UNMOUNT") : p(y && b !== S ? "ANIMATION_OUT" : "UNMOUNT"), l.current = e
        }
    }, [e, p]), Bn(() => {
        if (i) {
            let m;
            const y = i.ownerDocument.defaultView ? ? window,
                g = S => {
                    const R = ko(r.current).includes(CSS.escape(S.animationName));
                    if (S.target === i && R && (p("ANIMATION_END"), !l.current)) {
                        const C = i.style.animationFillMode;
                        i.style.animationFillMode = "forwards", m = y.setTimeout(() => {
                            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = C)
                        })
                    }
                },
                b = S => {
                    S.target === i && (f.current = ko(r.current))
                };
            return i.addEventListener("animationstart", b), i.addEventListener("animationcancel", g), i.addEventListener("animationend", g), () => {
                y.clearTimeout(m), i.removeEventListener("animationstart", b), i.removeEventListener("animationcancel", g), i.removeEventListener("animationend", g)
            }
        } else p("ANIMATION_END")
    }, [i, p]), {
        isPresent: ["mounted", "unmountSuspended"].includes(h),
        ref: T.useCallback(m => {
            r.current = m ? getComputedStyle(m) : null, a(m)
        }, [])
    }
}

function zg(e, i) {
    if (typeof e == "function") return e(i);
    e != null && (e.current = i)
}

function hE(...e) {
    const i = T.useRef(e);
    return i.current = e, T.useCallback(a => {
        const r = i.current;
        let l = !1;
        const f = r.map(c => {
            const h = zg(c, a);
            return !l && typeof h == "function" && (l = !0), h
        });
        if (l) return () => {
            for (let c = 0; c < f.length; c++) {
                const h = f[c];
                typeof h == "function" ? h() : zg(r[c], null)
            }
        }
    }, [])
}

function ko(e) {
    return e ? .animationName || "none"
}

function mE(e) {
    let i = Object.getOwnPropertyDescriptor(e.props, "ref") ? .get,
        a = i && "isReactWarning" in i && i.isReactWarning;
    return a ? e.ref : (i = Object.getOwnPropertyDescriptor(e, "ref") ? .get, a = i && "isReactWarning" in i && i.isReactWarning, a ? e.props.ref : e.props.ref || e.ref)
}
var pE = vd[" useInsertionEffect ".trim().toString()] || Bn;

function yE({
    prop: e,
    defaultProp: i,
    onChange: a = () => {},
    caller: r
}) {
    const [l, f, c] = gE({
        defaultProp: i,
        onChange: a
    }), h = e !== void 0, p = h ? e : l; {
        const y = T.useRef(e !== void 0);
        T.useEffect(() => {
            const g = y.current;
            g !== h && console.warn(`${r} is changing from ${g?"controlled":"uncontrolled"} to ${h?"controlled":"uncontrolled"}. Components should not switch from controlled to uncontrolled (or vice versa). Decide between using a controlled or uncontrolled value for the lifetime of the component.`), y.current = h
        }, [h, r])
    }
    const m = T.useCallback(y => {
        if (h) {
            const g = vE(y) ? y(e) : y;
            g !== e && c.current ? .(g)
        } else f(y)
    }, [h, e, f, c]);
    return [p, m]
}

function gE({
    defaultProp: e,
    onChange: i
}) {
    const [a, r] = T.useState(e), l = T.useRef(a), f = T.useRef(i);
    return pE(() => {
        f.current = i
    }, [i]), T.useEffect(() => {
        l.current !== a && (f.current ? .(a), l.current = a)
    }, [a, l]), [a, r, f]
}

function vE(e) {
    return typeof e == "function"
}
var bE = Object.freeze({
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
    }),
    xE = "VisuallyHidden",
    Dl = T.forwardRef((e, i) => E.jsx(we.span, { ...e,
        ref: i,
        style: { ...bE,
            ...e.style
        }
    }));
Dl.displayName = xE;
var SE = Dl,
    Td = "ToastProvider",
    [Ed, wE, TE] = J2("Toast"),
    [F0] = Ml("Toast", [TE]),
    [EE, Nl] = F0(Td),
    Z0 = e => {
        const {
            __scopeToast: i,
            label: a = "Notification",
            duration: r = 5e3,
            swipeDirection: l = "right",
            swipeThreshold: f = 50,
            announcerContainer: c,
            children: h
        } = e, [p, m] = T.useState(null), [y, g] = T.useState(0), b = T.useRef(!1), S = T.useRef(!1);
        return a.trim() || console.error(`Invalid prop \`label\` supplied to \`${Td}\`. Expected non-empty \`string\`.`), E.jsx(Ed.Provider, {
            scope: i,
            children: E.jsx(EE, {
                scope: i,
                label: a,
                duration: r,
                swipeDirection: l,
                swipeThreshold: f,
                toastCount: y,
                viewport: p,
                onViewportChange: m,
                onToastAdd: T.useCallback(() => g(w => w + 1), []),
                onToastRemove: T.useCallback(() => g(w => w - 1), []),
                isFocusedToastEscapeKeyDownRef: b,
                isClosePausedRef: S,
                announcerContainer: c,
                children: h
            })
        })
    };
Z0.displayName = Td;
var I0 = "ToastViewport",
    AE = ["F8"],
    Pf = "toast.viewportPause",
    kf = "toast.viewportResume",
    W0 = T.forwardRef((e, i) => {
        const {
            __scopeToast: a,
            hotkey: r = AE,
            label: l = "Notifications ({hotkey})",
            ...f
        } = e, c = Nl(I0, a), h = wE(a), p = T.useRef(null), m = T.useRef(null), y = T.useRef(null), g = T.useRef(null), b = nn(i, g, c.onViewportChange), S = r.join("+").replace(/Key/g, "").replace(/Digit/g, ""), w = c.toastCount > 0;
        T.useEffect(() => {
            const C = D => {
                r.length !== 0 && r.every(j => D[j] || D.code === j) && g.current ? .focus()
            };
            return document.addEventListener("keydown", C), () => document.removeEventListener("keydown", C)
        }, [r]), T.useEffect(() => {
            const C = p.current,
                D = g.current;
            if (w && C && D) {
                const N = () => {
                        if (!c.isClosePausedRef.current) {
                            const X = new CustomEvent(Pf);
                            D.dispatchEvent(X), c.isClosePausedRef.current = !0
                        }
                    },
                    j = () => {
                        if (c.isClosePausedRef.current) {
                            const X = new CustomEvent(kf);
                            D.dispatchEvent(X), c.isClosePausedRef.current = !1
                        }
                    },
                    L = X => {
                        !C.contains(X.relatedTarget) && j()
                    },
                    H = () => {
                        C.contains(document.activeElement) || j()
                    };
                return C.addEventListener("focusin", N), C.addEventListener("focusout", L), C.addEventListener("pointermove", N), C.addEventListener("pointerleave", H), window.addEventListener("blur", N), window.addEventListener("focus", j), () => {
                    C.removeEventListener("focusin", N), C.removeEventListener("focusout", L), C.removeEventListener("pointermove", N), C.removeEventListener("pointerleave", H), window.removeEventListener("blur", N), window.removeEventListener("focus", j)
                }
            }
        }, [w, c.isClosePausedRef]);
        const R = T.useCallback(({
            tabbingDirection: C
        }) => {
            const N = h().map(j => {
                const L = j.ref.current,
                    H = [L, ...kE(L)];
                return C === "forwards" ? H : H.reverse()
            });
            return (C === "forwards" ? N.reverse() : N).flat()
        }, [h]);
        return T.useEffect(() => {
            const C = g.current;
            if (C) {
                const D = N => {
                    const j = N.altKey || N.ctrlKey || N.metaKey;
                    if (N.key === "Tab" && !j) {
                        const H = document.activeElement,
                            X = N.shiftKey;
                        if (N.target === C && X) {
                            m.current ? .focus();
                            return
                        }
                        const Z = R({
                                tabbingDirection: X ? "backwards" : "forwards"
                            }),
                            W = Z.findIndex(at => at === H);
                        cf(Z.slice(W + 1)) ? N.preventDefault() : X ? m.current ? .focus() : y.current ? .focus()
                    }
                };
                return C.addEventListener("keydown", D), () => C.removeEventListener("keydown", D)
            }
        }, [h, R]), E.jsxs(uE, {
            ref: p,
            role: "region",
            "aria-label": l.replace("{hotkey}", S),
            tabIndex: -1,
            style: {
                pointerEvents: w ? void 0 : "none"
            },
            children: [w && E.jsx(Bf, {
                ref: m,
                onFocusFromOutsideViewport: () => {
                    const C = R({
                        tabbingDirection: "forwards"
                    });
                    cf(C)
                }
            }), E.jsx(Ed.Slot, {
                scope: a,
                children: E.jsx(we.ol, {
                    tabIndex: -1,
                    ...f,
                    ref: b
                })
            }), w && E.jsx(Bf, {
                ref: y,
                onFocusFromOutsideViewport: () => {
                    const C = R({
                        tabbingDirection: "backwards"
                    });
                    cf(C)
                }
            })]
        })
    });
W0.displayName = I0;
var $0 = "ToastFocusProxy",
    Bf = T.forwardRef((e, i) => {
        const {
            __scopeToast: a,
            onFocusFromOutsideViewport: r,
            ...l
        } = e, f = Nl($0, a);
        return E.jsx(Dl, {
            tabIndex: 0,
            ...l,
            ref: i,
            style: {
                position: "fixed"
            },
            onFocus: c => {
                const h = c.relatedTarget;
                !f.viewport ? .contains(h) && r()
            }
        })
    });
Bf.displayName = $0;
var mr = "Toast",
    RE = "toast.swipeStart",
    CE = "toast.swipeMove",
    ME = "toast.swipeCancel",
    OE = "toast.swipeEnd",
    J0 = T.forwardRef((e, i) => {
        const {
            forceMount: a,
            open: r,
            defaultOpen: l,
            onOpenChange: f,
            ...c
        } = e, [h, p] = yE({
            prop: r,
            defaultProp: l ? ? !0,
            onChange: f,
            caller: mr
        });
        return E.jsx(Ol, {
            present: a || h,
            children: E.jsx(jE, {
                open: h,
                ...c,
                ref: i,
                onClose: () => p(!1),
                onPause: gi(e.onPause),
                onResume: gi(e.onResume),
                onSwipeStart: Jt(e.onSwipeStart, m => {
                    m.currentTarget.setAttribute("data-swipe", "start")
                }),
                onSwipeMove: Jt(e.onSwipeMove, m => {
                    const {
                        x: y,
                        y: g
                    } = m.detail.delta;
                    m.currentTarget.setAttribute("data-swipe", "move"), m.currentTarget.style.setProperty("--radix-toast-swipe-move-x", `${y}px`), m.currentTarget.style.setProperty("--radix-toast-swipe-move-y", `${g}px`)
                }),
                onSwipeCancel: Jt(e.onSwipeCancel, m => {
                    m.currentTarget.setAttribute("data-swipe", "cancel"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), m.currentTarget.style.removeProperty("--radix-toast-swipe-end-x"), m.currentTarget.style.removeProperty("--radix-toast-swipe-end-y")
                }),
                onSwipeEnd: Jt(e.onSwipeEnd, m => {
                    const {
                        x: y,
                        y: g
                    } = m.detail.delta;
                    m.currentTarget.setAttribute("data-swipe", "end"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-x"), m.currentTarget.style.removeProperty("--radix-toast-swipe-move-y"), m.currentTarget.style.setProperty("--radix-toast-swipe-end-x", `${y}px`), m.currentTarget.style.setProperty("--radix-toast-swipe-end-y", `${g}px`), p(!1)
                })
            })
        })
    });
J0.displayName = mr;
var [DE, NE] = F0(mr, {
    onClose() {}
}), jE = T.forwardRef((e, i) => {
    const {
        __scopeToast: a,
        type: r = "foreground",
        duration: l,
        open: f,
        onClose: c,
        onEscapeKeyDown: h,
        onPause: p,
        onResume: m,
        onSwipeStart: y,
        onSwipeMove: g,
        onSwipeCancel: b,
        onSwipeEnd: S,
        ...w
    } = e, R = Nl(mr, a), [C, D] = T.useState(null), N = nn(i, tt => D(tt)), j = T.useRef(null), L = T.useRef(null), H = l || R.duration, X = T.useRef(0), I = T.useRef(H), B = T.useRef(0), {
        onToastAdd: Z,
        onToastRemove: W
    } = R, at = gi(() => {
        C ? .contains(document.activeElement) && R.viewport ? .focus(), c()
    }), st = T.useCallback(tt => {
        !tt || tt === 1 / 0 || (window.clearTimeout(B.current), X.current = new Date().getTime(), B.current = window.setTimeout(at, tt))
    }, [at]);
    T.useEffect(() => {
        const tt = R.viewport;
        if (tt) {
            const ct = () => {
                    st(I.current), m ? .()
                },
                V = () => {
                    const F = new Date().getTime() - X.current;
                    I.current = I.current - F, window.clearTimeout(B.current), p ? .()
                };
            return tt.addEventListener(Pf, V), tt.addEventListener(kf, ct), () => {
                tt.removeEventListener(Pf, V), tt.removeEventListener(kf, ct)
            }
        }
    }, [R.viewport, H, p, m, st]), T.useEffect(() => {
        f && !R.isClosePausedRef.current && st(H)
    }, [f, H, R.isClosePausedRef, st]), T.useEffect(() => (Z(), () => W()), [Z, W]);
    const yt = T.useMemo(() => C ? rb(C) : null, [C]);
    return R.viewport ? E.jsxs(E.Fragment, {
        children: [yt && E.jsx(_E, {
            __scopeToast: a,
            role: "status",
            "aria-live": r === "foreground" ? "assertive" : "polite",
            children: yt
        }), E.jsx(DE, {
            scope: a,
            onClose: at,
            children: Cl.createPortal(E.jsx(Ed.ItemSlot, {
                scope: a,
                children: E.jsx(lE, {
                    asChild: !0,
                    onEscapeKeyDown: Jt(h, () => {
                        R.isFocusedToastEscapeKeyDownRef.current || at(), R.isFocusedToastEscapeKeyDownRef.current = !1
                    }),
                    children: E.jsx(we.li, {
                        tabIndex: 0,
                        "data-state": f ? "open" : "closed",
                        "data-swipe-direction": R.swipeDirection,
                        ...w,
                        ref: N,
                        style: {
                            userSelect: "none",
                            touchAction: "none",
                            ...e.style
                        },
                        onKeyDown: Jt(e.onKeyDown, tt => {
                            tt.key === "Escape" && (h ? .(tt.nativeEvent), tt.nativeEvent.defaultPrevented || (R.isFocusedToastEscapeKeyDownRef.current = !0, at()))
                        }),
                        onPointerDown: Jt(e.onPointerDown, tt => {
                            tt.button === 0 && (j.current = {
                                x: tt.clientX,
                                y: tt.clientY
                            })
                        }),
                        onPointerMove: Jt(e.onPointerMove, tt => {
                            if (!j.current) return;
                            const ct = tt.clientX - j.current.x,
                                V = tt.clientY - j.current.y,
                                F = !!L.current,
                                K = ["left", "right"].includes(R.swipeDirection),
                                et = ["left", "up"].includes(R.swipeDirection) ? Math.min : Math.max,
                                A = K ? et(0, ct) : 0,
                                G = K ? 0 : et(0, V),
                                J = tt.pointerType === "touch" ? 10 : 2,
                                $ = {
                                    x: A,
                                    y: G
                                },
                                ut = {
                                    originalEvent: tt,
                                    delta: $
                                };
                            F ? (L.current = $, Bo(CE, g, ut, {
                                discrete: !1
                            })) : Lg($, R.swipeDirection, J) ? (L.current = $, Bo(RE, y, ut, {
                                discrete: !1
                            }), tt.target.setPointerCapture(tt.pointerId)) : (Math.abs(ct) > J || Math.abs(V) > J) && (j.current = null)
                        }),
                        onPointerUp: Jt(e.onPointerUp, tt => {
                            const ct = L.current,
                                V = tt.target;
                            if (V.hasPointerCapture(tt.pointerId) && V.releasePointerCapture(tt.pointerId), L.current = null, j.current = null, ct) {
                                const F = tt.currentTarget,
                                    K = {
                                        originalEvent: tt,
                                        delta: ct
                                    };
                                Lg(ct, R.swipeDirection, R.swipeThreshold) ? Bo(OE, S, K, {
                                    discrete: !0
                                }) : Bo(ME, b, K, {
                                    discrete: !0
                                }), F.addEventListener("click", et => et.preventDefault(), {
                                    once: !0
                                })
                            }
                        })
                    })
                })
            }), R.viewport)
        })]
    }) : null
}), _E = e => {
    const {
        __scopeToast: i,
        children: a,
        ...r
    } = e, l = Nl(mr, i), [f, c] = T.useState(!1), [h, p] = T.useState(!1);
    return LE(() => c(!0)), T.useEffect(() => {
        const m = window.setTimeout(() => p(!0), 1e3);
        return () => window.clearTimeout(m)
    }, []), h ? null : E.jsx(wd, {
        asChild: !0,
        container: l.announcerContainer || void 0,
        children: E.jsx(Dl, { ...r,
            children: f && E.jsxs(E.Fragment, {
                children: [l.label, " ", a]
            })
        })
    })
}, VE = "ToastTitle", tb = T.forwardRef((e, i) => {
    const {
        __scopeToast: a,
        ...r
    } = e;
    return E.jsx(we.div, { ...r,
        ref: i
    })
});
tb.displayName = VE;
var zE = "ToastDescription",
    eb = T.forwardRef((e, i) => {
        const {
            __scopeToast: a,
            ...r
        } = e;
        return E.jsx(we.div, { ...r,
            ref: i
        })
    });
eb.displayName = zE;
var nb = "ToastAction",
    ib = T.forwardRef((e, i) => {
        const {
            altText: a,
            ...r
        } = e;
        return a.trim() ? E.jsx(ab, {
            altText: a,
            asChild: !0,
            children: E.jsx(Ad, { ...r,
                ref: i
            })
        }) : (console.error(`Invalid prop \`altText\` supplied to \`${nb}\`. Expected non-empty \`string\`.`), null)
    });
ib.displayName = nb;
var sb = "ToastClose",
    Ad = T.forwardRef((e, i) => {
        const {
            __scopeToast: a,
            ...r
        } = e, l = NE(sb, a);
        return E.jsx(ab, {
            asChild: !0,
            children: E.jsx(we.button, {
                type: "button",
                ...r,
                ref: i,
                onClick: Jt(e.onClick, l.onClose)
            })
        })
    });
Ad.displayName = sb;
var ab = T.forwardRef((e, i) => {
    const {
        __scopeToast: a,
        altText: r,
        ...l
    } = e;
    return E.jsx(we.div, {
        "data-radix-toast-announce-exclude": "",
        "data-radix-toast-announce-alt": r || void 0,
        ...l,
        ref: i
    })
});

function rb(e) {
    const i = [];
    return Array.from(e.childNodes).forEach(r => {
        if (r.nodeType === r.TEXT_NODE && r.textContent && i.push(r.textContent), PE(r)) {
            const l = r.ariaHidden || r.hidden || r.style.display === "none",
                f = r.dataset.radixToastAnnounceExclude === "";
            if (!l)
                if (f) {
                    const c = r.dataset.radixToastAnnounceAlt;
                    c && i.push(c)
                } else i.push(...rb(r))
        }
    }), i
}

function Bo(e, i, a, {
    discrete: r
}) {
    const l = a.originalEvent.currentTarget,
        f = new CustomEvent(e, {
            bubbles: !0,
            cancelable: !0,
            detail: a
        });
    i && l.addEventListener(e, i, {
        once: !0
    }), r ? Y0(l, f) : l.dispatchEvent(f)
}
var Lg = (e, i, a = 0) => {
    const r = Math.abs(e.x),
        l = Math.abs(e.y),
        f = r > l;
    return i === "left" || i === "right" ? f && r > a : !f && l > a
};

function LE(e = () => {}) {
    const i = gi(e);
    Bn(() => {
        let a = 0,
            r = 0;
        return a = window.requestAnimationFrame(() => r = window.requestAnimationFrame(i)), () => {
            window.cancelAnimationFrame(a), window.cancelAnimationFrame(r)
        }
    }, [i])
}

function PE(e) {
    return e.nodeType === e.ELEMENT_NODE
}

function kE(e) {
    const i = [],
        a = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, {
            acceptNode: r => {
                const l = r.tagName === "INPUT" && r.type === "hidden";
                return r.disabled || r.hidden || l ? NodeFilter.FILTER_SKIP : r.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP
            }
        });
    for (; a.nextNode();) i.push(a.currentNode);
    return i
}

function cf(e) {
    const i = document.activeElement;
    return e.some(a => a === i ? !0 : (a.focus(), document.activeElement !== i))
}
var BE = Z0,
    ob = W0,
    lb = J0,
    ub = tb,
    cb = eb,
    fb = ib,
    db = Ad;

function hb(e) {
    var i, a, r = "";
    if (typeof e == "string" || typeof e == "number") r += e;
    else if (typeof e == "object")
        if (Array.isArray(e)) {
            var l = e.length;
            for (i = 0; i < l; i++) e[i] && (a = hb(e[i])) && (r && (r += " "), r += a)
        } else
            for (a in e) e[a] && (r && (r += " "), r += a);
    return r
}

function mb() {
    for (var e, i, a = 0, r = "", l = arguments.length; a < l; a++)(e = arguments[a]) && (i = hb(e)) && (r && (r += " "), r += i);
    return r
}
const Pg = e => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e,
    kg = mb,
    UE = (e, i) => a => {
        var r;
        if (i ? .variants == null) return kg(e, a ? .class, a ? .className);
        const {
            variants: l,
            defaultVariants: f
        } = i, c = Object.keys(l).map(m => {
            const y = a ? .[m],
                g = f ? .[m];
            if (y === null) return null;
            const b = Pg(y) || Pg(g);
            return l[m][b]
        }), h = a && Object.entries(a).reduce((m, y) => {
            let [g, b] = y;
            return b === void 0 || (m[g] = b), m
        }, {}), p = i == null || (r = i.compoundVariants) === null || r === void 0 ? void 0 : r.reduce((m, y) => {
            let {
                class: g,
                className: b,
                ...S
            } = y;
            return Object.entries(S).every(w => {
                let [R, C] = w;
                return Array.isArray(C) ? C.includes({ ...f,
                    ...h
                }[R]) : { ...f,
                    ...h
                }[R] === C
            }) ? [...m, g, b] : m
        }, []);
        return kg(e, c, p, a ? .class, a ? .className)
    };
const HE = e => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
    qE = e => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (i, a, r) => r ? r.toUpperCase() : a.toLowerCase()),
    Bg = e => {
        const i = qE(e);
        return i.charAt(0).toUpperCase() + i.slice(1)
    },
    pb = (...e) => e.filter((i, a, r) => !!i && i.trim() !== "" && r.indexOf(i) === a).join(" ").trim(),
    GE = e => {
        for (const i in e)
            if (i.startsWith("aria-") || i === "role" || i === "title") return !0
    };
var YE = {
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
const XE = T.forwardRef(({
    color: e = "currentColor",
    size: i = 24,
    strokeWidth: a = 2,
    absoluteStrokeWidth: r,
    className: l = "",
    children: f,
    iconNode: c,
    ...h
}, p) => T.createElement("svg", {
    ref: p,
    ...YE,
    width: i,
    height: i,
    stroke: e,
    strokeWidth: r ? Number(a) * 24 / Number(i) : a,
    className: pb("lucide", l),
    ...!f && !GE(h) && {
        "aria-hidden": "true"
    },
    ...h
}, [...c.map(([m, y]) => T.createElement(m, y)), ...Array.isArray(f) ? f : [f]]));
const Le = (e, i) => {
    const a = T.forwardRef(({
        className: r,
        ...l
    }, f) => T.createElement(XE, {
        ref: f,
        iconNode: i,
        className: pb(`lucide-${HE(Bg(e))}`, `lucide-${e}`, r),
        ...l
    }));
    return a.displayName = Bg(e), a
};
const KE = [
        ["path", {
            d: "M5 12h14",
            key: "1ays0h"
        }],
        ["path", {
            d: "m12 5 7 7-7 7",
            key: "xquz4c"
        }]
    ],
    Ug = Le("arrow-right", KE);
const QE = [
        ["path", {
            d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16",
            key: "jecpp"
        }],
        ["rect", {
            width: "20",
            height: "14",
            x: "2",
            y: "6",
            rx: "2",
            key: "i6l2r4"
        }]
    ],
    yb = Le("briefcase", QE);
const FE = [
        ["rect", {
            width: "20",
            height: "14",
            x: "2",
            y: "5",
            rx: "2",
            key: "ynyp8z"
        }],
        ["line", {
            x1: "2",
            x2: "22",
            y1: "10",
            y2: "10",
            key: "1b3vmo"
        }]
    ],
    ZE = Le("credit-card", FE);
const IE = [
        ["circle", {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }],
        ["path", {
            d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
            key: "13o1zl"
        }],
        ["path", {
            d: "M2 12h20",
            key: "9i4pu4"
        }]
    ],
    gb = Le("globe", IE);
const WE = [
        ["path", {
            d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
            key: "c2jq9f"
        }],
        ["rect", {
            width: "4",
            height: "12",
            x: "2",
            y: "9",
            key: "mk3on5"
        }],
        ["circle", {
            cx: "4",
            cy: "4",
            r: "2",
            key: "bt5ra8"
        }]
    ],
    $E = Le("linkedin", WE);
const JE = [
        ["path", {
            d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",
            key: "132q7q"
        }],
        ["rect", {
            x: "2",
            y: "4",
            width: "20",
            height: "16",
            rx: "2",
            key: "izxlao"
        }]
    ],
    tA = Le("mail", JE);
const eA = [
        ["path", {
            d: "M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",
            key: "18887p"
        }]
    ],
    nA = Le("message-square", eA);
const iA = [
        ["rect", {
            width: "18",
            height: "18",
            x: "3",
            y: "3",
            rx: "2",
            key: "afitv7"
        }],
        ["path", {
            d: "M3 9h18",
            key: "1pudct"
        }],
        ["path", {
            d: "M9 21V9",
            key: "1oto5p"
        }]
    ],
    vb = Le("panels-top-left", iA);
const sA = [
        ["path", {
            d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
            key: "9njp5v"
        }]
    ],
    aA = Le("phone", sA);
const rA = [
        ["path", {
            d: "M16 10a4 4 0 0 1-8 0",
            key: "1ltviw"
        }],
        ["path", {
            d: "M3.103 6.034h17.794",
            key: "awc11p"
        }],
        ["path", {
            d: "M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z",
            key: "o988cm"
        }]
    ],
    bb = Le("shopping-bag", rA);
const oA = [
        ["circle", {
            cx: "12",
            cy: "12",
            r: "10",
            key: "1mglay"
        }],
        ["circle", {
            cx: "12",
            cy: "12",
            r: "6",
            key: "1vlfrh"
        }],
        ["circle", {
            cx: "12",
            cy: "12",
            r: "2",
            key: "1c9p78"
        }]
    ],
    lA = Le("target", oA);
const uA = [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ],
    cA = Le("x", uA);
const fA = [
        ["path", {
            d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
            key: "1xq2db"
        }]
    ],
    dA = Le("zap", fA),
    hA = (e, i) => {
        const a = new Array(e.length + i.length);
        for (let r = 0; r < e.length; r++) a[r] = e[r];
        for (let r = 0; r < i.length; r++) a[e.length + r] = i[r];
        return a
    },
    mA = (e, i) => ({
        classGroupId: e,
        validator: i
    }),
    xb = (e = new Map, i = null, a) => ({
        nextPart: e,
        validators: i,
        classGroupId: a
    }),
    ol = "-",
    Hg = [],
    pA = "arbitrary..",
    yA = e => {
        const i = vA(e),
            {
                conflictingClassGroups: a,
                conflictingClassGroupModifiers: r
            } = e;
        return {
            getClassGroupId: c => {
                if (c.startsWith("[") && c.endsWith("]")) return gA(c);
                const h = c.split(ol),
                    p = h[0] === "" && h.length > 1 ? 1 : 0;
                return Sb(h, p, i)
            },
            getConflictingClassGroupIds: (c, h) => {
                if (h) {
                    const p = r[c],
                        m = a[c];
                    return p ? m ? hA(m, p) : p : m || Hg
                }
                return a[c] || Hg
            }
        }
    },
    Sb = (e, i, a) => {
        if (e.length - i === 0) return a.classGroupId;
        const l = e[i],
            f = a.nextPart.get(l);
        if (f) {
            const m = Sb(e, i + 1, f);
            if (m) return m
        }
        const c = a.validators;
        if (c === null) return;
        const h = i === 0 ? e.join(ol) : e.slice(i).join(ol),
            p = c.length;
        for (let m = 0; m < p; m++) {
            const y = c[m];
            if (y.validator(h)) return y.classGroupId
        }
    },
    gA = e => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
        const i = e.slice(1, -1),
            a = i.indexOf(":"),
            r = i.slice(0, a);
        return r ? pA + r : void 0
    })(),
    vA = e => {
        const {
            theme: i,
            classGroups: a
        } = e;
        return bA(a, i)
    },
    bA = (e, i) => {
        const a = xb();
        for (const r in e) {
            const l = e[r];
            Rd(l, a, r, i)
        }
        return a
    },
    Rd = (e, i, a, r) => {
        const l = e.length;
        for (let f = 0; f < l; f++) {
            const c = e[f];
            xA(c, i, a, r)
        }
    },
    xA = (e, i, a, r) => {
        if (typeof e == "string") {
            SA(e, i, a);
            return
        }
        if (typeof e == "function") {
            wA(e, i, a, r);
            return
        }
        TA(e, i, a, r)
    },
    SA = (e, i, a) => {
        const r = e === "" ? i : wb(i, e);
        r.classGroupId = a
    },
    wA = (e, i, a, r) => {
        if (EA(e)) {
            Rd(e(r), i, a, r);
            return
        }
        i.validators === null && (i.validators = []), i.validators.push(mA(a, e))
    },
    TA = (e, i, a, r) => {
        const l = Object.entries(e),
            f = l.length;
        for (let c = 0; c < f; c++) {
            const [h, p] = l[c];
            Rd(p, wb(i, h), a, r)
        }
    },
    wb = (e, i) => {
        let a = e;
        const r = i.split(ol),
            l = r.length;
        for (let f = 0; f < l; f++) {
            const c = r[f];
            let h = a.nextPart.get(c);
            h || (h = xb(), a.nextPart.set(c, h)), a = h
        }
        return a
    },
    EA = e => "isThemeGetter" in e && e.isThemeGetter === !0,
    AA = e => {
        if (e < 1) return {
            get: () => {},
            set: () => {}
        };
        let i = 0,
            a = Object.create(null),
            r = Object.create(null);
        const l = (f, c) => {
            a[f] = c, i++, i > e && (i = 0, r = a, a = Object.create(null))
        };
        return {
            get(f) {
                let c = a[f];
                if (c !== void 0) return c;
                if ((c = r[f]) !== void 0) return l(f, c), c
            },
            set(f, c) {
                f in a ? a[f] = c : l(f, c)
            }
        }
    },
    Uf = "!",
    qg = ":",
    RA = [],
    Gg = (e, i, a, r, l) => ({
        modifiers: e,
        hasImportantModifier: i,
        baseClassName: a,
        maybePostfixModifierPosition: r,
        isExternal: l
    }),
    CA = e => {
        const {
            prefix: i,
            experimentalParseClassName: a
        } = e;
        let r = l => {
            const f = [];
            let c = 0,
                h = 0,
                p = 0,
                m;
            const y = l.length;
            for (let R = 0; R < y; R++) {
                const C = l[R];
                if (c === 0 && h === 0) {
                    if (C === qg) {
                        f.push(l.slice(p, R)), p = R + 1;
                        continue
                    }
                    if (C === "/") {
                        m = R;
                        continue
                    }
                }
                C === "[" ? c++ : C === "]" ? c-- : C === "(" ? h++ : C === ")" && h--
            }
            const g = f.length === 0 ? l : l.slice(p);
            let b = g,
                S = !1;
            g.endsWith(Uf) ? (b = g.slice(0, -1), S = !0) : g.startsWith(Uf) && (b = g.slice(1), S = !0);
            const w = m && m > p ? m - p : void 0;
            return Gg(f, S, b, w)
        };
        if (i) {
            const l = i + qg,
                f = r;
            r = c => c.startsWith(l) ? f(c.slice(l.length)) : Gg(RA, !1, c, void 0, !0)
        }
        if (a) {
            const l = r;
            r = f => a({
                className: f,
                parseClassName: l
            })
        }
        return r
    },
    MA = e => {
        const i = new Map;
        return e.orderSensitiveModifiers.forEach((a, r) => {
            i.set(a, 1e6 + r)
        }), a => {
            const r = [];
            let l = [];
            for (let f = 0; f < a.length; f++) {
                const c = a[f],
                    h = c[0] === "[",
                    p = i.has(c);
                h || p ? (l.length > 0 && (l.sort(), r.push(...l), l = []), r.push(c)) : l.push(c)
            }
            return l.length > 0 && (l.sort(), r.push(...l)), r
        }
    },
    OA = e => ({
        cache: AA(e.cacheSize),
        parseClassName: CA(e),
        sortModifiers: MA(e),
        postfixLookupClassGroupIds: DA(e),
        ...yA(e)
    }),
    DA = e => {
        const i = Object.create(null),
            a = e.postfixLookupClassGroups;
        if (a)
            for (let r = 0; r < a.length; r++) i[a[r]] = !0;
        return i
    },
    NA = /\s+/,
    jA = (e, i) => {
        const {
            parseClassName: a,
            getClassGroupId: r,
            getConflictingClassGroupIds: l,
            sortModifiers: f,
            postfixLookupClassGroupIds: c
        } = i, h = [], p = e.trim().split(NA);
        let m = "";
        for (let y = p.length - 1; y >= 0; y -= 1) {
            const g = p[y],
                {
                    isExternal: b,
                    modifiers: S,
                    hasImportantModifier: w,
                    baseClassName: R,
                    maybePostfixModifierPosition: C
                } = a(g);
            if (b) {
                m = g + (m.length > 0 ? " " + m : m);
                continue
            }
            let D = !!C,
                N;
            if (D) {
                const I = R.substring(0, C);
                N = r(I);
                const B = N && c[N] ? r(R) : void 0;
                B && B !== N && (N = B, D = !1)
            } else N = r(R);
            if (!N) {
                if (!D) {
                    m = g + (m.length > 0 ? " " + m : m);
                    continue
                }
                if (N = r(R), !N) {
                    m = g + (m.length > 0 ? " " + m : m);
                    continue
                }
                D = !1
            }
            const j = S.length === 0 ? "" : S.length === 1 ? S[0] : f(S).join(":"),
                L = w ? j + Uf : j,
                H = L + N;
            if (h.indexOf(H) > -1) continue;
            h.push(H);
            const X = l(N, D);
            for (let I = 0; I < X.length; ++I) {
                const B = X[I];
                h.push(L + B)
            }
            m = g + (m.length > 0 ? " " + m : m)
        }
        return m
    },
    _A = (...e) => {
        let i = 0,
            a, r, l = "";
        for (; i < e.length;)(a = e[i++]) && (r = Tb(a)) && (l && (l += " "), l += r);
        return l
    },
    Tb = e => {
        if (typeof e == "string") return e;
        let i, a = "";
        for (let r = 0; r < e.length; r++) e[r] && (i = Tb(e[r])) && (a && (a += " "), a += i);
        return a
    },
    VA = (e, ...i) => {
        let a, r, l, f;
        const c = p => {
                const m = i.reduce((y, g) => g(y), e());
                return a = OA(m), r = a.cache.get, l = a.cache.set, f = h, h(p)
            },
            h = p => {
                const m = r(p);
                if (m) return m;
                const y = jA(p, a);
                return l(p, y), y
            };
        return f = c, (...p) => f(_A(...p))
    },
    zA = [],
    Wt = e => {
        const i = a => a[e] || zA;
        return i.isThemeGetter = !0, i
    },
    Eb = /^\[(?:(\w[\w-]*):)?(.+)\]$/i,
    Ab = /^\((?:(\w[\w-]*):)?(.+)\)$/i,
    LA = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/,
    PA = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/,
    kA = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/,
    BA = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/,
    UA = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/,
    HA = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/,
    mi = e => LA.test(e),
    bt = e => !!e && !Number.isNaN(Number(e)),
    hn = e => !!e && Number.isInteger(Number(e)),
    ff = e => e.endsWith("%") && bt(e.slice(0, -1)),
    Pn = e => PA.test(e),
    Rb = () => !0,
    qA = e => kA.test(e) && !BA.test(e),
    Cd = () => !1,
    GA = e => UA.test(e),
    YA = e => HA.test(e),
    XA = e => !nt(e) && !it(e),
    KA = e => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)),
    QA = e => wi(e, Ob, Cd),
    nt = e => Eb.test(e),
    qi = e => wi(e, Db, qA),
    Yg = e => wi(e, eR, bt),
    FA = e => wi(e, jb, Rb),
    ZA = e => wi(e, Nb, Cd),
    Xg = e => wi(e, Cb, Cd),
    IA = e => wi(e, Mb, YA),
    Uo = e => wi(e, _b, GA),
    it = e => Ab.test(e),
    $a = e => Wi(e, Db),
    WA = e => Wi(e, Nb),
    Kg = e => Wi(e, Cb),
    $A = e => Wi(e, Ob),
    JA = e => Wi(e, Mb),
    Ho = e => Wi(e, _b, !0),
    tR = e => Wi(e, jb, !0),
    wi = (e, i, a) => {
        const r = Eb.exec(e);
        return r ? r[1] ? i(r[1]) : a(r[2]) : !1
    },
    Wi = (e, i, a = !1) => {
        const r = Ab.exec(e);
        return r ? r[1] ? i(r[1]) : a : !1
    },
    Cb = e => e === "position" || e === "percentage",
    Mb = e => e === "image" || e === "url",
    Ob = e => e === "length" || e === "size" || e === "bg-size",
    Db = e => e === "length",
    eR = e => e === "number",
    Nb = e => e === "family-name",
    jb = e => e === "number" || e === "weight",
    _b = e => e === "shadow",
    nR = () => {
        const e = Wt("color"),
            i = Wt("font"),
            a = Wt("text"),
            r = Wt("font-weight"),
            l = Wt("tracking"),
            f = Wt("leading"),
            c = Wt("breakpoint"),
            h = Wt("container"),
            p = Wt("spacing"),
            m = Wt("radius"),
            y = Wt("shadow"),
            g = Wt("inset-shadow"),
            b = Wt("text-shadow"),
            S = Wt("drop-shadow"),
            w = Wt("blur"),
            R = Wt("perspective"),
            C = Wt("aspect"),
            D = Wt("ease"),
            N = Wt("animate"),
            j = () => ["auto", "avoid", "all", "avoid-page", "page", "left", "right", "column"],
            L = () => ["center", "top", "bottom", "left", "right", "top-left", "left-top", "top-right", "right-top", "bottom-right", "right-bottom", "bottom-left", "left-bottom"],
            H = () => [...L(), it, nt],
            X = () => ["auto", "hidden", "clip", "visible", "scroll"],
            I = () => ["auto", "contain", "none"],
            B = () => [it, nt, p],
            Z = () => [mi, "full", "auto", ...B()],
            W = () => [hn, "none", "subgrid", it, nt],
            at = () => ["auto", {
                span: ["full", hn, it, nt]
            }, hn, it, nt],
            st = () => [hn, "auto", it, nt],
            yt = () => ["auto", "min", "max", "fr", it, nt],
            tt = () => ["start", "end", "center", "between", "around", "evenly", "stretch", "baseline", "center-safe", "end-safe"],
            ct = () => ["start", "end", "center", "stretch", "center-safe", "end-safe"],
            V = () => ["auto", ...B()],
            F = () => [mi, "auto", "full", "dvw", "dvh", "lvw", "lvh", "svw", "svh", "min", "max", "fit", ...B()],
            K = () => [mi, "screen", "full", "dvw", "lvw", "svw", "min", "max", "fit", ...B()],
            et = () => [mi, "screen", "full", "lh", "dvh", "lvh", "svh", "min", "max", "fit", ...B()],
            A = () => [e, it, nt],
            G = () => [...L(), Kg, Xg, {
                position: [it, nt]
            }],
            J = () => ["no-repeat", {
                repeat: ["", "x", "y", "space", "round"]
            }],
            $ = () => ["auto", "cover", "contain", $A, QA, {
                size: [it, nt]
            }],
            ut = () => [ff, $a, qi],
            ht = () => ["", "none", "full", m, it, nt],
            lt = () => ["", bt, $a, qi],
            Xt = () => ["solid", "dashed", "dotted", "double"],
            Et = () => ["normal", "multiply", "screen", "overlay", "darken", "lighten", "color-dodge", "color-burn", "hard-light", "soft-light", "difference", "exclusion", "hue", "saturation", "color", "luminosity"],
            Mt = () => [bt, ff, Kg, Xg],
            Gn = () => ["", "none", w, it, nt],
            Fe = () => ["none", bt, it, nt],
            rn = () => ["none", bt, it, nt],
            Sn = () => [bt, it, nt],
            Te = () => [mi, "full", ...B()];
        return {
            cacheSize: 500,
            theme: {
                animate: ["spin", "ping", "pulse", "bounce"],
                aspect: ["video"],
                blur: [Pn],
                breakpoint: [Pn],
                color: [Rb],
                container: [Pn],
                "drop-shadow": [Pn],
                ease: ["in", "out", "in-out"],
                font: [XA],
                "font-weight": ["thin", "extralight", "light", "normal", "medium", "semibold", "bold", "extrabold", "black"],
                "inset-shadow": [Pn],
                leading: ["none", "tight", "snug", "normal", "relaxed", "loose"],
                perspective: ["dramatic", "near", "normal", "midrange", "distant", "none"],
                radius: [Pn],
                shadow: [Pn],
                spacing: ["px", bt],
                text: [Pn],
                "text-shadow": [Pn],
                tracking: ["tighter", "tight", "normal", "wide", "wider", "widest"]
            },
            classGroups: {
                aspect: [{
                    aspect: ["auto", "square", mi, nt, it, C]
                }],
                container: ["container"],
                "container-type": [{
                    "@container": ["", "normal", "size", it, nt]
                }],
                "container-named": [KA],
                columns: [{
                    columns: [bt, nt, it, h]
                }],
                "break-after": [{
                    "break-after": j()
                }],
                "break-before": [{
                    "break-before": j()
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
                sr: ["sr-only", "not-sr-only"],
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
                    object: H()
                }],
                overflow: [{
                    overflow: X()
                }],
                "overflow-x": [{
                    "overflow-x": X()
                }],
                "overflow-y": [{
                    "overflow-y": X()
                }],
                overscroll: [{
                    overscroll: I()
                }],
                "overscroll-x": [{
                    "overscroll-x": I()
                }],
                "overscroll-y": [{
                    "overscroll-y": I()
                }],
                position: ["static", "fixed", "absolute", "relative", "sticky"],
                inset: [{
                    inset: Z()
                }],
                "inset-x": [{
                    "inset-x": Z()
                }],
                "inset-y": [{
                    "inset-y": Z()
                }],
                start: [{
                    "inset-s": Z(),
                    start: Z()
                }],
                end: [{
                    "inset-e": Z(),
                    end: Z()
                }],
                "inset-bs": [{
                    "inset-bs": Z()
                }],
                "inset-be": [{
                    "inset-be": Z()
                }],
                top: [{
                    top: Z()
                }],
                right: [{
                    right: Z()
                }],
                bottom: [{
                    bottom: Z()
                }],
                left: [{
                    left: Z()
                }],
                visibility: ["visible", "invisible", "collapse"],
                z: [{
                    z: [hn, "auto", it, nt]
                }],
                basis: [{
                    basis: [mi, "full", "auto", h, ...B()]
                }],
                "flex-direction": [{
                    flex: ["row", "row-reverse", "col", "col-reverse"]
                }],
                "flex-wrap": [{
                    flex: ["nowrap", "wrap", "wrap-reverse"]
                }],
                flex: [{
                    flex: [bt, mi, "auto", "initial", "none", nt]
                }],
                grow: [{
                    grow: ["", bt, it, nt]
                }],
                shrink: [{
                    shrink: ["", bt, it, nt]
                }],
                order: [{
                    order: [hn, "first", "last", "none", it, nt]
                }],
                "grid-cols": [{
                    "grid-cols": W()
                }],
                "col-start-end": [{
                    col: at()
                }],
                "col-start": [{
                    "col-start": st()
                }],
                "col-end": [{
                    "col-end": st()
                }],
                "grid-rows": [{
                    "grid-rows": W()
                }],
                "row-start-end": [{
                    row: at()
                }],
                "row-start": [{
                    "row-start": st()
                }],
                "row-end": [{
                    "row-end": st()
                }],
                "grid-flow": [{
                    "grid-flow": ["row", "col", "dense", "row-dense", "col-dense"]
                }],
                "auto-cols": [{
                    "auto-cols": yt()
                }],
                "auto-rows": [{
                    "auto-rows": yt()
                }],
                gap: [{
                    gap: B()
                }],
                "gap-x": [{
                    "gap-x": B()
                }],
                "gap-y": [{
                    "gap-y": B()
                }],
                "justify-content": [{
                    justify: [...tt(), "normal"]
                }],
                "justify-items": [{
                    "justify-items": [...ct(), "normal"]
                }],
                "justify-self": [{
                    "justify-self": ["auto", ...ct()]
                }],
                "align-content": [{
                    content: ["normal", ...tt()]
                }],
                "align-items": [{
                    items: [...ct(), {
                        baseline: ["", "last"]
                    }]
                }],
                "align-self": [{
                    self: ["auto", ...ct(), {
                        baseline: ["", "last"]
                    }]
                }],
                "place-content": [{
                    "place-content": tt()
                }],
                "place-items": [{
                    "place-items": [...ct(), "baseline"]
                }],
                "place-self": [{
                    "place-self": ["auto", ...ct()]
                }],
                p: [{
                    p: B()
                }],
                px: [{
                    px: B()
                }],
                py: [{
                    py: B()
                }],
                ps: [{
                    ps: B()
                }],
                pe: [{
                    pe: B()
                }],
                pbs: [{
                    pbs: B()
                }],
                pbe: [{
                    pbe: B()
                }],
                pt: [{
                    pt: B()
                }],
                pr: [{
                    pr: B()
                }],
                pb: [{
                    pb: B()
                }],
                pl: [{
                    pl: B()
                }],
                m: [{
                    m: V()
                }],
                mx: [{
                    mx: V()
                }],
                my: [{
                    my: V()
                }],
                ms: [{
                    ms: V()
                }],
                me: [{
                    me: V()
                }],
                mbs: [{
                    mbs: V()
                }],
                mbe: [{
                    mbe: V()
                }],
                mt: [{
                    mt: V()
                }],
                mr: [{
                    mr: V()
                }],
                mb: [{
                    mb: V()
                }],
                ml: [{
                    ml: V()
                }],
                "space-x": [{
                    "space-x": B()
                }],
                "space-x-reverse": ["space-x-reverse"],
                "space-y": [{
                    "space-y": B()
                }],
                "space-y-reverse": ["space-y-reverse"],
                size: [{
                    size: F()
                }],
                "inline-size": [{
                    inline: ["auto", ...K()]
                }],
                "min-inline-size": [{
                    "min-inline": ["auto", ...K()]
                }],
                "max-inline-size": [{
                    "max-inline": ["none", ...K()]
                }],
                "block-size": [{
                    block: ["auto", ...et()]
                }],
                "min-block-size": [{
                    "min-block": ["auto", ...et()]
                }],
                "max-block-size": [{
                    "max-block": ["none", ...et()]
                }],
                w: [{
                    w: [h, "screen", ...F()]
                }],
                "min-w": [{
                    "min-w": [h, "screen", "none", ...F()]
                }],
                "max-w": [{
                    "max-w": [h, "screen", "none", "prose", {
                        screen: [c]
                    }, ...F()]
                }],
                h: [{
                    h: ["screen", "lh", ...F()]
                }],
                "min-h": [{
                    "min-h": ["screen", "lh", "none", ...F()]
                }],
                "max-h": [{
                    "max-h": ["screen", "lh", ...F()]
                }],
                "font-size": [{
                    text: ["base", a, $a, qi]
                }],
                "font-smoothing": ["antialiased", "subpixel-antialiased"],
                "font-style": ["italic", "not-italic"],
                "font-weight": [{
                    font: [r, tR, FA]
                }],
                "font-stretch": [{
                    "font-stretch": ["ultra-condensed", "extra-condensed", "condensed", "semi-condensed", "normal", "semi-expanded", "expanded", "extra-expanded", "ultra-expanded", ff, nt]
                }],
                "font-family": [{
                    font: [WA, ZA, i]
                }],
                "font-features": [{
                    "font-features": [nt]
                }],
                "fvn-normal": ["normal-nums"],
                "fvn-ordinal": ["ordinal"],
                "fvn-slashed-zero": ["slashed-zero"],
                "fvn-figure": ["lining-nums", "oldstyle-nums"],
                "fvn-spacing": ["proportional-nums", "tabular-nums"],
                "fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
                tracking: [{
                    tracking: [l, it, nt]
                }],
                "line-clamp": [{
                    "line-clamp": [bt, "none", it, Yg]
                }],
                leading: [{
                    leading: [f, ...B()]
                }],
                "list-image": [{
                    "list-image": ["none", it, nt]
                }],
                "list-style-position": [{
                    list: ["inside", "outside"]
                }],
                "list-style-type": [{
                    list: ["disc", "decimal", "none", it, nt]
                }],
                "text-alignment": [{
                    text: ["left", "center", "right", "justify", "start", "end"]
                }],
                "placeholder-color": [{
                    placeholder: A()
                }],
                "text-color": [{
                    text: A()
                }],
                "text-decoration": ["underline", "overline", "line-through", "no-underline"],
                "text-decoration-style": [{
                    decoration: [...Xt(), "wavy"]
                }],
                "text-decoration-thickness": [{
                    decoration: [bt, "from-font", "auto", it, qi]
                }],
                "text-decoration-color": [{
                    decoration: A()
                }],
                "underline-offset": [{
                    "underline-offset": [bt, "auto", it, nt]
                }],
                "text-transform": ["uppercase", "lowercase", "capitalize", "normal-case"],
                "text-overflow": ["truncate", "text-ellipsis", "text-clip"],
                "text-wrap": [{
                    text: ["wrap", "nowrap", "balance", "pretty"]
                }],
                indent: [{
                    indent: B()
                }],
                "tab-size": [{
                    tab: [hn, it, nt]
                }],
                "vertical-align": [{
                    align: ["baseline", "top", "middle", "bottom", "text-top", "text-bottom", "sub", "super", it, nt]
                }],
                whitespace: [{
                    whitespace: ["normal", "nowrap", "pre", "pre-line", "pre-wrap", "break-spaces"]
                }],
                break: [{
                    break: ["normal", "words", "all", "keep"]
                }],
                wrap: [{
                    wrap: ["break-word", "anywhere", "normal"]
                }],
                hyphens: [{
                    hyphens: ["none", "manual", "auto"]
                }],
                content: [{
                    content: ["none", it, nt]
                }],
                "bg-attachment": [{
                    bg: ["fixed", "local", "scroll"]
                }],
                "bg-clip": [{
                    "bg-clip": ["border", "padding", "content", "text"]
                }],
                "bg-origin": [{
                    "bg-origin": ["border", "padding", "content"]
                }],
                "bg-position": [{
                    bg: G()
                }],
                "bg-repeat": [{
                    bg: J()
                }],
                "bg-size": [{
                    bg: $()
                }],
                "bg-image": [{
                    bg: ["none", {
                        linear: [{
                            to: ["t", "tr", "r", "br", "b", "bl", "l", "tl"]
                        }, hn, it, nt],
                        radial: ["", it, nt],
                        conic: [hn, it, nt]
                    }, JA, IA]
                }],
                "bg-color": [{
                    bg: A()
                }],
                "gradient-from-pos": [{
                    from: ut()
                }],
                "gradient-via-pos": [{
                    via: ut()
                }],
                "gradient-to-pos": [{
                    to: ut()
                }],
                "gradient-from": [{
                    from: A()
                }],
                "gradient-via": [{
                    via: A()
                }],
                "gradient-to": [{
                    to: A()
                }],
                rounded: [{
                    rounded: ht()
                }],
                "rounded-s": [{
                    "rounded-s": ht()
                }],
                "rounded-e": [{
                    "rounded-e": ht()
                }],
                "rounded-t": [{
                    "rounded-t": ht()
                }],
                "rounded-r": [{
                    "rounded-r": ht()
                }],
                "rounded-b": [{
                    "rounded-b": ht()
                }],
                "rounded-l": [{
                    "rounded-l": ht()
                }],
                "rounded-ss": [{
                    "rounded-ss": ht()
                }],
                "rounded-se": [{
                    "rounded-se": ht()
                }],
                "rounded-ee": [{
                    "rounded-ee": ht()
                }],
                "rounded-es": [{
                    "rounded-es": ht()
                }],
                "rounded-tl": [{
                    "rounded-tl": ht()
                }],
                "rounded-tr": [{
                    "rounded-tr": ht()
                }],
                "rounded-br": [{
                    "rounded-br": ht()
                }],
                "rounded-bl": [{
                    "rounded-bl": ht()
                }],
                "border-w": [{
                    border: lt()
                }],
                "border-w-x": [{
                    "border-x": lt()
                }],
                "border-w-y": [{
                    "border-y": lt()
                }],
                "border-w-s": [{
                    "border-s": lt()
                }],
                "border-w-e": [{
                    "border-e": lt()
                }],
                "border-w-bs": [{
                    "border-bs": lt()
                }],
                "border-w-be": [{
                    "border-be": lt()
                }],
                "border-w-t": [{
                    "border-t": lt()
                }],
                "border-w-r": [{
                    "border-r": lt()
                }],
                "border-w-b": [{
                    "border-b": lt()
                }],
                "border-w-l": [{
                    "border-l": lt()
                }],
                "divide-x": [{
                    "divide-x": lt()
                }],
                "divide-x-reverse": ["divide-x-reverse"],
                "divide-y": [{
                    "divide-y": lt()
                }],
                "divide-y-reverse": ["divide-y-reverse"],
                "border-style": [{
                    border: [...Xt(), "hidden", "none"]
                }],
                "divide-style": [{
                    divide: [...Xt(), "hidden", "none"]
                }],
                "border-color": [{
                    border: A()
                }],
                "border-color-x": [{
                    "border-x": A()
                }],
                "border-color-y": [{
                    "border-y": A()
                }],
                "border-color-s": [{
                    "border-s": A()
                }],
                "border-color-e": [{
                    "border-e": A()
                }],
                "border-color-bs": [{
                    "border-bs": A()
                }],
                "border-color-be": [{
                    "border-be": A()
                }],
                "border-color-t": [{
                    "border-t": A()
                }],
                "border-color-r": [{
                    "border-r": A()
                }],
                "border-color-b": [{
                    "border-b": A()
                }],
                "border-color-l": [{
                    "border-l": A()
                }],
                "divide-color": [{
                    divide: A()
                }],
                "outline-style": [{
                    outline: [...Xt(), "none", "hidden"]
                }],
                "outline-offset": [{
                    "outline-offset": [bt, it, nt]
                }],
                "outline-w": [{
                    outline: ["", bt, $a, qi]
                }],
                "outline-color": [{
                    outline: A()
                }],
                shadow: [{
                    shadow: ["", "none", y, Ho, Uo]
                }],
                "shadow-color": [{
                    shadow: A()
                }],
                "inset-shadow": [{
                    "inset-shadow": ["none", g, Ho, Uo]
                }],
                "inset-shadow-color": [{
                    "inset-shadow": A()
                }],
                "ring-w": [{
                    ring: lt()
                }],
                "ring-w-inset": ["ring-inset"],
                "ring-color": [{
                    ring: A()
                }],
                "ring-offset-w": [{
                    "ring-offset": [bt, qi]
                }],
                "ring-offset-color": [{
                    "ring-offset": A()
                }],
                "inset-ring-w": [{
                    "inset-ring": lt()
                }],
                "inset-ring-color": [{
                    "inset-ring": A()
                }],
                "text-shadow": [{
                    "text-shadow": ["none", b, Ho, Uo]
                }],
                "text-shadow-color": [{
                    "text-shadow": A()
                }],
                opacity: [{
                    opacity: [bt, it, nt]
                }],
                "mix-blend": [{
                    "mix-blend": [...Et(), "plus-darker", "plus-lighter"]
                }],
                "bg-blend": [{
                    "bg-blend": Et()
                }],
                "mask-clip": [{
                    "mask-clip": ["border", "padding", "content", "fill", "stroke", "view"]
                }, "mask-no-clip"],
                "mask-composite": [{
                    mask: ["add", "subtract", "intersect", "exclude"]
                }],
                "mask-image-linear-pos": [{
                    "mask-linear": [bt]
                }],
                "mask-image-linear-from-pos": [{
                    "mask-linear-from": Mt()
                }],
                "mask-image-linear-to-pos": [{
                    "mask-linear-to": Mt()
                }],
                "mask-image-linear-from-color": [{
                    "mask-linear-from": A()
                }],
                "mask-image-linear-to-color": [{
                    "mask-linear-to": A()
                }],
                "mask-image-t-from-pos": [{
                    "mask-t-from": Mt()
                }],
                "mask-image-t-to-pos": [{
                    "mask-t-to": Mt()
                }],
                "mask-image-t-from-color": [{
                    "mask-t-from": A()
                }],
                "mask-image-t-to-color": [{
                    "mask-t-to": A()
                }],
                "mask-image-r-from-pos": [{
                    "mask-r-from": Mt()
                }],
                "mask-image-r-to-pos": [{
                    "mask-r-to": Mt()
                }],
                "mask-image-r-from-color": [{
                    "mask-r-from": A()
                }],
                "mask-image-r-to-color": [{
                    "mask-r-to": A()
                }],
                "mask-image-b-from-pos": [{
                    "mask-b-from": Mt()
                }],
                "mask-image-b-to-pos": [{
                    "mask-b-to": Mt()
                }],
                "mask-image-b-from-color": [{
                    "mask-b-from": A()
                }],
                "mask-image-b-to-color": [{
                    "mask-b-to": A()
                }],
                "mask-image-l-from-pos": [{
                    "mask-l-from": Mt()
                }],
                "mask-image-l-to-pos": [{
                    "mask-l-to": Mt()
                }],
                "mask-image-l-from-color": [{
                    "mask-l-from": A()
                }],
                "mask-image-l-to-color": [{
                    "mask-l-to": A()
                }],
                "mask-image-x-from-pos": [{
                    "mask-x-from": Mt()
                }],
                "mask-image-x-to-pos": [{
                    "mask-x-to": Mt()
                }],
                "mask-image-x-from-color": [{
                    "mask-x-from": A()
                }],
                "mask-image-x-to-color": [{
                    "mask-x-to": A()
                }],
                "mask-image-y-from-pos": [{
                    "mask-y-from": Mt()
                }],
                "mask-image-y-to-pos": [{
                    "mask-y-to": Mt()
                }],
                "mask-image-y-from-color": [{
                    "mask-y-from": A()
                }],
                "mask-image-y-to-color": [{
                    "mask-y-to": A()
                }],
                "mask-image-radial": [{
                    "mask-radial": [it, nt]
                }],
                "mask-image-radial-from-pos": [{
                    "mask-radial-from": Mt()
                }],
                "mask-image-radial-to-pos": [{
                    "mask-radial-to": Mt()
                }],
                "mask-image-radial-from-color": [{
                    "mask-radial-from": A()
                }],
                "mask-image-radial-to-color": [{
                    "mask-radial-to": A()
                }],
                "mask-image-radial-shape": [{
                    "mask-radial": ["circle", "ellipse"]
                }],
                "mask-image-radial-size": [{
                    "mask-radial": [{
                        closest: ["side", "corner"],
                        farthest: ["side", "corner"]
                    }]
                }],
                "mask-image-radial-pos": [{
                    "mask-radial-at": L()
                }],
                "mask-image-conic-pos": [{
                    "mask-conic": [bt]
                }],
                "mask-image-conic-from-pos": [{
                    "mask-conic-from": Mt()
                }],
                "mask-image-conic-to-pos": [{
                    "mask-conic-to": Mt()
                }],
                "mask-image-conic-from-color": [{
                    "mask-conic-from": A()
                }],
                "mask-image-conic-to-color": [{
                    "mask-conic-to": A()
                }],
                "mask-mode": [{
                    mask: ["alpha", "luminance", "match"]
                }],
                "mask-origin": [{
                    "mask-origin": ["border", "padding", "content", "fill", "stroke", "view"]
                }],
                "mask-position": [{
                    mask: G()
                }],
                "mask-repeat": [{
                    mask: J()
                }],
                "mask-size": [{
                    mask: $()
                }],
                "mask-type": [{
                    "mask-type": ["alpha", "luminance"]
                }],
                "mask-image": [{
                    mask: ["none", it, nt]
                }],
                filter: [{
                    filter: ["", "none", it, nt]
                }],
                blur: [{
                    blur: Gn()
                }],
                brightness: [{
                    brightness: [bt, it, nt]
                }],
                contrast: [{
                    contrast: [bt, it, nt]
                }],
                "drop-shadow": [{
                    "drop-shadow": ["", "none", S, Ho, Uo]
                }],
                "drop-shadow-color": [{
                    "drop-shadow": A()
                }],
                grayscale: [{
                    grayscale: ["", bt, it, nt]
                }],
                "hue-rotate": [{
                    "hue-rotate": [bt, it, nt]
                }],
                invert: [{
                    invert: ["", bt, it, nt]
                }],
                saturate: [{
                    saturate: [bt, it, nt]
                }],
                sepia: [{
                    sepia: ["", bt, it, nt]
                }],
                "backdrop-filter": [{
                    "backdrop-filter": ["", "none", it, nt]
                }],
                "backdrop-blur": [{
                    "backdrop-blur": Gn()
                }],
                "backdrop-brightness": [{
                    "backdrop-brightness": [bt, it, nt]
                }],
                "backdrop-contrast": [{
                    "backdrop-contrast": [bt, it, nt]
                }],
                "backdrop-grayscale": [{
                    "backdrop-grayscale": ["", bt, it, nt]
                }],
                "backdrop-hue-rotate": [{
                    "backdrop-hue-rotate": [bt, it, nt]
                }],
                "backdrop-invert": [{
                    "backdrop-invert": ["", bt, it, nt]
                }],
                "backdrop-opacity": [{
                    "backdrop-opacity": [bt, it, nt]
                }],
                "backdrop-saturate": [{
                    "backdrop-saturate": [bt, it, nt]
                }],
                "backdrop-sepia": [{
                    "backdrop-sepia": ["", bt, it, nt]
                }],
                "border-collapse": [{
                    border: ["collapse", "separate"]
                }],
                "border-spacing": [{
                    "border-spacing": B()
                }],
                "border-spacing-x": [{
                    "border-spacing-x": B()
                }],
                "border-spacing-y": [{
                    "border-spacing-y": B()
                }],
                "table-layout": [{
                    table: ["auto", "fixed"]
                }],
                caption: [{
                    caption: ["top", "bottom"]
                }],
                transition: [{
                    transition: ["", "all", "colors", "opacity", "shadow", "transform", "none", it, nt]
                }],
                "transition-behavior": [{
                    transition: ["normal", "discrete"]
                }],
                duration: [{
                    duration: [bt, "initial", it, nt]
                }],
                ease: [{
                    ease: ["linear", "initial", D, it, nt]
                }],
                delay: [{
                    delay: [bt, it, nt]
                }],
                animate: [{
                    animate: ["none", N, it, nt]
                }],
                backface: [{
                    backface: ["hidden", "visible"]
                }],
                perspective: [{
                    perspective: [R, it, nt]
                }],
                "perspective-origin": [{
                    "perspective-origin": H()
                }],
                rotate: [{
                    rotate: Fe()
                }],
                "rotate-x": [{
                    "rotate-x": Fe()
                }],
                "rotate-y": [{
                    "rotate-y": Fe()
                }],
                "rotate-z": [{
                    "rotate-z": Fe()
                }],
                scale: [{
                    scale: rn()
                }],
                "scale-x": [{
                    "scale-x": rn()
                }],
                "scale-y": [{
                    "scale-y": rn()
                }],
                "scale-z": [{
                    "scale-z": rn()
                }],
                "scale-3d": ["scale-3d"],
                skew: [{
                    skew: Sn()
                }],
                "skew-x": [{
                    "skew-x": Sn()
                }],
                "skew-y": [{
                    "skew-y": Sn()
                }],
                transform: [{
                    transform: [it, nt, "", "none", "gpu", "cpu"]
                }],
                "transform-origin": [{
                    origin: H()
                }],
                "transform-style": [{
                    transform: ["3d", "flat"]
                }],
                translate: [{
                    translate: Te()
                }],
                "translate-x": [{
                    "translate-x": Te()
                }],
                "translate-y": [{
                    "translate-y": Te()
                }],
                "translate-z": [{
                    "translate-z": Te()
                }],
                "translate-none": ["translate-none"],
                zoom: [{
                    zoom: [hn, it, nt]
                }],
                accent: [{
                    accent: A()
                }],
                appearance: [{
                    appearance: ["none", "auto"]
                }],
                "caret-color": [{
                    caret: A()
                }],
                "color-scheme": [{
                    scheme: ["normal", "dark", "light", "light-dark", "only-dark", "only-light"]
                }],
                cursor: [{
                    cursor: ["auto", "default", "pointer", "wait", "text", "move", "help", "not-allowed", "none", "context-menu", "progress", "cell", "crosshair", "vertical-text", "alias", "copy", "no-drop", "grab", "grabbing", "all-scroll", "col-resize", "row-resize", "n-resize", "e-resize", "s-resize", "w-resize", "ne-resize", "nw-resize", "se-resize", "sw-resize", "ew-resize", "ns-resize", "nesw-resize", "nwse-resize", "zoom-in", "zoom-out", it, nt]
                }],
                "field-sizing": [{
                    "field-sizing": ["fixed", "content"]
                }],
                "pointer-events": [{
                    "pointer-events": ["auto", "none"]
                }],
                resize: [{
                    resize: ["none", "", "y", "x"]
                }],
                "scroll-behavior": [{
                    scroll: ["auto", "smooth"]
                }],
                "scrollbar-thumb-color": [{
                    "scrollbar-thumb": A()
                }],
                "scrollbar-track-color": [{
                    "scrollbar-track": A()
                }],
                "scrollbar-gutter": [{
                    "scrollbar-gutter": ["auto", "stable", "both"]
                }],
                "scrollbar-w": [{
                    scrollbar: ["auto", "thin", "none"]
                }],
                "scroll-m": [{
                    "scroll-m": B()
                }],
                "scroll-mx": [{
                    "scroll-mx": B()
                }],
                "scroll-my": [{
                    "scroll-my": B()
                }],
                "scroll-ms": [{
                    "scroll-ms": B()
                }],
                "scroll-me": [{
                    "scroll-me": B()
                }],
                "scroll-mbs": [{
                    "scroll-mbs": B()
                }],
                "scroll-mbe": [{
                    "scroll-mbe": B()
                }],
                "scroll-mt": [{
                    "scroll-mt": B()
                }],
                "scroll-mr": [{
                    "scroll-mr": B()
                }],
                "scroll-mb": [{
                    "scroll-mb": B()
                }],
                "scroll-ml": [{
                    "scroll-ml": B()
                }],
                "scroll-p": [{
                    "scroll-p": B()
                }],
                "scroll-px": [{
                    "scroll-px": B()
                }],
                "scroll-py": [{
                    "scroll-py": B()
                }],
                "scroll-ps": [{
                    "scroll-ps": B()
                }],
                "scroll-pe": [{
                    "scroll-pe": B()
                }],
                "scroll-pbs": [{
                    "scroll-pbs": B()
                }],
                "scroll-pbe": [{
                    "scroll-pbe": B()
                }],
                "scroll-pt": [{
                    "scroll-pt": B()
                }],
                "scroll-pr": [{
                    "scroll-pr": B()
                }],
                "scroll-pb": [{
                    "scroll-pb": B()
                }],
                "scroll-pl": [{
                    "scroll-pl": B()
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
                    "will-change": ["auto", "scroll", "contents", "transform", it, nt]
                }],
                fill: [{
                    fill: ["none", ...A()]
                }],
                "stroke-w": [{
                    stroke: [bt, $a, qi, Yg]
                }],
                stroke: [{
                    stroke: ["none", ...A()]
                }],
                "forced-color-adjust": [{
                    "forced-color-adjust": ["auto", "none"]
                }]
            },
            conflictingClassGroups: {
                "container-named": ["container-type"],
                overflow: ["overflow-x", "overflow-y"],
                overscroll: ["overscroll-x", "overscroll-y"],
                inset: ["inset-x", "inset-y", "inset-bs", "inset-be", "start", "end", "top", "right", "bottom", "left"],
                "inset-x": ["right", "left"],
                "inset-y": ["top", "bottom"],
                flex: ["basis", "grow", "shrink"],
                gap: ["gap-x", "gap-y"],
                p: ["px", "py", "ps", "pe", "pbs", "pbe", "pt", "pr", "pb", "pl"],
                px: ["pr", "pl"],
                py: ["pt", "pb"],
                m: ["mx", "my", "ms", "me", "mbs", "mbe", "mt", "mr", "mb", "ml"],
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
                "border-w": ["border-w-x", "border-w-y", "border-w-s", "border-w-e", "border-w-bs", "border-w-be", "border-w-t", "border-w-r", "border-w-b", "border-w-l"],
                "border-w-x": ["border-w-r", "border-w-l"],
                "border-w-y": ["border-w-t", "border-w-b"],
                "border-color": ["border-color-x", "border-color-y", "border-color-s", "border-color-e", "border-color-bs", "border-color-be", "border-color-t", "border-color-r", "border-color-b", "border-color-l"],
                "border-color-x": ["border-color-r", "border-color-l"],
                "border-color-y": ["border-color-t", "border-color-b"],
                translate: ["translate-x", "translate-y", "translate-none"],
                "translate-none": ["translate", "translate-x", "translate-y", "translate-z"],
                "scroll-m": ["scroll-mx", "scroll-my", "scroll-ms", "scroll-me", "scroll-mbs", "scroll-mbe", "scroll-mt", "scroll-mr", "scroll-mb", "scroll-ml"],
                "scroll-mx": ["scroll-mr", "scroll-ml"],
                "scroll-my": ["scroll-mt", "scroll-mb"],
                "scroll-p": ["scroll-px", "scroll-py", "scroll-ps", "scroll-pe", "scroll-pbs", "scroll-pbe", "scroll-pt", "scroll-pr", "scroll-pb", "scroll-pl"],
                "scroll-px": ["scroll-pr", "scroll-pl"],
                "scroll-py": ["scroll-pt", "scroll-pb"],
                touch: ["touch-x", "touch-y", "touch-pz"],
                "touch-x": ["touch"],
                "touch-y": ["touch"],
                "touch-pz": ["touch"]
            },
            conflictingClassGroupModifiers: {
                "font-size": ["leading"]
            },
            postfixLookupClassGroups: ["container-type"],
            orderSensitiveModifiers: ["*", "**", "after", "backdrop", "before", "details-content", "file", "first-letter", "first-line", "marker", "placeholder", "selection"]
        }
    },
    iR = VA(nR);

function $i(...e) {
    return iR(mb(e))
}
const sR = BE,
    Vb = T.forwardRef(({
        className: e,
        ...i
    }, a) => E.jsx(ob, {
        ref: a,
        className: $i("fixed top-0 z-[100] flex max-h-screen w-full flex-col-reverse p-4 sm:bottom-0 sm:right-0 sm:top-auto sm:flex-col md:max-w-[420px]", e),
        ...i
    }));
Vb.displayName = ob.displayName;
const aR = UE("group pointer-events-auto relative flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-8 shadow-lg transition-all data-[swipe=cancel]:translate-x-0 data-[swipe=end]:translate-x-[var(--radix-toast-swipe-end-x)] data-[swipe=move]:translate-x-[var(--radix-toast-swipe-move-x)] data-[swipe=move]:transition-none data-[state=open]:animate-in data-[state=closed]:animate-out data-[swipe=end]:animate-out data-[state=closed]:fade-out-80 data-[state=closed]:slide-out-to-right-full data-[state=open]:slide-in-from-top-full data-[state=open]:sm:slide-in-from-bottom-full", {
        variants: {
            variant: {
                default: "border bg-background text-foreground",
                destructive: "destructive group border-destructive bg-destructive text-destructive-foreground"
            }
        },
        defaultVariants: {
            variant: "default"
        }
    }),
    zb = T.forwardRef(({
        className: e,
        variant: i,
        ...a
    }, r) => E.jsx(lb, {
        ref: r,
        className: $i(aR({
            variant: i
        }), e),
        ...a
    }));
zb.displayName = lb.displayName;
const rR = T.forwardRef(({
    className: e,
    ...i
}, a) => E.jsx(fb, {
    ref: a,
    className: $i("inline-flex h-8 shrink-0 items-center justify-center rounded-md border bg-transparent px-3 text-sm font-medium ring-offset-background transition-colors hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 group-[.destructive]:border-muted/40 group-[.destructive]:hover:border-destructive/30 group-[.destructive]:hover:bg-destructive group-[.destructive]:hover:text-destructive-foreground group-[.destructive]:focus:ring-destructive", e),
    ...i
}));
rR.displayName = fb.displayName;
const Lb = T.forwardRef(({
    className: e,
    ...i
}, a) => E.jsx(db, {
    ref: a,
    className: $i("absolute right-2 top-2 rounded-md p-1 text-foreground/50 opacity-0 transition-opacity hover:text-foreground focus:opacity-100 focus:outline-none focus:ring-2 group-hover:opacity-100 group-[.destructive]:text-red-300 group-[.destructive]:hover:text-red-50 group-[.destructive]:focus:ring-red-400 group-[.destructive]:focus:ring-offset-red-600", e),
    "toast-close": "",
    ...i,
    children: E.jsx(cA, {
        className: "h-4 w-4"
    })
}));
Lb.displayName = db.displayName;
const Pb = T.forwardRef(({
    className: e,
    ...i
}, a) => E.jsx(ub, {
    ref: a,
    className: $i("text-sm font-semibold", e),
    ...i
}));
Pb.displayName = ub.displayName;
const kb = T.forwardRef(({
    className: e,
    ...i
}, a) => E.jsx(cb, {
    ref: a,
    className: $i("text-sm opacity-90", e),
    ...i
}));
kb.displayName = cb.displayName;

function oR() {
    const {
        toasts: e
    } = H2();
    return E.jsxs(sR, {
        children: [e.map(function({
            id: i,
            title: a,
            description: r,
            action: l,
            ...f
        }) {
            return E.jsxs(zb, { ...f,
                children: [E.jsxs("div", {
                    className: "grid gap-1",
                    children: [a && E.jsx(Pb, {
                        children: a
                    }), r && E.jsx(kb, {
                        children: r
                    })]
                }), l, E.jsx(Lb, {})]
            }, i)
        }), E.jsx(Vb, {})]
    })
}
const lR = ["top", "right", "bottom", "left"],
    vi = Math.min,
    _e = Math.max,
    ll = Math.round,
    qo = Math.floor,
    gn = e => ({
        x: e,
        y: e
    }),
    uR = {
        left: "right",
        right: "left",
        bottom: "top",
        top: "bottom"
    };

function Hf(e, i, a) {
    return _e(e, vi(i, a))
}

function Un(e, i) {
    return typeof e == "function" ? e(i) : e
}

function Hn(e) {
    return e.split("-")[0]
}

function Qs(e) {
    return e.split("-")[1]
}

function Md(e) {
    return e === "x" ? "y" : "x"
}

function Od(e) {
    return e === "y" ? "height" : "width"
}

function yn(e) {
    const i = e[0];
    return i === "t" || i === "b" ? "y" : "x"
}

function Dd(e) {
    return Md(yn(e))
}

function cR(e, i, a) {
    a === void 0 && (a = !1);
    const r = Qs(e),
        l = Dd(e),
        f = Od(l);
    let c = l === "x" ? r === (a ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
    return i.reference[f] > i.floating[f] && (c = ul(c)), [c, ul(c)]
}

function fR(e) {
    const i = ul(e);
    return [qf(e), i, qf(i)]
}

function qf(e) {
    return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start")
}
const Qg = ["left", "right"],
    Fg = ["right", "left"],
    dR = ["top", "bottom"],
    hR = ["bottom", "top"];

function mR(e, i, a) {
    switch (e) {
        case "top":
        case "bottom":
            return a ? i ? Fg : Qg : i ? Qg : Fg;
        case "left":
        case "right":
            return i ? dR : hR;
        default:
            return []
    }
}

function pR(e, i, a, r) {
    const l = Qs(e);
    let f = mR(Hn(e), a === "start", r);
    return l && (f = f.map(c => c + "-" + l), i && (f = f.concat(f.map(qf)))), f
}

function ul(e) {
    const i = Hn(e);
    return uR[i] + e.slice(i.length)
}

function yR(e) {
    return {
        top: 0,
        right: 0,
        bottom: 0,
        left: 0,
        ...e
    }
}

function Bb(e) {
    return typeof e != "number" ? yR(e) : {
        top: e,
        right: e,
        bottom: e,
        left: e
    }
}

function cl(e) {
    const {
        x: i,
        y: a,
        width: r,
        height: l
    } = e;
    return {
        width: r,
        height: l,
        top: a,
        left: i,
        right: i + r,
        bottom: a + l,
        x: i,
        y: a
    }
}

function Zg(e, i, a) {
    let {
        reference: r,
        floating: l
    } = e;
    const f = yn(i),
        c = Dd(i),
        h = Od(c),
        p = Hn(i),
        m = f === "y",
        y = r.x + r.width / 2 - l.width / 2,
        g = r.y + r.height / 2 - l.height / 2,
        b = r[h] / 2 - l[h] / 2;
    let S;
    switch (p) {
        case "top":
            S = {
                x: y,
                y: r.y - l.height
            };
            break;
        case "bottom":
            S = {
                x: y,
                y: r.y + r.height
            };
            break;
        case "right":
            S = {
                x: r.x + r.width,
                y: g
            };
            break;
        case "left":
            S = {
                x: r.x - l.width,
                y: g
            };
            break;
        default:
            S = {
                x: r.x,
                y: r.y
            }
    }
    switch (Qs(i)) {
        case "start":
            S[c] -= b * (a && m ? -1 : 1);
            break;
        case "end":
            S[c] += b * (a && m ? -1 : 1);
            break
    }
    return S
}
async function gR(e, i) {
    var a;
    i === void 0 && (i = {});
    const {
        x: r,
        y: l,
        platform: f,
        rects: c,
        elements: h,
        strategy: p
    } = e, {
        boundary: m = "clippingAncestors",
        rootBoundary: y = "viewport",
        elementContext: g = "floating",
        altBoundary: b = !1,
        padding: S = 0
    } = Un(i, e), w = Bb(S), C = h[b ? g === "floating" ? "reference" : "floating" : g], D = cl(await f.getClippingRect({
        element: (a = await (f.isElement == null ? void 0 : f.isElement(C))) == null || a ? C : C.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(h.floating)),
        boundary: m,
        rootBoundary: y,
        strategy: p
    })), N = g === "floating" ? {
        x: r,
        y: l,
        width: c.floating.width,
        height: c.floating.height
    } : c.reference, j = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(h.floating)), L = await (f.isElement == null ? void 0 : f.isElement(j)) ? await (f.getScale == null ? void 0 : f.getScale(j)) || {
        x: 1,
        y: 1
    } : {
        x: 1,
        y: 1
    }, H = cl(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
        elements: h,
        rect: N,
        offsetParent: j,
        strategy: p
    }) : N);
    return {
        top: (D.top - H.top + w.top) / L.y,
        bottom: (H.bottom - D.bottom + w.bottom) / L.y,
        left: (D.left - H.left + w.left) / L.x,
        right: (H.right - D.right + w.right) / L.x
    }
}
const vR = 50,
    bR = async (e, i, a) => {
        const {
            placement: r = "bottom",
            strategy: l = "absolute",
            middleware: f = [],
            platform: c
        } = a, h = c.detectOverflow ? c : { ...c,
            detectOverflow: gR
        }, p = await (c.isRTL == null ? void 0 : c.isRTL(i));
        let m = await c.getElementRects({
                reference: e,
                floating: i,
                strategy: l
            }),
            {
                x: y,
                y: g
            } = Zg(m, r, p),
            b = r,
            S = 0;
        const w = {};
        for (let R = 0; R < f.length; R++) {
            const C = f[R];
            if (!C) continue;
            const {
                name: D,
                fn: N
            } = C, {
                x: j,
                y: L,
                data: H,
                reset: X
            } = await N({
                x: y,
                y: g,
                initialPlacement: r,
                placement: b,
                strategy: l,
                middlewareData: w,
                rects: m,
                platform: h,
                elements: {
                    reference: e,
                    floating: i
                }
            });
            y = j ? ? y, g = L ? ? g, w[D] = { ...w[D],
                ...H
            }, X && S < vR && (S++, typeof X == "object" && (X.placement && (b = X.placement), X.rects && (m = X.rects === !0 ? await c.getElementRects({
                reference: e,
                floating: i,
                strategy: l
            }) : X.rects), {
                x: y,
                y: g
            } = Zg(m, b, p)), R = -1)
        }
        return {
            x: y,
            y: g,
            placement: b,
            strategy: l,
            middlewareData: w
        }
    },
    xR = e => ({
        name: "arrow",
        options: e,
        async fn(i) {
            const {
                x: a,
                y: r,
                placement: l,
                rects: f,
                platform: c,
                elements: h,
                middlewareData: p
            } = i, {
                element: m,
                padding: y = 0
            } = Un(e, i) || {};
            if (m == null) return {};
            const g = Bb(y),
                b = {
                    x: a,
                    y: r
                },
                S = Dd(l),
                w = Od(S),
                R = await c.getDimensions(m),
                C = S === "y",
                D = C ? "top" : "left",
                N = C ? "bottom" : "right",
                j = C ? "clientHeight" : "clientWidth",
                L = f.reference[w] + f.reference[S] - b[S] - f.floating[w],
                H = b[S] - f.reference[S],
                X = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(m));
            let I = X ? X[j] : 0;
            (!I || !await (c.isElement == null ? void 0 : c.isElement(X))) && (I = h.floating[j] || f.floating[w]);
            const B = L / 2 - H / 2,
                Z = I / 2 - R[w] / 2 - 1,
                W = vi(g[D], Z),
                at = vi(g[N], Z),
                st = W,
                yt = I - R[w] - at,
                tt = I / 2 - R[w] / 2 + B,
                ct = Hf(st, tt, yt),
                V = !p.arrow && Qs(l) != null && tt !== ct && f.reference[w] / 2 - (tt < st ? W : at) - R[w] / 2 < 0,
                F = V ? tt < st ? tt - st : tt - yt : 0;
            return {
                [S]: b[S] + F,
                data: {
                    [S]: ct,
                    centerOffset: tt - ct - F,
                    ...V && {
                        alignmentOffset: F
                    }
                },
                reset: V
            }
        }
    }),
    SR = function(e) {
        return e === void 0 && (e = {}), {
            name: "flip",
            options: e,
            async fn(i) {
                var a, r;
                const {
                    placement: l,
                    middlewareData: f,
                    rects: c,
                    initialPlacement: h,
                    platform: p,
                    elements: m
                } = i, {
                    mainAxis: y = !0,
                    crossAxis: g = !0,
                    fallbackPlacements: b,
                    fallbackStrategy: S = "bestFit",
                    fallbackAxisSideDirection: w = "none",
                    flipAlignment: R = !0,
                    ...C
                } = Un(e, i);
                if ((a = f.arrow) != null && a.alignmentOffset) return {};
                const D = Hn(l),
                    N = yn(h),
                    j = Hn(h) === h,
                    L = await (p.isRTL == null ? void 0 : p.isRTL(m.floating)),
                    H = b || (j || !R ? [ul(h)] : fR(h)),
                    X = w !== "none";
                !b && X && H.push(...pR(h, R, w, L));
                const I = [h, ...H],
                    B = await p.detectOverflow(i, C),
                    Z = [];
                let W = ((r = f.flip) == null ? void 0 : r.overflows) || [];
                if (y && Z.push(B[D]), g) {
                    const tt = cR(l, c, L);
                    Z.push(B[tt[0]], B[tt[1]])
                }
                if (W = [...W, {
                        placement: l,
                        overflows: Z
                    }], !Z.every(tt => tt <= 0)) {
                    var at, st;
                    const tt = (((at = f.flip) == null ? void 0 : at.index) || 0) + 1,
                        ct = I[tt];
                    if (ct && (!(g === "alignment" ? N !== yn(ct) : !1) || W.every(K => yn(K.placement) === N ? K.overflows[0] > 0 : !0))) return {
                        data: {
                            index: tt,
                            overflows: W
                        },
                        reset: {
                            placement: ct
                        }
                    };
                    let V = (st = W.filter(F => F.overflows[0] <= 0).sort((F, K) => F.overflows[1] - K.overflows[1])[0]) == null ? void 0 : st.placement;
                    if (!V) switch (S) {
                        case "bestFit":
                            {
                                var yt;
                                const F = (yt = W.filter(K => {
                                    if (X) {
                                        const et = yn(K.placement);
                                        return et === N || et === "y"
                                    }
                                    return !0
                                }).map(K => [K.placement, K.overflows.filter(et => et > 0).reduce((et, A) => et + A, 0)]).sort((K, et) => K[1] - et[1])[0]) == null ? void 0 : yt[0];F && (V = F);
                                break
                            }
                        case "initialPlacement":
                            V = h;
                            break
                    }
                    if (l !== V) return {
                        reset: {
                            placement: V
                        }
                    }
                }
                return {}
            }
        }
    };

function Ig(e, i) {
    return {
        top: e.top - i.height,
        right: e.right - i.width,
        bottom: e.bottom - i.height,
        left: e.left - i.width
    }
}

function Wg(e) {
    return lR.some(i => e[i] >= 0)
}
const wR = function(e) {
        return e === void 0 && (e = {}), {
            name: "hide",
            options: e,
            async fn(i) {
                const {
                    rects: a,
                    platform: r
                } = i, {
                    strategy: l = "referenceHidden",
                    ...f
                } = Un(e, i);
                switch (l) {
                    case "referenceHidden":
                        {
                            const c = await r.detectOverflow(i, { ...f,
                                    elementContext: "reference"
                                }),
                                h = Ig(c, a.reference);
                            return {
                                data: {
                                    referenceHiddenOffsets: h,
                                    referenceHidden: Wg(h)
                                }
                            }
                        }
                    case "escaped":
                        {
                            const c = await r.detectOverflow(i, { ...f,
                                    altBoundary: !0
                                }),
                                h = Ig(c, a.floating);
                            return {
                                data: {
                                    escapedOffsets: h,
                                    escaped: Wg(h)
                                }
                            }
                        }
                    default:
                        return {}
                }
            }
        }
    },
    Ub = new Set(["left", "top"]);
async function TR(e, i) {
    const {
        placement: a,
        platform: r,
        elements: l
    } = e, f = await (r.isRTL == null ? void 0 : r.isRTL(l.floating)), c = Hn(a), h = Qs(a), p = yn(a) === "y", m = Ub.has(c) ? -1 : 1, y = f && p ? -1 : 1, g = Un(i, e);
    let {
        mainAxis: b,
        crossAxis: S,
        alignmentAxis: w
    } = typeof g == "number" ? {
        mainAxis: g,
        crossAxis: 0,
        alignmentAxis: null
    } : {
        mainAxis: g.mainAxis || 0,
        crossAxis: g.crossAxis || 0,
        alignmentAxis: g.alignmentAxis
    };
    return h && typeof w == "number" && (S = h === "end" ? w * -1 : w), p ? {
        x: S * y,
        y: b * m
    } : {
        x: b * m,
        y: S * y
    }
}
const ER = function(e) {
        return e === void 0 && (e = 0), {
            name: "offset",
            options: e,
            async fn(i) {
                var a, r;
                const {
                    x: l,
                    y: f,
                    placement: c,
                    middlewareData: h
                } = i, p = await TR(i, e);
                return c === ((a = h.offset) == null ? void 0 : a.placement) && (r = h.arrow) != null && r.alignmentOffset ? {} : {
                    x: l + p.x,
                    y: f + p.y,
                    data: { ...p,
                        placement: c
                    }
                }
            }
        }
    },
    AR = function(e) {
        return e === void 0 && (e = {}), {
            name: "shift",
            options: e,
            async fn(i) {
                const {
                    x: a,
                    y: r,
                    placement: l,
                    platform: f
                } = i, {
                    mainAxis: c = !0,
                    crossAxis: h = !1,
                    limiter: p = {
                        fn: D => {
                            let {
                                x: N,
                                y: j
                            } = D;
                            return {
                                x: N,
                                y: j
                            }
                        }
                    },
                    ...m
                } = Un(e, i), y = {
                    x: a,
                    y: r
                }, g = await f.detectOverflow(i, m), b = yn(Hn(l)), S = Md(b);
                let w = y[S],
                    R = y[b];
                if (c) {
                    const D = S === "y" ? "top" : "left",
                        N = S === "y" ? "bottom" : "right",
                        j = w + g[D],
                        L = w - g[N];
                    w = Hf(j, w, L)
                }
                if (h) {
                    const D = b === "y" ? "top" : "left",
                        N = b === "y" ? "bottom" : "right",
                        j = R + g[D],
                        L = R - g[N];
                    R = Hf(j, R, L)
                }
                const C = p.fn({ ...i,
                    [S]: w,
                    [b]: R
                });
                return { ...C,
                    data: {
                        x: C.x - a,
                        y: C.y - r,
                        enabled: {
                            [S]: c,
                            [b]: h
                        }
                    }
                }
            }
        }
    },
    RR = function(e) {
        return e === void 0 && (e = {}), {
            options: e,
            fn(i) {
                const {
                    x: a,
                    y: r,
                    placement: l,
                    rects: f,
                    middlewareData: c
                } = i, {
                    offset: h = 0,
                    mainAxis: p = !0,
                    crossAxis: m = !0
                } = Un(e, i), y = {
                    x: a,
                    y: r
                }, g = yn(l), b = Md(g);
                let S = y[b],
                    w = y[g];
                const R = Un(h, i),
                    C = typeof R == "number" ? {
                        mainAxis: R,
                        crossAxis: 0
                    } : {
                        mainAxis: 0,
                        crossAxis: 0,
                        ...R
                    };
                if (p) {
                    const j = b === "y" ? "height" : "width",
                        L = f.reference[b] - f.floating[j] + C.mainAxis,
                        H = f.reference[b] + f.reference[j] - C.mainAxis;
                    S < L ? S = L : S > H && (S = H)
                }
                if (m) {
                    var D, N;
                    const j = b === "y" ? "width" : "height",
                        L = Ub.has(Hn(l)),
                        H = f.reference[g] - f.floating[j] + (L && ((D = c.offset) == null ? void 0 : D[g]) || 0) + (L ? 0 : C.crossAxis),
                        X = f.reference[g] + f.reference[j] + (L ? 0 : ((N = c.offset) == null ? void 0 : N[g]) || 0) - (L ? C.crossAxis : 0);
                    w < H ? w = H : w > X && (w = X)
                }
                return {
                    [b]: S,
                    [g]: w
                }
            }
        }
    },
    CR = function(e) {
        return e === void 0 && (e = {}), {
            name: "size",
            options: e,
            async fn(i) {
                var a, r;
                const {
                    placement: l,
                    rects: f,
                    platform: c,
                    elements: h
                } = i, {
                    apply: p = () => {},
                    ...m
                } = Un(e, i), y = await c.detectOverflow(i, m), g = Hn(l), b = Qs(l), S = yn(l) === "y", {
                    width: w,
                    height: R
                } = f.floating;
                let C, D;
                g === "top" || g === "bottom" ? (C = g, D = b === (await (c.isRTL == null ? void 0 : c.isRTL(h.floating)) ? "start" : "end") ? "left" : "right") : (D = g, C = b === "end" ? "top" : "bottom");
                const N = R - y.top - y.bottom,
                    j = w - y.left - y.right,
                    L = vi(R - y[C], N),
                    H = vi(w - y[D], j),
                    X = !i.middlewareData.shift;
                let I = L,
                    B = H;
                if ((a = i.middlewareData.shift) != null && a.enabled.x && (B = j), (r = i.middlewareData.shift) != null && r.enabled.y && (I = N), X && !b) {
                    const W = _e(y.left, 0),
                        at = _e(y.right, 0),
                        st = _e(y.top, 0),
                        yt = _e(y.bottom, 0);
                    S ? B = w - 2 * (W !== 0 || at !== 0 ? W + at : _e(y.left, y.right)) : I = R - 2 * (st !== 0 || yt !== 0 ? st + yt : _e(y.top, y.bottom))
                }
                await p({ ...i,
                    availableWidth: B,
                    availableHeight: I
                });
                const Z = await c.getDimensions(h.floating);
                return w !== Z.width || R !== Z.height ? {
                    reset: {
                        rects: !0
                    }
                } : {}
            }
        }
    };

function jl() {
    return typeof window < "u"
}

function Fs(e) {
    return Hb(e) ? (e.nodeName || "").toLowerCase() : "#document"
}

function Ve(e) {
    var i;
    return (e == null || (i = e.ownerDocument) == null ? void 0 : i.defaultView) || window
}

function xn(e) {
    var i;
    return (i = (Hb(e) ? e.ownerDocument : e.document) || window.document) == null ? void 0 : i.documentElement
}

function Hb(e) {
    return jl() ? e instanceof Node || e instanceof Ve(e).Node : !1
}

function sn(e) {
    return jl() ? e instanceof Element || e instanceof Ve(e).Element : !1
}

function qn(e) {
    return jl() ? e instanceof HTMLElement || e instanceof Ve(e).HTMLElement : !1
}

function $g(e) {
    return !jl() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Ve(e).ShadowRoot
}

function pr(e) {
    const {
        overflow: i,
        overflowX: a,
        overflowY: r,
        display: l
    } = an(e);
    return /auto|scroll|overlay|hidden|clip/.test(i + r + a) && l !== "inline" && l !== "contents"
}

function MR(e) {
    return /^(table|td|th)$/.test(Fs(e))
}

function _l(e) {
    try {
        if (e.matches(":popover-open")) return !0
    } catch {}
    try {
        return e.matches(":modal")
    } catch {
        return !1
    }
}
const OR = /transform|translate|scale|rotate|perspective|filter/,
    DR = /paint|layout|strict|content/,
    Gi = e => !!e && e !== "none";
let df;

function Nd(e) {
    const i = sn(e) ? an(e) : e;
    return Gi(i.transform) || Gi(i.translate) || Gi(i.scale) || Gi(i.rotate) || Gi(i.perspective) || !jd() && (Gi(i.backdropFilter) || Gi(i.filter)) || OR.test(i.willChange || "") || DR.test(i.contain || "")
}

function NR(e) {
    let i = bi(e);
    for (; qn(i) && !Gs(i);) {
        if (Nd(i)) return i;
        if (_l(i)) return null;
        i = bi(i)
    }
    return null
}

function jd() {
    return df == null && (df = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), df
}

function Gs(e) {
    return /^(html|body|#document)$/.test(Fs(e))
}

function an(e) {
    return Ve(e).getComputedStyle(e)
}

function Vl(e) {
    return sn(e) ? {
        scrollLeft: e.scrollLeft,
        scrollTop: e.scrollTop
    } : {
        scrollLeft: e.scrollX,
        scrollTop: e.scrollY
    }
}

function bi(e) {
    if (Fs(e) === "html") return e;
    const i = e.assignedSlot || e.parentNode || $g(e) && e.host || xn(e);
    return $g(i) ? i.host : i
}

function qb(e) {
    const i = bi(e);
    return Gs(i) ? e.ownerDocument ? e.ownerDocument.body : e.body : qn(i) && pr(i) ? i : qb(i)
}

function lr(e, i, a) {
    var r;
    i === void 0 && (i = []), a === void 0 && (a = !0);
    const l = qb(e),
        f = l === ((r = e.ownerDocument) == null ? void 0 : r.body),
        c = Ve(l);
    if (f) {
        const h = Gf(c);
        return i.concat(c, c.visualViewport || [], pr(l) ? l : [], h && a ? lr(h) : [])
    } else return i.concat(l, lr(l, [], a))
}

function Gf(e) {
    return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null
}

function Gb(e) {
    const i = an(e);
    let a = parseFloat(i.width) || 0,
        r = parseFloat(i.height) || 0;
    const l = qn(e),
        f = l ? e.offsetWidth : a,
        c = l ? e.offsetHeight : r,
        h = ll(a) !== f || ll(r) !== c;
    return h && (a = f, r = c), {
        width: a,
        height: r,
        $: h
    }
}

function _d(e) {
    return sn(e) ? e : e.contextElement
}

function qs(e) {
    const i = _d(e);
    if (!qn(i)) return gn(1);
    const a = i.getBoundingClientRect(),
        {
            width: r,
            height: l,
            $: f
        } = Gb(i);
    let c = (f ? ll(a.width) : a.width) / r,
        h = (f ? ll(a.height) : a.height) / l;
    return (!c || !Number.isFinite(c)) && (c = 1), (!h || !Number.isFinite(h)) && (h = 1), {
        x: c,
        y: h
    }
}
const jR = gn(0);

function Yb(e) {
    const i = Ve(e);
    return !jd() || !i.visualViewport ? jR : {
        x: i.visualViewport.offsetLeft,
        y: i.visualViewport.offsetTop
    }
}

function _R(e, i, a) {
    return i === void 0 && (i = !1), !a || i && a !== Ve(e) ? !1 : i
}

function Ii(e, i, a, r) {
    i === void 0 && (i = !1), a === void 0 && (a = !1);
    const l = e.getBoundingClientRect(),
        f = _d(e);
    let c = gn(1);
    i && (r ? sn(r) && (c = qs(r)) : c = qs(e));
    const h = _R(f, a, r) ? Yb(f) : gn(0);
    let p = (l.left + h.x) / c.x,
        m = (l.top + h.y) / c.y,
        y = l.width / c.x,
        g = l.height / c.y;
    if (f) {
        const b = Ve(f),
            S = r && sn(r) ? Ve(r) : r;
        let w = b,
            R = Gf(w);
        for (; R && r && S !== w;) {
            const C = qs(R),
                D = R.getBoundingClientRect(),
                N = an(R),
                j = D.left + (R.clientLeft + parseFloat(N.paddingLeft)) * C.x,
                L = D.top + (R.clientTop + parseFloat(N.paddingTop)) * C.y;
            p *= C.x, m *= C.y, y *= C.x, g *= C.y, p += j, m += L, w = Ve(R), R = Gf(w)
        }
    }
    return cl({
        width: y,
        height: g,
        x: p,
        y: m
    })
}

function zl(e, i) {
    const a = Vl(e).scrollLeft;
    return i ? i.left + a : Ii(xn(e)).left + a
}

function Xb(e, i) {
    const a = e.getBoundingClientRect(),
        r = a.left + i.scrollLeft - zl(e, a),
        l = a.top + i.scrollTop;
    return {
        x: r,
        y: l
    }
}

function VR(e) {
    let {
        elements: i,
        rect: a,
        offsetParent: r,
        strategy: l
    } = e;
    const f = l === "fixed",
        c = xn(r),
        h = i ? _l(i.floating) : !1;
    if (r === c || h && f) return a;
    let p = {
            scrollLeft: 0,
            scrollTop: 0
        },
        m = gn(1);
    const y = gn(0),
        g = qn(r);
    if ((g || !g && !f) && ((Fs(r) !== "body" || pr(c)) && (p = Vl(r)), g)) {
        const S = Ii(r);
        m = qs(r), y.x = S.x + r.clientLeft, y.y = S.y + r.clientTop
    }
    const b = c && !g && !f ? Xb(c, p) : gn(0);
    return {
        width: a.width * m.x,
        height: a.height * m.y,
        x: a.x * m.x - p.scrollLeft * m.x + y.x + b.x,
        y: a.y * m.y - p.scrollTop * m.y + y.y + b.y
    }
}

function zR(e) {
    return Array.from(e.getClientRects())
}

function LR(e) {
    const i = xn(e),
        a = Vl(e),
        r = e.ownerDocument.body,
        l = _e(i.scrollWidth, i.clientWidth, r.scrollWidth, r.clientWidth),
        f = _e(i.scrollHeight, i.clientHeight, r.scrollHeight, r.clientHeight);
    let c = -a.scrollLeft + zl(e);
    const h = -a.scrollTop;
    return an(r).direction === "rtl" && (c += _e(i.clientWidth, r.clientWidth) - l), {
        width: l,
        height: f,
        x: c,
        y: h
    }
}
const Jg = 25;

function PR(e, i) {
    const a = Ve(e),
        r = xn(e),
        l = a.visualViewport;
    let f = r.clientWidth,
        c = r.clientHeight,
        h = 0,
        p = 0;
    if (l) {
        f = l.width, c = l.height;
        const y = jd();
        (!y || y && i === "fixed") && (h = l.offsetLeft, p = l.offsetTop)
    }
    const m = zl(r);
    if (m <= 0) {
        const y = r.ownerDocument,
            g = y.body,
            b = getComputedStyle(g),
            S = y.compatMode === "CSS1Compat" && parseFloat(b.marginLeft) + parseFloat(b.marginRight) || 0,
            w = Math.abs(r.clientWidth - g.clientWidth - S);
        w <= Jg && (f -= w)
    } else m <= Jg && (f += m);
    return {
        width: f,
        height: c,
        x: h,
        y: p
    }
}

function kR(e, i) {
    const a = Ii(e, !0, i === "fixed"),
        r = a.top + e.clientTop,
        l = a.left + e.clientLeft,
        f = qn(e) ? qs(e) : gn(1),
        c = e.clientWidth * f.x,
        h = e.clientHeight * f.y,
        p = l * f.x,
        m = r * f.y;
    return {
        width: c,
        height: h,
        x: p,
        y: m
    }
}

function tv(e, i, a) {
    let r;
    if (i === "viewport") r = PR(e, a);
    else if (i === "document") r = LR(xn(e));
    else if (sn(i)) r = kR(i, a);
    else {
        const l = Yb(e);
        r = {
            x: i.x - l.x,
            y: i.y - l.y,
            width: i.width,
            height: i.height
        }
    }
    return cl(r)
}

function Kb(e, i) {
    const a = bi(e);
    return a === i || !sn(a) || Gs(a) ? !1 : an(a).position === "fixed" || Kb(a, i)
}

function BR(e, i) {
    const a = i.get(e);
    if (a) return a;
    let r = lr(e, [], !1).filter(h => sn(h) && Fs(h) !== "body"),
        l = null;
    const f = an(e).position === "fixed";
    let c = f ? bi(e) : e;
    for (; sn(c) && !Gs(c);) {
        const h = an(c),
            p = Nd(c);
        !p && h.position === "fixed" && (l = null), (f ? !p && !l : !p && h.position === "static" && !!l && (l.position === "absolute" || l.position === "fixed") || pr(c) && !p && Kb(e, c)) ? r = r.filter(y => y !== c) : l = h, c = bi(c)
    }
    return i.set(e, r), r
}

function UR(e) {
    let {
        element: i,
        boundary: a,
        rootBoundary: r,
        strategy: l
    } = e;
    const c = [...a === "clippingAncestors" ? _l(i) ? [] : BR(i, this._c) : [].concat(a), r],
        h = tv(i, c[0], l);
    let p = h.top,
        m = h.right,
        y = h.bottom,
        g = h.left;
    for (let b = 1; b < c.length; b++) {
        const S = tv(i, c[b], l);
        p = _e(S.top, p), m = vi(S.right, m), y = vi(S.bottom, y), g = _e(S.left, g)
    }
    return {
        width: m - g,
        height: y - p,
        x: g,
        y: p
    }
}

function HR(e) {
    const {
        width: i,
        height: a
    } = Gb(e);
    return {
        width: i,
        height: a
    }
}

function qR(e, i, a) {
    const r = qn(i),
        l = xn(i),
        f = a === "fixed",
        c = Ii(e, !0, f, i);
    let h = {
        scrollLeft: 0,
        scrollTop: 0
    };
    const p = gn(0);

    function m() {
        p.x = zl(l)
    }
    if (r || !r && !f)
        if ((Fs(i) !== "body" || pr(l)) && (h = Vl(i)), r) {
            const S = Ii(i, !0, f, i);
            p.x = S.x + i.clientLeft, p.y = S.y + i.clientTop
        } else l && m();
    f && !r && l && m();
    const y = l && !r && !f ? Xb(l, h) : gn(0),
        g = c.left + h.scrollLeft - p.x - y.x,
        b = c.top + h.scrollTop - p.y - y.y;
    return {
        x: g,
        y: b,
        width: c.width,
        height: c.height
    }
}

function hf(e) {
    return an(e).position === "static"
}

function ev(e, i) {
    if (!qn(e) || an(e).position === "fixed") return null;
    if (i) return i(e);
    let a = e.offsetParent;
    return xn(e) === a && (a = a.ownerDocument.body), a
}

function Qb(e, i) {
    const a = Ve(e);
    if (_l(e)) return a;
    if (!qn(e)) {
        let l = bi(e);
        for (; l && !Gs(l);) {
            if (sn(l) && !hf(l)) return l;
            l = bi(l)
        }
        return a
    }
    let r = ev(e, i);
    for (; r && MR(r) && hf(r);) r = ev(r, i);
    return r && Gs(r) && hf(r) && !Nd(r) ? a : r || NR(e) || a
}
const GR = async function(e) {
    const i = this.getOffsetParent || Qb,
        a = this.getDimensions,
        r = await a(e.floating);
    return {
        reference: qR(e.reference, await i(e.floating), e.strategy),
        floating: {
            x: 0,
            y: 0,
            width: r.width,
            height: r.height
        }
    }
};

function YR(e) {
    return an(e).direction === "rtl"
}
const XR = {
    convertOffsetParentRelativeRectToViewportRelativeRect: VR,
    getDocumentElement: xn,
    getClippingRect: UR,
    getOffsetParent: Qb,
    getElementRects: GR,
    getClientRects: zR,
    getDimensions: HR,
    getScale: qs,
    isElement: sn,
    isRTL: YR
};

function Fb(e, i) {
    return e.x === i.x && e.y === i.y && e.width === i.width && e.height === i.height
}

function KR(e, i) {
    let a = null,
        r;
    const l = xn(e);

    function f() {
        var h;
        clearTimeout(r), (h = a) == null || h.disconnect(), a = null
    }

    function c(h, p) {
        h === void 0 && (h = !1), p === void 0 && (p = 1), f();
        const m = e.getBoundingClientRect(),
            {
                left: y,
                top: g,
                width: b,
                height: S
            } = m;
        if (h || i(), !b || !S) return;
        const w = qo(g),
            R = qo(l.clientWidth - (y + b)),
            C = qo(l.clientHeight - (g + S)),
            D = qo(y),
            j = {
                rootMargin: -w + "px " + -R + "px " + -C + "px " + -D + "px",
                threshold: _e(0, vi(1, p)) || 1
            };
        let L = !0;

        function H(X) {
            const I = X[0].intersectionRatio;
            if (I !== p) {
                if (!L) return c();
                I ? c(!1, I) : r = setTimeout(() => {
                    c(!1, 1e-7)
                }, 1e3)
            }
            I === 1 && !Fb(m, e.getBoundingClientRect()) && c(), L = !1
        }
        try {
            a = new IntersectionObserver(H, { ...j,
                root: l.ownerDocument
            })
        } catch {
            a = new IntersectionObserver(H, j)
        }
        a.observe(e)
    }
    return c(!0), f
}

function QR(e, i, a, r) {
    r === void 0 && (r = {});
    const {
        ancestorScroll: l = !0,
        ancestorResize: f = !0,
        elementResize: c = typeof ResizeObserver == "function",
        layoutShift: h = typeof IntersectionObserver == "function",
        animationFrame: p = !1
    } = r, m = _d(e), y = l || f ? [...m ? lr(m) : [], ...i ? lr(i) : []] : [];
    y.forEach(D => {
        l && D.addEventListener("scroll", a, {
            passive: !0
        }), f && D.addEventListener("resize", a)
    });
    const g = m && h ? KR(m, a) : null;
    let b = -1,
        S = null;
    c && (S = new ResizeObserver(D => {
        let [N] = D;
        N && N.target === m && S && i && (S.unobserve(i), cancelAnimationFrame(b), b = requestAnimationFrame(() => {
            var j;
            (j = S) == null || j.observe(i)
        })), a()
    }), m && !p && S.observe(m), i && S.observe(i));
    let w, R = p ? Ii(e) : null;
    p && C();

    function C() {
        const D = Ii(e);
        R && !Fb(R, D) && a(), R = D, w = requestAnimationFrame(C)
    }
    return a(), () => {
        var D;
        y.forEach(N => {
            l && N.removeEventListener("scroll", a), f && N.removeEventListener("resize", a)
        }), g ? .(), (D = S) == null || D.disconnect(), S = null, p && cancelAnimationFrame(w)
    }
}
const FR = ER,
    ZR = AR,
    IR = SR,
    WR = CR,
    $R = wR,
    nv = xR,
    JR = RR,
    tC = (e, i, a) => {
        const r = new Map,
            l = {
                platform: XR,
                ...a
            },
            f = { ...l.platform,
                _c: r
            };
        return bR(e, i, { ...l,
            platform: f
        })
    };
var eC = typeof document < "u",
    nC = function() {},
    Io = eC ? T.useLayoutEffect : nC;

function fl(e, i) {
    if (e === i) return !0;
    if (typeof e != typeof i) return !1;
    if (typeof e == "function" && e.toString() === i.toString()) return !0;
    let a, r, l;
    if (e && i && typeof e == "object") {
        if (Array.isArray(e)) {
            if (a = e.length, a !== i.length) return !1;
            for (r = a; r-- !== 0;)
                if (!fl(e[r], i[r])) return !1;
            return !0
        }
        if (l = Object.keys(e), a = l.length, a !== Object.keys(i).length) return !1;
        for (r = a; r-- !== 0;)
            if (!{}.hasOwnProperty.call(i, l[r])) return !1;
        for (r = a; r-- !== 0;) {
            const f = l[r];
            if (!(f === "_owner" && e.$$typeof) && !fl(e[f], i[f])) return !1
        }
        return !0
    }
    return e !== e && i !== i
}

function Zb(e) {
    return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1
}

function iv(e, i) {
    const a = Zb(e);
    return Math.round(i * a) / a
}

function mf(e) {
    const i = T.useRef(e);
    return Io(() => {
        i.current = e
    }), i
}

function iC(e) {
    e === void 0 && (e = {});
    const {
        placement: i = "bottom",
        strategy: a = "absolute",
        middleware: r = [],
        platform: l,
        elements: {
            reference: f,
            floating: c
        } = {},
        transform: h = !0,
        whileElementsMounted: p,
        open: m
    } = e, [y, g] = T.useState({
        x: 0,
        y: 0,
        strategy: a,
        placement: i,
        middlewareData: {},
        isPositioned: !1
    }), [b, S] = T.useState(r);
    fl(b, r) || S(r);
    const [w, R] = T.useState(null), [C, D] = T.useState(null), N = T.useCallback(K => {
        K !== X.current && (X.current = K, R(K))
    }, []), j = T.useCallback(K => {
        K !== I.current && (I.current = K, D(K))
    }, []), L = f || w, H = c || C, X = T.useRef(null), I = T.useRef(null), B = T.useRef(y), Z = p != null, W = mf(p), at = mf(l), st = mf(m), yt = T.useCallback(() => {
        if (!X.current || !I.current) return;
        const K = {
            placement: i,
            strategy: a,
            middleware: b
        };
        at.current && (K.platform = at.current), tC(X.current, I.current, K).then(et => {
            const A = { ...et,
                isPositioned: st.current !== !1
            };
            tt.current && !fl(B.current, A) && (B.current = A, Cl.flushSync(() => {
                g(A)
            }))
        })
    }, [b, i, a, at, st]);
    Io(() => {
        m === !1 && B.current.isPositioned && (B.current.isPositioned = !1, g(K => ({ ...K,
            isPositioned: !1
        })))
    }, [m]);
    const tt = T.useRef(!1);
    Io(() => (tt.current = !0, () => {
        tt.current = !1
    }), []), Io(() => {
        if (L && (X.current = L), H && (I.current = H), L && H) {
            if (W.current) return W.current(L, H, yt);
            yt()
        }
    }, [L, H, yt, W, Z]);
    const ct = T.useMemo(() => ({
            reference: X,
            floating: I,
            setReference: N,
            setFloating: j
        }), [N, j]),
        V = T.useMemo(() => ({
            reference: L,
            floating: H
        }), [L, H]),
        F = T.useMemo(() => {
            const K = {
                position: a,
                left: 0,
                top: 0
            };
            if (!V.floating) return K;
            const et = iv(V.floating, y.x),
                A = iv(V.floating, y.y);
            return h ? { ...K,
                transform: "translate(" + et + "px, " + A + "px)",
                ...Zb(V.floating) >= 1.5 && {
                    willChange: "transform"
                }
            } : {
                position: a,
                left: et,
                top: A
            }
        }, [a, h, V.floating, y.x, y.y]);
    return T.useMemo(() => ({ ...y,
        update: yt,
        refs: ct,
        elements: V,
        floatingStyles: F
    }), [y, yt, ct, V, F])
}
const sC = e => {
        function i(a) {
            return {}.hasOwnProperty.call(a, "current")
        }
        return {
            name: "arrow",
            options: e,
            fn(a) {
                const {
                    element: r,
                    padding: l
                } = typeof e == "function" ? e(a) : e;
                return r && i(r) ? r.current != null ? nv({
                    element: r.current,
                    padding: l
                }).fn(a) : {} : r ? nv({
                    element: r,
                    padding: l
                }).fn(a) : {}
            }
        }
    },
    aC = (e, i) => {
        const a = FR(e);
        return {
            name: a.name,
            fn: a.fn,
            options: [e, i]
        }
    },
    rC = (e, i) => {
        const a = ZR(e);
        return {
            name: a.name,
            fn: a.fn,
            options: [e, i]
        }
    },
    oC = (e, i) => ({
        fn: JR(e).fn,
        options: [e, i]
    }),
    lC = (e, i) => {
        const a = IR(e);
        return {
            name: a.name,
            fn: a.fn,
            options: [e, i]
        }
    },
    uC = (e, i) => {
        const a = WR(e);
        return {
            name: a.name,
            fn: a.fn,
            options: [e, i]
        }
    },
    cC = (e, i) => {
        const a = $R(e);
        return {
            name: a.name,
            fn: a.fn,
            options: [e, i]
        }
    },
    fC = (e, i) => {
        const a = sC(e);
        return {
            name: a.name,
            fn: a.fn,
            options: [e, i]
        }
    };
var dC = "Arrow",
    Ib = T.forwardRef((e, i) => {
        const {
            children: a,
            width: r = 10,
            height: l = 5,
            ...f
        } = e;
        return E.jsx(we.svg, { ...f,
            ref: i,
            width: r,
            height: l,
            viewBox: "0 0 30 10",
            preserveAspectRatio: "none",
            children: e.asChild ? a : E.jsx("polygon", {
                points: "0,0 30,0 15,10"
            })
        })
    });
Ib.displayName = dC;
var hC = Ib;

function mC(e) {
    const [i, a] = T.useState(void 0);
    return Bn(() => {
        if (e) {
            a({
                width: e.offsetWidth,
                height: e.offsetHeight
            });
            const r = new ResizeObserver(l => {
                if (!Array.isArray(l) || !l.length) return;
                const f = l[0];
                let c, h;
                if ("borderBoxSize" in f) {
                    const p = f.borderBoxSize,
                        m = Array.isArray(p) ? p[0] : p;
                    c = m.inlineSize, h = m.blockSize
                } else c = e.offsetWidth, h = e.offsetHeight;
                a({
                    width: c,
                    height: h
                })
            });
            return r.observe(e, {
                box: "border-box"
            }), () => r.unobserve(e)
        } else a(void 0)
    }, [e]), i
}
var Wb = "Popper",
    [$b, Jb] = Ml(Wb),
    [gN, tx] = $b(Wb),
    ex = "PopperAnchor",
    nx = T.forwardRef((e, i) => {
        const {
            __scopePopper: a,
            virtualRef: r,
            ...l
        } = e, f = tx(ex, a), c = T.useRef(null), h = f.onAnchorChange, p = T.useCallback(w => {
            c.current = w, w && h(w)
        }, [h]), m = nn(i, p), y = T.useRef(null);
        T.useEffect(() => {
            if (!r) return;
            const w = y.current;
            y.current = r.current, w !== y.current && h(y.current)
        });
        const g = f.placementState && zd(f.placementState),
            b = g ? .[0],
            S = g ? .[1];
        return r ? null : E.jsx(we.div, {
            "data-radix-popper-side": b,
            "data-radix-popper-align": S,
            ...l,
            ref: m
        })
    });
nx.displayName = ex;
var Vd = "PopperContent",
    [pC, yC] = $b(Vd),
    ix = T.forwardRef((e, i) => {
        const {
            __scopePopper: a,
            side: r = "bottom",
            sideOffset: l = 0,
            align: f = "center",
            alignOffset: c = 0,
            arrowPadding: h = 0,
            avoidCollisions: p = !0,
            collisionBoundary: m = [],
            collisionPadding: y = 0,
            sticky: g = "partial",
            hideWhenDetached: b = !1,
            updatePositionStrategy: S = "optimized",
            onPlaced: w,
            ...R
        } = e, C = tx(Vd, a), [D, N] = T.useState(null), j = nn(i, Et => N(Et)), [L, H] = T.useState(null), X = mC(L), I = X ? .width ? ? 0, B = X ? .height ? ? 0, Z = r + (f !== "center" ? "-" + f : ""), W = typeof y == "number" ? y : {
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            ...y
        }, at = Array.isArray(m) ? m : [m], st = at.length > 0, yt = {
            padding: W,
            boundary: at.filter(vC),
            altBoundary: st
        }, {
            refs: tt,
            floatingStyles: ct,
            placement: V,
            isPositioned: F,
            middlewareData: K
        } = iC({
            strategy: "fixed",
            placement: Z,
            whileElementsMounted: (...Et) => QR(...Et, {
                animationFrame: S === "always"
            }),
            elements: {
                reference: C.anchor
            },
            middleware: [aC({
                mainAxis: l + B,
                alignmentAxis: c
            }), p && rC({
                mainAxis: !0,
                crossAxis: !1,
                limiter: g === "partial" ? oC() : void 0,
                ...yt
            }), p && lC({ ...yt
            }), uC({ ...yt,
                apply: ({
                    elements: Et,
                    rects: Mt,
                    availableWidth: Gn,
                    availableHeight: Fe
                }) => {
                    const {
                        width: rn,
                        height: Sn
                    } = Mt.reference, Te = Et.floating.style;
                    Te.setProperty("--radix-popper-available-width", `${Gn}px`), Te.setProperty("--radix-popper-available-height", `${Fe}px`), Te.setProperty("--radix-popper-anchor-width", `${rn}px`), Te.setProperty("--radix-popper-anchor-height", `${Sn}px`)
                }
            }), L && fC({
                element: L,
                padding: h
            }), bC({
                arrowWidth: I,
                arrowHeight: B
            }), b && cC({
                strategy: "referenceHidden",
                ...yt,
                boundary: st ? yt.boundary : void 0
            })]
        }), et = C.setPlacementState;
        Bn(() => (et(V), () => {
            et(void 0)
        }), [V, et]);
        const [A, G] = zd(V), J = gi(w);
        Bn(() => {
            F && J ? .()
        }, [F, J]);
        const $ = K.arrow ? .x,
            ut = K.arrow ? .y,
            ht = K.arrow ? .centerOffset !== 0,
            [lt, Xt] = T.useState();
        return Bn(() => {
            D && Xt(window.getComputedStyle(D).zIndex)
        }, [D]), E.jsx("div", {
            ref: tt.setFloating,
            "data-radix-popper-content-wrapper": "",
            style: { ...ct,
                transform: F ? ct.transform : "translate(0, -200%)",
                minWidth: "max-content",
                zIndex: lt,
                "--radix-popper-transform-origin": [K.transformOrigin ? .x, K.transformOrigin ? .y].join(" "),
                ...K.hide ? .referenceHidden && {
                    visibility: "hidden",
                    pointerEvents: "none"
                }
            },
            dir: e.dir,
            children: E.jsx(pC, {
                scope: a,
                placedSide: A,
                placedAlign: G,
                onArrowChange: H,
                arrowX: $,
                arrowY: ut,
                shouldHideArrow: ht,
                children: E.jsx(we.div, {
                    "data-side": A,
                    "data-align": G,
                    ...R,
                    ref: j,
                    style: { ...R.style,
                        animation: F ? void 0 : "none"
                    }
                })
            })
        })
    });
ix.displayName = Vd;
var sx = "PopperArrow",
    gC = {
        top: "bottom",
        right: "left",
        bottom: "top",
        left: "right"
    },
    ax = T.forwardRef(function(i, a) {
        const {
            __scopePopper: r,
            ...l
        } = i, f = yC(sx, r), c = gC[f.placedSide];
        return E.jsx("span", {
            ref: f.onArrowChange,
            style: {
                position: "absolute",
                left: f.arrowX,
                top: f.arrowY,
                [c]: 0,
                transformOrigin: {
                    top: "",
                    right: "0 0",
                    bottom: "center 0",
                    left: "100% 0"
                }[f.placedSide],
                transform: {
                    top: "translateY(100%)",
                    right: "translateY(50%) rotate(90deg) translateX(-50%)",
                    bottom: "rotate(180deg)",
                    left: "translateY(50%) rotate(-90deg) translateX(50%)"
                }[f.placedSide],
                visibility: f.shouldHideArrow ? "hidden" : void 0
            },
            children: E.jsx(hC, { ...l,
                ref: a,
                style: { ...l.style,
                    display: "block"
                }
            })
        })
    });
ax.displayName = sx;

function vC(e) {
    return e !== null
}
var bC = e => ({
    name: "transformOrigin",
    options: e,
    fn(i) {
        const {
            placement: a,
            rects: r,
            middlewareData: l
        } = i, c = l.arrow ? .centerOffset !== 0, h = c ? 0 : e.arrowWidth, p = c ? 0 : e.arrowHeight, [m, y] = zd(a), g = {
            start: "0%",
            center: "50%",
            end: "100%"
        }[y], b = (l.arrow ? .x ? ? 0) + h / 2, S = (l.arrow ? .y ? ? 0) + p / 2;
        let w = "",
            R = "";
        return m === "bottom" ? (w = c ? g : `${b}px`, R = `${-p}px`) : m === "top" ? (w = c ? g : `${b}px`, R = `${r.floating.height+p}px`) : m === "right" ? (w = `${-p}px`, R = c ? g : `${S}px`) : m === "left" && (w = `${r.floating.width+p}px`, R = c ? g : `${S}px`), {
            data: {
                x: w,
                y: R
            }
        }
    }
});

function zd(e) {
    const [i, a = "center"] = e.split("-");
    return [i, a]
}
var xC = nx,
    SC = ix,
    wC = ax,
    [Ll] = Ml("Tooltip", [Jb]),
    Ld = Jb(),
    rx = "TooltipProvider",
    TC = 700,
    sv = "tooltip.open",
    [EC, ox] = Ll(rx),
    lx = e => {
        const {
            __scopeTooltip: i,
            delayDuration: a = TC,
            skipDelayDuration: r = 300,
            disableHoverableContent: l = !1,
            children: f
        } = e, c = T.useRef(!0), h = T.useRef(!1), p = T.useRef(0);
        return T.useEffect(() => {
            const m = p.current;
            return () => window.clearTimeout(m)
        }, []), E.jsx(EC, {
            scope: i,
            isOpenDelayedRef: c,
            delayDuration: a,
            onOpen: T.useCallback(() => {
                r <= 0 || (window.clearTimeout(p.current), c.current = !1)
            }, [r]),
            onClose: T.useCallback(() => {
                r <= 0 || (window.clearTimeout(p.current), p.current = window.setTimeout(() => c.current = !0, r))
            }, [r]),
            isPointerInTransitRef: h,
            onPointerInTransitChange: T.useCallback(m => {
                h.current = m
            }, []),
            disableHoverableContent: l,
            children: f
        })
    };
lx.displayName = rx;
var ux = "Tooltip",
    [vN, yr] = Ll(ux),
    Yf = "TooltipTrigger",
    AC = T.forwardRef((e, i) => {
        const {
            __scopeTooltip: a,
            ...r
        } = e, l = yr(Yf, a), f = ox(Yf, a), c = Ld(a), h = T.useRef(null), p = nn(i, h, l.onTriggerChange), m = T.useRef(!1), y = T.useRef(!1), g = T.useCallback(() => m.current = !1, []);
        return T.useEffect(() => () => document.removeEventListener("pointerup", g), [g]), E.jsx(xC, {
            asChild: !0,
            ...c,
            children: E.jsx(we.button, {
                "aria-describedby": l.open ? l.contentId : void 0,
                "data-state": l.stateAttribute,
                ...r,
                ref: p,
                onPointerMove: Jt(e.onPointerMove, b => {
                    b.pointerType !== "touch" && !y.current && !f.isPointerInTransitRef.current && (l.onTriggerEnter(), y.current = !0)
                }),
                onPointerLeave: Jt(e.onPointerLeave, () => {
                    l.onTriggerLeave(), y.current = !1
                }),
                onPointerDown: Jt(e.onPointerDown, () => {
                    l.open && l.onClose(), m.current = !0, document.addEventListener("pointerup", g, {
                        once: !0
                    })
                }),
                onFocus: Jt(e.onFocus, () => {
                    m.current || l.onOpen()
                }),
                onBlur: Jt(e.onBlur, l.onClose),
                onClick: Jt(e.onClick, l.onClose)
            })
        })
    });
AC.displayName = Yf;
var Pd = "TooltipPortal",
    [RC, CC] = Ll(Pd, {
        forceMount: void 0
    }),
    cx = e => {
        const {
            __scopeTooltip: i,
            forceMount: a,
            children: r,
            container: l
        } = e, f = yr(Pd, i);
        return E.jsx(RC, {
            scope: i,
            forceMount: a,
            children: E.jsx(Ol, {
                present: a || f.open,
                children: E.jsx(wd, {
                    asChild: !0,
                    container: l,
                    children: r
                })
            })
        })
    };
cx.displayName = Pd;
var Ys = "TooltipContent",
    fx = T.forwardRef((e, i) => {
        const a = CC(Ys, e.__scopeTooltip),
            {
                forceMount: r = a.forceMount,
                side: l = "top",
                ...f
            } = e,
            c = yr(Ys, e.__scopeTooltip);
        return E.jsx(Ol, {
            present: r || c.open,
            children: c.disableHoverableContent ? E.jsx(dx, {
                side: l,
                ...f,
                ref: i
            }) : E.jsx(MC, {
                side: l,
                ...f,
                ref: i
            })
        })
    }),
    MC = T.forwardRef((e, i) => {
        const a = yr(Ys, e.__scopeTooltip),
            r = ox(Ys, e.__scopeTooltip),
            l = T.useRef(null),
            f = nn(i, l),
            [c, h] = T.useState(null),
            {
                trigger: p,
                onClose: m
            } = a,
            y = l.current,
            {
                onPointerInTransitChange: g
            } = r,
            b = T.useCallback(() => {
                h(null), g(!1)
            }, [g]),
            S = T.useCallback((w, R) => {
                const C = w.currentTarget,
                    D = {
                        x: w.clientX,
                        y: w.clientY
                    },
                    N = _C(D, C.getBoundingClientRect()),
                    j = VC(D, N),
                    L = zC(R.getBoundingClientRect()),
                    H = PC([...j, ...L]);
                h(H), g(!0)
            }, [g]);
        return T.useEffect(() => () => b(), [b]), T.useEffect(() => {
            if (p && y) {
                const w = C => S(C, y),
                    R = C => S(C, p);
                return p.addEventListener("pointerleave", w), y.addEventListener("pointerleave", R), () => {
                    p.removeEventListener("pointerleave", w), y.removeEventListener("pointerleave", R)
                }
            }
        }, [p, y, S, b]), T.useEffect(() => {
            if (c) {
                const w = R => {
                    const C = R.target,
                        D = {
                            x: R.clientX,
                            y: R.clientY
                        },
                        N = p ? .contains(C) || y ? .contains(C),
                        j = !LC(D, c);
                    N ? b() : j && (b(), m())
                };
                return document.addEventListener("pointermove", w), () => document.removeEventListener("pointermove", w)
            }
        }, [p, y, c, m, b]), E.jsx(dx, { ...e,
            ref: f
        })
    }),
    [OC, DC] = Ll(ux, {
        isInside: !1
    }),
    NC = Y2("TooltipContent"),
    dx = T.forwardRef((e, i) => {
        const {
            __scopeTooltip: a,
            children: r,
            "aria-label": l,
            onEscapeKeyDown: f,
            onPointerDownOutside: c,
            ...h
        } = e, p = yr(Ys, a), m = Ld(a), {
            onClose: y
        } = p;
        return T.useEffect(() => (document.addEventListener(sv, y), () => document.removeEventListener(sv, y)), [y]), T.useEffect(() => {
            if (p.trigger) {
                const g = b => {
                    b.target instanceof Node && b.target.contains(p.trigger) && y()
                };
                return window.addEventListener("scroll", g, {
                    capture: !0
                }), () => window.removeEventListener("scroll", g, {
                    capture: !0
                })
            }
        }, [p.trigger, y]), E.jsx(Sd, {
            asChild: !0,
            disableOutsidePointerEvents: !1,
            onEscapeKeyDown: f,
            onPointerDownOutside: c,
            onFocusOutside: g => g.preventDefault(),
            onDismiss: y,
            children: E.jsxs(SC, {
                "data-state": p.stateAttribute,
                ...m,
                ...h,
                ref: i,
                style: { ...h.style,
                    "--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
                    "--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
                    "--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
                    "--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
                    "--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
                },
                children: [E.jsx(NC, {
                    children: r
                }), E.jsx(OC, {
                    scope: a,
                    isInside: !0,
                    children: E.jsx(SE, {
                        id: p.contentId,
                        role: "tooltip",
                        children: l || r
                    })
                })]
            })
        })
    });
fx.displayName = Ys;
var hx = "TooltipArrow",
    jC = T.forwardRef((e, i) => {
        const {
            __scopeTooltip: a,
            ...r
        } = e, l = Ld(a);
        return DC(hx, a).isInside ? null : E.jsx(wC, { ...l,
            ...r,
            ref: i
        })
    });
jC.displayName = hx;

function _C(e, i) {
    const a = Math.abs(i.top - e.y),
        r = Math.abs(i.bottom - e.y),
        l = Math.abs(i.right - e.x),
        f = Math.abs(i.left - e.x);
    switch (Math.min(a, r, l, f)) {
        case f:
            return "left";
        case l:
            return "right";
        case a:
            return "top";
        case r:
            return "bottom";
        default:
            throw new Error("unreachable")
    }
}

function VC(e, i, a = 5) {
    const r = [];
    switch (i) {
        case "top":
            r.push({
                x: e.x - a,
                y: e.y + a
            }, {
                x: e.x + a,
                y: e.y + a
            });
            break;
        case "bottom":
            r.push({
                x: e.x - a,
                y: e.y - a
            }, {
                x: e.x + a,
                y: e.y - a
            });
            break;
        case "left":
            r.push({
                x: e.x + a,
                y: e.y - a
            }, {
                x: e.x + a,
                y: e.y + a
            });
            break;
        case "right":
            r.push({
                x: e.x - a,
                y: e.y - a
            }, {
                x: e.x - a,
                y: e.y + a
            });
            break
    }
    return r
}

function zC(e) {
    const {
        top: i,
        right: a,
        bottom: r,
        left: l
    } = e;
    return [{
        x: l,
        y: i
    }, {
        x: a,
        y: i
    }, {
        x: a,
        y: r
    }, {
        x: l,
        y: r
    }]
}

function LC(e, i) {
    const {
        x: a,
        y: r
    } = e;
    let l = !1;
    for (let f = 0, c = i.length - 1; f < i.length; c = f++) {
        const h = i[f],
            p = i[c],
            m = h.x,
            y = h.y,
            g = p.x,
            b = p.y;
        y > r != b > r && a < (g - m) * (r - y) / (b - y) + m && (l = !l)
    }
    return l
}

function PC(e) {
    const i = e.slice();
    return i.sort((a, r) => a.x < r.x ? -1 : a.x > r.x ? 1 : a.y < r.y ? -1 : a.y > r.y ? 1 : 0), kC(i)
}

function kC(e) {
    if (e.length <= 1) return e.slice();
    const i = [];
    for (let r = 0; r < e.length; r++) {
        const l = e[r];
        for (; i.length >= 2;) {
            const f = i[i.length - 1],
                c = i[i.length - 2];
            if ((f.x - c.x) * (l.y - c.y) >= (f.y - c.y) * (l.x - c.x)) i.pop();
            else break
        }
        i.push(l)
    }
    i.pop();
    const a = [];
    for (let r = e.length - 1; r >= 0; r--) {
        const l = e[r];
        for (; a.length >= 2;) {
            const f = a[a.length - 1],
                c = a[a.length - 2];
            if ((f.x - c.x) * (l.y - c.y) >= (f.y - c.y) * (l.x - c.x)) a.pop();
            else break
        }
        a.push(l)
    }
    return a.pop(), i.length === 1 && a.length === 1 && i[0].x === a[0].x && i[0].y === a[0].y ? i : i.concat(a)
}
var BC = lx,
    UC = cx,
    mx = fx;
const HC = BC,
    qC = T.forwardRef(({
        className: e,
        sideOffset: i = 4,
        ...a
    }, r) => E.jsx(UC, {
        children: E.jsx(mx, {
            ref: r,
            sideOffset: i,
            className: $i("z-50 overflow-hidden rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground animate-in fade-in-0 zoom-in-95 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 origin-[--radix-tooltip-content-transform-origin]", e),
            ...a
        })
    }));
qC.displayName = mx.displayName;
const kd = T.createContext({});

function Bd(e) {
    const i = T.useRef(null);
    return i.current === null && (i.current = e()), i.current
}
const GC = typeof window < "u",
    px = GC ? T.useLayoutEffect : T.useEffect,
    Pl = T.createContext(null);

function Ud(e, i) {
    e.indexOf(i) === -1 && e.push(i)
}

function dl(e, i) {
    const a = e.indexOf(i);
    a > -1 && e.splice(a, 1)
}
const bn = (e, i, a) => a > i ? i : a < e ? e : a;
let Hd = () => {};
const xi = {},
    yx = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e),
    gx = e => typeof e == "object" && e !== null,
    vx = e => /^0[^.\s]+$/u.test(e);

function bx(e) {
    let i;
    return () => (i === void 0 && (i = e()), i)
}
const Qe = e => e,
    gr = (...e) => e.reduce((i, a) => r => a(i(r))),
    ur = (e, i, a) => {
        const r = i - e;
        return r ? (a - e) / r : 1
    };
class qd {
    constructor() {
        this.subscriptions = []
    }
    add(i) {
        return Ud(this.subscriptions, i), () => dl(this.subscriptions, i)
    }
    notify(i, a, r) {
        const l = this.subscriptions.length;
        if (l)
            if (l === 1) this.subscriptions[0](i, a, r);
            else
                for (let f = 0; f < l; f++) {
                    const c = this.subscriptions[f];
                    c && c(i, a, r)
                }
    }
    getSize() {
        return this.subscriptions.length
    }
    clear() {
        this.subscriptions.length = 0
    }
}
const ze = e => e * 1e3,
    Ke = e => e / 1e3,
    xx = (e, i) => i ? e * (1e3 / i) : 0,
    Sx = (e, i, a) => (((1 - 3 * a + 3 * i) * e + (3 * a - 6 * i)) * e + 3 * i) * e,
    YC = 1e-7,
    XC = 12;

function KC(e, i, a, r, l) {
    let f, c, h = 0;
    do c = i + (a - i) / 2, f = Sx(c, r, l) - e, f > 0 ? a = c : i = c; while (Math.abs(f) > YC && ++h < XC);
    return c
}

function vr(e, i, a, r) {
    if (e === i && a === r) return Qe;
    const l = f => KC(f, 0, 1, e, a);
    return f => f === 0 || f === 1 ? f : Sx(l(f), i, r)
}
const wx = e => i => i <= .5 ? e(2 * i) / 2 : (2 - e(2 * (1 - i))) / 2,
    Tx = e => i => 1 - e(1 - i),
    Ex = vr(.33, 1.53, .69, .99),
    Gd = Tx(Ex),
    Ax = wx(Gd),
    Rx = e => e >= 1 ? 1 : (e *= 2) < 1 ? .5 * Gd(e) : .5 * (2 - Math.pow(2, -10 * (e - 1))),
    Yd = e => 1 - Math.sin(Math.acos(e)),
    Cx = Tx(Yd),
    Mx = wx(Yd),
    QC = vr(.42, 0, 1, 1),
    FC = vr(0, 0, .58, 1),
    Ox = vr(.42, 0, .58, 1),
    ZC = e => Array.isArray(e) && typeof e[0] != "number",
    Dx = e => Array.isArray(e) && typeof e[0] == "number",
    IC = {
        linear: Qe,
        easeIn: QC,
        easeInOut: Ox,
        easeOut: FC,
        circIn: Yd,
        circInOut: Mx,
        circOut: Cx,
        backIn: Gd,
        backInOut: Ax,
        backOut: Ex,
        anticipate: Rx
    },
    WC = e => typeof e == "string",
    av = e => {
        if (Dx(e)) {
            Hd(e.length === 4);
            const [i, a, r, l] = e;
            return vr(i, a, r, l)
        } else if (WC(e)) return IC[e];
        return e
    },
    Go = ["setup", "read", "resolveKeyframes", "preUpdate", "update", "preRender", "render", "postRender"];

function $C(e, i) {
    let a = new Set,
        r = new Set,
        l = !1,
        f = !1;
    const c = new WeakSet;
    let h = {
        delta: 0,
        timestamp: 0,
        isProcessing: !1
    };

    function p(y) {
        c.has(y) && (m.schedule(y), e()), y(h)
    }
    const m = {
        schedule: (y, g = !1, b = !1) => {
            const w = b && l ? a : r;
            return g && c.add(y), w.add(y), y
        },
        cancel: y => {
            r.delete(y), c.delete(y)
        },
        process: y => {
            if (h = y, l) {
                f = !0;
                return
            }
            l = !0;
            const g = a;
            a = r, r = g, a.forEach(p), a.clear(), l = !1, f && (f = !1, m.process(y))
        }
    };
    return m
}
const JC = 40;

function Nx(e, i) {
    let a = !1,
        r = !0;
    const l = {
            delta: 0,
            timestamp: 0,
            isProcessing: !1
        },
        f = () => a = !0,
        c = Go.reduce((j, L) => (j[L] = $C(f), j), {}),
        {
            setup: h,
            read: p,
            resolveKeyframes: m,
            preUpdate: y,
            update: g,
            preRender: b,
            render: S,
            postRender: w
        } = c,
        R = () => {
            const j = xi.useManualTiming,
                L = j ? l.timestamp : performance.now();
            a = !1, j || (l.delta = r ? 1e3 / 60 : Math.max(Math.min(L - l.timestamp, JC), 1)), l.timestamp = L, l.isProcessing = !0, h.process(l), p.process(l), m.process(l), y.process(l), g.process(l), b.process(l), S.process(l), w.process(l), l.isProcessing = !1, a && i && (r = !1, e(R))
        },
        C = () => {
            a = !0, r = !0, l.isProcessing || e(R)
        };
    return {
        schedule: Go.reduce((j, L) => {
            const H = c[L];
            return j[L] = (X, I = !1, B = !1) => (a || C(), H.schedule(X, I, B)), j
        }, {}),
        cancel: j => {
            for (let L = 0; L < Go.length; L++) c[Go[L]].cancel(j)
        },
        state: l,
        steps: c
    }
}
const {
    schedule: Lt,
    cancel: Si,
    state: oe,
    steps: pf
} = Nx(typeof requestAnimationFrame < "u" ? requestAnimationFrame : Qe, !0);
let Wo;

function tM() {
    Wo = void 0
}
const pe = {
        now: () => (Wo === void 0 && pe.set(oe.isProcessing || xi.useManualTiming ? oe.timestamp : performance.now()), Wo),
        set: e => {
            Wo = e, queueMicrotask(tM)
        }
    },
    jx = e => i => typeof i == "string" && i.startsWith(e),
    _x = jx("--"),
    eM = jx("var(--"),
    Xd = e => eM(e) ? nM.test(e.split("/*")[0].trim()) : !1,
    nM = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;

function rv(e) {
    return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--")
}
const Zs = {
        test: e => typeof e == "number",
        parse: parseFloat,
        transform: e => e
    },
    cr = { ...Zs,
        transform: e => bn(0, 1, e)
    },
    Yo = { ...Zs,
        default: 1
    },
    nr = e => Math.round(e * 1e5) / 1e5,
    Kd = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;

function iM(e) {
    return e == null
}
const sM = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
    Qd = (e, i) => a => !!(typeof a == "string" && sM.test(a) && a.startsWith(e) || i && !iM(a) && Object.prototype.hasOwnProperty.call(a, i)),
    Vx = (e, i, a) => r => {
        if (typeof r != "string") return r;
        const [l, f, c, h] = r.match(Kd);
        return {
            [e]: parseFloat(l),
            [i]: parseFloat(f),
            [a]: parseFloat(c),
            alpha: h !== void 0 ? parseFloat(h) : 1
        }
    },
    aM = e => bn(0, 255, e),
    yf = { ...Zs,
        transform: e => Math.round(aM(e))
    },
    Ki = {
        test: Qd("rgb", "red"),
        parse: Vx("red", "green", "blue"),
        transform: ({
            red: e,
            green: i,
            blue: a,
            alpha: r = 1
        }) => "rgba(" + yf.transform(e) + ", " + yf.transform(i) + ", " + yf.transform(a) + ", " + nr(cr.transform(r)) + ")"
    };

function rM(e) {
    let i = "",
        a = "",
        r = "",
        l = "";
    return e.length > 5 ? (i = e.substring(1, 3), a = e.substring(3, 5), r = e.substring(5, 7), l = e.substring(7, 9)) : (i = e.substring(1, 2), a = e.substring(2, 3), r = e.substring(3, 4), l = e.substring(4, 5), i += i, a += a, r += r, l += l), {
        red: parseInt(i, 16),
        green: parseInt(a, 16),
        blue: parseInt(r, 16),
        alpha: l ? parseInt(l, 16) / 255 : 1
    }
}
const Xf = {
        test: Qd("#"),
        parse: rM,
        transform: Ki.transform
    },
    br = e => ({
        test: i => typeof i == "string" && i.endsWith(e) && i.split(" ").length === 1,
        parse: parseFloat,
        transform: i => `${i}${e}`
    }),
    kn = br("deg"),
    vn = br("%"),
    ot = br("px"),
    oM = br("vh"),
    lM = br("vw"),
    ov = { ...vn,
        parse: e => vn.parse(e) / 100,
        transform: e => vn.transform(e * 100)
    },
    Bs = {
        test: Qd("hsl", "hue"),
        parse: Vx("hue", "saturation", "lightness"),
        transform: ({
            hue: e,
            saturation: i,
            lightness: a,
            alpha: r = 1
        }) => "hsla(" + Math.round(e) + ", " + vn.transform(nr(i)) + ", " + vn.transform(nr(a)) + ", " + nr(cr.transform(r)) + ")"
    },
    Ft = {
        test: e => Ki.test(e) || Xf.test(e) || Bs.test(e),
        parse: e => Ki.test(e) ? Ki.parse(e) : Bs.test(e) ? Bs.parse(e) : Xf.parse(e),
        transform: e => typeof e == "string" ? e : e.hasOwnProperty("red") ? Ki.transform(e) : Bs.transform(e),
        getAnimatableNone: e => {
            const i = Ft.parse(e);
            return i.alpha = 0, Ft.transform(i)
        }
    },
    uM = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;

function cM(e) {
    return isNaN(e) && typeof e == "string" && (e.match(Kd) ? .length || 0) + (e.match(uM) ? .length || 0) > 0
}
const zx = "number",
    Lx = "color",
    fM = "var",
    dM = "var(",
    lv = "${}",
    hM = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;

function Xs(e) {
    const i = e.toString(),
        a = [],
        r = {
            color: [],
            number: [],
            var: []
        },
        l = [];
    let f = 0;
    const h = i.replace(hM, p => (Ft.test(p) ? (r.color.push(f), l.push(Lx), a.push(Ft.parse(p))) : p.startsWith(dM) ? (r.var.push(f), l.push(fM), a.push(p)) : (r.number.push(f), l.push(zx), a.push(parseFloat(p))), ++f, lv)).split(lv);
    return {
        values: a,
        split: h,
        indexes: r,
        types: l
    }
}

function mM(e) {
    return Xs(e).values
}

function Px({
    split: e,
    types: i
}) {
    const a = e.length;
    return r => {
        let l = "";
        for (let f = 0; f < a; f++)
            if (l += e[f], r[f] !== void 0) {
                const c = i[f];
                c === zx ? l += nr(r[f]) : c === Lx ? l += Ft.transform(r[f]) : l += r[f]
            }
        return l
    }
}

function pM(e) {
    return Px(Xs(e))
}
const yM = e => typeof e == "number" ? 0 : Ft.test(e) ? Ft.getAnimatableNone(e) : e,
    gM = (e, i) => typeof e == "number" ? i ? .trim().endsWith("/") ? e : 0 : yM(e);

function vM(e) {
    const i = Xs(e);
    return Px(i)(i.values.map((r, l) => gM(r, i.split[l])))
}
const en = {
    test: cM,
    parse: mM,
    createTransformer: pM,
    getAnimatableNone: vM
};

function gf(e, i, a) {
    return a < 0 && (a += 1), a > 1 && (a -= 1), a < 1 / 6 ? e + (i - e) * 6 * a : a < 1 / 2 ? i : a < 2 / 3 ? e + (i - e) * (2 / 3 - a) * 6 : e
}

function bM({
    hue: e,
    saturation: i,
    lightness: a,
    alpha: r
}) {
    e /= 360, i /= 100, a /= 100;
    let l = 0,
        f = 0,
        c = 0;
    if (!i) l = f = c = a;
    else {
        const h = a < .5 ? a * (1 + i) : a + i - a * i,
            p = 2 * a - h;
        l = gf(p, h, e + 1 / 3), f = gf(p, h, e), c = gf(p, h, e - 1 / 3)
    }
    return {
        red: Math.round(l * 255),
        green: Math.round(f * 255),
        blue: Math.round(c * 255),
        alpha: r
    }
}

function hl(e, i) {
    return a => a > 0 ? i : e
}
const zt = (e, i, a) => e + (i - e) * a,
    vf = (e, i, a) => {
        const r = e * e,
            l = a * (i * i - r) + r;
        return l < 0 ? 0 : Math.sqrt(l)
    },
    xM = [Xf, Ki, Bs],
    SM = e => xM.find(i => i.test(e));

function uv(e) {
    const i = SM(e);
    if (!i) return !1;
    let a = i.parse(e);
    return i === Bs && (a = bM(a)), a
}
const cv = (e, i) => {
        const a = uv(e),
            r = uv(i);
        if (!a || !r) return hl(e, i);
        const l = { ...a
        };
        return f => (l.red = vf(a.red, r.red, f), l.green = vf(a.green, r.green, f), l.blue = vf(a.blue, r.blue, f), l.alpha = zt(a.alpha, r.alpha, f), Ki.transform(l))
    },
    Kf = new Set(["none", "hidden"]);

function wM(e, i) {
    return Kf.has(e) ? a => a <= 0 ? e : i : a => a >= 1 ? i : e
}

function TM(e, i) {
    return a => zt(e, i, a)
}

function Fd(e) {
    return typeof e == "number" ? TM : typeof e == "string" ? Xd(e) ? hl : Ft.test(e) ? cv : RM : Array.isArray(e) ? kx : typeof e == "object" ? Ft.test(e) ? cv : EM : hl
}

function kx(e, i) {
    const a = [...e],
        r = a.length,
        l = e.map((f, c) => Fd(f)(f, i[c]));
    return f => {
        for (let c = 0; c < r; c++) a[c] = l[c](f);
        return a
    }
}

function EM(e, i) {
    const a = { ...e,
            ...i
        },
        r = {};
    for (const l in a) e[l] !== void 0 && i[l] !== void 0 && (r[l] = Fd(e[l])(e[l], i[l]));
    return l => {
        for (const f in r) a[f] = r[f](l);
        return a
    }
}

function AM(e, i) {
    const a = [],
        r = {
            color: 0,
            var: 0,
            number: 0
        };
    for (let l = 0; l < i.values.length; l++) {
        const f = i.types[l],
            c = e.indexes[f][r[f]],
            h = e.values[c] ? ? 0;
        a[l] = h, r[f]++
    }
    return a
}
const RM = (e, i) => {
    const a = en.createTransformer(i),
        r = Xs(e),
        l = Xs(i);
    return r.indexes.var.length === l.indexes.var.length && r.indexes.color.length === l.indexes.color.length && r.indexes.number.length >= l.indexes.number.length ? Kf.has(e) && !l.values.length || Kf.has(i) && !r.values.length ? wM(e, i) : gr(kx(AM(r, l), l.values), a) : hl(e, i)
};

function Bx(e, i, a) {
    return typeof e == "number" && typeof i == "number" && typeof a == "number" ? zt(e, i, a) : Fd(e)(e, i)
}
const CM = e => {
        const i = ({
            timestamp: a
        }) => e(a);
        return {
            start: (a = !0) => Lt.update(i, a),
            stop: () => Si(i),
            now: () => oe.isProcessing ? oe.timestamp : pe.now()
        }
    },
    Ux = (e, i, a = 10) => {
        let r = "";
        const l = Math.max(Math.round(i / a), 2);
        for (let f = 0; f < l; f++) r += Math.round(e(f / (l - 1)) * 1e4) / 1e4 + ", ";
        return `linear(${r.substring(0,r.length-2)})`
    },
    ml = 2e4;

function Zd(e) {
    let i = 0;
    const a = 50;
    let r = e.next(i);
    for (; !r.done && i < ml;) i += a, r = e.next(i);
    return i >= ml ? 1 / 0 : i
}

function MM(e, i = 100, a) {
    const r = a({ ...e,
            keyframes: [0, i]
        }),
        l = Math.min(Zd(r), ml);
    return {
        type: "keyframes",
        ease: f => r.next(l * f).value / i,
        duration: Ke(l)
    }
}
const qt = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: .3,
    visualDuration: .3,
    restSpeed: {
        granular: .01,
        default: 2
    },
    restDelta: {
        granular: .005,
        default: .5
    },
    minDuration: .01,
    maxDuration: 10,
    minDamping: .05,
    maxDamping: 1
};

function Qf(e, i) {
    return e * Math.sqrt(1 - i * i)
}
const OM = 12;

function DM(e, i, a) {
    let r = a;
    for (let l = 1; l < OM; l++) r = r - e(r) / i(r);
    return r
}
const bf = .001;

function NM({
    duration: e = qt.duration,
    bounce: i = qt.bounce,
    velocity: a = qt.velocity,
    mass: r = qt.mass
}) {
    let l, f, c = 1 - i;
    c = bn(qt.minDamping, qt.maxDamping, c), e = bn(qt.minDuration, qt.maxDuration, Ke(e)), c < 1 ? (l = m => {
        const y = m * c,
            g = y * e,
            b = y - a,
            S = Qf(m, c),
            w = Math.exp(-g);
        return bf - b / S * w
    }, f = m => {
        const g = m * c * e,
            b = g * a + a,
            S = Math.pow(c, 2) * Math.pow(m, 2) * e,
            w = Math.exp(-g),
            R = Qf(Math.pow(m, 2), c);
        return (-l(m) + bf > 0 ? -1 : 1) * ((b - S) * w) / R
    }) : (l = m => {
        const y = Math.exp(-m * e),
            g = (m - a) * e + 1;
        return -bf + y * g
    }, f = m => {
        const y = Math.exp(-m * e),
            g = (a - m) * (e * e);
        return y * g
    });
    const h = 5 / e,
        p = DM(l, f, h);
    if (e = ze(e), isNaN(p)) return {
        stiffness: qt.stiffness,
        damping: qt.damping,
        duration: e
    }; {
        const m = Math.pow(p, 2) * r;
        return {
            stiffness: m,
            damping: c * 2 * Math.sqrt(r * m),
            duration: e
        }
    }
}
const jM = ["duration", "bounce"],
    _M = ["stiffness", "damping", "mass"];

function fv(e, i) {
    return i.some(a => e[a] !== void 0)
}

function VM(e) {
    let i = {
        velocity: qt.velocity,
        stiffness: qt.stiffness,
        damping: qt.damping,
        mass: qt.mass,
        isResolvedFromDuration: !1,
        ...e
    };
    if (!fv(e, _M) && fv(e, jM))
        if (i.velocity = 0, e.visualDuration) {
            const a = e.visualDuration,
                r = 2 * Math.PI / (a * 1.2),
                l = r * r,
                f = 2 * bn(.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(l);
            i = { ...i,
                mass: qt.mass,
                stiffness: l,
                damping: f
            }
        } else {
            const a = NM({ ...e,
                velocity: 0
            });
            i = { ...i,
                ...a,
                mass: qt.mass
            }, i.isResolvedFromDuration = !0
        }
    return i
}

function pl(e = qt.visualDuration, i = qt.bounce) {
    const a = typeof e != "object" ? {
        visualDuration: e,
        keyframes: [0, 1],
        bounce: i
    } : e;
    let {
        restSpeed: r,
        restDelta: l
    } = a;
    const f = a.keyframes[0],
        c = a.keyframes[a.keyframes.length - 1],
        h = {
            done: !1,
            value: f
        },
        {
            stiffness: p,
            damping: m,
            mass: y,
            duration: g,
            velocity: b,
            isResolvedFromDuration: S
        } = VM({ ...a,
            velocity: -Ke(a.velocity || 0)
        }),
        w = b || 0,
        R = m / (2 * Math.sqrt(p * y)),
        C = c - f,
        D = Ke(Math.sqrt(p / y)),
        N = Math.abs(C) < 5;
    r || (r = N ? qt.restSpeed.granular : qt.restSpeed.default), l || (l = N ? qt.restDelta.granular : qt.restDelta.default);
    let j, L, H, X, I, B;
    if (R < 1) H = Qf(D, R), X = (w + R * D * C) / H, j = W => {
        const at = Math.exp(-R * D * W);
        return c - at * (X * Math.sin(H * W) + C * Math.cos(H * W))
    }, I = R * D * X + C * H, B = R * D * C - X * H, L = W => Math.exp(-R * D * W) * (I * Math.sin(H * W) + B * Math.cos(H * W));
    else if (R === 1) {
        j = at => c - Math.exp(-D * at) * (C + (w + D * C) * at);
        const W = w + D * C;
        L = at => Math.exp(-D * at) * (D * W * at - w)
    } else {
        const W = D * Math.sqrt(R * R - 1);
        j = tt => {
            const ct = Math.exp(-R * D * tt),
                V = Math.min(W * tt, 300);
            return c - ct * ((w + R * D * C) * Math.sinh(V) + W * C * Math.cosh(V)) / W
        };
        const at = (w + R * D * C) / W,
            st = R * D * at - C * W,
            yt = R * D * C - at * W;
        L = tt => {
            const ct = Math.exp(-R * D * tt),
                V = Math.min(W * tt, 300);
            return ct * (st * Math.sinh(V) + yt * Math.cosh(V))
        }
    }
    const Z = {
        calculatedDuration: S && g || null,
        velocity: W => ze(L(W)),
        next: W => {
            if (!S && R < 1) {
                const st = Math.exp(-R * D * W),
                    yt = Math.sin(H * W),
                    tt = Math.cos(H * W),
                    ct = c - st * (X * yt + C * tt),
                    V = ze(st * (I * yt + B * tt));
                return h.done = Math.abs(V) <= r && Math.abs(c - ct) <= l, h.value = h.done ? c : ct, h
            }
            const at = j(W);
            if (S) h.done = W >= g;
            else {
                const st = ze(L(W));
                h.done = Math.abs(st) <= r && Math.abs(c - at) <= l
            }
            return h.value = h.done ? c : at, h
        },
        toString: () => {
            const W = Math.min(Zd(Z), ml),
                at = Ux(st => Z.next(W * st).value, W, 30);
            return W + "ms " + at
        },
        toTransition: () => {}
    };
    return Z
}
pl.applyToOptions = e => {
    const i = MM(e, 100, pl);
    return e.ease = i.ease, e.duration = ze(i.duration), e.type = "keyframes", e
};
const zM = 5;

function Hx(e, i, a) {
    const r = Math.max(i - zM, 0);
    return xx(a - e(r), i - r)
}

function Ff({
    keyframes: e,
    velocity: i = 0,
    power: a = .8,
    timeConstant: r = 325,
    bounceDamping: l = 10,
    bounceStiffness: f = 500,
    modifyTarget: c,
    min: h,
    max: p,
    restDelta: m = .5,
    restSpeed: y
}) {
    const g = e[0],
        b = {
            done: !1,
            value: g
        },
        S = B => h !== void 0 && B < h || p !== void 0 && B > p,
        w = B => h === void 0 ? p : p === void 0 || Math.abs(h - B) < Math.abs(p - B) ? h : p;
    let R = a * i;
    const C = g + R,
        D = c === void 0 ? C : c(C);
    D !== C && (R = D - g);
    const N = B => -R * Math.exp(-B / r),
        j = B => D + N(B),
        L = B => {
            const Z = N(B),
                W = j(B);
            b.done = Math.abs(Z) <= m, b.value = b.done ? D : W
        };
    let H, X;
    const I = B => {
        S(b.value) && (H = B, X = pl({
            keyframes: [b.value, w(b.value)],
            velocity: Hx(j, B, b.value),
            damping: l,
            stiffness: f,
            restDelta: m,
            restSpeed: y
        }))
    };
    return I(0), {
        calculatedDuration: null,
        next: B => {
            let Z = !1;
            return !X && H === void 0 && (Z = !0, L(B), I(B)), H !== void 0 && B >= H ? X.next(B - H) : (!Z && L(B), b)
        }
    }
}

function LM(e, i, a) {
    const r = [],
        l = a || xi.mix || Bx,
        f = e.length - 1;
    for (let c = 0; c < f; c++) {
        let h = l(e[c], e[c + 1]);
        if (i) {
            const p = Array.isArray(i) ? i[c] || Qe : i;
            h = gr(p, h)
        }
        r.push(h)
    }
    return r
}

function PM(e, i, {
    clamp: a = !0,
    ease: r,
    mixer: l
} = {}) {
    const f = e.length;
    if (Hd(f === i.length), f === 1) return () => i[0];
    if (f === 2 && i[0] === i[1]) return () => i[1];
    const c = e[0] === e[1];
    e[0] > e[f - 1] && (e = [...e].reverse(), i = [...i].reverse());
    const h = LM(i, r, l),
        p = h.length,
        m = y => {
            if (c && y < e[0]) return i[0];
            let g = 0;
            if (p > 1)
                for (; g < e.length - 2 && !(y < e[g + 1]); g++);
            const b = ur(e[g], e[g + 1], y);
            return h[g](b)
        };
    return a ? y => m(bn(e[0], e[f - 1], y)) : m
}

function kM(e, i) {
    const a = e[e.length - 1];
    for (let r = 1; r <= i; r++) {
        const l = ur(0, i, r);
        e.push(zt(a, 1, l))
    }
}

function BM(e) {
    const i = [0];
    return kM(i, e.length - 1), i
}

function UM(e, i) {
    return e.map(a => a * i)
}

function HM(e, i) {
    return e.map(() => i || Ox).splice(0, e.length - 1)
}

function ir({
    duration: e = 300,
    keyframes: i,
    times: a,
    ease: r = "easeInOut"
}) {
    const l = ZC(r) ? r.map(av) : av(r),
        f = {
            done: !1,
            value: i[0]
        },
        c = UM(a && a.length === i.length ? a : BM(i), e),
        h = PM(c, i, {
            ease: Array.isArray(l) ? l : HM(i, l)
        });
    return {
        calculatedDuration: e,
        next: p => (f.value = h(p), f.done = p >= e, f)
    }
}
const qM = e => e !== null;

function kl(e, {
    repeat: i,
    repeatType: a = "loop"
}, r, l = 1) {
    const f = e.filter(qM),
        h = l < 0 || i && a !== "loop" && i % 2 === 1 ? 0 : f.length - 1;
    return !h || r === void 0 ? f[h] : r
}
const GM = {
    decay: Ff,
    inertia: Ff,
    tween: ir,
    keyframes: ir,
    spring: pl
};

function qx(e) {
    typeof e.type == "string" && (e.type = GM[e.type])
}
class Id {
    constructor() {
        this.updateFinished()
    }
    get finished() {
        return this._finished
    }
    updateFinished() {
        this._finished = new Promise(i => {
            this.resolve = i
        })
    }
    notifyFinished() {
        this.resolve()
    }
    then(i, a) {
        return this.finished.then(i, a)
    }
}
const YM = e => e / 100;
class yl extends Id {
    constructor(i) {
        super(), this.state = "idle", this.startTime = null, this.isStopped = !1, this.currentTime = 0, this.holdTime = null, this.playbackSpeed = 1, this.delayState = {
            done: !1,
            value: void 0
        }, this.stop = () => {
            const {
                motionValue: a
            } = this.options;
            a && a.updatedAt !== pe.now() && this.tick(pe.now()), this.isStopped = !0, this.state !== "idle" && (this.teardown(), this.options.onStop ? .())
        }, this.options = i, this.initAnimation(), this.play(), i.autoplay === !1 && this.pause()
    }
    initAnimation() {
        const {
            options: i
        } = this;
        qx(i);
        const {
            type: a = ir,
            repeat: r = 0,
            repeatDelay: l = 0,
            repeatType: f,
            velocity: c = 0
        } = i;
        let {
            keyframes: h
        } = i;
        const p = a || ir;
        p !== ir && typeof h[0] != "number" && (this.mixKeyframes = gr(YM, Bx(h[0], h[1])), h = [0, 100]);
        const m = p({ ...i,
            keyframes: h
        });
        f === "mirror" && (this.mirroredGenerator = p({ ...i,
            keyframes: [...h].reverse(),
            velocity: -c
        })), m.calculatedDuration === null && (m.calculatedDuration = Zd(m));
        const {
            calculatedDuration: y
        } = m;
        this.calculatedDuration = y, this.resolvedDuration = y + l, this.totalDuration = this.resolvedDuration * (r + 1) - l, this.generator = m
    }
    updateTime(i) {
        const a = Math.round(i - this.startTime) * this.playbackSpeed;
        this.holdTime !== null ? this.currentTime = this.holdTime : this.currentTime = a
    }
    tick(i, a = !1) {
        const {
            generator: r,
            totalDuration: l,
            mixKeyframes: f,
            mirroredGenerator: c,
            resolvedDuration: h,
            calculatedDuration: p
        } = this;
        if (this.startTime === null) return r.next(0);
        const {
            delay: m = 0,
            keyframes: y,
            repeat: g,
            repeatType: b,
            repeatDelay: S,
            type: w,
            onUpdate: R,
            finalKeyframe: C
        } = this.options;
        this.speed > 0 ? this.startTime = Math.min(this.startTime, i) : this.speed < 0 && (this.startTime = Math.min(i - l / this.speed, this.startTime)), a ? this.currentTime = i : this.updateTime(i);
        const D = this.currentTime - m * (this.playbackSpeed >= 0 ? 1 : -1),
            N = this.playbackSpeed >= 0 ? D < 0 : D > l;
        this.currentTime = Math.max(D, 0), this.state === "finished" && this.holdTime === null && (this.currentTime = l);
        let j = this.currentTime,
            L = r;
        if (g) {
            const B = Math.min(this.currentTime, l) / h;
            let Z = Math.floor(B),
                W = B % 1;
            !W && B >= 1 && (W = 1), W === 1 && Z--, Z = Math.min(Z, g + 1), Z % 2 && (b === "reverse" ? (W = 1 - W, S && (W -= S / h)) : b === "mirror" && (L = c)), j = bn(0, 1, W) * h
        }
        let H;
        N ? (this.delayState.value = y[0], H = this.delayState) : H = L.next(j), f && !N && (H.value = f(H.value));
        let {
            done: X
        } = H;
        !N && p !== null && (X = this.playbackSpeed >= 0 ? this.currentTime >= l : this.currentTime <= 0);
        const I = this.holdTime === null && (this.state === "finished" || this.state === "running" && X);
        return I && w !== Ff && (H.value = kl(y, this.options, C, this.speed)), R && R(H.value), I && this.finish(), H
    }
    then(i, a) {
        return this.finished.then(i, a)
    }
    get duration() {
        return Ke(this.calculatedDuration)
    }
    get iterationDuration() {
        const {
            delay: i = 0
        } = this.options || {};
        return this.duration + Ke(i)
    }
    get time() {
        return Ke(this.currentTime)
    }
    set time(i) {
        i = ze(i), this.currentTime = i, this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0 ? this.holdTime = i : this.driver && (this.startTime = this.driver.now() - i / this.playbackSpeed), this.driver ? this.driver.start(!1) : (this.startTime = 0, this.state = "paused", this.holdTime = i, this.tick(i))
    }
    getGeneratorVelocity() {
        const i = this.currentTime;
        if (i <= 0) return this.options.velocity || 0;
        if (this.generator.velocity) return this.generator.velocity(i);
        const a = this.generator.next(i).value;
        return Hx(r => this.generator.next(r).value, i, a)
    }
    get speed() {
        return this.playbackSpeed
    }
    set speed(i) {
        const a = this.playbackSpeed !== i;
        a && this.driver && this.updateTime(pe.now()), this.playbackSpeed = i, a && this.driver && (this.time = Ke(this.currentTime))
    }
    play() {
        if (this.isStopped) return;
        const {
            driver: i = CM,
            startTime: a
        } = this.options;
        this.driver || (this.driver = i(l => this.tick(l))), this.options.onPlay ? .();
        const r = this.driver.now();
        this.state === "finished" ? (this.updateFinished(), this.startTime = r) : this.holdTime !== null ? this.startTime = r - this.holdTime : this.startTime || (this.startTime = a ? ? r), this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration), this.holdTime = null, this.state = "running", this.driver.start()
    }
    pause() {
        this.state = "paused", this.updateTime(pe.now()), this.holdTime = this.currentTime
    }
    complete() {
        this.state !== "running" && this.play(), this.state = "finished", this.holdTime = null
    }
    finish() {
        this.notifyFinished(), this.teardown(), this.state = "finished", this.options.onComplete ? .()
    }
    cancel() {
        this.holdTime = null, this.startTime = 0, this.tick(0), this.teardown(), this.options.onCancel ? .()
    }
    teardown() {
        this.state = "idle", this.stopDriver(), this.startTime = this.holdTime = null
    }
    stopDriver() {
        this.driver && (this.driver.stop(), this.driver = void 0)
    }
    sample(i) {
        return this.startTime = 0, this.tick(i, !0)
    }
    attachTimeline(i) {
        return this.options.allowFlatten && (this.options.type = "keyframes", this.options.ease = "linear", this.initAnimation()), this.driver ? .stop(), i.observe(this)
    }
}

function XM(e) {
    for (let i = 1; i < e.length; i++) e[i] ? ? (e[i] = e[i - 1])
}
const Qi = e => e * 180 / Math.PI,
    Zf = e => {
        const i = Qi(Math.atan2(e[1], e[0]));
        return If(i)
    },
    KM = {
        x: 4,
        y: 5,
        translateX: 4,
        translateY: 5,
        scaleX: 0,
        scaleY: 3,
        scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
        rotate: Zf,
        rotateZ: Zf,
        skewX: e => Qi(Math.atan(e[1])),
        skewY: e => Qi(Math.atan(e[2])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
    },
    If = e => (e = e % 360, e < 0 && (e += 360), e),
    dv = Zf,
    hv = e => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
    mv = e => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
    QM = {
        x: 12,
        y: 13,
        z: 14,
        translateX: 12,
        translateY: 13,
        translateZ: 14,
        scaleX: hv,
        scaleY: mv,
        scale: e => (hv(e) + mv(e)) / 2,
        rotateX: e => If(Qi(Math.atan2(e[6], e[5]))),
        rotateY: e => If(Qi(Math.atan2(-e[2], e[0]))),
        rotateZ: dv,
        rotate: dv,
        skewX: e => Qi(Math.atan(e[4])),
        skewY: e => Qi(Math.atan(e[1])),
        skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
    };

function Wf(e) {
    return e.includes("scale") ? 1 : 0
}

function $f(e, i) {
    if (!e || e === "none") return Wf(i);
    const a = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
    let r, l;
    if (a) r = QM, l = a;
    else {
        const h = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
        r = KM, l = h
    }
    if (!l) return Wf(i);
    const f = r[i],
        c = l[1].split(",").map(ZM);
    return typeof f == "function" ? f(c) : c[f]
}
const FM = (e, i) => {
    const {
        transform: a = "none"
    } = getComputedStyle(e);
    return $f(a, i)
};

function ZM(e) {
    return parseFloat(e.trim())
}
const Is = ["transformPerspective", "x", "y", "z", "translateX", "translateY", "translateZ", "scale", "scaleX", "scaleY", "rotate", "rotateX", "rotateY", "rotateZ", "skew", "skewX", "skewY"],
    Ws = new Set([...Is, "pathRotation"]),
    pv = e => e === Zs || e === ot,
    IM = new Set(["x", "y", "z"]),
    WM = Is.filter(e => !IM.has(e));

function $M(e) {
    const i = [];
    return WM.forEach(a => {
        const r = e.getValue(a);
        r !== void 0 && (i.push([a, r.get()]), r.set(a.startsWith("scale") ? 1 : 0))
    }), i
}
const pi = {
    width: ({
        x: e
    }, {
        paddingLeft: i = "0",
        paddingRight: a = "0",
        boxSizing: r
    }) => {
        const l = e.max - e.min;
        return r === "border-box" ? l : l - parseFloat(i) - parseFloat(a)
    },
    height: ({
        y: e
    }, {
        paddingTop: i = "0",
        paddingBottom: a = "0",
        boxSizing: r
    }) => {
        const l = e.max - e.min;
        return r === "border-box" ? l : l - parseFloat(i) - parseFloat(a)
    },
    top: (e, {
        top: i
    }) => parseFloat(i),
    left: (e, {
        left: i
    }) => parseFloat(i),
    bottom: ({
        y: e
    }, {
        top: i
    }) => parseFloat(i) + (e.max - e.min),
    right: ({
        x: e
    }, {
        left: i
    }) => parseFloat(i) + (e.max - e.min),
    x: (e, {
        transform: i
    }) => $f(i, "x"),
    y: (e, {
        transform: i
    }) => $f(i, "y")
};
pi.translateX = pi.x;
pi.translateY = pi.y;
const Fi = new Set;
let Jf = !1,
    td = !1,
    ed = !1;

function Gx() {
    if (td) {
        const e = Array.from(Fi).filter(r => r.needsMeasurement),
            i = new Set(e.map(r => r.element)),
            a = new Map;
        i.forEach(r => {
            const l = $M(r);
            l.length && (a.set(r, l), r.render())
        }), e.forEach(r => r.measureInitialState()), i.forEach(r => {
            r.render();
            const l = a.get(r);
            l && l.forEach(([f, c]) => {
                r.getValue(f) ? .set(c)
            })
        }), e.forEach(r => r.measureEndState()), e.forEach(r => {
            r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY)
        })
    }
    td = !1, Jf = !1, Fi.forEach(e => e.complete(ed)), Fi.clear()
}

function Yx() {
    Fi.forEach(e => {
        e.readKeyframes(), e.needsMeasurement && (td = !0)
    })
}

function JM() {
    ed = !0, Yx(), Gx(), ed = !1
}
class Wd {
    constructor(i, a, r, l, f, c = !1) {
        this.state = "pending", this.isAsync = !1, this.needsMeasurement = !1, this.unresolvedKeyframes = [...i], this.onComplete = a, this.name = r, this.motionValue = l, this.element = f, this.isAsync = c
    }
    scheduleResolve() {
        this.state = "scheduled", this.isAsync ? (Fi.add(this), Jf || (Jf = !0, Lt.read(Yx), Lt.resolveKeyframes(Gx))) : (this.readKeyframes(), this.complete())
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: i,
            name: a,
            element: r,
            motionValue: l
        } = this;
        if (i[0] === null) {
            const f = l ? .get(),
                c = i[i.length - 1];
            if (f !== void 0) i[0] = f;
            else if (r && a) {
                const h = r.readValue(a, c);
                h != null && (i[0] = h)
            }
            i[0] === void 0 && (i[0] = c), l && f === void 0 && l.set(i[0])
        }
        XM(i)
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(i = !1) {
        this.state = "complete", this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, i), Fi.delete(this)
    }
    cancel() {
        this.state === "scheduled" && (Fi.delete(this), this.state = "pending")
    }
    resume() {
        this.state === "pending" && this.scheduleResolve()
    }
}
const tO = e => e.startsWith("--");

function Xx(e, i, a) {
    tO(i) ? e.style.setProperty(i, a) : e.style[i] = a
}
const eO = {};

function Kx(e, i) {
    const a = bx(e);
    return () => eO[i] ? ? a()
}
const nO = Kx(() => window.ScrollTimeline !== void 0, "scrollTimeline"),
    Qx = Kx(() => {
        try {
            document.createElement("div").animate({
                opacity: 0
            }, {
                easing: "linear(0, 1)"
            })
        } catch {
            return !1
        }
        return !0
    }, "linearEasing"),
    tr = ([e, i, a, r]) => `cubic-bezier(${e}, ${i}, ${a}, ${r})`,
    yv = {
        linear: "linear",
        ease: "ease",
        easeIn: "ease-in",
        easeOut: "ease-out",
        easeInOut: "ease-in-out",
        circIn: tr([0, .65, .55, 1]),
        circOut: tr([.55, 0, 1, .45]),
        backIn: tr([.31, .01, .66, -.59]),
        backOut: tr([.33, 1.53, .69, .99])
    };

function Fx(e, i) {
    if (e) return typeof e == "function" ? Qx() ? Ux(e, i) : "ease-out" : Dx(e) ? tr(e) : Array.isArray(e) ? e.map(a => Fx(a, i) || yv.easeOut) : yv[e]
}

function iO(e, i, a, {
    delay: r = 0,
    duration: l = 300,
    repeat: f = 0,
    repeatType: c = "loop",
    ease: h = "easeOut",
    times: p
} = {}, m = void 0) {
    const y = {
        [i]: a
    };
    p && (y.offset = p);
    const g = Fx(h, l);
    Array.isArray(g) && (y.easing = g);
    const b = {
        delay: r,
        duration: l,
        easing: Array.isArray(g) ? "linear" : g,
        fill: "both",
        iterations: f + 1,
        direction: c === "reverse" ? "alternate" : "normal"
    };
    return m && (b.pseudoElement = m), e.animate(y, b)
}

function Zx(e) {
    return typeof e == "function" && "applyToOptions" in e
}

function sO({
    type: e,
    ...i
}) {
    return Zx(e) && Qx() ? e.applyToOptions(i) : (i.duration ? ? (i.duration = 300), i.ease ? ? (i.ease = "easeOut"), i)
}
class Ix extends Id {
    constructor(i) {
        if (super(), this.finishedTime = null, this.isStopped = !1, this.manualStartTime = null, !i) return;
        const {
            element: a,
            name: r,
            keyframes: l,
            pseudoElement: f,
            allowFlatten: c = !1,
            finalKeyframe: h,
            onComplete: p
        } = i;
        this.isPseudoElement = !!f, this.allowFlatten = c, this.options = i, Hd(typeof i.type != "string");
        const m = sO(i);
        this.animation = iO(a, r, l, m, f), m.autoplay === !1 && this.animation.pause(), this.animation.onfinish = () => {
            if (this.finishedTime = this.time, !f) {
                const y = kl(l, this.options, h, this.speed);
                this.updateMotionValue && this.updateMotionValue(y), Xx(a, r, y), this.animation.cancel()
            }
            p ? .(), this.notifyFinished()
        }
    }
    play() {
        this.isStopped || (this.manualStartTime = null, this.animation.play(), this.state === "finished" && this.updateFinished())
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.finish ? .()
    }
    cancel() {
        try {
            this.animation.cancel()
        } catch {}
    }
    stop() {
        if (this.isStopped) return;
        this.isStopped = !0;
        const {
            state: i
        } = this;
        i === "idle" || i === "finished" || (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(), this.isPseudoElement || this.cancel())
    }
    commitStyles() {
        const i = this.options ? .element;
        !this.isPseudoElement && i ? .isConnected && this.animation.commitStyles ? .()
    }
    get duration() {
        const i = this.animation.effect ? .getComputedTiming ? .().duration || 0;
        return Ke(Number(i))
    }
    get iterationDuration() {
        const {
            delay: i = 0
        } = this.options || {};
        return this.duration + Ke(i)
    }
    get time() {
        return Ke(Number(this.animation.currentTime) || 0)
    }
    set time(i) {
        const a = this.finishedTime !== null;
        this.manualStartTime = null, this.finishedTime = null, this.animation.currentTime = ze(i), a && this.animation.pause()
    }
    get speed() {
        return this.animation.playbackRate
    }
    set speed(i) {
        i < 0 && (this.finishedTime = null), this.animation.playbackRate = i
    }
    get state() {
        return this.finishedTime !== null ? "finished" : this.animation.playState
    }
    get startTime() {
        return this.manualStartTime ? ? Number(this.animation.startTime)
    }
    set startTime(i) {
        this.manualStartTime = this.animation.startTime = i
    }
    attachTimeline({
        timeline: i,
        rangeStart: a,
        rangeEnd: r,
        observe: l
    }) {
        return this.allowFlatten && this.animation.effect ? .updateTiming({
            easing: "linear"
        }), this.animation.onfinish = null, i && nO() ? (this.animation.timeline = i, a && (this.animation.rangeStart = a), r && (this.animation.rangeEnd = r), Qe) : l(this)
    }
}
const Wx = {
    anticipate: Rx,
    backInOut: Ax,
    circInOut: Mx
};

function aO(e) {
    return e in Wx
}

function rO(e) {
    typeof e.ease == "string" && aO(e.ease) && (e.ease = Wx[e.ease])
}
const xf = 10;
class oO extends Ix {
    constructor(i) {
        rO(i), qx(i), super(i), i.startTime !== void 0 && i.autoplay !== !1 && (this.startTime = i.startTime), this.options = i
    }
    updateMotionValue(i) {
        const {
            motionValue: a,
            onUpdate: r,
            onComplete: l,
            element: f,
            ...c
        } = this.options;
        if (!a) return;
        if (i !== void 0) {
            a.set(i);
            return
        }
        const h = new yl({ ...c,
                autoplay: !1
            }),
            p = Math.max(xf, pe.now() - this.startTime),
            m = bn(0, xf, p - xf),
            y = h.sample(p).value,
            {
                name: g
            } = this.options;
        f && g && Xx(f, g, y), a.setWithVelocity(h.sample(Math.max(0, p - m)).value, y, m), h.stop()
    }
}
const gv = (e, i) => i === "zIndex" ? !1 : !!(typeof e == "number" || Array.isArray(e) || typeof e == "string" && (en.test(e) || e === "0") && !e.startsWith("url("));

function lO(e) {
    const i = e[0];
    if (e.length === 1) return !0;
    for (let a = 0; a < e.length; a++)
        if (e[a] !== i) return !0
}

function uO(e, i, a, r) {
    const l = e[0];
    if (l === null) return !1;
    if (i === "display" || i === "visibility") return !0;
    const f = e[e.length - 1],
        c = gv(l, i),
        h = gv(f, i);
    return !c || !h ? !1 : lO(e) || (a === "spring" || Zx(a)) && r
}

function nd(e) {
    e.duration = 0, e.type = "keyframes"
}
const $x = new Set(["opacity", "clipPath", "filter", "transform"]),
    cO = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;

function fO(e) {
    for (let i = 0; i < e.length; i++)
        if (typeof e[i] == "string" && cO.test(e[i])) return !0;
    return !1
}
const dO = new Set(["color", "backgroundColor", "outlineColor", "fill", "stroke", "borderColor", "borderTopColor", "borderRightColor", "borderBottomColor", "borderLeftColor"]),
    hO = bx(() => Object.hasOwnProperty.call(Element.prototype, "animate"));

function mO(e) {
    const {
        motionValue: i,
        name: a,
        repeatDelay: r,
        repeatType: l,
        damping: f,
        type: c,
        keyframes: h
    } = e;
    if (!(i ? .owner ? .current instanceof HTMLElement)) return !1;
    const {
        onUpdate: m,
        transformTemplate: y
    } = i.owner.getProps();
    return hO() && a && ($x.has(a) || dO.has(a) && fO(h)) && (a !== "transform" || !y) && !m && !r && l !== "mirror" && f !== 0 && c !== "inertia"
}
const pO = 40;
class yO extends Id {
    constructor({
        autoplay: i = !0,
        delay: a = 0,
        type: r = "keyframes",
        repeat: l = 0,
        repeatDelay: f = 0,
        repeatType: c = "loop",
        keyframes: h,
        name: p,
        motionValue: m,
        element: y,
        ...g
    }) {
        super(), this.stop = () => {
            this._animation && (this._animation.stop(), this.stopTimeline ? .()), this.keyframeResolver ? .cancel()
        }, this.createdAt = pe.now();
        const b = {
                autoplay: i,
                delay: a,
                type: r,
                repeat: l,
                repeatDelay: f,
                repeatType: c,
                name: p,
                motionValue: m,
                element: y,
                ...g
            },
            S = y ? .KeyframeResolver || Wd;
        this.keyframeResolver = new S(h, (w, R, C) => this.onKeyframesResolved(w, R, b, !C), p, m, y), this.keyframeResolver ? .scheduleResolve()
    }
    onKeyframesResolved(i, a, r, l) {
        this.keyframeResolver = void 0;
        const {
            name: f,
            type: c,
            velocity: h,
            delay: p,
            isHandoff: m,
            onUpdate: y
        } = r;
        this.resolvedAt = pe.now();
        let g = !0;
        uO(i, f, c, h) || (g = !1, (xi.instantAnimations || !p) && y ? .(kl(i, r, a)), i[0] = i[i.length - 1], nd(r), r.repeat = 0);
        const S = {
                startTime: l ? this.resolvedAt ? this.resolvedAt - this.createdAt > pO ? this.resolvedAt : this.createdAt : this.createdAt : void 0,
                finalKeyframe: a,
                ...r,
                keyframes: i
            },
            w = g && !m && mO(S),
            R = S.motionValue ? .owner ? .current;
        let C;
        if (w) try {
            C = new oO({ ...S,
                element: R
            })
        } catch {
            C = new yl(S)
        } else C = new yl(S);
        C.finished.then(() => {
            this.notifyFinished()
        }).catch(Qe), this.pendingTimeline && (this.stopTimeline = C.attachTimeline(this.pendingTimeline), this.pendingTimeline = void 0), this._animation = C
    }
    get finished() {
        return this._animation ? this.animation.finished : this._finished
    }
    then(i, a) {
        return this.finished.finally(i).then(() => {})
    }
    get animation() {
        return this._animation || (this.keyframeResolver ? .resume(), JM()), this._animation
    }
    get duration() {
        return this.animation.duration
    }
    get iterationDuration() {
        return this.animation.iterationDuration
    }
    get time() {
        return this.animation.time
    }
    set time(i) {
        this.animation.time = i
    }
    get speed() {
        return this.animation.speed
    }
    get state() {
        return this.animation.state
    }
    set speed(i) {
        this.animation.speed = i
    }
    get startTime() {
        return this.animation.startTime
    }
    attachTimeline(i) {
        return this._animation ? this.stopTimeline = this.animation.attachTimeline(i) : this.pendingTimeline = i, () => this.stop()
    }
    play() {
        this.animation.play()
    }
    pause() {
        this.animation.pause()
    }
    complete() {
        this.animation.complete()
    }
    cancel() {
        this._animation && this.animation.cancel(), this.keyframeResolver ? .cancel()
    }
}

function Jx(e, i, a, r = 0, l = 1) {
    const f = Array.from(e).sort((m, y) => m.sortNodePosition(y)).indexOf(i),
        c = e.size,
        h = (c - 1) * r;
    return typeof a == "function" ? a(f, c) : l === 1 ? f * r : h - f * r
}
const vv = 30,
    gO = e => !isNaN(parseFloat(e));
class vO {
    constructor(i, a = {}) {
        this.canTrackVelocity = null, this.events = {}, this.updateAndNotify = r => {
            const l = pe.now();
            if (this.updatedAt !== l && this.setPrevFrameValue(), this.prev = this.current, this.setCurrent(r), this.current !== this.prev && (this.events.change ? .notify(this.current), this.dependents))
                for (const f of this.dependents) f.dirty()
        }, this.hasAnimated = !1, this.setCurrent(i), this.owner = a.owner
    }
    setCurrent(i) {
        this.current = i, this.updatedAt = pe.now(), this.canTrackVelocity === null && i !== void 0 && (this.canTrackVelocity = gO(this.current))
    }
    setPrevFrameValue(i = this.current) {
        this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt
    }
    onChange(i) {
        return this.on("change", i)
    }
    on(i, a) {
        this.events[i] || (this.events[i] = new qd);
        const r = this.events[i].add(a);
        return i === "change" ? () => {
            r(), Lt.read(() => {
                this.events.change.getSize() || this.stop()
            })
        } : r
    }
    clearListeners() {
        for (const i in this.events) this.events[i].clear()
    }
    attach(i, a) {
        this.passiveEffect = i, this.stopPassiveEffect = a
    }
    set(i) {
        this.passiveEffect ? this.passiveEffect(i, this.updateAndNotify) : this.updateAndNotify(i)
    }
    setWithVelocity(i, a, r) {
        this.set(a), this.prev = void 0, this.prevFrameValue = i, this.prevUpdatedAt = this.updatedAt - r
    }
    jump(i, a = !0) {
        this.updateAndNotify(i), this.prev = i, this.prevUpdatedAt = this.prevFrameValue = void 0, a && this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
    dirty() {
        this.events.change ? .notify(this.current)
    }
    addDependent(i) {
        this.dependents || (this.dependents = new Set), this.dependents.add(i)
    }
    removeDependent(i) {
        this.dependents && this.dependents.delete(i)
    }
    get() {
        return this.current
    }
    getPrevious() {
        return this.prev
    }
    getVelocity() {
        const i = pe.now();
        if (!this.canTrackVelocity || this.prevFrameValue === void 0 || i - this.updatedAt > vv) return 0;
        const a = Math.min(this.updatedAt - this.prevUpdatedAt, vv);
        return xx(parseFloat(this.current) - parseFloat(this.prevFrameValue), a)
    }
    start(i) {
        return this.stop(), new Promise(a => {
            this.hasAnimated = !0, this.animation = i(a), this.events.animationStart && this.events.animationStart.notify()
        }).then(() => {
            this.events.animationComplete && this.events.animationComplete.notify(), this.clearAnimation()
        })
    }
    stop() {
        this.animation && (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()), this.clearAnimation()
    }
    isAnimating() {
        return !!this.animation
    }
    clearAnimation() {
        delete this.animation
    }
    destroy() {
        this.dependents ? .clear(), this.events.destroy ? .notify(), this.clearListeners(), this.stop(), this.stopPassiveEffect && this.stopPassiveEffect()
    }
}

function Ks(e, i) {
    return new vO(e, i)
}

function t1(e, i) {
    if (e ? .inherit && i) {
        const {
            inherit: a,
            ...r
        } = e;
        return { ...i,
            ...r
        }
    }
    return e
}

function $d(e, i) {
    const a = e ? .[i] ? ? e ? .default ? ? e;
    return a !== e ? t1(a, e) : a
}
const bO = {
        type: "spring",
        stiffness: 500,
        damping: 25,
        restSpeed: 10
    },
    xO = e => ({
        type: "spring",
        stiffness: 550,
        damping: e === 0 ? 2 * Math.sqrt(550) : 30,
        restSpeed: 10
    }),
    SO = {
        type: "keyframes",
        duration: .8
    },
    wO = {
        type: "keyframes",
        ease: [.25, .1, .35, 1],
        duration: .3
    },
    TO = (e, {
        keyframes: i
    }) => i.length > 2 ? SO : Ws.has(e) ? e.startsWith("scale") ? xO(i[1]) : bO : wO,
    EO = new Set(["when", "delay", "delayChildren", "staggerChildren", "staggerDirection", "repeat", "repeatType", "repeatDelay", "from", "elapsed"]);

function AO(e) {
    for (const i in e)
        if (!EO.has(i)) return !0;
    return !1
}
const Jd = (e, i, a, r = {}, l, f) => c => {
        const h = $d(r, e) || {},
            p = h.delay || r.delay || 0;
        let {
            elapsed: m = 0
        } = r;
        m = m - ze(p);
        const y = {
            keyframes: Array.isArray(a) ? a : [null, a],
            ease: "easeOut",
            velocity: i.getVelocity(),
            ...h,
            delay: -m,
            onUpdate: b => {
                i.set(b), h.onUpdate && h.onUpdate(b)
            },
            onComplete: () => {
                c(), h.onComplete && h.onComplete()
            },
            name: e,
            motionValue: i,
            element: f ? void 0 : l
        };
        AO(h) || Object.assign(y, TO(e, y)), y.duration && (y.duration = ze(y.duration)), y.repeatDelay && (y.repeatDelay = ze(y.repeatDelay)), y.from !== void 0 && (y.keyframes[0] = y.from);
        let g = !1;
        if ((y.type === !1 || y.duration === 0 && !y.repeatDelay) && (nd(y), y.delay === 0 && (g = !0)), (xi.instantAnimations || xi.skipAnimations || l ? .shouldSkipAnimations || h.skipAnimations) && (g = !0, nd(y), y.delay = 0), y.allowFlatten = !h.type && !h.ease, g && !f && i.get() !== void 0) {
            const b = kl(y.keyframes, h);
            if (b !== void 0) {
                Lt.update(() => {
                    y.onUpdate(b), y.onComplete()
                });
                return
            }
        }
        return h.isSync ? new yl(y) : new yO(y)
    },
    RO = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;

function CO(e) {
    const i = RO.exec(e);
    if (!i) return [, ];
    const [, a, r, l] = i;
    return [`--${a??r}`, l]
}

function e1(e, i, a = 1) {
    const [r, l] = CO(e);
    if (!r) return;
    const f = window.getComputedStyle(i).getPropertyValue(r);
    if (f) {
        const c = f.trim();
        return yx(c) ? parseFloat(c) : c
    }
    return Xd(l) ? e1(l, i, a + 1) : l
}

function bv(e) {
    const i = [{}, {}];
    return e ? .values.forEach((a, r) => {
        i[0][r] = a.get(), i[1][r] = a.getVelocity()
    }), i
}

function th(e, i, a, r) {
    if (typeof i == "function") {
        const [l, f] = bv(r);
        i = i(a !== void 0 ? a : e.custom, l, f)
    }
    if (typeof i == "string" && (i = e.variants && e.variants[i]), typeof i == "function") {
        const [l, f] = bv(r);
        i = i(a !== void 0 ? a : e.custom, l, f)
    }
    return i
}

function Zi(e, i, a) {
    const r = e.getProps();
    return th(r, i, a !== void 0 ? a : r.custom, e)
}
const n1 = new Set(["width", "height", "top", "left", "right", "bottom", ...Is]),
    id = e => Array.isArray(e);

function MO(e, i, a) {
    e.hasValue(i) ? e.getValue(i).set(a) : e.addValue(i, Ks(a))
}

function OO(e) {
    return id(e) ? e[e.length - 1] || 0 : e
}

function DO(e, i) {
    const a = Zi(e, i);
    let {
        transitionEnd: r = {},
        transition: l = {},
        ...f
    } = a || {};
    f = { ...f,
        ...r
    };
    for (const c in f) {
        const h = OO(f[c]);
        MO(e, c, h)
    }
}
const le = e => !!(e && e.getVelocity);

function NO(e) {
    return !!(le(e) && e.add)
}

function sd(e, i) {
    const a = e.getValue("willChange");
    if (NO(a)) return a.add(i);
    if (!a && xi.WillChange) {
        const r = new xi.WillChange("auto");
        e.addValue("willChange", r), r.add(i)
    }
}

function eh(e) {
    return e.replace(/([A-Z])/g, i => `-${i.toLowerCase()}`)
}
const jO = "framerAppearId",
    i1 = "data-" + eh(jO);

function s1(e) {
    return e.props[i1]
}

function _O({
    protectedKeys: e,
    needsAnimating: i
}, a) {
    const r = e.hasOwnProperty(a) && i[a] !== !0;
    return i[a] = !1, r
}

function a1(e, i, {
    delay: a = 0,
    transitionOverride: r,
    type: l
} = {}) {
    let {
        transition: f,
        transitionEnd: c,
        ...h
    } = i;
    const p = e.getDefaultTransition();
    f = f ? t1(f, p) : p;
    const m = f ? .reduceMotion,
        y = f ? .skipAnimations;
    r && (f = r);
    const g = [],
        b = l && e.animationState && e.animationState.getState()[l],
        S = f ? .path;
    S && S.animateVisualElement(e, h, f, a, g);
    for (const w in h) {
        const R = e.getValue(w, e.latestValues[w] ? ? null),
            C = h[w];
        if (C === void 0 || b && _O(b, w)) continue;
        const D = {
            delay: a,
            ...$d(f || {}, w)
        };
        y && (D.skipAnimations = !0);
        const N = R.get();
        if (N !== void 0 && !R.isAnimating() && !Array.isArray(C) && C === N && !D.velocity) {
            Lt.update(() => R.set(C));
            continue
        }
        let j = !1;
        if (window.MotionHandoffAnimation) {
            const X = s1(e);
            if (X) {
                const I = window.MotionHandoffAnimation(X, w, Lt);
                I !== null && (D.startTime = I, j = !0)
            }
        }
        sd(e, w);
        const L = m ? ? e.shouldReduceMotion;
        R.start(Jd(w, R, C, L && n1.has(w) ? {
            type: !1
        } : D, e, j));
        const H = R.animation;
        H && g.push(H)
    }
    if (c) {
        const w = () => Lt.update(() => {
            c && DO(e, c)
        });
        g.length ? Promise.all(g).then(w) : w()
    }
    return g
}

function ad(e, i, a = {}) {
    const r = Zi(e, i, a.type === "exit" ? e.presenceContext ? .custom : void 0);
    let {
        transition: l = e.getDefaultTransition() || {}
    } = r || {};
    a.transitionOverride && (l = a.transitionOverride);
    const f = r ? () => Promise.all(a1(e, r, a)) : () => Promise.resolve(),
        c = e.variantChildren && e.variantChildren.size ? (p = 0) => {
            const {
                delayChildren: m = 0,
                staggerChildren: y,
                staggerDirection: g
            } = l;
            return VO(e, i, p, m, y, g, a)
        } : () => Promise.resolve(),
        {
            when: h
        } = l;
    if (h) {
        const [p, m] = h === "beforeChildren" ? [f, c] : [c, f];
        return p().then(() => m())
    } else return Promise.all([f(), c(a.delay)])
}

function VO(e, i, a = 0, r = 0, l = 0, f = 1, c) {
    const h = [];
    for (const p of e.variantChildren) p.notify("AnimationStart", i), h.push(ad(p, i, { ...c,
        delay: a + (typeof r == "function" ? 0 : r) + Jx(e.variantChildren, p, r, l, f)
    }).then(() => p.notify("AnimationComplete", i)));
    return Promise.all(h)
}

function zO(e, i, a = {}) {
    e.notify("AnimationStart", i);
    let r;
    if (Array.isArray(i)) {
        const l = i.map(f => ad(e, f, a));
        r = Promise.all(l)
    } else if (typeof i == "string") r = ad(e, i, a);
    else {
        const l = typeof i == "function" ? Zi(e, i, a.custom) : i;
        r = Promise.all(a1(e, l, a))
    }
    return r.then(() => {
        e.notify("AnimationComplete", i)
    })
}
const LO = {
        test: e => e === "auto",
        parse: e => e
    },
    r1 = e => i => i.test(e),
    o1 = [Zs, ot, vn, kn, lM, oM, LO],
    xv = e => o1.find(r1(e));

function PO(e) {
    return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || vx(e) : !0
}
const kO = new Set(["brightness", "contrast", "saturate", "opacity"]);

function BO(e) {
    const [i, a] = e.slice(0, -1).split("(");
    if (i === "drop-shadow") return e;
    const [r] = a.match(Kd) || [];
    if (!r) return e;
    const l = a.replace(r, "");
    let f = kO.has(i) ? 1 : 0;
    return r !== a && (f *= 100), i + "(" + f + l + ")"
}
const UO = /\b([a-z-]*)\(.*?\)/gu,
    rd = { ...en,
        getAnimatableNone: e => {
            const i = e.match(UO);
            return i ? i.map(BO).join(" ") : e
        }
    },
    od = { ...en,
        getAnimatableNone: e => {
            const i = en.parse(e);
            return en.createTransformer(e)(i.map(r => typeof r == "number" ? 0 : typeof r == "object" ? { ...r,
                alpha: 1
            } : r))
        }
    },
    Sv = { ...Zs,
        transform: Math.round
    },
    HO = {
        rotate: kn,
        pathRotation: kn,
        rotateX: kn,
        rotateY: kn,
        rotateZ: kn,
        scale: Yo,
        scaleX: Yo,
        scaleY: Yo,
        scaleZ: Yo,
        skew: kn,
        skewX: kn,
        skewY: kn,
        distance: ot,
        translateX: ot,
        translateY: ot,
        translateZ: ot,
        x: ot,
        y: ot,
        z: ot,
        perspective: ot,
        transformPerspective: ot,
        opacity: cr,
        originX: ov,
        originY: ov,
        originZ: ot
    },
    gl = {
        borderWidth: ot,
        borderTopWidth: ot,
        borderRightWidth: ot,
        borderBottomWidth: ot,
        borderLeftWidth: ot,
        borderRadius: ot,
        borderTopLeftRadius: ot,
        borderTopRightRadius: ot,
        borderBottomRightRadius: ot,
        borderBottomLeftRadius: ot,
        width: ot,
        maxWidth: ot,
        height: ot,
        maxHeight: ot,
        top: ot,
        right: ot,
        bottom: ot,
        left: ot,
        inset: ot,
        insetBlock: ot,
        insetBlockStart: ot,
        insetBlockEnd: ot,
        insetInline: ot,
        insetInlineStart: ot,
        insetInlineEnd: ot,
        padding: ot,
        paddingTop: ot,
        paddingRight: ot,
        paddingBottom: ot,
        paddingLeft: ot,
        paddingBlock: ot,
        paddingBlockStart: ot,
        paddingBlockEnd: ot,
        paddingInline: ot,
        paddingInlineStart: ot,
        paddingInlineEnd: ot,
        margin: ot,
        marginTop: ot,
        marginRight: ot,
        marginBottom: ot,
        marginLeft: ot,
        marginBlock: ot,
        marginBlockStart: ot,
        marginBlockEnd: ot,
        marginInline: ot,
        marginInlineStart: ot,
        marginInlineEnd: ot,
        fontSize: ot,
        backgroundPositionX: ot,
        backgroundPositionY: ot,
        ...HO,
        zIndex: Sv,
        fillOpacity: cr,
        strokeOpacity: cr,
        numOctaves: Sv
    },
    qO = { ...gl,
        color: Ft,
        backgroundColor: Ft,
        outlineColor: Ft,
        fill: Ft,
        stroke: Ft,
        borderColor: Ft,
        borderTopColor: Ft,
        borderRightColor: Ft,
        borderBottomColor: Ft,
        borderLeftColor: Ft,
        filter: rd,
        WebkitFilter: rd,
        mask: od,
        WebkitMask: od
    },
    l1 = e => qO[e],
    GO = new Set([rd, od]);

function u1(e, i) {
    let a = l1(e);
    return GO.has(a) || (a = en), a.getAnimatableNone ? a.getAnimatableNone(i) : void 0
}
const YO = new Set(["auto", "none", "0"]);

function XO(e, i, a) {
    let r = 0,
        l;
    for (; r < e.length && !l;) {
        const f = e[r];
        typeof f == "string" && !YO.has(f) && Xs(f).values.length && (l = e[r]), r++
    }
    if (l && a)
        for (const f of i) e[f] = u1(a, l)
}
class KO extends Wd {
    constructor(i, a, r, l, f) {
        super(i, a, r, l, f, !0)
    }
    readKeyframes() {
        const {
            unresolvedKeyframes: i,
            element: a,
            name: r
        } = this;
        if (!a || !a.current) return;
        super.readKeyframes();
        for (let y = 0; y < i.length; y++) {
            let g = i[y];
            if (typeof g == "string" && (g = g.trim(), Xd(g))) {
                const b = e1(g, a.current);
                b !== void 0 && (i[y] = b), y === i.length - 1 && (this.finalKeyframe = g)
            }
        }
        if (this.resolveNoneKeyframes(), !n1.has(r) || i.length !== 2) return;
        const [l, f] = i, c = xv(l), h = xv(f), p = rv(l), m = rv(f);
        if (p !== m && pi[r]) {
            this.needsMeasurement = !0;
            return
        }
        if (c !== h)
            if (pv(c) && pv(h))
                for (let y = 0; y < i.length; y++) {
                    const g = i[y];
                    typeof g == "string" && (i[y] = parseFloat(g))
                } else pi[r] && (this.needsMeasurement = !0)
    }
    resolveNoneKeyframes() {
        const {
            unresolvedKeyframes: i,
            name: a
        } = this, r = [];
        for (let l = 0; l < i.length; l++)(i[l] === null || PO(i[l])) && r.push(l);
        r.length && XO(i, r, a)
    }
    measureInitialState() {
        const {
            element: i,
            unresolvedKeyframes: a,
            name: r
        } = this;
        if (!i || !i.current) return;
        r === "height" && (this.suspendedScrollY = window.pageYOffset), this.measuredOrigin = pi[r](i.measureViewportBox(), window.getComputedStyle(i.current)), a[0] = this.measuredOrigin;
        const l = a[a.length - 1];
        l !== void 0 && i.getValue(r, l).jump(l, !1)
    }
    measureEndState() {
        const {
            element: i,
            name: a,
            unresolvedKeyframes: r
        } = this;
        if (!i || !i.current) return;
        const l = i.getValue(a);
        l && l.jump(this.measuredOrigin, !1);
        const f = r.length - 1,
            c = r[f];
        r[f] = pi[a](i.measureViewportBox(), window.getComputedStyle(i.current)), c !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = c), this.removedTransforms ? .length && this.removedTransforms.forEach(([h, p]) => {
            i.getValue(h).set(p)
        }), this.resolveNoneKeyframes()
    }
}

function nh(e, i, a) {
    if (e == null) return [];
    if (e instanceof EventTarget) return [e];
    if (typeof e == "string") {
        const l = document.querySelectorAll(e);
        return l ? Array.from(l) : []
    }
    return Array.from(e).filter(r => r != null)
}
const ld = (e, i) => i && typeof e == "number" ? i.transform(e) : e;

function $o(e) {
    return gx(e) && "offsetHeight" in e && !("ownerSVGElement" in e)
}
const {
    schedule: ih
} = Nx(queueMicrotask, !1), Je = {
    x: !1,
    y: !1
};

function c1() {
    return Je.x || Je.y
}

function QO(e) {
    return e === "x" || e === "y" ? Je[e] ? null : (Je[e] = !0, () => {
        Je[e] = !1
    }) : Je.x || Je.y ? null : (Je.x = Je.y = !0, () => {
        Je.x = Je.y = !1
    })
}

function f1(e, i) {
    const a = nh(e),
        r = new AbortController,
        l = {
            passive: !0,
            ...i,
            signal: r.signal
        };
    return [a, l, () => r.abort()]
}

function FO(e) {
    return !(e.pointerType === "touch" || c1())
}

function ZO(e, i, a = {}) {
    const [r, l, f] = f1(e, a);
    return r.forEach(c => {
        let h = !1,
            p = !1,
            m;
        const y = () => {
                c.removeEventListener("pointerleave", w)
            },
            g = C => {
                m && (m(C), m = void 0), y()
            },
            b = C => {
                h = !1, window.removeEventListener("pointerup", b), window.removeEventListener("pointercancel", b), p && (p = !1, g(C))
            },
            S = () => {
                h = !0, window.addEventListener("pointerup", b, l), window.addEventListener("pointercancel", b, l)
            },
            w = C => {
                if (C.pointerType !== "touch") {
                    if (h) {
                        p = !0;
                        return
                    }
                    g(C)
                }
            },
            R = C => {
                if (!FO(C)) return;
                p = !1;
                const D = i(c, C);
                typeof D == "function" && (m = D, c.addEventListener("pointerleave", w, l))
            };
        c.addEventListener("pointerenter", R, l), c.addEventListener("pointerdown", S, l)
    }), f
}
const d1 = (e, i) => i ? e === i ? !0 : d1(e, i.parentElement) : !1,
    sh = e => e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1,
    IO = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);

function WO(e) {
    return IO.has(e.tagName) || e.isContentEditable === !0
}
const $O = new Set(["INPUT", "SELECT", "TEXTAREA"]);

function JO(e) {
    return $O.has(e.tagName) || e.isContentEditable === !0
}
const Jo = new WeakSet;

function wv(e) {
    return i => {
        i.key === "Enter" && e(i)
    }
}

function Sf(e, i) {
    e.dispatchEvent(new PointerEvent("pointer" + i, {
        isPrimary: !0,
        bubbles: !0
    }))
}
const tD = (e, i) => {
    const a = e.currentTarget;
    if (!a) return;
    const r = wv(() => {
        if (Jo.has(a)) return;
        Sf(a, "down");
        const l = wv(() => {
                Sf(a, "up")
            }),
            f = () => Sf(a, "cancel");
        a.addEventListener("keyup", l, i), a.addEventListener("blur", f, i)
    });
    a.addEventListener("keydown", r, i), a.addEventListener("blur", () => a.removeEventListener("keydown", r), i)
};

function Tv(e) {
    return sh(e) && !c1()
}
const Ev = new WeakSet;

function eD(e, i, a = {}) {
    const [r, l, f] = f1(e, a), c = h => {
        const p = h.currentTarget;
        if (!Tv(h) || Ev.has(h)) return;
        Jo.add(p), a.stopPropagation && Ev.add(h);
        const m = i(p, h),
            y = (S, w) => {
                window.removeEventListener("pointerup", g), window.removeEventListener("pointercancel", b), Jo.has(p) && Jo.delete(p), Tv(S) && typeof m == "function" && m(S, {
                    success: w
                })
            },
            g = S => {
                y(S, p === window || p === document || a.useGlobalTarget || d1(p, S.target))
            },
            b = S => {
                y(S, !1)
            };
        window.addEventListener("pointerup", g, l), window.addEventListener("pointercancel", b, l)
    };
    return r.forEach(h => {
        (a.useGlobalTarget ? window : h).addEventListener("pointerdown", c, l), $o(h) && (h.addEventListener("focus", m => tD(m, l)), !WO(h) && !h.hasAttribute("tabindex") && (h.tabIndex = 0))
    }), f
}

function ah(e) {
    return gx(e) && "ownerSVGElement" in e
}
const tl = new WeakMap;
let el;
const h1 = (e, i, a) => (r, l) => l && l[0] ? l[0][e + "Size"] : ah(r) && "getBBox" in r ? r.getBBox()[i] : r[a],
    nD = h1("inline", "width", "offsetWidth"),
    iD = h1("block", "height", "offsetHeight");

function sD({
    target: e,
    borderBoxSize: i
}) {
    tl.get(e) ? .forEach(a => {
        a(e, {
            get width() {
                return nD(e, i)
            },
            get height() {
                return iD(e, i)
            }
        })
    })
}

function aD(e) {
    e.forEach(sD)
}

function rD() {
    typeof ResizeObserver > "u" || (el = new ResizeObserver(aD))
}

function oD(e, i) {
    el || rD();
    const a = nh(e);
    return a.forEach(r => {
        let l = tl.get(r);
        l || (l = new Set, tl.set(r, l)), l.add(i), el ? .observe(r)
    }), () => {
        a.forEach(r => {
            const l = tl.get(r);
            l ? .delete(i), l ? .size || el ? .unobserve(r)
        })
    }
}
const nl = new Set;
let Us;

function lD() {
    Us = () => {
        const e = {
            get width() {
                return window.innerWidth
            },
            get height() {
                return window.innerHeight
            }
        };
        nl.forEach(i => i(e))
    }, window.addEventListener("resize", Us)
}

function uD(e) {
    return nl.add(e), Us || lD(), () => {
        nl.delete(e), !nl.size && typeof Us == "function" && (window.removeEventListener("resize", Us), Us = void 0)
    }
}

function Av(e, i) {
    return typeof e == "function" ? uD(e) : oD(e, i)
}

function cD(e) {
    return ah(e) && e.tagName === "svg"
}
const fD = [...o1, Ft, en],
    dD = e => fD.find(r1(e)),
    Rv = () => ({
        translate: 0,
        scale: 1,
        origin: 0,
        originPoint: 0
    }),
    Hs = () => ({
        x: Rv(),
        y: Rv()
    }),
    Cv = () => ({
        min: 0,
        max: 0
    }),
    $t = () => ({
        x: Cv(),
        y: Cv()
    }),
    hD = new WeakMap;

function Bl(e) {
    return e !== null && typeof e == "object" && typeof e.start == "function"
}

function fr(e) {
    return typeof e == "string" || Array.isArray(e)
}
const rh = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
    oh = ["initial", ...rh];

function Ul(e) {
    return Bl(e.animate) || oh.some(i => fr(e[i]))
}

function m1(e) {
    return !!(Ul(e) || e.variants)
}

function mD(e, i, a) {
    for (const r in i) {
        const l = i[r],
            f = a[r];
        if (le(l)) e.addValue(r, l);
        else if (le(f)) e.addValue(r, Ks(l, {
            owner: e
        }));
        else if (f !== l)
            if (e.hasValue(r)) {
                const c = e.getValue(r);
                c.liveStyle === !0 ? c.jump(l) : c.hasAnimated || c.set(l)
            } else {
                const c = e.getStaticValue(r);
                e.addValue(r, Ks(c !== void 0 ? c : l, {
                    owner: e
                }))
            }
    }
    for (const r in a) i[r] === void 0 && e.removeValue(r);
    return i
}
const ud = {
        current: null
    },
    p1 = {
        current: !1
    },
    pD = typeof window < "u";

function yD() {
    if (p1.current = !0, !!pD)
        if (window.matchMedia) {
            const e = window.matchMedia("(prefers-reduced-motion)"),
                i = () => ud.current = e.matches;
            e.addEventListener("change", i), i()
        } else ud.current = !1
}
const Mv = ["AnimationStart", "AnimationComplete", "Update", "BeforeLayoutMeasure", "LayoutMeasure", "LayoutAnimationStart", "LayoutAnimationComplete"];
let vl = {};

function y1(e) {
    vl = e
}

function gD() {
    return vl
}
class vD {
    scrapeMotionValuesFromProps(i, a, r) {
        return {}
    }
    constructor({
        parent: i,
        props: a,
        presenceContext: r,
        reducedMotionConfig: l,
        skipAnimations: f,
        blockInitialAnimation: c,
        visualState: h
    }, p = {}) {
        this.current = null, this.children = new Set, this.isVariantNode = !1, this.isControllingVariants = !1, this.shouldReduceMotion = null, this.shouldSkipAnimations = !1, this.values = new Map, this.KeyframeResolver = Wd, this.features = {}, this.valueSubscriptions = new Map, this.prevMotionValues = {}, this.hasBeenMounted = !1, this.events = {}, this.propEventSubscriptions = {}, this.notifyUpdate = () => this.notify("Update", this.latestValues), this.render = () => {
            this.current && (this.triggerBuild(), this.renderInstance(this.current, this.renderState, this.props.style, this.projection))
        }, this.renderScheduledAt = 0, this.scheduleRender = () => {
            const S = pe.now();
            this.renderScheduledAt < S && (this.renderScheduledAt = S, Lt.render(this.render, !1, !0))
        };
        const {
            latestValues: m,
            renderState: y
        } = h;
        this.latestValues = m, this.baseTarget = { ...m
        }, this.initialValues = a.initial ? { ...m
        } : {}, this.renderState = y, this.parent = i, this.props = a, this.presenceContext = r, this.depth = i ? i.depth + 1 : 0, this.reducedMotionConfig = l, this.skipAnimationsConfig = f, this.options = p, this.blockInitialAnimation = !!c, this.isControllingVariants = Ul(a), this.isVariantNode = m1(a), this.isVariantNode && (this.variantChildren = new Set), this.manuallyAnimateOnMount = !!(i && i.current);
        const {
            willChange: g,
            ...b
        } = this.scrapeMotionValuesFromProps(a, {}, this);
        for (const S in b) {
            const w = b[S];
            m[S] !== void 0 && le(w) && w.set(m[S])
        }
    }
    mount(i) {
        if (this.hasBeenMounted)
            for (const a in this.initialValues) this.values.get(a) ? .jump(this.initialValues[a]), this.latestValues[a] = this.initialValues[a];
        this.current = i, hD.set(i, this), this.projection && !this.projection.instance && this.projection.mount(i), this.parent && this.isVariantNode && !this.isControllingVariants && (this.removeFromVariantTree = this.parent.addVariantChild(this)), this.values.forEach((a, r) => this.bindToMotionValue(r, a)), this.reducedMotionConfig === "never" ? this.shouldReduceMotion = !1 : this.reducedMotionConfig === "always" ? this.shouldReduceMotion = !0 : (p1.current || yD(), this.shouldReduceMotion = ud.current), this.shouldSkipAnimations = this.skipAnimationsConfig ? ? !1, this.parent ? .addChild(this), this.update(this.props, this.presenceContext), this.hasBeenMounted = !0
    }
    unmount() {
        this.projection && this.projection.unmount(), Si(this.notifyUpdate), Si(this.render), this.valueSubscriptions.forEach(i => i()), this.valueSubscriptions.clear(), this.removeFromVariantTree && this.removeFromVariantTree(), this.parent ? .removeChild(this);
        for (const i in this.events) this.events[i].clear();
        for (const i in this.features) {
            const a = this.features[i];
            a && (a.unmount(), a.isMounted = !1)
        }
        this.current = null
    }
    addChild(i) {
        this.children.add(i), this.enteringChildren ? ? (this.enteringChildren = new Set), this.enteringChildren.add(i)
    }
    removeChild(i) {
        this.children.delete(i), this.enteringChildren && this.enteringChildren.delete(i)
    }
    bindToMotionValue(i, a) {
        if (this.valueSubscriptions.has(i) && this.valueSubscriptions.get(i)(), a.accelerate && $x.has(i) && this.current instanceof HTMLElement) {
            const {
                factory: c,
                keyframes: h,
                times: p,
                ease: m,
                duration: y
            } = a.accelerate, g = new Ix({
                element: this.current,
                name: i,
                keyframes: h,
                times: p,
                ease: m,
                duration: ze(y)
            }), b = c(g);
            this.valueSubscriptions.set(i, () => {
                b(), g.cancel()
            });
            return
        }
        const r = Ws.has(i);
        r && this.onBindTransform && this.onBindTransform();
        const l = a.on("change", c => {
            this.latestValues[i] = c, this.props.onUpdate && Lt.preRender(this.notifyUpdate), r && this.projection && (this.projection.isTransformDirty = !0), this.scheduleRender()
        });
        let f;
        typeof window < "u" && window.MotionCheckAppearSync && (f = window.MotionCheckAppearSync(this, i, a)), this.valueSubscriptions.set(i, () => {
            l(), f && f()
        })
    }
    sortNodePosition(i) {
        return !this.current || !this.sortInstanceNodePosition || this.type !== i.type ? 0 : this.sortInstanceNodePosition(this.current, i.current)
    }
    updateFeatures() {
        let i = "animation";
        for (i in vl) {
            const a = vl[i];
            if (!a) continue;
            const {
                isEnabled: r,
                Feature: l
            } = a;
            if (!this.features[i] && l && r(this.props) && (this.features[i] = new l(this)), this.features[i]) {
                const f = this.features[i];
                f.isMounted ? f.update() : (f.mount(), f.isMounted = !0)
            }
        }
    }
    triggerBuild() {
        this.build(this.renderState, this.latestValues, this.props)
    }
    measureViewportBox() {
        return this.current ? this.measureInstanceViewportBox(this.current, this.props) : $t()
    }
    getStaticValue(i) {
        return this.latestValues[i]
    }
    setStaticValue(i, a) {
        this.latestValues[i] = a
    }
    update(i, a) {
        (i.transformTemplate || this.props.transformTemplate) && this.scheduleRender(), this.prevProps = this.props, this.props = i, this.prevPresenceContext = this.presenceContext, this.presenceContext = a;
        for (let r = 0; r < Mv.length; r++) {
            const l = Mv[r];
            this.propEventSubscriptions[l] && (this.propEventSubscriptions[l](), delete this.propEventSubscriptions[l]);
            const f = "on" + l,
                c = i[f];
            c && (this.propEventSubscriptions[l] = this.on(l, c))
        }
        this.prevMotionValues = mD(this, this.scrapeMotionValuesFromProps(i, this.prevProps || {}, this), this.prevMotionValues), this.handleChildMotionValue && this.handleChildMotionValue()
    }
    getProps() {
        return this.props
    }
    getVariant(i) {
        return this.props.variants ? this.props.variants[i] : void 0
    }
    getDefaultTransition() {
        return this.props.transition
    }
    getTransformPagePoint() {
        return this.props.transformPagePoint
    }
    getClosestVariantNode() {
        return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0
    }
    addVariantChild(i) {
        const a = this.getClosestVariantNode();
        if (a) return a.variantChildren && a.variantChildren.add(i), () => a.variantChildren.delete(i)
    }
    addValue(i, a) {
        const r = this.values.get(i);
        a !== r && (r && this.removeValue(i), this.bindToMotionValue(i, a), this.values.set(i, a), this.latestValues[i] = a.get())
    }
    removeValue(i) {
        this.values.delete(i);
        const a = this.valueSubscriptions.get(i);
        a && (a(), this.valueSubscriptions.delete(i)), delete this.latestValues[i], this.removeValueFromRenderState(i, this.renderState)
    }
    hasValue(i) {
        return this.values.has(i)
    }
    getValue(i, a) {
        if (this.props.values && this.props.values[i]) return this.props.values[i];
        let r = this.values.get(i);
        return r === void 0 && a !== void 0 && (r = Ks(a === null ? void 0 : a, {
            owner: this
        }), this.addValue(i, r)), r
    }
    readValue(i, a) {
        let r = this.latestValues[i] !== void 0 || !this.current ? this.latestValues[i] : this.getBaseTargetFromProps(this.props, i) ? ? this.readValueFromInstance(this.current, i, this.options);
        return r != null && (typeof r == "string" && (yx(r) || vx(r)) ? r = parseFloat(r) : !dD(r) && en.test(a) && (r = u1(i, a)), this.setBaseTarget(i, le(r) ? r.get() : r)), le(r) ? r.get() : r
    }
    setBaseTarget(i, a) {
        this.baseTarget[i] = a
    }
    getBaseTarget(i) {
        const {
            initial: a
        } = this.props;
        let r;
        if (typeof a == "string" || typeof a == "object") {
            const f = th(this.props, a, this.presenceContext ? .custom);
            f && (r = f[i])
        }
        if (a && r !== void 0) return r;
        const l = this.getBaseTargetFromProps(this.props, i);
        return l !== void 0 && !le(l) ? l : this.initialValues[i] !== void 0 && r === void 0 ? void 0 : this.baseTarget[i]
    }
    on(i, a) {
        return this.events[i] || (this.events[i] = new qd), this.events[i].add(a)
    }
    notify(i, ...a) {
        this.events[i] && this.events[i].notify(...a)
    }
    scheduleRenderMicrotask() {
        ih.render(this.render)
    }
}
class g1 extends vD {
    constructor() {
        super(...arguments), this.KeyframeResolver = KO
    }
    sortInstanceNodePosition(i, a) {
        return i.compareDocumentPosition(a) & 2 ? 1 : -1
    }
    getBaseTargetFromProps(i, a) {
        const r = i.style;
        return r ? r[a] : void 0
    }
    removeValueFromRenderState(i, {
        vars: a,
        style: r
    }) {
        delete a[i], delete r[i]
    }
    handleChildMotionValue() {
        this.childSubscription && (this.childSubscription(), delete this.childSubscription);
        const {
            children: i
        } = this.props;
        le(i) && (this.childSubscription = i.on("change", a => {
            this.current && (this.current.textContent = `${a}`)
        }))
    }
}
class Ti {
    constructor(i) {
        this.isMounted = !1, this.node = i
    }
    update() {}
}

function v1({
    top: e,
    left: i,
    right: a,
    bottom: r
}) {
    return {
        x: {
            min: i,
            max: a
        },
        y: {
            min: e,
            max: r
        }
    }
}

function bD({
    x: e,
    y: i
}) {
    return {
        top: i.min,
        right: e.max,
        bottom: i.max,
        left: e.min
    }
}

function xD(e, i) {
    if (!i) return e;
    const a = i({
            x: e.left,
            y: e.top
        }),
        r = i({
            x: e.right,
            y: e.bottom
        });
    return {
        top: a.y,
        left: a.x,
        bottom: r.y,
        right: r.x
    }
}

function wf(e) {
    return e === void 0 || e === 1
}

function cd({
    scale: e,
    scaleX: i,
    scaleY: a
}) {
    return !wf(e) || !wf(i) || !wf(a)
}

function Xi(e) {
    return cd(e) || b1(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY
}

function b1(e) {
    return Ov(e.x) || Ov(e.y)
}

function Ov(e) {
    return e && e !== "0%"
}

function bl(e, i, a) {
    const r = e - a,
        l = i * r;
    return a + l
}

function Dv(e, i, a, r, l) {
    return l !== void 0 && (e = bl(e, l, r)), bl(e, a, r) + i
}

function fd(e, i = 0, a = 1, r, l) {
    e.min = Dv(e.min, i, a, r, l), e.max = Dv(e.max, i, a, r, l)
}

function x1(e, {
    x: i,
    y: a
}) {
    fd(e.x, i.translate, i.scale, i.originPoint), fd(e.y, a.translate, a.scale, a.originPoint)
}
const Nv = .999999999999,
    jv = 1.0000000000001;

function SD(e, i, a, r = !1) {
    const l = a.length;
    if (!l) return;
    i.x = i.y = 1;
    let f, c;
    for (let h = 0; h < l; h++) {
        f = a[h], c = f.projectionDelta;
        const {
            visualElement: p
        } = f.options;
        p && p.props.style && p.props.style.display === "contents" || (r && f.options.layoutScroll && f.scroll && f !== f.root && (pn(e.x, -f.scroll.offset.x), pn(e.y, -f.scroll.offset.y)), c && (i.x *= c.x.scale, i.y *= c.y.scale, x1(e, c)), r && Xi(f.latestValues) && il(e, f.latestValues, f.layout ? .layoutBox))
    }
    i.x < jv && i.x > Nv && (i.x = 1), i.y < jv && i.y > Nv && (i.y = 1)
}

function pn(e, i) {
    e.min += i, e.max += i
}

function _v(e, i, a, r, l = .5) {
    const f = zt(e.min, e.max, l);
    fd(e, i, a, f, r)
}

function Vv(e, i) {
    return typeof e == "string" ? parseFloat(e) / 100 * (i.max - i.min) : e
}

function il(e, i, a) {
    const r = a ? ? e;
    _v(e.x, Vv(i.x, r.x), i.scaleX, i.scale, i.originX), _v(e.y, Vv(i.y, r.y), i.scaleY, i.scale, i.originY)
}

function S1(e, i) {
    return v1(xD(e.getBoundingClientRect(), i))
}

function wD(e, i, a) {
    const r = S1(e, a),
        {
            scroll: l
        } = i;
    return l && (pn(r.x, l.offset.x), pn(r.y, l.offset.y)), r
}
const TD = {
        x: "translateX",
        y: "translateY",
        z: "translateZ",
        transformPerspective: "perspective"
    },
    ED = Is.length;

function AD(e, i, a) {
    let r = "",
        l = !0;
    for (let c = 0; c < ED; c++) {
        const h = Is[c],
            p = e[h];
        if (p === void 0) continue;
        let m = !0;
        if (typeof p == "number") m = p === (h.startsWith("scale") ? 1 : 0);
        else {
            const y = parseFloat(p);
            m = h.startsWith("scale") ? y === 1 : y === 0
        }
        if (!m || a) {
            const y = ld(p, gl[h]);
            if (!m) {
                l = !1;
                const g = TD[h] || h;
                r += `${g}(${y}) `
            }
            a && (i[h] = y)
        }
    }
    const f = e.pathRotation;
    return f && (l = !1, r += `rotate(${ld(f,gl.pathRotation)}) `), r = r.trim(), a ? r = a(i, l ? "" : r) : l && (r = "none"), r
}

function lh(e, i, a) {
    const {
        style: r,
        vars: l,
        transformOrigin: f
    } = e;
    let c = !1,
        h = !1;
    for (const p in i) {
        const m = i[p];
        if (Ws.has(p)) {
            c = !0;
            continue
        } else if (_x(p)) {
            l[p] = m;
            continue
        } else {
            const y = ld(m, gl[p]);
            p.startsWith("origin") ? (h = !0, f[p] = y) : r[p] = y
        }
    }
    if (i.transform || (c || a ? r.transform = AD(i, e.transform, a) : r.transform && (r.transform = "none")), h) {
        const {
            originX: p = "50%",
            originY: m = "50%",
            originZ: y = 0
        } = f;
        r.transformOrigin = `${p} ${m} ${y}`
    }
}

function w1(e, {
    style: i,
    vars: a
}, r, l) {
    const f = e.style;
    let c;
    for (c in i) f[c] = i[c];
    l ? .applyProjectionStyles(f, r);
    for (c in a) f.setProperty(c, a[c])
}

function zv(e, i) {
    return i.max === i.min ? 0 : e / (i.max - i.min) * 100
}
const Ja = {
        correct: (e, i) => {
            if (!i.target) return e;
            if (typeof e == "string")
                if (ot.test(e)) e = parseFloat(e);
                else return e;
            const a = zv(e, i.target.x),
                r = zv(e, i.target.y);
            return `${a}% ${r}%`
        }
    },
    RD = {
        correct: (e, {
            treeScale: i,
            projectionDelta: a
        }) => {
            const r = e,
                l = en.parse(e);
            if (l.length > 5) return r;
            const f = en.createTransformer(e),
                c = typeof l[0] != "number" ? 1 : 0,
                h = a.x.scale * i.x,
                p = a.y.scale * i.y;
            l[0 + c] /= h, l[1 + c] /= p;
            const m = zt(h, p, .5);
            return typeof l[2 + c] == "number" && (l[2 + c] /= m), typeof l[3 + c] == "number" && (l[3 + c] /= m), f(l)
        }
    },
    dd = {
        borderRadius: { ...Ja,
            applyTo: ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
        },
        borderTopLeftRadius: Ja,
        borderTopRightRadius: Ja,
        borderBottomLeftRadius: Ja,
        borderBottomRightRadius: Ja,
        boxShadow: RD
    };

function T1(e, {
    layout: i,
    layoutId: a
}) {
    return Ws.has(e) || e.startsWith("origin") || (i || a !== void 0) && (!!dd[e] || e === "opacity")
}

function uh(e, i, a) {
    const r = e.style,
        l = i ? .style,
        f = {};
    if (!r) return f;
    for (const c in r)(le(r[c]) || l && le(l[c]) || T1(c, e) || a ? .getValue(c) ? .liveStyle !== void 0) && (f[c] = r[c]);
    return f
}

function CD(e) {
    return window.getComputedStyle(e)
}
class MD extends g1 {
    constructor() {
        super(...arguments), this.type = "html", this.renderInstance = w1
    }
    readValueFromInstance(i, a) {
        if (Ws.has(a)) return this.projection ? .isProjecting ? Wf(a) : FM(i, a); {
            const r = CD(i),
                l = (_x(a) ? r.getPropertyValue(a) : r[a]) || 0;
            return typeof l == "string" ? l.trim() : l
        }
    }
    measureInstanceViewportBox(i, {
        transformPagePoint: a
    }) {
        return S1(i, a)
    }
    build(i, a, r) {
        lh(i, a, r.transformTemplate)
    }
    scrapeMotionValuesFromProps(i, a, r) {
        return uh(i, a, r)
    }
}
const OD = {
        offset: "stroke-dashoffset",
        array: "stroke-dasharray"
    },
    DD = {
        offset: "strokeDashoffset",
        array: "strokeDasharray"
    };

function ND(e, i, a = 1, r = 0, l = !0) {
    e.pathLength = 1;
    const f = l ? OD : DD;
    e[f.offset] = `${-r}`, e[f.array] = `${i} ${a}`
}
const jD = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];

function E1(e, {
    attrX: i,
    attrY: a,
    attrScale: r,
    pathLength: l,
    pathSpacing: f = 1,
    pathOffset: c = 0,
    ...h
}, p, m, y) {
    if (lh(e, h, m), p) {
        e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
        return
    }
    e.attrs = e.style, e.style = {};
    const {
        attrs: g,
        style: b
    } = e;
    g.transform && (b.transform = g.transform, delete g.transform), (b.transform || g.transformOrigin) && (b.transformOrigin = g.transformOrigin ? ? "50% 50%", delete g.transformOrigin), b.transform && (b.transformBox = y ? .transformBox ? ? "fill-box", delete g.transformBox);
    for (const S of jD) g[S] !== void 0 && (b[S] = g[S], delete g[S]);
    i !== void 0 && (g.x = i), a !== void 0 && (g.y = a), r !== void 0 && (g.scale = r), l !== void 0 && ND(g, l, f, c, !1)
}
const A1 = new Set(["baseFrequency", "diffuseConstant", "kernelMatrix", "kernelUnitLength", "keySplines", "keyTimes", "limitingConeAngle", "markerHeight", "markerWidth", "numOctaves", "targetX", "targetY", "surfaceScale", "specularConstant", "specularExponent", "stdDeviation", "tableValues", "viewBox", "gradientTransform", "pathLength", "startOffset", "textLength", "lengthAdjust"]),
    R1 = e => typeof e == "string" && e.toLowerCase() === "svg";

function _D(e, i, a, r) {
    w1(e, i, void 0, r);
    for (const l in i.attrs) e.setAttribute(A1.has(l) ? l : eh(l), i.attrs[l])
}

function C1(e, i, a) {
    const r = uh(e, i, a);
    for (const l in e)
        if (le(e[l]) || le(i[l])) {
            const f = Is.indexOf(l) !== -1 ? "attr" + l.charAt(0).toUpperCase() + l.substring(1) : l;
            r[f] = e[l]
        }
    return r
}
class VD extends g1 {
    constructor() {
        super(...arguments), this.type = "svg", this.isSVGTag = !1, this.measureInstanceViewportBox = $t
    }
    getBaseTargetFromProps(i, a) {
        return i[a]
    }
    readValueFromInstance(i, a) {
        if (Ws.has(a)) {
            const r = l1(a);
            return r && r.default || 0
        }
        return a = A1.has(a) ? a : eh(a), i.getAttribute(a)
    }
    scrapeMotionValuesFromProps(i, a, r) {
        return C1(i, a, r)
    }
    build(i, a, r) {
        E1(i, a, this.isSVGTag, r.transformTemplate, r.style)
    }
    renderInstance(i, a, r, l) {
        _D(i, a, r, l)
    }
    mount(i) {
        this.isSVGTag = R1(i.tagName), super.mount(i)
    }
}
const zD = oh.length;

function M1(e) {
    if (!e) return;
    if (!e.isControllingVariants) {
        const a = e.parent ? M1(e.parent) || {} : {};
        return e.props.initial !== void 0 && (a.initial = e.props.initial), a
    }
    const i = {};
    for (let a = 0; a < zD; a++) {
        const r = oh[a],
            l = e.props[r];
        (fr(l) || l === !1) && (i[r] = l)
    }
    return i
}

function O1(e, i) {
    if (!Array.isArray(i)) return !1;
    const a = i.length;
    if (a !== e.length) return !1;
    for (let r = 0; r < a; r++)
        if (i[r] !== e[r]) return !1;
    return !0
}
const LD = [...rh].reverse(),
    PD = rh.length;

function kD(e) {
    return i => Promise.all(i.map(({
        animation: a,
        options: r
    }) => zO(e, a, r)))
}

function BD(e) {
    let i = kD(e),
        a = Lv(),
        r = !0,
        l = !1;
    const f = m => (y, g) => {
        const b = Zi(e, g, m === "exit" ? e.presenceContext ? .custom : void 0);
        if (b) {
            const {
                transition: S,
                transitionEnd: w,
                ...R
            } = b;
            y = { ...y,
                ...R,
                ...w
            }
        }
        return y
    };

    function c(m) {
        i = m(e)
    }

    function h(m) {
        const {
            props: y
        } = e, g = M1(e.parent) || {}, b = [], S = new Set;
        let w = {},
            R = 1 / 0;
        for (let D = 0; D < PD; D++) {
            const N = LD[D],
                j = a[N],
                L = y[N] !== void 0 ? y[N] : g[N],
                H = fr(L),
                X = N === m ? j.isActive : null;
            X === !1 && (R = D);
            let I = L === g[N] && L !== y[N] && H;
            if (I && (r || l) && e.manuallyAnimateOnMount && (I = !1), j.protectedKeys = { ...w
                }, !j.isActive && X === null || !L && !j.prevProp || Bl(L) || typeof L == "boolean") continue;
            if (N === "exit" && j.isActive && X !== !0) {
                j.prevResolvedValues && (w = { ...w,
                    ...j.prevResolvedValues
                });
                continue
            }
            const B = UD(j.prevProp, L);
            let Z = B || N === m && j.isActive && !I && H || D > R && H,
                W = !1;
            const at = Array.isArray(L) ? L : [L];
            let st = at.reduce(f(N), {});
            X === !1 && (st = {});
            const {
                prevResolvedValues: yt = {}
            } = j, tt = { ...yt,
                ...st
            }, ct = K => {
                Z = !0, S.has(K) && (W = !0, S.delete(K)), j.needsAnimating[K] = !0;
                const et = e.getValue(K);
                et && (et.liveStyle = !1)
            };
            for (const K in tt) {
                const et = st[K],
                    A = yt[K];
                if (w.hasOwnProperty(K)) continue;
                let G = !1;
                id(et) && id(A) ? G = !O1(et, A) || B : G = et !== A, G ? et != null ? ct(K) : S.add(K) : et !== void 0 && S.has(K) ? ct(K) : j.protectedKeys[K] = !0
            }
            j.prevProp = L, j.prevResolvedValues = st, j.isActive && (w = { ...w,
                ...st
            }), (r || l) && e.blockInitialAnimation && (Z = !1);
            const V = I && B;
            Z && (!V || W) && b.push(...at.map(K => {
                const et = {
                    type: N
                };
                if (typeof K == "string" && (r || l) && !V && e.manuallyAnimateOnMount && e.parent) {
                    const {
                        parent: A
                    } = e, G = Zi(A, K);
                    if (A.enteringChildren && G) {
                        const {
                            delayChildren: J
                        } = G.transition || {};
                        et.delay = Jx(A.enteringChildren, e, J)
                    }
                }
                return {
                    animation: K,
                    options: et
                }
            }))
        }
        if (S.size) {
            const D = {};
            if (typeof y.initial != "boolean") {
                const N = Zi(e, Array.isArray(y.initial) ? y.initial[0] : y.initial);
                N && N.transition && (D.transition = N.transition)
            }
            S.forEach(N => {
                const j = e.getBaseTarget(N),
                    L = e.getValue(N);
                L && (L.liveStyle = !0), D[N] = j ? ? null
            }), b.push({
                animation: D
            })
        }
        let C = !!b.length;
        return r && (y.initial === !1 || y.initial === y.animate) && !e.manuallyAnimateOnMount && (C = !1), r = !1, l = !1, C ? i(b) : Promise.resolve()
    }

    function p(m, y) {
        if (a[m].isActive === y) return Promise.resolve();
        e.variantChildren ? .forEach(b => b.animationState ? .setActive(m, y)), a[m].isActive = y;
        const g = h(m);
        for (const b in a) a[b].protectedKeys = {};
        return g
    }
    return {
        animateChanges: h,
        setActive: p,
        setAnimateFunction: c,
        getState: () => a,
        reset: () => {
            a = Lv(), l = !0
        }
    }
}

function UD(e, i) {
    return typeof i == "string" ? i !== e : Array.isArray(i) ? !O1(i, e) : !1
}

function Yi(e = !1) {
    return {
        isActive: e,
        protectedKeys: {},
        needsAnimating: {},
        prevResolvedValues: {}
    }
}

function Lv() {
    return {
        animate: Yi(!0),
        whileInView: Yi(),
        whileHover: Yi(),
        whileTap: Yi(),
        whileDrag: Yi(),
        whileFocus: Yi(),
        exit: Yi()
    }
}

function hd(e, i) {
    e.min = i.min, e.max = i.max
}

function $e(e, i) {
    hd(e.x, i.x), hd(e.y, i.y)
}

function Pv(e, i) {
    e.translate = i.translate, e.scale = i.scale, e.originPoint = i.originPoint, e.origin = i.origin
}
const D1 = 1e-4,
    HD = 1 - D1,
    qD = 1 + D1,
    N1 = .01,
    GD = 0 - N1,
    YD = 0 + N1;

function ye(e) {
    return e.max - e.min
}

function XD(e, i, a) {
    return Math.abs(e - i) <= a
}

function kv(e, i, a, r = .5) {
    e.origin = r, e.originPoint = zt(i.min, i.max, e.origin), e.scale = ye(a) / ye(i), e.translate = zt(a.min, a.max, e.origin) - e.originPoint, (e.scale >= HD && e.scale <= qD || isNaN(e.scale)) && (e.scale = 1), (e.translate >= GD && e.translate <= YD || isNaN(e.translate)) && (e.translate = 0)
}

function sr(e, i, a, r) {
    kv(e.x, i.x, a.x, r ? r.originX : void 0), kv(e.y, i.y, a.y, r ? r.originY : void 0)
}

function Bv(e, i, a, r = 0) {
    const l = r ? zt(a.min, a.max, r) : a.min;
    e.min = l + i.min, e.max = e.min + ye(i)
}

function KD(e, i, a, r) {
    Bv(e.x, i.x, a.x, r ? .x), Bv(e.y, i.y, a.y, r ? .y)
}

function Uv(e, i, a, r = 0) {
    const l = r ? zt(a.min, a.max, r) : a.min;
    e.min = i.min - l, e.max = e.min + ye(i)
}

function xl(e, i, a, r) {
    Uv(e.x, i.x, a.x, r ? .x), Uv(e.y, i.y, a.y, r ? .y)
}

function Hv(e, i, a, r, l) {
    return e -= i, e = bl(e, 1 / a, r), l !== void 0 && (e = bl(e, 1 / l, r)), e
}

function QD(e, i = 0, a = 1, r = .5, l, f = e, c = e) {
    if (vn.test(i) && (i = parseFloat(i), i = zt(c.min, c.max, i / 100) - c.min), typeof i != "number") return;
    let h = zt(f.min, f.max, r);
    e === f && (h -= i), e.min = Hv(e.min, i, a, h, l), e.max = Hv(e.max, i, a, h, l)
}

function qv(e, i, [a, r, l], f, c) {
    QD(e, i[a], i[r], i[l], i.scale, f, c)
}
const FD = ["x", "scaleX", "originX"],
    ZD = ["y", "scaleY", "originY"];

function Gv(e, i, a, r) {
    qv(e.x, i, FD, a ? a.x : void 0, r ? r.x : void 0), qv(e.y, i, ZD, a ? a.y : void 0, r ? r.y : void 0)
}

function Yv(e) {
    return e.translate === 0 && e.scale === 1
}

function j1(e) {
    return Yv(e.x) && Yv(e.y)
}

function Xv(e, i) {
    return e.min === i.min && e.max === i.max
}

function ID(e, i) {
    return Xv(e.x, i.x) && Xv(e.y, i.y)
}

function Kv(e, i) {
    return Math.round(e.min) === Math.round(i.min) && Math.round(e.max) === Math.round(i.max)
}

function _1(e, i) {
    return Kv(e.x, i.x) && Kv(e.y, i.y)
}

function Qv(e) {
    return ye(e.x) / ye(e.y)
}

function Fv(e, i) {
    return e.translate === i.translate && e.scale === i.scale && e.originPoint === i.originPoint
}

function mn(e) {
    return [e("x"), e("y")]
}

function WD(e, i, a) {
    let r = "";
    const l = e.x.translate / i.x,
        f = e.y.translate / i.y,
        c = a ? .z || 0;
    if ((l || f || c) && (r = `translate3d(${l}px, ${f}px, ${c}px) `), (i.x !== 1 || i.y !== 1) && (r += `scale(${1/i.x}, ${1/i.y}) `), a) {
        const {
            transformPerspective: m,
            rotate: y,
            pathRotation: g,
            rotateX: b,
            rotateY: S,
            skewX: w,
            skewY: R
        } = a;
        m && (r = `perspective(${m}px) ${r}`), y && (r += `rotate(${y}deg) `), g && (r += `rotate(${g}deg) `), b && (r += `rotateX(${b}deg) `), S && (r += `rotateY(${S}deg) `), w && (r += `skewX(${w}deg) `), R && (r += `skewY(${R}deg) `)
    }
    const h = e.x.scale * i.x,
        p = e.y.scale * i.y;
    return (h !== 1 || p !== 1) && (r += `scale(${h}, ${p})`), r || "none"
}
const V1 = ["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"],
    $D = V1.length,
    Zv = e => typeof e == "string" ? parseFloat(e) : e,
    Iv = e => typeof e == "number" || ot.test(e);

function JD(e, i, a, r, l, f) {
    l ? (e.opacity = zt(0, a.opacity ? ? 1, t4(r)), e.opacityExit = zt(i.opacity ? ? 1, 0, e4(r))) : f && (e.opacity = zt(i.opacity ? ? 1, a.opacity ? ? 1, r));
    for (let c = 0; c < $D; c++) {
        const h = V1[c];
        let p = Wv(i, h),
            m = Wv(a, h);
        if (p === void 0 && m === void 0) continue;
        p || (p = 0), m || (m = 0), p === 0 || m === 0 || Iv(p) === Iv(m) ? (e[h] = Math.max(zt(Zv(p), Zv(m), r), 0), (vn.test(m) || vn.test(p)) && (e[h] += "%")) : e[h] = m
    }(i.rotate || a.rotate) && (e.rotate = zt(i.rotate || 0, a.rotate || 0, r))
}

function Wv(e, i) {
    return e[i] !== void 0 ? e[i] : e.borderRadius
}
const t4 = z1(0, .5, Cx),
    e4 = z1(.5, .95, Qe);

function z1(e, i, a) {
    return r => r < e ? 0 : r > i ? 1 : a(ur(e, i, r))
}

function n4(e, i, a) {
    const r = le(e) ? e : Ks(e);
    return r.start(Jd("", r, i, a)), r.animation
}

function dr(e, i, a, r = {
    passive: !0
}) {
    return e.addEventListener(i, a, r), () => e.removeEventListener(i, a)
}
const i4 = (e, i) => e.depth - i.depth;
class s4 {
    constructor() {
        this.children = [], this.isDirty = !1
    }
    add(i) {
        Ud(this.children, i), this.isDirty = !0
    }
    remove(i) {
        dl(this.children, i), this.isDirty = !0
    }
    forEach(i) {
        this.isDirty && this.children.sort(i4), this.isDirty = !1, this.children.forEach(i)
    }
}

function a4(e, i) {
    const a = pe.now(),
        r = ({
            timestamp: l
        }) => {
            const f = l - a;
            f >= i && (Si(r), e(f - i))
        };
    return Lt.setup(r, !0), () => Si(r)
}

function sl(e) {
    return le(e) ? e.get() : e
}
class r4 {
    constructor() {
        this.members = []
    }
    add(i) {
        Ud(this.members, i);
        for (let a = this.members.length - 1; a >= 0; a--) {
            const r = this.members[a];
            if (r === i || r === this.lead || r === this.prevLead) continue;
            const l = r.instance;
            (!l || l.isConnected === !1) && !r.snapshot && (dl(this.members, r), r.unmount())
        }
        i.scheduleRender()
    }
    remove(i) {
        if (dl(this.members, i), i === this.prevLead && (this.prevLead = void 0), i === this.lead) {
            const a = this.members[this.members.length - 1];
            a && this.promote(a)
        }
    }
    relegate(i) {
        for (let a = this.members.indexOf(i) - 1; a >= 0; a--) {
            const r = this.members[a];
            if (r.isPresent !== !1 && r.instance ? .isConnected !== !1) return this.promote(r), !0
        }
        return !1
    }
    promote(i, a) {
        const r = this.lead;
        if (i !== r && (this.prevLead = r, this.lead = i, i.show(), r)) {
            r.updateSnapshot(), i.scheduleRender();
            const {
                layoutDependency: l
            } = r.options, {
                layoutDependency: f
            } = i.options;
            (l === void 0 || l !== f) && (i.resumeFrom = r, a && (r.preserveOpacity = !0), r.snapshot && (i.snapshot = r.snapshot, i.snapshot.latestValues = r.animationValues || r.latestValues), i.root ? .isUpdating && (i.isLayoutDirty = !0)), i.options.crossfade === !1 && r.hide()
        }
    }
    exitAnimationComplete() {
        this.members.forEach(i => {
            i.options.onExitComplete ? .(), i.resumingFrom ? .options.onExitComplete ? .()
        })
    }
    scheduleRender() {
        this.members.forEach(i => i.instance && i.scheduleRender(!1))
    }
    removeLeadSnapshot() {
        this.lead ? .snapshot && (this.lead.snapshot = void 0)
    }
}
const al = {
        hasAnimatedSinceResize: !0,
        hasEverUpdated: !1
    },
    Tf = ["", "X", "Y", "Z"],
    o4 = 1e3;
let l4 = 0;

function Ef(e, i, a, r) {
    const {
        latestValues: l
    } = i;
    l[e] && (a[e] = l[e], i.setStaticValue(e, 0), r && (r[e] = 0))
}

function L1(e) {
    if (e.hasCheckedOptimisedAppear = !0, e.root === e) return;
    const {
        visualElement: i
    } = e.options;
    if (!i) return;
    const a = s1(i);
    if (window.MotionHasOptimisedAnimation(a, "transform")) {
        const {
            layout: l,
            layoutId: f
        } = e.options;
        window.MotionCancelOptimisedAnimation(a, "transform", Lt, !(l || f))
    }
    const {
        parent: r
    } = e;
    r && !r.hasCheckedOptimisedAppear && L1(r)
}

function P1({
    attachResizeListener: e,
    defaultParent: i,
    measureScroll: a,
    checkIsScrollRoot: r,
    resetTransform: l
}) {
    return class {
        constructor(c = {}, h = i ? .()) {
            this.id = l4++, this.animationId = 0, this.animationCommitId = 0, this.children = new Set, this.options = {}, this.isTreeAnimating = !1, this.isAnimationBlocked = !1, this.isLayoutDirty = !1, this.isProjectionDirty = !1, this.isSharedProjectionDirty = !1, this.isTransformDirty = !1, this.updateManuallyBlocked = !1, this.updateBlockedByResize = !1, this.isUpdating = !1, this.isSVG = !1, this.needsReset = !1, this.shouldResetTransform = !1, this.hasCheckedOptimisedAppear = !1, this.treeScale = {
                x: 1,
                y: 1
            }, this.eventHandlers = new Map, this.hasTreeAnimated = !1, this.layoutVersion = 0, this.updateScheduled = !1, this.scheduleUpdate = () => this.update(), this.projectionUpdateScheduled = !1, this.checkUpdateFailed = () => {
                this.isUpdating && (this.isUpdating = !1, this.clearAllSnapshots())
            }, this.updateProjection = () => {
                this.projectionUpdateScheduled = !1, this.nodes.forEach(f4), this.nodes.forEach(g4), this.nodes.forEach(v4), this.nodes.forEach(d4)
            }, this.resolvedRelativeTargetAt = 0, this.linkedParentVersion = 0, this.hasProjected = !1, this.isVisible = !0, this.animationProgress = 0, this.sharedNodes = new Map, this.latestValues = c, this.root = h ? h.root || h : this, this.path = h ? [...h.path, h] : [], this.parent = h, this.depth = h ? h.depth + 1 : 0;
            for (let p = 0; p < this.path.length; p++) this.path[p].shouldResetTransform = !0;
            this.root === this && (this.nodes = new s4)
        }
        addEventListener(c, h) {
            return this.eventHandlers.has(c) || this.eventHandlers.set(c, new qd), this.eventHandlers.get(c).add(h)
        }
        notifyListeners(c, ...h) {
            const p = this.eventHandlers.get(c);
            p && p.notify(...h)
        }
        hasListeners(c) {
            return this.eventHandlers.has(c)
        }
        mount(c) {
            if (this.instance) return;
            this.isSVG = ah(c) && !cD(c), this.instance = c;
            const {
                layoutId: h,
                layout: p,
                visualElement: m
            } = this.options;
            if (m && !m.current && m.mount(c), this.root.nodes.add(this), this.parent && this.parent.children.add(this), this.root.hasTreeAnimated && (p || h) && (this.isLayoutDirty = !0), e) {
                let y, g = 0;
                const b = () => this.root.updateBlockedByResize = !1;
                Lt.read(() => {
                    g = window.innerWidth
                }), e(c, () => {
                    const S = window.innerWidth;
                    S !== g && (g = S, this.root.updateBlockedByResize = !0, y && y(), y = a4(b, 250), al.hasAnimatedSinceResize && (al.hasAnimatedSinceResize = !1, this.nodes.forEach(t0)))
                })
            }
            h && this.root.registerSharedNode(h, this), this.options.animate !== !1 && m && (h || p) && this.addEventListener("didUpdate", ({
                delta: y,
                hasLayoutChanged: g,
                hasRelativeLayoutChanged: b,
                layout: S
            }) => {
                if (this.isTreeAnimationBlocked()) {
                    this.target = void 0, this.relativeTarget = void 0;
                    return
                }
                const w = this.options.transition || m.getDefaultTransition() || T4,
                    {
                        onLayoutAnimationStart: R,
                        onLayoutAnimationComplete: C
                    } = m.getProps(),
                    D = !this.targetLayout || !_1(this.targetLayout, S),
                    N = !g && b;
                if (this.options.layoutRoot || this.resumeFrom || N || g && (D || !this.currentAnimation)) {
                    this.resumeFrom && (this.resumingFrom = this.resumeFrom, this.resumingFrom.resumingFrom = void 0);
                    const j = { ...$d(w, "layout"),
                        onPlay: R,
                        onComplete: C
                    };
                    (m.shouldReduceMotion || this.options.layoutRoot) && (j.delay = 0, j.type = !1), this.startAnimation(j), this.setAnimationOrigin(y, N, j.path)
                } else g || t0(this), this.isLead() && this.options.onExitComplete && this.options.onExitComplete();
                this.targetLayout = S
            })
        }
        unmount() {
            this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this);
            const c = this.getStack();
            c && c.remove(this), this.parent && this.parent.children.delete(this), this.instance = void 0, this.eventHandlers.clear(), Si(this.updateProjection)
        }
        blockUpdate() {
            this.updateManuallyBlocked = !0
        }
        unblockUpdate() {
            this.updateManuallyBlocked = !1
        }
        isUpdateBlocked() {
            return this.updateManuallyBlocked || this.updateBlockedByResize
        }
        isTreeAnimationBlocked() {
            return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || !1
        }
        startUpdate() {
            this.isUpdateBlocked() || (this.isUpdating = !0, this.nodes && this.nodes.forEach(b4), this.animationId++)
        }
        getTransformTemplate() {
            const {
                visualElement: c
            } = this.options;
            return c && c.getProps().transformTemplate
        }
        willUpdate(c = !0) {
            if (this.root.hasTreeAnimated = !0, this.root.isUpdateBlocked()) {
                this.options.onExitComplete && this.options.onExitComplete();
                return
            }
            if (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && L1(this), !this.root.isUpdating && this.root.startUpdate(), this.isLayoutDirty) return;
            this.isLayoutDirty = !0;
            for (let y = 0; y < this.path.length; y++) {
                const g = this.path[y];
                g.shouldResetTransform = !0, (typeof g.latestValues.x == "string" || typeof g.latestValues.y == "string") && (g.isLayoutDirty = !0), g.updateScroll("snapshot"), g.options.layoutRoot && g.willUpdate(!1)
            }
            const {
                layoutId: h,
                layout: p
            } = this.options;
            if (h === void 0 && !p) return;
            const m = this.getTransformTemplate();
            this.prevTransformTemplateValue = m ? m(this.latestValues, "") : void 0, this.updateSnapshot(), c && this.notifyListeners("willUpdate")
        }
        update() {
            if (this.updateScheduled = !1, this.isUpdateBlocked()) {
                const p = this.updateBlockedByResize;
                this.unblockUpdate(), this.updateBlockedByResize = !1, this.clearAllSnapshots(), p && this.nodes.forEach(m4), this.nodes.forEach($v);
                return
            }
            if (this.animationId <= this.animationCommitId) {
                this.nodes.forEach(Jv);
                return
            }
            this.animationCommitId = this.animationId, this.isUpdating ? (this.isUpdating = !1, this.nodes.forEach(p4), this.nodes.forEach(y4), this.nodes.forEach(u4), this.nodes.forEach(c4)) : this.nodes.forEach(Jv), this.clearAllSnapshots();
            const h = pe.now();
            oe.delta = bn(0, 1e3 / 60, h - oe.timestamp), oe.timestamp = h, oe.isProcessing = !0, pf.update.process(oe), pf.preRender.process(oe), pf.render.process(oe), oe.isProcessing = !1
        }
        didUpdate() {
            this.updateScheduled || (this.updateScheduled = !0, ih.read(this.scheduleUpdate))
        }
        clearAllSnapshots() {
            this.nodes.forEach(h4), this.sharedNodes.forEach(x4)
        }
        scheduleUpdateProjection() {
            this.projectionUpdateScheduled || (this.projectionUpdateScheduled = !0, Lt.preRender(this.updateProjection, !1, !0))
        }
        scheduleCheckAfterUnmount() {
            Lt.postRender(() => {
                this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed()
            })
        }
        updateSnapshot() {
            this.snapshot || !this.instance || (this.snapshot = this.measure(), this.snapshot && !ye(this.snapshot.measuredBox.x) && !ye(this.snapshot.measuredBox.y) && (this.snapshot = void 0))
        }
        updateLayout() {
            if (!this.instance || (this.updateScroll(), !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)) return;
            if (this.resumeFrom && !this.resumeFrom.instance)
                for (let p = 0; p < this.path.length; p++) this.path[p].updateScroll();
            const c = this.layout;
            this.layout = this.measure(!1), this.layoutVersion++, this.layoutCorrected || (this.layoutCorrected = $t()), this.isLayoutDirty = !1, this.projectionDelta = void 0, this.notifyListeners("measure", this.layout.layoutBox);
            const {
                visualElement: h
            } = this.options;
            h && h.notify("LayoutMeasure", this.layout.layoutBox, c ? c.layoutBox : void 0)
        }
        updateScroll(c = "measure") {
            let h = !!(this.options.layoutScroll && this.instance);
            if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === c && (h = !1), h && this.instance) {
                const p = r(this.instance);
                this.scroll = {
                    animationId: this.root.animationId,
                    phase: c,
                    isRoot: p,
                    offset: a(this.instance),
                    wasRoot: this.scroll ? this.scroll.isRoot : p
                }
            }
        }
        resetTransform() {
            if (!l) return;
            const c = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
                h = this.projectionDelta && !j1(this.projectionDelta),
                p = this.getTransformTemplate(),
                m = p ? p(this.latestValues, "") : void 0,
                y = m !== this.prevTransformTemplateValue;
            c && this.instance && (h || Xi(this.latestValues) || y) && (l(this.instance, m), this.shouldResetTransform = !1, this.scheduleRender())
        }
        measure(c = !0) {
            const h = this.measurePageBox();
            let p = this.removeElementScroll(h);
            return c && (p = this.removeTransform(p)), E4(p), {
                animationId: this.root.animationId,
                measuredBox: h,
                layoutBox: p,
                latestValues: {},
                source: this.id
            }
        }
        measurePageBox() {
            const {
                visualElement: c
            } = this.options;
            if (!c) return $t();
            const h = c.measureViewportBox();
            if (!(this.scroll ? .wasRoot || this.path.some(A4))) {
                const {
                    scroll: m
                } = this.root;
                m && (pn(h.x, m.offset.x), pn(h.y, m.offset.y))
            }
            return h
        }
        removeElementScroll(c) {
            const h = $t();
            if ($e(h, c), this.scroll ? .wasRoot) return h;
            for (let p = 0; p < this.path.length; p++) {
                const m = this.path[p],
                    {
                        scroll: y,
                        options: g
                    } = m;
                m !== this.root && y && g.layoutScroll && (y.wasRoot && $e(h, c), pn(h.x, y.offset.x), pn(h.y, y.offset.y))
            }
            return h
        }
        applyTransform(c, h = !1, p) {
            const m = p || $t();
            $e(m, c);
            for (let y = 0; y < this.path.length; y++) {
                const g = this.path[y];
                !h && g.options.layoutScroll && g.scroll && g !== g.root && (pn(m.x, -g.scroll.offset.x), pn(m.y, -g.scroll.offset.y)), Xi(g.latestValues) && il(m, g.latestValues, g.layout ? .layoutBox)
            }
            return Xi(this.latestValues) && il(m, this.latestValues, this.layout ? .layoutBox), m
        }
        removeTransform(c) {
            const h = $t();
            $e(h, c);
            for (let p = 0; p < this.path.length; p++) {
                const m = this.path[p];
                if (!Xi(m.latestValues)) continue;
                let y;
                m.instance && (cd(m.latestValues) && m.updateSnapshot(), y = $t(), $e(y, m.measurePageBox())), Gv(h, m.latestValues, m.snapshot ? .layoutBox, y)
            }
            return Xi(this.latestValues) && Gv(h, this.latestValues), h
        }
        setTargetDelta(c) {
            this.targetDelta = c, this.root.scheduleUpdateProjection(), this.isProjectionDirty = !0
        }
        setOptions(c) {
            this.options = { ...this.options,
                ...c,
                crossfade: c.crossfade !== void 0 ? c.crossfade : !0
            }
        }
        clearMeasurements() {
            this.scroll = void 0, this.layout = void 0, this.snapshot = void 0, this.prevTransformTemplateValue = void 0, this.targetDelta = void 0, this.target = void 0, this.isLayoutDirty = !1
        }
        forceRelativeParentToResolveTarget() {
            this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== oe.timestamp && this.relativeParent.resolveTargetDelta(!0)
        }
        resolveTargetDelta(c = !1) {
            const h = this.getLead();
            this.isProjectionDirty || (this.isProjectionDirty = h.isProjectionDirty), this.isTransformDirty || (this.isTransformDirty = h.isTransformDirty), this.isSharedProjectionDirty || (this.isSharedProjectionDirty = h.isSharedProjectionDirty);
            const p = !!this.resumingFrom || this !== h;
            if (!(c || p && this.isSharedProjectionDirty || this.isProjectionDirty || this.parent ? .isProjectionDirty || this.attemptToResolveRelativeTarget || this.root.updateBlockedByResize)) return;
            const {
                layout: y,
                layoutId: g
            } = this.options;
            if (!this.layout || !(y || g)) return;
            this.resolvedRelativeTargetAt = oe.timestamp;
            const b = this.getClosestProjectingParent();
            b && this.linkedParentVersion !== b.layoutVersion && !b.options.layoutRoot && this.removeRelativeTarget(), !this.targetDelta && !this.relativeTarget && (this.options.layoutAnchor !== !1 && b && b.layout ? this.createRelativeTarget(b, this.layout.layoutBox, b.layout.layoutBox) : this.removeRelativeTarget()), !(!this.relativeTarget && !this.targetDelta) && (this.target || (this.target = $t(), this.targetWithTransforms = $t()), this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target ? (this.forceRelativeParentToResolveTarget(), KD(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || void 0)) : this.targetDelta ? (this.resumingFrom ? this.applyTransform(this.layout.layoutBox, !1, this.target) : $e(this.target, this.layout.layoutBox), x1(this.target, this.targetDelta)) : $e(this.target, this.layout.layoutBox), this.attemptToResolveRelativeTarget && (this.attemptToResolveRelativeTarget = !1, this.options.layoutAnchor !== !1 && b && !!b.resumingFrom == !!this.resumingFrom && !b.options.layoutScroll && b.target && this.animationProgress !== 1 ? this.createRelativeTarget(b, this.target, b.target) : this.relativeParent = this.relativeTarget = void 0))
        }
        getClosestProjectingParent() {
            if (!(!this.parent || cd(this.parent.latestValues) || b1(this.parent.latestValues))) return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent()
        }
        isProjecting() {
            return !!((this.relativeTarget || this.targetDelta || this.options.layoutRoot) && this.layout)
        }
        createRelativeTarget(c, h, p) {
            this.relativeParent = c, this.linkedParentVersion = c.layoutVersion, this.forceRelativeParentToResolveTarget(), this.relativeTarget = $t(), this.relativeTargetOrigin = $t(), xl(this.relativeTargetOrigin, h, p, this.options.layoutAnchor || void 0), $e(this.relativeTarget, this.relativeTargetOrigin)
        }
        removeRelativeTarget() {
            this.relativeParent = this.relativeTarget = void 0
        }
        calcProjection() {
            const c = this.getLead(),
                h = !!this.resumingFrom || this !== c;
            let p = !0;
            if ((this.isProjectionDirty || this.parent ? .isProjectionDirty) && (p = !1), h && (this.isSharedProjectionDirty || this.isTransformDirty) && (p = !1), this.resolvedRelativeTargetAt === oe.timestamp && (p = !1), p) return;
            const {
                layout: m,
                layoutId: y
            } = this.options;
            if (this.isTreeAnimating = !!(this.parent && this.parent.isTreeAnimating || this.currentAnimation || this.pendingAnimation), this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0), !this.layout || !(m || y)) return;
            $e(this.layoutCorrected, this.layout.layoutBox);
            const g = this.treeScale.x,
                b = this.treeScale.y;
            SD(this.layoutCorrected, this.treeScale, this.path, h), c.layout && !c.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1) && (c.target = c.layout.layoutBox, c.targetWithTransforms = $t());
            const {
                target: S
            } = c;
            if (!S) {
                this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
                return
            }!this.projectionDelta || !this.prevProjectionDelta ? this.createProjectionDeltas() : (Pv(this.prevProjectionDelta.x, this.projectionDelta.x), Pv(this.prevProjectionDelta.y, this.projectionDelta.y)), sr(this.projectionDelta, this.layoutCorrected, S, this.latestValues), (this.treeScale.x !== g || this.treeScale.y !== b || !Fv(this.projectionDelta.x, this.prevProjectionDelta.x) || !Fv(this.projectionDelta.y, this.prevProjectionDelta.y)) && (this.hasProjected = !0, this.scheduleRender(), this.notifyListeners("projectionUpdate", S))
        }
        hide() {
            this.isVisible = !1
        }
        show() {
            this.isVisible = !0
        }
        scheduleRender(c = !0) {
            if (this.options.visualElement ? .scheduleRender(), c) {
                const h = this.getStack();
                h && h.scheduleRender()
            }
            this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0)
        }
        createProjectionDeltas() {
            this.prevProjectionDelta = Hs(), this.projectionDelta = Hs(), this.projectionDeltaWithTransform = Hs()
        }
        setAnimationOrigin(c, h = !1, p) {
            const m = this.snapshot,
                y = m ? m.latestValues : {},
                g = { ...this.latestValues
                },
                b = Hs();
            (!this.relativeParent || !this.relativeParent.options.layoutRoot) && (this.relativeTarget = this.relativeTargetOrigin = void 0), this.attemptToResolveRelativeTarget = !h;
            const S = $t(),
                w = m ? m.source : void 0,
                R = this.layout ? this.layout.source : void 0,
                C = w !== R,
                D = this.getStack(),
                N = !D || D.members.length <= 1,
                j = !!(C && !N && this.options.crossfade === !0 && !this.path.some(w4));
            this.animationProgress = 0;
            let L;
            const H = p ? .interpolateProjection(c);
            this.mixTargetDelta = X => {
                const I = X / 1e3,
                    B = H ? .(I);
                B ? (b.x.translate = B.x, b.x.scale = zt(c.x.scale, 1, I), b.x.origin = c.x.origin, b.x.originPoint = c.x.originPoint, b.y.translate = B.y, b.y.scale = zt(c.y.scale, 1, I), b.y.origin = c.y.origin, b.y.originPoint = c.y.originPoint) : (e0(b.x, c.x, I), e0(b.y, c.y, I)), this.setTargetDelta(b), this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout && (xl(S, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || void 0), S4(this.relativeTarget, this.relativeTargetOrigin, S, I), L && ID(this.relativeTarget, L) && (this.isProjectionDirty = !1), L || (L = $t()), $e(L, this.relativeTarget)), C && (this.animationValues = g, JD(g, y, this.latestValues, I, j, N)), B && B.rotate !== void 0 && (this.animationValues || (this.animationValues = g), this.animationValues.pathRotation = B.rotate), this.root.scheduleUpdateProjection(), this.scheduleRender(), this.animationProgress = I
            }, this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0)
        }
        startAnimation(c) {
            this.notifyListeners("animationStart"), this.currentAnimation ? .stop(), this.resumingFrom ? .currentAnimation ? .stop(), this.pendingAnimation && (Si(this.pendingAnimation), this.pendingAnimation = void 0), this.pendingAnimation = Lt.update(() => {
                al.hasAnimatedSinceResize = !0, this.motionValue || (this.motionValue = Ks(0)), this.motionValue.jump(0, !1), this.currentAnimation = n4(this.motionValue, [0, 1e3], { ...c,
                    velocity: 0,
                    isSync: !0,
                    onUpdate: h => {
                        this.mixTargetDelta(h), c.onUpdate && c.onUpdate(h)
                    },
                    onStop: () => {},
                    onComplete: () => {
                        c.onComplete && c.onComplete(), this.completeAnimation()
                    }
                }), this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation), this.pendingAnimation = void 0
            })
        }
        completeAnimation() {
            this.resumingFrom && (this.resumingFrom.currentAnimation = void 0, this.resumingFrom.preserveOpacity = void 0);
            const c = this.getStack();
            c && c.exitAnimationComplete(), this.resumingFrom = this.currentAnimation = this.animationValues = void 0, this.notifyListeners("animationComplete")
        }
        finishAnimation() {
            this.currentAnimation && (this.mixTargetDelta && this.mixTargetDelta(o4), this.currentAnimation.stop()), this.completeAnimation()
        }
        applyTransformsToTarget() {
            const c = this.getLead();
            let {
                targetWithTransforms: h,
                target: p,
                layout: m,
                latestValues: y
            } = c;
            if (!(!h || !p || !m)) {
                if (this !== c && this.layout && m && k1(this.options.animationType, this.layout.layoutBox, m.layoutBox)) {
                    p = this.target || $t();
                    const g = ye(this.layout.layoutBox.x);
                    p.x.min = c.target.x.min, p.x.max = p.x.min + g;
                    const b = ye(this.layout.layoutBox.y);
                    p.y.min = c.target.y.min, p.y.max = p.y.min + b
                }
                $e(h, p), il(h, y), sr(this.projectionDeltaWithTransform, this.layoutCorrected, h, y)
            }
        }
        registerSharedNode(c, h) {
            this.sharedNodes.has(c) || this.sharedNodes.set(c, new r4), this.sharedNodes.get(c).add(h);
            const m = h.options.initialPromotionConfig;
            h.promote({
                transition: m ? m.transition : void 0,
                preserveFollowOpacity: m && m.shouldPreserveFollowOpacity ? m.shouldPreserveFollowOpacity(h) : void 0
            })
        }
        isLead() {
            const c = this.getStack();
            return c ? c.lead === this : !0
        }
        getLead() {
            const {
                layoutId: c
            } = this.options;
            return c ? this.getStack() ? .lead || this : this
        }
        getPrevLead() {
            const {
                layoutId: c
            } = this.options;
            return c ? this.getStack() ? .prevLead : void 0
        }
        getStack() {
            const {
                layoutId: c
            } = this.options;
            if (c) return this.root.sharedNodes.get(c)
        }
        promote({
            needsReset: c,
            transition: h,
            preserveFollowOpacity: p
        } = {}) {
            const m = this.getStack();
            m && m.promote(this, p), c && (this.projectionDelta = void 0, this.needsReset = !0), h && this.setOptions({
                transition: h
            })
        }
        relegate() {
            const c = this.getStack();
            return c ? c.relegate(this) : !1
        }
        resetSkewAndRotation() {
            const {
                visualElement: c
            } = this.options;
            if (!c) return;
            let h = !1;
            const {
                latestValues: p
            } = c;
            if ((p.z || p.rotate || p.rotateX || p.rotateY || p.rotateZ || p.skewX || p.skewY) && (h = !0), !h) return;
            const m = {};
            p.z && Ef("z", c, m, this.animationValues);
            for (let y = 0; y < Tf.length; y++) Ef(`rotate${Tf[y]}`, c, m, this.animationValues), Ef(`skew${Tf[y]}`, c, m, this.animationValues);
            c.render();
            for (const y in m) c.setStaticValue(y, m[y]), this.animationValues && (this.animationValues[y] = m[y]);
            c.scheduleRender()
        }
        applyProjectionStyles(c, h) {
            if (!this.instance || this.isSVG) return;
            if (!this.isVisible) {
                c.visibility = "hidden";
                return
            }
            const p = this.getTransformTemplate();
            if (this.needsReset) {
                this.needsReset = !1, c.visibility = "", c.opacity = "", c.pointerEvents = sl(h ? .pointerEvents) || "", c.transform = p ? p(this.latestValues, "") : "none";
                return
            }
            const m = this.getLead();
            if (!this.projectionDelta || !this.layout || !m.target) {
                this.options.layoutId && (c.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1, c.pointerEvents = sl(h ? .pointerEvents) || ""), this.hasProjected && !Xi(this.latestValues) && (c.transform = p ? p({}, "") : "none", this.hasProjected = !1);
                return
            }
            c.visibility = "";
            const y = m.animationValues || m.latestValues;
            this.applyTransformsToTarget();
            let g = WD(this.projectionDeltaWithTransform, this.treeScale, y);
            p && (g = p(y, g)), c.transform = g;
            const {
                x: b,
                y: S
            } = this.projectionDelta;
            c.transformOrigin = `${b.origin*100}% ${S.origin*100}% 0`, m.animationValues ? c.opacity = m === this ? y.opacity ? ? this.latestValues.opacity ? ? 1 : this.preserveOpacity ? this.latestValues.opacity : y.opacityExit : c.opacity = m === this ? y.opacity !== void 0 ? y.opacity : "" : y.opacityExit !== void 0 ? y.opacityExit : 0;
            for (const w in dd) {
                if (y[w] === void 0) continue;
                const {
                    correct: R,
                    applyTo: C,
                    isCSSVariable: D
                } = dd[w], N = g === "none" ? y[w] : R(y[w], m);
                if (C) {
                    const j = C.length;
                    for (let L = 0; L < j; L++) c[C[L]] = N
                } else D ? this.options.visualElement.renderState.vars[w] = N : c[w] = N
            }
            this.options.layoutId && (c.pointerEvents = m === this ? sl(h ? .pointerEvents) || "" : "none")
        }
        clearSnapshot() {
            this.resumeFrom = this.snapshot = void 0
        }
        resetTree() {
            this.root.nodes.forEach(c => c.currentAnimation ? .stop()), this.root.nodes.forEach($v), this.root.sharedNodes.clear()
        }
    }
}

function u4(e) {
    e.updateLayout()
}

function c4(e) {
    const i = e.resumeFrom ? .snapshot || e.snapshot;
    if (e.isLead() && e.layout && i && e.hasListeners("didUpdate")) {
        const {
            layoutBox: a,
            measuredBox: r
        } = e.layout, {
            animationType: l
        } = e.options, f = i.source !== e.layout.source;
        if (l === "size") mn(y => {
            const g = f ? i.measuredBox[y] : i.layoutBox[y],
                b = ye(g);
            g.min = a[y].min, g.max = g.min + b
        });
        else if (l === "x" || l === "y") {
            const y = l === "x" ? "y" : "x";
            hd(f ? i.measuredBox[y] : i.layoutBox[y], a[y])
        } else k1(l, i.layoutBox, a) && mn(y => {
            const g = f ? i.measuredBox[y] : i.layoutBox[y],
                b = ye(a[y]);
            g.max = g.min + b, e.relativeTarget && !e.currentAnimation && (e.isProjectionDirty = !0, e.relativeTarget[y].max = e.relativeTarget[y].min + b)
        });
        const c = Hs();
        sr(c, a, i.layoutBox);
        const h = Hs();
        f ? sr(h, e.applyTransform(r, !0), i.measuredBox) : sr(h, a, i.layoutBox);
        const p = !j1(c);
        let m = !1;
        if (!e.resumeFrom) {
            const y = e.getClosestProjectingParent();
            if (y && !y.resumeFrom) {
                const {
                    snapshot: g,
                    layout: b
                } = y;
                if (g && b) {
                    const S = e.options.layoutAnchor || void 0,
                        w = $t();
                    xl(w, i.layoutBox, g.layoutBox, S);
                    const R = $t();
                    xl(R, a, b.layoutBox, S), _1(w, R) || (m = !0), y.options.layoutRoot && (e.relativeTarget = R, e.relativeTargetOrigin = w, e.relativeParent = y)
                }
            }
        }
        e.notifyListeners("didUpdate", {
            layout: a,
            snapshot: i,
            delta: h,
            layoutDelta: c,
            hasLayoutChanged: p,
            hasRelativeLayoutChanged: m
        })
    } else if (e.isLead()) {
        const {
            onExitComplete: a
        } = e.options;
        a && a()
    }
    e.options.transition = void 0
}

function f4(e) {
    e.parent && (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty), e.isSharedProjectionDirty || (e.isSharedProjectionDirty = !!(e.isProjectionDirty || e.parent.isProjectionDirty || e.parent.isSharedProjectionDirty)), e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty))
}

function d4(e) {
    e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1
}

function h4(e) {
    e.clearSnapshot()
}

function $v(e) {
    e.clearMeasurements()
}

function m4(e) {
    e.isLayoutDirty = !0, e.updateLayout()
}

function Jv(e) {
    e.isLayoutDirty = !1
}

function p4(e) {
    e.isAnimationBlocked && e.layout && !e.isLayoutDirty && (e.snapshot = e.layout, e.isLayoutDirty = !0)
}

function y4(e) {
    const {
        visualElement: i
    } = e.options;
    i && i.getProps().onBeforeLayoutMeasure && i.notify("BeforeLayoutMeasure"), e.resetTransform()
}

function t0(e) {
    e.finishAnimation(), e.targetDelta = e.relativeTarget = e.target = void 0, e.isProjectionDirty = !0
}

function g4(e) {
    e.resolveTargetDelta()
}

function v4(e) {
    e.calcProjection()
}

function b4(e) {
    e.resetSkewAndRotation()
}

function x4(e) {
    e.removeLeadSnapshot()
}

function e0(e, i, a) {
    e.translate = zt(i.translate, 0, a), e.scale = zt(i.scale, 1, a), e.origin = i.origin, e.originPoint = i.originPoint
}

function n0(e, i, a, r) {
    e.min = zt(i.min, a.min, r), e.max = zt(i.max, a.max, r)
}

function S4(e, i, a, r) {
    n0(e.x, i.x, a.x, r), n0(e.y, i.y, a.y, r)
}

function w4(e) {
    return e.animationValues && e.animationValues.opacityExit !== void 0
}
const T4 = {
        duration: .45,
        ease: [.4, 0, .1, 1]
    },
    i0 = e => typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e),
    s0 = i0("applewebkit/") && !i0("chrome/") ? Math.round : Qe;

function a0(e) {
    e.min = s0(e.min), e.max = s0(e.max)
}

function E4(e) {
    a0(e.x), a0(e.y)
}

function k1(e, i, a) {
    return e === "position" || e === "preserve-aspect" && !XD(Qv(i), Qv(a), .2)
}

function A4(e) {
    return e !== e.root && e.scroll ? .wasRoot
}
const R4 = P1({
        attachResizeListener: (e, i) => dr(e, "resize", i),
        measureScroll: () => ({
            x: document.documentElement.scrollLeft || document.body ? .scrollLeft || 0,
            y: document.documentElement.scrollTop || document.body ? .scrollTop || 0
        }),
        checkIsScrollRoot: () => !0
    }),
    Af = {
        current: void 0
    },
    B1 = P1({
        measureScroll: e => ({
            x: e.scrollLeft,
            y: e.scrollTop
        }),
        defaultParent: () => {
            if (!Af.current) {
                const e = new R4({});
                e.mount(window), e.setOptions({
                    layoutScroll: !0
                }), Af.current = e
            }
            return Af.current
        },
        resetTransform: (e, i) => {
            e.style.transform = i !== void 0 ? i : "none"
        },
        checkIsScrollRoot: e => window.getComputedStyle(e).position === "fixed"
    }),
    ch = T.createContext({
        transformPagePoint: e => e,
        isStatic: !1,
        reducedMotion: "never"
    });

function r0(e, i) {
    if (typeof e == "function") return e(i);
    e != null && (e.current = i)
}

function C4(...e) {
    return i => {
        let a = !1;
        const r = e.map(l => {
            const f = r0(l, i);
            return !a && typeof f == "function" && (a = !0), f
        });
        if (a) return () => {
            for (let l = 0; l < r.length; l++) {
                const f = r[l];
                typeof f == "function" ? f() : r0(e[l], null)
            }
        }
    }
}

function M4(...e) {
    return T.useCallback(C4(...e), e)
}
class O4 extends T.Component {
    getSnapshotBeforeUpdate(i) {
        const a = this.props.childRef.current;
        if ($o(a) && i.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            const r = a.offsetParent,
                l = $o(r) && r.offsetWidth || 0,
                f = $o(r) && r.offsetHeight || 0,
                c = getComputedStyle(a),
                h = this.props.sizeRef.current;
            h.height = parseFloat(c.height), h.width = parseFloat(c.width), h.top = a.offsetTop, h.left = a.offsetLeft, h.right = l - h.width - h.left, h.bottom = f - h.height - h.top, h.direction = c.direction
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function D4({
    children: e,
    isPresent: i,
    anchorX: a,
    anchorY: r,
    root: l,
    pop: f
}) {
    const c = T.useId(),
        h = T.useRef(null),
        p = T.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            direction: "ltr"
        }),
        {
            nonce: m
        } = T.useContext(ch),
        y = e.props ? .ref ? ? e ? .ref,
        g = M4(h, y);
    return T.useInsertionEffect(() => {
        const {
            width: b,
            height: S,
            top: w,
            left: R,
            right: C,
            bottom: D,
            direction: N
        } = p.current;
        if (i || f === !1 || !h.current || !b || !S) return;
        const j = N === "rtl",
            L = a === "left" ? j ? `right: ${C}` : `left: ${R}` : j ? `left: ${R}` : `right: ${C}`,
            H = r === "bottom" ? `bottom: ${D}` : `top: ${w}`;
        h.current.dataset.motionPopId = c;
        const X = document.createElement("style");
        m && (X.nonce = m);
        const I = l ? ? document.head;
        return I.appendChild(X), X.sheet && X.sheet.insertRule(`
          [data-motion-pop-id="${c}"] {
            position: absolute !important;
            width: ${b}px !important;
            height: ${S}px !important;
            ${L}px !important;
            ${H}px !important;
          }
        `), () => {
            h.current ? .removeAttribute("data-motion-pop-id"), I.contains(X) && I.removeChild(X)
        }
    }, [i]), E.jsx(O4, {
        isPresent: i,
        childRef: h,
        sizeRef: p,
        pop: f,
        children: f === !1 ? e : T.cloneElement(e, {
            ref: g
        })
    })
}
const N4 = ({
    children: e,
    initial: i,
    isPresent: a,
    onExitComplete: r,
    custom: l,
    presenceAffectsLayout: f,
    mode: c,
    anchorX: h,
    anchorY: p,
    root: m
}) => {
    const y = Bd(j4),
        g = T.useId();
    let b = !0,
        S = T.useMemo(() => (b = !1, {
            id: g,
            initial: i,
            isPresent: a,
            custom: l,
            onExitComplete: w => {
                y.set(w, !0);
                for (const R of y.values())
                    if (!R) return;
                r && r()
            },
            register: w => (y.set(w, !1), () => y.delete(w))
        }), [a, y, r]);
    return f && b && (S = { ...S
    }), T.useMemo(() => {
        y.forEach((w, R) => y.set(R, !1))
    }, [a]), T.useEffect(() => {
        !a && !y.size && r && r()
    }, [a]), e = E.jsx(D4, {
        pop: c === "popLayout",
        isPresent: a,
        anchorX: h,
        anchorY: p,
        root: m,
        children: e
    }), E.jsx(Pl.Provider, {
        value: S,
        children: e
    })
};

function j4() {
    return new Map
}

function U1(e = !0) {
    const i = T.useContext(Pl);
    if (i === null) return [!0, null];
    const {
        isPresent: a,
        onExitComplete: r,
        register: l
    } = i, f = T.useId();
    T.useEffect(() => {
        if (e) return l(f)
    }, [e]);
    const c = T.useCallback(() => e && r && r(f), [f, r, e]);
    return !a && r ? [!1, c] : [!0]
}
const Xo = e => e.key || "";

function o0(e) {
    const i = [];
    return T.Children.forEach(e, a => {
        T.isValidElement(a) && i.push(a)
    }), i
}
const _4 = ({
        children: e,
        custom: i,
        initial: a = !0,
        onExitComplete: r,
        presenceAffectsLayout: l = !0,
        mode: f = "sync",
        propagate: c = !1,
        anchorX: h = "left",
        anchorY: p = "top",
        root: m
    }) => {
        const [y, g] = U1(c), b = T.useMemo(() => o0(e), [e]), S = c && !y ? [] : b.map(Xo), w = T.useRef(!0), R = T.useRef(b), C = Bd(() => new Map), D = T.useRef(new Set), [N, j] = T.useState(b), [L, H] = T.useState(b);
        px(() => {
            w.current = !1, R.current = b;
            for (let B = 0; B < L.length; B++) {
                const Z = Xo(L[B]);
                S.includes(Z) ? (C.delete(Z), D.current.delete(Z)) : C.get(Z) !== !0 && C.set(Z, !1)
            }
        }, [L, S.length, S.join("-")]);
        const X = [];
        if (b !== N) {
            let B = [...b];
            for (let Z = 0; Z < L.length; Z++) {
                const W = L[Z],
                    at = Xo(W);
                S.includes(at) || (B.splice(Z, 0, W), X.push(W))
            }
            return f === "wait" && X.length && (B = X), H(o0(B)), j(b), null
        }
        const {
            forceRender: I
        } = T.useContext(kd);
        return E.jsx(E.Fragment, {
            children: L.map(B => {
                const Z = Xo(B),
                    W = c && !y ? !1 : b === L || S.includes(Z),
                    at = () => {
                        if (D.current.has(Z)) return;
                        if (C.has(Z)) D.current.add(Z), C.set(Z, !0);
                        else return;
                        let st = !0;
                        C.forEach(yt => {
                            yt || (st = !1)
                        }), st && (I ? .(), H(R.current), c && g ? .(), r && r())
                    };
                return E.jsx(N4, {
                    isPresent: W,
                    initial: !w.current || a ? void 0 : !1,
                    custom: i,
                    presenceAffectsLayout: l,
                    mode: f,
                    root: m,
                    onExitComplete: W ? void 0 : at,
                    anchorX: h,
                    anchorY: p,
                    children: B
                }, Z)
            })
        })
    },
    H1 = T.createContext({
        strict: !1
    }),
    l0 = {
        animation: ["animate", "variants", "whileHover", "whileTap", "exit", "whileInView", "whileFocus", "whileDrag"],
        exit: ["exit"],
        drag: ["drag", "dragControls"],
        focus: ["whileFocus"],
        hover: ["whileHover", "onHoverStart", "onHoverEnd"],
        tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
        pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
        inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
        layout: ["layout", "layoutId"]
    };
let u0 = !1;

function V4() {
    if (u0) return;
    const e = {};
    for (const i in l0) e[i] = {
        isEnabled: a => l0[i].some(r => !!a[r])
    };
    y1(e), u0 = !0
}

function q1() {
    return V4(), gD()
}

function z4(e) {
    const i = q1();
    for (const a in e) i[a] = { ...i[a],
        ...e[a]
    };
    y1(i)
}
const L4 = new Set(["animate", "exit", "variants", "initial", "style", "values", "variants", "transition", "transformTemplate", "custom", "inherit", "onBeforeLayoutMeasure", "onAnimationStart", "onAnimationComplete", "onUpdate", "onDragStart", "onDrag", "onDragEnd", "onMeasureDragConstraints", "onDirectionLock", "onDragTransitionEnd", "_dragX", "_dragY", "onHoverStart", "onHoverEnd", "onViewportEnter", "onViewportLeave", "globalTapTarget", "propagate", "ignoreStrict", "viewport"]);

function Sl(e) {
    return e.startsWith("while") || e.startsWith("drag") && e !== "draggable" || e.startsWith("layout") || e.startsWith("onTap") || e.startsWith("onPan") || e.startsWith("onLayout") || L4.has(e)
}
let G1 = e => !Sl(e);

function P4(e) {
    typeof e == "function" && (G1 = i => i.startsWith("on") ? !Sl(i) : e(i))
}
try {
    P4(require("@emotion/is-prop-valid").default)
} catch {}

function k4(e, i, a) {
    const r = {};
    for (const l in e) l === "values" && typeof e.values == "object" || le(e[l]) || (G1(l) || a === !0 && Sl(l) || !i && !Sl(l) || e.draggable && l.startsWith("onDrag")) && (r[l] = e[l]);
    return r
}
const Hl = T.createContext({});

function B4(e, i) {
    if (Ul(e)) {
        const {
            initial: a,
            animate: r
        } = e;
        return {
            initial: a === !1 || fr(a) ? a : void 0,
            animate: fr(r) ? r : void 0
        }
    }
    return e.inherit !== !1 ? i : {}
}

function U4(e) {
    const {
        initial: i,
        animate: a
    } = B4(e, T.useContext(Hl));
    return T.useMemo(() => ({
        initial: i,
        animate: a
    }), [c0(i), c0(a)])
}

function c0(e) {
    return Array.isArray(e) ? e.join(" ") : e
}
const fh = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
});

function Y1(e, i, a) {
    for (const r in i) !le(i[r]) && !T1(r, a) && (e[r] = i[r])
}

function H4({
    transformTemplate: e
}, i) {
    return T.useMemo(() => {
        const a = fh();
        return lh(a, i, e), Object.assign({}, a.vars, a.style)
    }, [i])
}

function q4(e, i) {
    const a = e.style || {},
        r = {};
    return Y1(r, a, e), Object.assign(r, H4(e, i)), r
}

function G4(e, i) {
    const a = {},
        r = q4(e, i);
    return e.drag && e.dragListener !== !1 && (a.draggable = !1, r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none", r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag==="x"?"y":"x"}`), e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (a.tabIndex = 0), a.style = r, a
}
const X1 = () => ({ ...fh(),
    attrs: {}
});

function Y4(e, i, a, r) {
    const l = T.useMemo(() => {
        const f = X1();
        return E1(f, i, R1(r), e.transformTemplate, e.style), { ...f.attrs,
            style: { ...f.style
            }
        }
    }, [i]);
    if (e.style) {
        const f = {};
        Y1(f, e.style, e), l.style = { ...f,
            ...l.style
        }
    }
    return l
}
const X4 = ["animate", "circle", "defs", "desc", "ellipse", "g", "image", "line", "filter", "marker", "mask", "metadata", "path", "pattern", "polygon", "polyline", "rect", "stop", "switch", "symbol", "svg", "text", "tspan", "use", "view"];

function dh(e) {
    return typeof e != "string" || e.includes("-") ? !1 : !!(X4.indexOf(e) > -1 || /[A-Z]/u.test(e))
}

function K4(e, i, a, {
    latestValues: r
}, l, f = !1, c) {
    const p = (c ? ? dh(e) ? Y4 : G4)(i, r, l, e),
        m = k4(i, typeof e == "string", f),
        y = e !== T.Fragment ? { ...m,
            ...p,
            ref: a
        } : {},
        {
            children: g
        } = i,
        b = T.useMemo(() => le(g) ? g.get() : g, [g]);
    return T.createElement(e, { ...y,
        children: b
    })
}

function Q4({
    scrapeMotionValuesFromProps: e,
    createRenderState: i
}, a, r, l) {
    return {
        latestValues: F4(a, r, l, e),
        renderState: i()
    }
}

function F4(e, i, a, r) {
    const l = {},
        f = r(e, {});
    for (const b in f) l[b] = sl(f[b]);
    let {
        initial: c,
        animate: h
    } = e;
    const p = Ul(e),
        m = m1(e);
    i && m && !p && e.inherit !== !1 && (c === void 0 && (c = i.initial), h === void 0 && (h = i.animate));
    let y = a ? a.initial === !1 : !1;
    y = y || c === !1;
    const g = y ? h : c;
    if (g && typeof g != "boolean" && !Bl(g)) {
        const b = Array.isArray(g) ? g : [g];
        for (let S = 0; S < b.length; S++) {
            const w = th(e, b[S]);
            if (w) {
                const {
                    transitionEnd: R,
                    transition: C,
                    ...D
                } = w;
                for (const N in D) {
                    let j = D[N];
                    if (Array.isArray(j)) {
                        const L = y ? j.length - 1 : 0;
                        j = j[L]
                    }
                    j !== null && (l[N] = j)
                }
                for (const N in R) l[N] = R[N]
            }
        }
    }
    return l
}
const K1 = e => (i, a) => {
        const r = T.useContext(Hl),
            l = T.useContext(Pl),
            f = () => Q4(e, i, r, l);
        return a ? f() : Bd(f)
    },
    Z4 = K1({
        scrapeMotionValuesFromProps: uh,
        createRenderState: fh
    }),
    I4 = K1({
        scrapeMotionValuesFromProps: C1,
        createRenderState: X1
    }),
    W4 = Symbol.for("motionComponentSymbol");

function $4(e, i, a) {
    const r = T.useRef(a);
    T.useInsertionEffect(() => {
        r.current = a
    });
    const l = T.useRef(null);
    return T.useCallback(f => {
        f && e.onMount ? .(f), i && (f ? i.mount(f) : i.unmount());
        const c = r.current;
        if (typeof c == "function")
            if (f) {
                const h = c(f);
                typeof h == "function" && (l.current = h)
            } else l.current ? (l.current(), l.current = null) : c(f);
        else c && (c.current = f)
    }, [i])
}
const Q1 = T.createContext({});

function ks(e) {
    return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current")
}

function J4(e, i, a, r, l, f) {
    const {
        visualElement: c
    } = T.useContext(Hl), h = T.useContext(H1), p = T.useContext(Pl), m = T.useContext(ch), y = m.reducedMotion, g = m.skipAnimations, b = T.useRef(null), S = T.useRef(!1);
    r = r || h.renderer, !b.current && r && (b.current = r(e, {
        visualState: i,
        parent: c,
        props: a,
        presenceContext: p,
        blockInitialAnimation: p ? p.initial === !1 : !1,
        reducedMotionConfig: y,
        skipAnimations: g,
        isSVG: f
    }), S.current && b.current && (b.current.manuallyAnimateOnMount = !0));
    const w = b.current,
        R = T.useContext(Q1);
    w && !w.projection && l && (w.type === "html" || w.type === "svg") && t3(b.current, a, l, R);
    const C = T.useRef(!1);
    T.useInsertionEffect(() => {
        w && C.current && w.update(a, p)
    });
    const D = a[i1],
        N = T.useRef(!!D && typeof window < "u" && !window.MotionHandoffIsComplete ? .(D) && window.MotionHasOptimisedAnimation ? .(D));
    return px(() => {
        S.current = !0, w && (C.current = !0, window.MotionIsMounted = !0, w.updateFeatures(), w.scheduleRenderMicrotask(), N.current && w.animationState && w.animationState.animateChanges())
    }), T.useEffect(() => {
        w && (!N.current && w.animationState && w.animationState.animateChanges(), N.current && (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete ? .(D)
        }), N.current = !1), w.enteringChildren = void 0)
    }), w
}

function t3(e, i, a, r) {
    const {
        layoutId: l,
        layout: f,
        drag: c,
        dragConstraints: h,
        layoutScroll: p,
        layoutRoot: m,
        layoutAnchor: y,
        layoutCrossfade: g
    } = i;
    e.projection = new a(e.latestValues, i["data-framer-portal-id"] ? void 0 : F1(e.parent)), e.projection.setOptions({
        layoutId: l,
        layout: f,
        alwaysMeasureLayout: !!c || h && ks(h),
        visualElement: e,
        animationType: typeof f == "string" ? f : "both",
        initialPromotionConfig: r,
        crossfade: g,
        layoutScroll: p,
        layoutRoot: m,
        layoutAnchor: y
    })
}

function F1(e) {
    if (e) return e.options.allowProjection !== !1 ? e.projection : F1(e.parent)
}

function Rf(e, {
    forwardMotionProps: i = !1,
    type: a
} = {}, r, l) {
    r && z4(r);
    const f = a ? a === "svg" : dh(e),
        c = f ? I4 : Z4;

    function h(m, y) {
        let g;
        const b = { ...T.useContext(ch),
                ...m,
                layoutId: e3(m)
            },
            {
                isStatic: S
            } = b,
            w = U4(m),
            R = c(m, S);
        if (!S && typeof window < "u") {
            n3();
            const C = i3(b);
            g = C.MeasureLayout, w.visualElement = J4(e, R, b, l, C.ProjectionNode, f)
        }
        return E.jsxs(Hl.Provider, {
            value: w,
            children: [g && w.visualElement ? E.jsx(g, {
                visualElement: w.visualElement,
                ...b
            }) : null, K4(e, m, $4(R, w.visualElement, y), R, S, i, f)]
        })
    }
    h.displayName = `motion.${typeof e=="string"?e:`create(${e.displayName??e.name??""})`}`;
    const p = T.forwardRef(h);
    return p[W4] = e, p
}

function e3({
    layoutId: e
}) {
    const i = T.useContext(kd).id;
    return i && e !== void 0 ? i + "-" + e : e
}

function n3(e, i) {
    T.useContext(H1).strict
}

function i3(e) {
    const i = q1(),
        {
            drag: a,
            layout: r
        } = i;
    if (!a && !r) return {};
    const l = { ...a,
        ...r
    };
    return {
        MeasureLayout: a ? .isEnabled(e) || r ? .isEnabled(e) ? l.MeasureLayout : void 0,
        ProjectionNode: l.ProjectionNode
    }
}

function s3(e, i) {
    if (typeof Proxy > "u") return Rf;
    const a = new Map,
        r = (f, c) => Rf(f, c, e, i),
        l = (f, c) => r(f, c);
    return new Proxy(l, {
        get: (f, c) => c === "create" ? r : (a.has(c) || a.set(c, Rf(c, void 0, e, i)), a.get(c))
    })
}
const a3 = (e, i) => i.isSVG ? ? dh(e) ? new VD(i) : new MD(i, {
    allowProjection: e !== T.Fragment
});
class r3 extends Ti {
    constructor(i) {
        super(i), i.animationState || (i.animationState = BD(i))
    }
    updateAnimationControlsSubscription() {
        const {
            animate: i
        } = this.node.getProps();
        Bl(i) && (this.unmountControls = i.subscribe(this.node))
    }
    mount() {
        this.updateAnimationControlsSubscription()
    }
    update() {
        const {
            animate: i
        } = this.node.getProps(), {
            animate: a
        } = this.node.prevProps || {};
        i !== a && this.updateAnimationControlsSubscription()
    }
    unmount() {
        this.node.animationState.reset(), this.unmountControls ? .()
    }
}
let o3 = 0;
class l3 extends Ti {
    constructor() {
        super(...arguments), this.id = o3++, this.isExitComplete = !1
    }
    update() {
        if (!this.node.presenceContext) return;
        const {
            isPresent: i,
            onExitComplete: a
        } = this.node.presenceContext, {
            isPresent: r
        } = this.node.prevPresenceContext || {};
        if (!this.node.animationState || i === r) return;
        if (i && r === !1) {
            if (this.isExitComplete) {
                const {
                    initial: f,
                    custom: c
                } = this.node.getProps();
                if (typeof f == "string" || typeof f == "object" && f !== null && !Array.isArray(f)) {
                    const h = Zi(this.node, f, c);
                    if (h) {
                        const {
                            transition: p,
                            transitionEnd: m,
                            ...y
                        } = h;
                        for (const g in y) this.node.getValue(g) ? .jump(y[g])
                    }
                }
                this.node.animationState.reset(), this.node.animationState.animateChanges()
            } else this.node.animationState.setActive("exit", !1);
            this.isExitComplete = !1;
            return
        }
        const l = this.node.animationState.setActive("exit", !i);
        a && !i && l.then(() => {
            this.isExitComplete = !0, a(this.id)
        })
    }
    mount() {
        const {
            register: i,
            onExitComplete: a
        } = this.node.presenceContext || {};
        a && a(this.id), i && (this.unmount = i(this.id))
    }
    unmount() {}
}
const u3 = {
    animation: {
        Feature: r3
    },
    exit: {
        Feature: l3
    }
};

function xr(e) {
    return {
        point: {
            x: e.pageX,
            y: e.pageY
        }
    }
}
const c3 = e => i => sh(i) && e(i, xr(i));

function ar(e, i, a, r) {
    return dr(e, i, c3(a), r)
}
const Z1 = ({
        current: e
    }) => e ? e.ownerDocument.defaultView : null,
    f0 = (e, i) => Math.abs(e - i);

function f3(e, i) {
    const a = f0(e.x, i.x),
        r = f0(e.y, i.y);
    return Math.sqrt(a ** 2 + r ** 2)
}
const d0 = new Set(["auto", "scroll"]);
class I1 {
    constructor(i, a, {
        transformPagePoint: r,
        contextWindow: l = window,
        dragSnapToOrigin: f = !1,
        distanceThreshold: c = 3,
        element: h
    } = {}) {
        if (this.startEvent = null, this.lastMoveEvent = null, this.lastMoveEventInfo = null, this.lastRawMoveEventInfo = null, this.handlers = {}, this.contextWindow = window, this.scrollPositions = new Map, this.removeScrollListeners = null, this.onElementScroll = S => {
                this.handleScroll(S.target)
            }, this.onWindowScroll = () => {
                this.handleScroll(window)
            }, this.updatePoint = () => {
                if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                this.lastRawMoveEventInfo && (this.lastMoveEventInfo = Ko(this.lastRawMoveEventInfo, this.transformPagePoint));
                const S = Cf(this.lastMoveEventInfo, this.history),
                    w = this.startEvent !== null,
                    R = f3(S.offset, {
                        x: 0,
                        y: 0
                    }) >= this.distanceThreshold;
                if (!w && !R) return;
                const {
                    point: C
                } = S, {
                    timestamp: D
                } = oe;
                this.history.push({ ...C,
                    timestamp: D
                });
                const {
                    onStart: N,
                    onMove: j
                } = this.handlers;
                w || (N && N(this.lastMoveEvent, S), this.startEvent = this.lastMoveEvent), j && j(this.lastMoveEvent, S)
            }, this.handlePointerMove = (S, w) => {
                this.lastMoveEvent = S, this.lastRawMoveEventInfo = w, this.lastMoveEventInfo = Ko(w, this.transformPagePoint), Lt.update(this.updatePoint, !0)
            }, this.handlePointerUp = (S, w) => {
                this.end();
                const {
                    onEnd: R,
                    onSessionEnd: C,
                    resumeAnimation: D
                } = this.handlers;
                if ((this.dragSnapToOrigin || !this.startEvent) && D && D(), !(this.lastMoveEvent && this.lastMoveEventInfo)) return;
                const N = Cf(S.type === "pointercancel" ? this.lastMoveEventInfo : Ko(w, this.transformPagePoint), this.history);
                this.startEvent && R && R(S, N), C && C(S, N)
            }, !sh(i)) return;
        this.dragSnapToOrigin = f, this.handlers = a, this.transformPagePoint = r, this.distanceThreshold = c, this.contextWindow = l || window;
        const p = xr(i),
            m = Ko(p, this.transformPagePoint),
            {
                point: y
            } = m,
            {
                timestamp: g
            } = oe;
        this.history = [{ ...y,
            timestamp: g
        }];
        const {
            onSessionStart: b
        } = a;
        b && b(i, Cf(m, this.history)), this.removeListeners = gr(ar(this.contextWindow, "pointermove", this.handlePointerMove), ar(this.contextWindow, "pointerup", this.handlePointerUp), ar(this.contextWindow, "pointercancel", this.handlePointerUp)), h && this.startScrollTracking(h)
    }
    startScrollTracking(i) {
        let a = i.parentElement;
        for (; a;) {
            const r = getComputedStyle(a);
            (d0.has(r.overflowX) || d0.has(r.overflowY)) && this.scrollPositions.set(a, {
                x: a.scrollLeft,
                y: a.scrollTop
            }), a = a.parentElement
        }
        this.scrollPositions.set(window, {
            x: window.scrollX,
            y: window.scrollY
        }), window.addEventListener("scroll", this.onElementScroll, {
            capture: !0
        }), window.addEventListener("scroll", this.onWindowScroll), this.removeScrollListeners = () => {
            window.removeEventListener("scroll", this.onElementScroll, {
                capture: !0
            }), window.removeEventListener("scroll", this.onWindowScroll)
        }
    }
    handleScroll(i) {
        const a = this.scrollPositions.get(i);
        if (!a) return;
        const r = i === window,
            l = r ? {
                x: window.scrollX,
                y: window.scrollY
            } : {
                x: i.scrollLeft,
                y: i.scrollTop
            },
            f = {
                x: l.x - a.x,
                y: l.y - a.y
            };
        f.x === 0 && f.y === 0 || (r ? this.lastMoveEventInfo && (this.lastMoveEventInfo.point.x += f.x, this.lastMoveEventInfo.point.y += f.y) : this.history.length > 0 && (this.history[0].x -= f.x, this.history[0].y -= f.y), this.scrollPositions.set(i, l), Lt.update(this.updatePoint, !0))
    }
    updateHandlers(i) {
        this.handlers = i
    }
    end() {
        this.removeListeners && this.removeListeners(), this.removeScrollListeners && this.removeScrollListeners(), this.scrollPositions.clear(), Si(this.updatePoint)
    }
}

function Ko(e, i) {
    return i ? {
        point: i(e.point)
    } : e
}

function h0(e, i) {
    return {
        x: e.x - i.x,
        y: e.y - i.y
    }
}

function Cf({
    point: e
}, i) {
    return {
        point: e,
        delta: h0(e, W1(i)),
        offset: h0(e, d3(i)),
        velocity: h3(i, .1)
    }
}

function d3(e) {
    return e[0]
}

function W1(e) {
    return e[e.length - 1]
}

function h3(e, i) {
    if (e.length < 2) return {
        x: 0,
        y: 0
    };
    let a = e.length - 1,
        r = null;
    const l = W1(e);
    for (; a >= 0 && (r = e[a], !(l.timestamp - r.timestamp > ze(i)));) a--;
    if (!r) return {
        x: 0,
        y: 0
    };
    r === e[0] && e.length > 2 && l.timestamp - r.timestamp > ze(i) * 2 && (r = e[1]);
    const f = Ke(l.timestamp - r.timestamp);
    if (f === 0) return {
        x: 0,
        y: 0
    };
    const c = {
        x: (l.x - r.x) / f,
        y: (l.y - r.y) / f
    };
    return c.x === 1 / 0 && (c.x = 0), c.y === 1 / 0 && (c.y = 0), c
}

function m3(e, {
    min: i,
    max: a
}, r) {
    return i !== void 0 && e < i ? e = r ? zt(i, e, r.min) : Math.max(e, i) : a !== void 0 && e > a && (e = r ? zt(a, e, r.max) : Math.min(e, a)), e
}

function m0(e, i, a) {
    return {
        min: i !== void 0 ? e.min + i : void 0,
        max: a !== void 0 ? e.max + a - (e.max - e.min) : void 0
    }
}

function p3(e, {
    top: i,
    left: a,
    bottom: r,
    right: l
}) {
    return {
        x: m0(e.x, a, l),
        y: m0(e.y, i, r)
    }
}

function p0(e, i) {
    let a = i.min - e.min,
        r = i.max - e.max;
    return i.max - i.min < e.max - e.min && ([a, r] = [r, a]), {
        min: a,
        max: r
    }
}

function y3(e, i) {
    return {
        x: p0(e.x, i.x),
        y: p0(e.y, i.y)
    }
}

function g3(e, i) {
    let a = .5;
    const r = ye(e),
        l = ye(i);
    return l > r ? a = ur(i.min, i.max - r, e.min) : r > l && (a = ur(e.min, e.max - l, i.min)), bn(0, 1, a)
}

function v3(e, i) {
    const a = {};
    return i.min !== void 0 && (a.min = i.min - e.min), i.max !== void 0 && (a.max = i.max - e.min), a
}
const md = .35;

function b3(e = md) {
    return e === !1 ? e = 0 : e === !0 && (e = md), {
        x: y0(e, "left", "right"),
        y: y0(e, "top", "bottom")
    }
}

function y0(e, i, a) {
    return {
        min: g0(e, i),
        max: g0(e, a)
    }
}

function g0(e, i) {
    return typeof e == "number" ? e : e[i] || 0
}
const x3 = new WeakMap;
class S3 {
    constructor(i) {
        this.openDragLock = null, this.isDragging = !1, this.currentDirection = null, this.originPoint = {
            x: 0,
            y: 0
        }, this.constraints = !1, this.hasMutatedConstraints = !1, this.elastic = $t(), this.latestPointerEvent = null, this.latestPanInfo = null, this.visualElement = i
    }
    start(i, {
        snapToCursor: a = !1,
        distanceThreshold: r
    } = {}) {
        const {
            presenceContext: l
        } = this.visualElement;
        if (l && l.isPresent === !1) return;
        const f = g => {
                a && this.snapToCursor(xr(g).point), this.stopAnimation()
            },
            c = (g, b) => {
                const {
                    drag: S,
                    dragPropagation: w,
                    onDragStart: R
                } = this.getProps();
                if (S && !w && (this.openDragLock && this.openDragLock(), this.openDragLock = QO(S), !this.openDragLock)) return;
                this.latestPointerEvent = g, this.latestPanInfo = b, this.isDragging = !0, this.currentDirection = null, this.resolveConstraints(), this.visualElement.projection && (this.visualElement.projection.isAnimationBlocked = !0, this.visualElement.projection.target = void 0), mn(D => {
                    let N = this.getAxisMotionValue(D).get() || 0;
                    if (vn.test(N)) {
                        const {
                            projection: j
                        } = this.visualElement;
                        if (j && j.layout) {
                            const L = j.layout.layoutBox[D];
                            L && (N = ye(L) * (parseFloat(N) / 100))
                        }
                    }
                    this.originPoint[D] = N
                }), R && Lt.update(() => R(g, b), !1, !0), sd(this.visualElement, "transform");
                const {
                    animationState: C
                } = this.visualElement;
                C && C.setActive("whileDrag", !0)
            },
            h = (g, b) => {
                this.latestPointerEvent = g, this.latestPanInfo = b;
                const {
                    dragPropagation: S,
                    dragDirectionLock: w,
                    onDirectionLock: R,
                    onDrag: C
                } = this.getProps();
                if (!S && !this.openDragLock) return;
                const {
                    offset: D
                } = b;
                if (w && this.currentDirection === null) {
                    this.currentDirection = T3(D), this.currentDirection !== null && R && R(this.currentDirection);
                    return
                }
                this.updateAxis("x", b.point, D), this.updateAxis("y", b.point, D), this.visualElement.render(), C && Lt.update(() => C(g, b), !1, !0)
            },
            p = (g, b) => {
                this.latestPointerEvent = g, this.latestPanInfo = b, this.stop(g, b), this.latestPointerEvent = null, this.latestPanInfo = null
            },
            m = () => {
                const {
                    dragSnapToOrigin: g
                } = this.getProps();
                (g || this.constraints) && this.startAnimation({
                    x: 0,
                    y: 0
                })
            },
            {
                dragSnapToOrigin: y
            } = this.getProps();
        this.panSession = new I1(i, {
            onSessionStart: f,
            onStart: c,
            onMove: h,
            onSessionEnd: p,
            resumeAnimation: m
        }, {
            transformPagePoint: this.visualElement.getTransformPagePoint(),
            dragSnapToOrigin: y,
            distanceThreshold: r,
            contextWindow: Z1(this.visualElement),
            element: this.visualElement.current
        })
    }
    stop(i, a) {
        const r = i || this.latestPointerEvent,
            l = a || this.latestPanInfo,
            f = this.isDragging;
        if (this.cancel(), !f || !l || !r) return;
        const {
            velocity: c
        } = l;
        this.startAnimation(c);
        const {
            onDragEnd: h
        } = this.getProps();
        h && Lt.postRender(() => h(r, l))
    }
    cancel() {
        this.isDragging = !1;
        const {
            projection: i,
            animationState: a
        } = this.visualElement;
        i && (i.isAnimationBlocked = !1), this.endPanSession();
        const {
            dragPropagation: r
        } = this.getProps();
        !r && this.openDragLock && (this.openDragLock(), this.openDragLock = null), a && a.setActive("whileDrag", !1)
    }
    endPanSession() {
        this.panSession && this.panSession.end(), this.panSession = void 0
    }
    updateAxis(i, a, r) {
        const {
            drag: l
        } = this.getProps();
        if (!r || !Qo(i, l, this.currentDirection)) return;
        const f = this.getAxisMotionValue(i);
        let c = this.originPoint[i] + r[i];
        this.constraints && this.constraints[i] && (c = m3(c, this.constraints[i], this.elastic[i])), f.set(c)
    }
    resolveConstraints() {
        const {
            dragConstraints: i,
            dragElastic: a
        } = this.getProps(), r = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(!1) : this.visualElement.projection ? .layout, l = this.constraints;
        i && ks(i) ? this.constraints || (this.constraints = this.resolveRefConstraints()) : i && r ? this.constraints = p3(r.layoutBox, i) : this.constraints = !1, this.elastic = b3(a), l !== this.constraints && !ks(i) && r && this.constraints && !this.hasMutatedConstraints && mn(f => {
            this.constraints !== !1 && this.getAxisMotionValue(f) && (this.constraints[f] = v3(r.layoutBox[f], this.constraints[f]))
        })
    }
    resolveRefConstraints() {
        const {
            dragConstraints: i,
            onMeasureDragConstraints: a
        } = this.getProps();
        if (!i || !ks(i)) return !1;
        const r = i.current,
            {
                projection: l
            } = this.visualElement;
        if (!l || !l.layout) return !1;
        l.root && (l.root.scroll = void 0, l.root.updateScroll());
        const f = wD(r, l.root, this.visualElement.getTransformPagePoint());
        let c = y3(l.layout.layoutBox, f);
        if (a) {
            const h = a(bD(c));
            this.hasMutatedConstraints = !!h, h && (c = v1(h))
        }
        return c
    }
    startAnimation(i) {
        const {
            drag: a,
            dragMomentum: r,
            dragElastic: l,
            dragTransition: f,
            dragSnapToOrigin: c,
            onDragTransitionEnd: h
        } = this.getProps(), p = this.constraints || {}, m = mn(y => {
            if (!Qo(y, a, this.currentDirection)) return;
            let g = p && p[y] || {};
            (c === !0 || c === y) && (g = {
                min: 0,
                max: 0
            });
            const b = l ? 200 : 1e6,
                S = l ? 40 : 1e7,
                w = {
                    type: "inertia",
                    velocity: r ? i[y] : 0,
                    bounceStiffness: b,
                    bounceDamping: S,
                    timeConstant: 750,
                    restDelta: 1,
                    restSpeed: 10,
                    ...f,
                    ...g
                };
            return this.startAxisValueAnimation(y, w)
        });
        return Promise.all(m).then(h)
    }
    startAxisValueAnimation(i, a) {
        const r = this.getAxisMotionValue(i);
        return sd(this.visualElement, i), r.start(Jd(i, r, 0, a, this.visualElement, !1))
    }
    stopAnimation() {
        mn(i => this.getAxisMotionValue(i).stop())
    }
    getAxisMotionValue(i) {
        const a = `_drag${i.toUpperCase()}`,
            l = this.visualElement.getProps()[a];
        return l || this.visualElement.getValue(i, this.visualElement.latestValues[i] ? ? 0)
    }
    snapToCursor(i) {
        mn(a => {
            const {
                drag: r
            } = this.getProps();
            if (!Qo(a, r, this.currentDirection)) return;
            const {
                projection: l
            } = this.visualElement, f = this.getAxisMotionValue(a);
            if (l && l.layout) {
                const {
                    min: c,
                    max: h
                } = l.layout.layoutBox[a], p = f.get() || 0;
                f.set(i[a] - zt(c, h, .5) + p)
            }
        })
    }
    scalePositionWithinConstraints() {
        if (!this.visualElement.current) return;
        const {
            drag: i,
            dragConstraints: a
        } = this.getProps(), {
            projection: r
        } = this.visualElement;
        if (!ks(a) || !r || !this.constraints) return;
        this.stopAnimation();
        const l = {
            x: 0,
            y: 0
        };
        mn(c => {
            const h = this.getAxisMotionValue(c);
            if (h && this.constraints !== !1) {
                const p = h.get();
                l[c] = g3({
                    min: p,
                    max: p
                }, this.constraints[c])
            }
        });
        const {
            transformTemplate: f
        } = this.visualElement.getProps();
        this.visualElement.current.style.transform = f ? f({}, "") : "none", r.root && r.root.updateScroll(), r.updateLayout(), this.constraints = !1, this.resolveConstraints(), mn(c => {
            if (!Qo(c, i, null)) return;
            const h = this.getAxisMotionValue(c),
                {
                    min: p,
                    max: m
                } = this.constraints[c];
            h.set(zt(p, m, l[c]))
        }), this.visualElement.render()
    }
    addListeners() {
        if (!this.visualElement.current) return;
        x3.set(this.visualElement, this);
        const i = this.visualElement.current,
            a = ar(i, "pointerdown", m => {
                const {
                    drag: y,
                    dragListener: g = !0
                } = this.getProps(), b = m.target, S = b !== i && JO(b);
                y && g && !S && this.start(m)
            });
        let r;
        const l = () => {
                const {
                    dragConstraints: m
                } = this.getProps();
                ks(m) && m.current && (this.constraints = this.resolveRefConstraints(), r || (r = w3(i, m.current, () => this.scalePositionWithinConstraints())))
            },
            {
                projection: f
            } = this.visualElement,
            c = f.addEventListener("measure", l);
        f && !f.layout && (f.root && f.root.updateScroll(), f.updateLayout()), Lt.read(l);
        const h = dr(window, "resize", () => this.scalePositionWithinConstraints()),
            p = f.addEventListener("didUpdate", (({
                delta: m,
                hasLayoutChanged: y
            }) => {
                this.isDragging && y && (mn(g => {
                    const b = this.getAxisMotionValue(g);
                    b && (this.originPoint[g] += m[g].translate, b.set(b.get() + m[g].translate))
                }), this.visualElement.render())
            }));
        return () => {
            h(), a(), c(), p && p(), r && r()
        }
    }
    getProps() {
        const i = this.visualElement.getProps(),
            {
                drag: a = !1,
                dragDirectionLock: r = !1,
                dragPropagation: l = !1,
                dragConstraints: f = !1,
                dragElastic: c = md,
                dragMomentum: h = !0
            } = i;
        return { ...i,
            drag: a,
            dragDirectionLock: r,
            dragPropagation: l,
            dragConstraints: f,
            dragElastic: c,
            dragMomentum: h
        }
    }
}

function v0(e) {
    let i = !0;
    return () => {
        if (i) {
            i = !1;
            return
        }
        e()
    }
}

function w3(e, i, a) {
    const r = Av(e, v0(a)),
        l = Av(i, v0(a));
    return () => {
        r(), l()
    }
}

function Qo(e, i, a) {
    return (i === !0 || i === e) && (a === null || a === e)
}

function T3(e, i = 10) {
    let a = null;
    return Math.abs(e.y) > i ? a = "y" : Math.abs(e.x) > i && (a = "x"), a
}
class E3 extends Ti {
    constructor(i) {
        super(i), this.removeGroupControls = Qe, this.removeListeners = Qe, this.controls = new S3(i)
    }
    mount() {
        const {
            dragControls: i
        } = this.node.getProps();
        i && (this.removeGroupControls = i.subscribe(this.controls)), this.removeListeners = this.controls.addListeners() || Qe
    }
    update() {
        const {
            dragControls: i
        } = this.node.getProps(), {
            dragControls: a
        } = this.node.prevProps || {};
        i !== a && (this.removeGroupControls(), i && (this.removeGroupControls = i.subscribe(this.controls)))
    }
    unmount() {
        this.removeGroupControls(), this.removeListeners(), this.controls.isDragging || this.controls.endPanSession()
    }
}
const Mf = e => (i, a) => {
    e && Lt.update(() => e(i, a), !1, !0)
};
class A3 extends Ti {
    constructor() {
        super(...arguments), this.removePointerDownListener = Qe
    }
    onPointerDown(i) {
        this.session = new I1(i, this.createPanHandlers(), {
            transformPagePoint: this.node.getTransformPagePoint(),
            contextWindow: Z1(this.node)
        })
    }
    createPanHandlers() {
        const {
            onPanSessionStart: i,
            onPanStart: a,
            onPan: r,
            onPanEnd: l
        } = this.node.getProps();
        return {
            onSessionStart: Mf(i),
            onStart: Mf(a),
            onMove: Mf(r),
            onEnd: (f, c) => {
                delete this.session, l && Lt.postRender(() => l(f, c))
            }
        }
    }
    mount() {
        this.removePointerDownListener = ar(this.node.current, "pointerdown", i => this.onPointerDown(i))
    }
    update() {
        this.session && this.session.updateHandlers(this.createPanHandlers())
    }
    unmount() {
        this.removePointerDownListener(), this.session && this.session.end()
    }
}
let Of = !1;
class R3 extends T.Component {
    componentDidMount() {
        const {
            visualElement: i,
            layoutGroup: a,
            switchLayoutGroup: r,
            layoutId: l
        } = this.props, {
            projection: f
        } = i;
        f && (a.group && a.group.add(f), r && r.register && l && r.register(f), Of && f.root.didUpdate(), f.addEventListener("animationComplete", () => {
            this.safeToRemove()
        }), f.setOptions({ ...f.options,
            layoutDependency: this.props.layoutDependency,
            onExitComplete: () => this.safeToRemove()
        })), al.hasEverUpdated = !0
    }
    getSnapshotBeforeUpdate(i) {
        const {
            layoutDependency: a,
            visualElement: r,
            drag: l,
            isPresent: f
        } = this.props, {
            projection: c
        } = r;
        return c && (c.isPresent = f, i.layoutDependency !== a && c.setOptions({ ...c.options,
            layoutDependency: a
        }), Of = !0, l || i.layoutDependency !== a || a === void 0 || i.isPresent !== f ? c.willUpdate() : this.safeToRemove(), i.isPresent !== f && (f ? c.promote() : c.relegate() || Lt.postRender(() => {
            const h = c.getStack();
            (!h || !h.members.length) && this.safeToRemove()
        }))), null
    }
    componentDidUpdate() {
        const {
            visualElement: i,
            layoutAnchor: a
        } = this.props, {
            projection: r
        } = i;
        r && (r.options.layoutAnchor = a, r.root.didUpdate(), ih.postRender(() => {
            !r.currentAnimation && r.isLead() && this.safeToRemove()
        }))
    }
    componentWillUnmount() {
        const {
            visualElement: i,
            layoutGroup: a,
            switchLayoutGroup: r
        } = this.props, {
            projection: l
        } = i;
        Of = !0, l && (l.scheduleCheckAfterUnmount(), a && a.group && a.group.remove(l), r && r.deregister && r.deregister(l))
    }
    safeToRemove() {
        const {
            safeToRemove: i
        } = this.props;
        i && i()
    }
    render() {
        return null
    }
}

function $1(e) {
    const [i, a] = U1(), r = T.useContext(kd);
    return E.jsx(R3, { ...e,
        layoutGroup: r,
        switchLayoutGroup: T.useContext(Q1),
        isPresent: i,
        safeToRemove: a
    })
}
const C3 = {
    pan: {
        Feature: A3
    },
    drag: {
        Feature: E3,
        ProjectionNode: B1,
        MeasureLayout: $1
    }
};

function b0(e, i, a) {
    const {
        props: r
    } = e;
    e.animationState && r.whileHover && e.animationState.setActive("whileHover", a === "Start");
    const l = "onHover" + a,
        f = r[l];
    f && Lt.postRender(() => f(i, xr(i)))
}
class M3 extends Ti {
    mount() {
        const {
            current: i
        } = this.node;
        i && (this.unmount = ZO(i, (a, r) => (b0(this.node, r, "Start"), l => b0(this.node, l, "End"))))
    }
    unmount() {}
}
class O3 extends Ti {
    constructor() {
        super(...arguments), this.isActive = !1
    }
    onFocus() {
        let i = !1;
        try {
            i = this.node.current.matches(":focus-visible")
        } catch {
            i = !0
        }!i || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !0), this.isActive = !0)
    }
    onBlur() {
        !this.isActive || !this.node.animationState || (this.node.animationState.setActive("whileFocus", !1), this.isActive = !1)
    }
    mount() {
        this.unmount = gr(dr(this.node.current, "focus", () => this.onFocus()), dr(this.node.current, "blur", () => this.onBlur()))
    }
    unmount() {}
}

function x0(e, i, a) {
    const {
        props: r
    } = e;
    if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
    e.animationState && r.whileTap && e.animationState.setActive("whileTap", a === "Start");
    const l = "onTap" + (a === "End" ? "" : a),
        f = r[l];
    f && Lt.postRender(() => f(i, xr(i)))
}
class D3 extends Ti {
    mount() {
        const {
            current: i
        } = this.node;
        if (!i) return;
        const {
            globalTapTarget: a,
            propagate: r
        } = this.node.props;
        this.unmount = eD(i, (l, f) => (x0(this.node, f, "Start"), (c, {
            success: h
        }) => x0(this.node, c, h ? "End" : "Cancel")), {
            useGlobalTarget: a,
            stopPropagation: r ? .tap === !1
        })
    }
    unmount() {}
}
const pd = new WeakMap,
    Df = new WeakMap,
    N3 = e => {
        const i = pd.get(e.target);
        i && i(e)
    },
    j3 = e => {
        e.forEach(N3)
    };

function _3({
    root: e,
    ...i
}) {
    const a = e || document;
    Df.has(a) || Df.set(a, {});
    const r = Df.get(a),
        l = JSON.stringify(i);
    return r[l] || (r[l] = new IntersectionObserver(j3, {
        root: e,
        ...i
    })), r[l]
}

function V3(e, i, a) {
    const r = _3(i);
    return pd.set(e, a), r.observe(e), () => {
        pd.delete(e), r.unobserve(e)
    }
}
const z3 = {
    some: 0,
    all: 1
};
class L3 extends Ti {
    constructor() {
        super(...arguments), this.hasEnteredView = !1, this.isInView = !1
    }
    startObserver() {
        this.stopObserver ? .();
        const {
            viewport: i = {}
        } = this.node.getProps(), {
            root: a,
            margin: r,
            amount: l = "some",
            once: f
        } = i, c = {
            root: a ? a.current : void 0,
            rootMargin: r,
            threshold: typeof l == "number" ? l : z3[l]
        }, h = p => {
            const {
                isIntersecting: m
            } = p;
            if (this.isInView === m || (this.isInView = m, f && !m && this.hasEnteredView)) return;
            m && (this.hasEnteredView = !0), this.node.animationState && this.node.animationState.setActive("whileInView", m);
            const {
                onViewportEnter: y,
                onViewportLeave: g
            } = this.node.getProps(), b = m ? y : g;
            b && b(p)
        };
        this.stopObserver = V3(this.node.current, c, h)
    }
    mount() {
        this.startObserver()
    }
    update() {
        if (typeof IntersectionObserver > "u") return;
        const {
            props: i,
            prevProps: a
        } = this.node;
        ["amount", "margin", "root"].some(P3(i, a)) && this.startObserver()
    }
    unmount() {
        this.stopObserver ? .(), this.hasEnteredView = !1, this.isInView = !1
    }
}

function P3({
    viewport: e = {}
}, {
    viewport: i = {}
} = {}) {
    return a => e[a] !== i[a]
}
const k3 = {
        inView: {
            Feature: L3
        },
        tap: {
            Feature: D3
        },
        focus: {
            Feature: O3
        },
        hover: {
            Feature: M3
        }
    },
    B3 = {
        layout: {
            ProjectionNode: B1,
            MeasureLayout: $1
        }
    },
    U3 = { ...u3,
        ...k3,
        ...C3,
        ...B3
    },
    Ct = s3(U3, a3),
    H3 = {
        some: 0,
        all: 1
    };

function q3(e, i, {
    root: a,
    margin: r,
    amount: l = "some"
} = {}) {
    const f = nh(e),
        c = new WeakMap,
        h = m => {
            m.forEach(y => {
                const g = c.get(y.target);
                if (y.isIntersecting !== !!g)
                    if (y.isIntersecting) {
                        const b = i(y.target, y);
                        typeof b == "function" ? c.set(y.target, b) : p.unobserve(y.target)
                    } else typeof g == "function" && (g(y), c.delete(y.target))
            })
        },
        p = new IntersectionObserver(h, {
            root: a,
            rootMargin: r,
            threshold: typeof l == "number" ? l : H3[l]
        });
    return f.forEach(m => p.observe(m)), () => p.disconnect()
}

function J1(e, {
    root: i,
    margin: a,
    amount: r,
    once: l = !1,
    initial: f = !1
} = {}) {
    const [c, h] = T.useState(f);
    return T.useEffect(() => {
        if (!e.current || l && c) return;
        const p = () => (h(!0), l ? void 0 : () => h(!1)),
            m = {
                root: i && i.current || void 0,
                margin: a,
                amount: r
            };
        return q3(e.current, p, m)
    }, [i, e, a, l, r]), c
}
const S0 = [{
    label: "Home",
    href: "/"
}, {
    label: "About",
    href: "/about"
}, {
    label: "Services",
    href: "/services"
}, {
    label: "Why me",
    href: "/why-me"
}, {
    label: "Contact",
    href: "/contact"
}];

function w0({
    open: e
}) {
    return E.jsxs("div", {
        className: "flex flex-col justify-center items-end gap-[5px] w-6 h-5",
        children: [E.jsx(Ct.span, {
            animate: e ? {
                rotate: 45,
                y: 7,
                width: "24px"
            } : {
                rotate: 0,
                y: 0,
                width: "24px"
            },
            transition: {
                duration: .25
            },
            className: "block h-[2px] bg-foreground rounded-full origin-center",
            style: {
                width: 24
            }
        }), E.jsx(Ct.span, {
            animate: e ? {
                opacity: 0,
                x: 8
            } : {
                opacity: 1,
                x: 0
            },
            transition: {
                duration: .2
            },
            className: "block h-[2px] bg-primary rounded-full",
            style: {
                width: 16
            }
        }), E.jsx(Ct.span, {
            animate: e ? {
                rotate: -45,
                y: -7,
                width: "24px"
            } : {
                rotate: 0,
                y: 0,
                width: "20px"
            },
            transition: {
                duration: .25
            },
            className: "block h-[2px] bg-foreground rounded-full origin-center",
            style: {
                width: 20
            }
        })]
    })
}

function G3({
    children: e
}) {
    const [i] = j2(), [a, r] = T.useState(!1), [l, f] = T.useState(!1);
    return T.useEffect(() => {
        r(!1)
    }, [i]), T.useEffect(() => (a ? document.body.style.overflow = "hidden" : document.body.style.overflow = "", () => {
        document.body.style.overflow = ""
    }), [a]), T.useEffect(() => {
        const c = () => f(window.scrollY > 20);
        return window.addEventListener("scroll", c, {
            passive: !0
        }), () => window.removeEventListener("scroll", c)
    }, []), E.jsxs("div", {
        className: "min-h-screen bg-background text-foreground overflow-x-hidden flex flex-col",
        children: [E.jsx("div", {
            className: "fixed top-4 left-0 right-0 z-50 flex justify-center px-4",
            children: E.jsxs(Ct.header, {
                animate: l ? {
                    boxShadow: "0 8px 32px rgba(108,92,231,0.12)",
                    backgroundColor: "rgba(255,255,255,0.92)"
                } : {
                    boxShadow: "0 2px 12px rgba(0,0,0,0.06)",
                    backgroundColor: "rgba(247,249,252,0.80)"
                },
                transition: {
                    duration: .3
                },
                className: "w-full max-w-5xl rounded-2xl border border-border/60 backdrop-blur-xl px-5 h-16 flex items-center justify-between",
                style: {
                    backgroundColor: "rgba(247,249,252,0.80)"
                },
                children: [E.jsxs(me, {
                    href: "/",
                    className: "flex items-center gap-2 group",
                    "data-testid": "link-logo",
                    children: [E.jsx("span", {
                        className: "font-serif font-bold text-xl text-primary tracking-tighter leading-none",
                        children: "KN"
                    }), E.jsx(Ct.span, {
                        animate: {
                            scale: [1, 1.3, 1]
                        },
                        transition: {
                            repeat: 1 / 0,
                            duration: 2.5,
                            ease: "easeInOut"
                        },
                        className: "w-1.5 h-1.5 rounded-full bg-secondary mb-2.5"
                    })]
                }), E.jsx("nav", {
                    className: "hidden md:flex items-center gap-1",
                    children: S0.map(c => {
                        const h = i === c.href;
                        return E.jsxs(me, {
                            href: c.href,
                            className: `relative px-4 py-2 rounded-xl text-sm font-medium transition-colors ${h?"text-primary":"text-foreground/60 hover:text-foreground"}`,
                            "data-testid": `link-nav-${c.label.toLowerCase().replace(" ","-")}`,
                            children: [h && E.jsx(Ct.span, {
                                layoutId: "nav-pill",
                                className: "absolute inset-0 bg-primary/10 rounded-xl",
                                transition: {
                                    type: "spring",
                                    damping: 20,
                                    stiffness: 300
                                }
                            }), E.jsx("span", {
                                className: "relative z-10",
                                children: c.label
                            })]
                        }, c.href)
                    })
                }), E.jsx(me, {
                    href: "/contact",
                    className: "hidden md:inline-flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors",
                    "data-testid": "link-header-cta",
                    children: "Hire me"
                }), E.jsx("button", {
                    className: "md:hidden p-2 rounded-xl hover:bg-muted transition-colors",
                    onClick: () => r(c => !c),
                    "aria-label": "Toggle menu",
                    "data-testid": "button-mobile-menu",
                    children: E.jsx(w0, {
                        open: a
                    })
                })]
            })
        }), E.jsx(_4, {
            children: a && E.jsxs(E.Fragment, {
                children: [E.jsx(Ct.div, {
                    initial: {
                        opacity: 0
                    },
                    animate: {
                        opacity: 1
                    },
                    exit: {
                        opacity: 0
                    },
                    className: "fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden",
                    onClick: () => r(!1)
                }, "overlay"), E.jsxs(Ct.nav, {
                    initial: {
                        y: "-100%",
                        opacity: 0
                    },
                    animate: {
                        y: 0,
                        opacity: 1
                    },
                    exit: {
                        y: "-100%",
                        opacity: 0
                    },
                    transition: {
                        type: "spring",
                        damping: 30,
                        stiffness: 300
                    },
                    className: "fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-xl border-b border-border shadow-xl flex flex-col px-6 pt-24 pb-8 gap-1 md:hidden",
                    children: [E.jsx("div", {
                        className: "absolute top-5 left-6",
                        children: E.jsxs(me, {
                            href: "/",
                            className: "font-serif font-bold text-xl text-primary tracking-tighter",
                            children: ["KN", E.jsx("span", {
                                className: "text-secondary",
                                children: "."
                            })]
                        })
                    }), E.jsx("button", {
                        className: "absolute top-4 right-5 p-2 rounded-xl hover:bg-muted transition-colors",
                        onClick: () => r(!1),
                        "aria-label": "Close menu",
                        children: E.jsx(w0, {
                            open: !0
                        })
                    }), S0.map((c, h) => E.jsx(Ct.div, {
                        initial: {
                            opacity: 0,
                            x: -16
                        },
                        animate: {
                            opacity: 1,
                            x: 0
                        },
                        transition: {
                            delay: h * .05
                        },
                        children: E.jsxs(me, {
                            href: c.href,
                            className: `flex items-center justify-between py-4 text-lg font-serif font-semibold border-b border-border/40 transition-colors ${i===c.href?"text-primary":"text-foreground hover:text-primary"}`,
                            "data-testid": `link-mobile-nav-${c.label.toLowerCase().replace(" ","-")}`,
                            children: [c.label, i === c.href && E.jsx("span", {
                                className: "w-2 h-2 rounded-full bg-primary"
                            })]
                        })
                    }, c.href)), E.jsx(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 8
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            delay: .28
                        },
                        className: "mt-6",
                        children: E.jsx(me, {
                            href: "/contact",
                            className: "block w-full text-center bg-primary text-primary-foreground py-3.5 rounded-2xl font-medium hover:bg-primary/90 transition-colors",
                            "data-testid": "link-mobile-cta",
                            children: "Start a project"
                        })
                    })]
                }, "drawer")]
            })
        }), E.jsx("main", {
            className: "flex-1 pt-28",
            children: e
        }), E.jsx("footer", {
            className: "py-8 text-center border-t border-border",
            children: E.jsx("p", {
                className: "text-sm font-medium text-muted-foreground",
                children: "© 2025 Krish Nimavat. Built with care."
            })
        })]
    })
}
const T0 = ["I build websites", "that don't feel like templates", "light, animated, and fast"];

function Y3() {
    const [e, i] = T.useState(""), [a, r] = T.useState(0), [l, f] = T.useState(!1);
    return T.useEffect(() => {
        const c = T0[a];
        let h;
        return l ? e === "" ? (f(!1), r(p => (p + 1) % T0.length)) : h = setTimeout(() => i(e.slice(0, -1)), 50) : e === c ? h = setTimeout(() => f(!0), 2e3) : h = setTimeout(() => i(c.slice(0, e.length + 1)), 100), () => clearTimeout(h)
    }, [e, l, a]), E.jsxs("span", {
        className: "inline-block font-serif font-bold text-4xl md:text-6xl lg:text-7xl min-h-[1.2em]",
        children: [e, E.jsx(Ct.span, {
            animate: {
                opacity: [1, 0]
            },
            transition: {
                repeat: 1 / 0,
                duration: .8
            },
            className: "inline-block w-[0.06em] h-[0.9em] bg-primary ml-2 align-middle rounded-sm"
        })]
    })
}

function X3({
    target: e,
    suffix: i = ""
}) {
    const [a, r] = T.useState(0), l = T.useRef(null), f = J1(l, {
        once: !0
    });
    return T.useEffect(() => {
        if (!f) return;
        let c = 0;
        const h = 1400,
            p = m => {
                c || (c = m);
                const y = Math.min((m - c) / h, 1),
                    g = 1 - Math.pow(1 - y, 3);
                r(Math.floor(g * e)), y < 1 ? requestAnimationFrame(p) : r(e)
            };
        requestAnimationFrame(p)
    }, [f, e]), E.jsxs("span", {
        ref: l,
        className: "tabular-nums",
        children: [a, i]
    })
}

function K3({
    label: e,
    percent: i,
    delay: a
}) {
    const r = T.useRef(null),
        l = J1(r, {
            once: !0
        });
    return E.jsxs("div", {
        ref: r,
        className: "space-y-2",
        children: [E.jsxs("div", {
            className: "flex justify-between items-center font-mono text-xs text-muted-foreground",
            children: [E.jsx("span", {
                children: e
            }), E.jsxs("span", {
                children: [i, "%"]
            })]
        }), E.jsx("div", {
            className: "h-1.5 bg-border rounded-full overflow-hidden",
            children: E.jsx(Ct.div, {
                className: "h-full bg-primary rounded-full",
                initial: {
                    width: 0
                },
                animate: l ? {
                    width: `${i}%`
                } : {
                    width: 0
                },
                transition: {
                    duration: 1,
                    delay: a,
                    ease: "easeOut"
                }
            })
        })]
    })
}
const Q3 = [{
        value: 1,
        suffix: ":1",
        label: "Client-developer ratio"
    }, {
        value: 100,
        suffix: "%",
        label: "Focus per project"
    }, {
        value: 24,
        suffix: "hr",
        label: "Response time"
    }, {
        value: 4,
        suffix: "+",
        label: "Services offered"
    }],
    F3 = [{
        icon: gb,
        title: "Business Websites",
        color: "text-primary bg-primary/10"
    }, {
        icon: vb,
        title: "Landing Pages",
        color: "text-secondary bg-secondary/10"
    }, {
        icon: bb,
        title: "E-commerce Stores",
        color: "text-primary bg-primary/10"
    }, {
        icon: yb,
        title: "Portfolio Websites",
        color: "text-secondary bg-secondary/10"
    }],
    Z3 = [{
        label: "React / TypeScript",
        percent: 88
    }, {
        label: "CSS & Animations",
        percent: 92
    }, {
        label: "Responsive Design",
        percent: 95
    }, {
        label: "Performance & Speed",
        percent: 85
    }];

function I3() {
    return E.jsxs("div", {
        children: [E.jsxs("section", {
            className: "relative pt-28 pb-16 md:pt-40 md:pb-28 px-6 overflow-hidden min-h-[92vh] flex items-center",
            children: [E.jsx("div", {
                className: "absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full mix-blend-multiply filter blur-[100px] animate-blob"
            }), E.jsx("div", {
                className: "absolute top-1/3 right-1/4 w-96 h-96 bg-secondary/20 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-2000"
            }), E.jsx("div", {
                className: "absolute bottom-1/4 left-1/2 w-72 h-72 bg-primary/10 rounded-full mix-blend-multiply filter blur-[100px] animate-blob animation-delay-4000"
            }), E.jsx("div", {
                className: "container mx-auto relative z-10",
                children: E.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .6
                    },
                    className: "max-w-4xl",
                    children: [E.jsxs("div", {
                        className: "inline-flex items-center gap-2 bg-accent/20 text-accent-foreground px-3 py-1.5 rounded-full mb-8 font-mono text-xs font-medium",
                        children: [E.jsx("span", {
                            className: "w-2 h-2 rounded-full bg-accent animate-pulse"
                        }), "available for new projects"]
                    }), E.jsx("div", {
                        className: "mb-8",
                        children: E.jsx(Y3, {})
                    }), E.jsx("p", {
                        className: "text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mb-10 font-medium",
                        children: "I'm Krish Nimavat — a freelance web developer focused on clean code, smooth motion, and sites that actually load."
                    }), E.jsxs("div", {
                        className: "flex flex-wrap items-center gap-4",
                        children: [E.jsx(me, {
                            href: "/contact",
                            className: "bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 inline-block",
                            "data-testid": "link-hero-contact",
                            children: "Start a project"
                        }), E.jsx(me, {
                            href: "/services",
                            className: "bg-white hover:bg-gray-50 text-foreground border border-border shadow-sm px-8 py-4 rounded-full font-medium transition-transform hover:scale-105 inline-block",
                            "data-testid": "link-hero-services",
                            children: "See what I build"
                        })]
                    })]
                })
            })]
        }), E.jsx("section", {
            className: "py-16 px-6 bg-white border-y border-border/50",
            children: E.jsx("div", {
                className: "container mx-auto max-w-5xl",
                children: E.jsx("div", {
                    className: "grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8",
                    children: Q3.map((e, i) => E.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        whileInView: {
                            opacity: 1,
                            y: 0
                        },
                        viewport: {
                            once: !0
                        },
                        transition: {
                            delay: i * .1
                        },
                        className: "text-center",
                        "data-testid": `stat-${i}`,
                        children: [E.jsx("div", {
                            className: "text-4xl md:text-5xl font-serif font-bold text-primary mb-2",
                            children: E.jsx(X3, {
                                target: e.value,
                                suffix: e.suffix
                            })
                        }), E.jsx("div", {
                            className: "font-mono text-xs text-muted-foreground uppercase tracking-widest",
                            children: e.label
                        })]
                    }, i))
                })
            })
        }), E.jsx("section", {
            className: "py-20 px-6",
            children: E.jsx("div", {
                className: "container mx-auto max-w-5xl",
                children: E.jsxs("div", {
                    className: "grid md:grid-cols-2 gap-12 items-start",
                    children: [E.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            x: -20
                        },
                        whileInView: {
                            opacity: 1,
                            x: 0
                        },
                        viewport: {
                            once: !0
                        },
                        children: [E.jsx("span", {
                            className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                            children: "Core skills"
                        }), E.jsx("h2", {
                            className: "text-3xl font-serif font-bold mb-8",
                            children: "What I'm good at"
                        }), E.jsx("div", {
                            className: "space-y-6",
                            children: Z3.map((e, i) => E.jsx(K3, {
                                label: e.label,
                                percent: e.percent,
                                delay: i * .15
                            }, e.label))
                        }), E.jsxs(me, {
                            href: "/about",
                            className: "inline-flex items-center gap-2 mt-8 text-primary font-medium text-sm hover:gap-3 transition-all",
                            "data-testid": "link-home-about",
                            children: ["More about me ", E.jsx(Ug, {
                                className: "w-4 h-4"
                            })]
                        })]
                    }), E.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            x: 20
                        },
                        whileInView: {
                            opacity: 1,
                            x: 0
                        },
                        viewport: {
                            once: !0
                        },
                        children: [E.jsx("span", {
                            className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                            children: "What I build"
                        }), E.jsx("h2", {
                            className: "text-3xl font-serif font-bold mb-8",
                            children: "Services"
                        }), E.jsx("div", {
                            className: "grid grid-cols-2 gap-4",
                            children: F3.map((e, i) => E.jsxs(Ct.div, {
                                initial: {
                                    opacity: 0,
                                    y: 16
                                },
                                whileInView: {
                                    opacity: 1,
                                    y: 0
                                },
                                viewport: {
                                    once: !0
                                },
                                transition: {
                                    delay: i * .1
                                },
                                className: "bg-white p-5 rounded-2xl border border-border shadow-sm hover:-translate-y-1 hover:shadow-md transition-all duration-200",
                                "data-testid": `card-home-service-${i}`,
                                children: [E.jsx("div", {
                                    className: `w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${e.color}`,
                                    children: E.jsx(e.icon, {
                                        className: "w-5 h-5"
                                    })
                                }), E.jsx("span", {
                                    className: "font-serif font-semibold text-sm leading-snug",
                                    children: e.title
                                })]
                            }, i))
                        }), E.jsxs(me, {
                            href: "/services",
                            className: "inline-flex items-center gap-2 mt-8 text-primary font-medium text-sm hover:gap-3 transition-all",
                            "data-testid": "link-home-services",
                            children: ["View all services ", E.jsx(Ug, {
                                className: "w-4 h-4"
                            })]
                        })]
                    })]
                })
            })
        }), E.jsx("section", {
            className: "py-20 px-6 bg-primary/5 border-y border-border/50",
            children: E.jsxs("div", {
                className: "container mx-auto max-w-4xl",
                children: [E.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    className: "text-center mb-14",
                    children: [E.jsx("span", {
                        className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                        children: "How it works"
                    }), E.jsx("h2", {
                        className: "text-3xl md:text-4xl font-serif font-bold",
                        children: "Simple process, clear results"
                    })]
                }), E.jsxs("div", {
                    className: "relative",
                    children: [E.jsx("div", {
                        className: "absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border hidden sm:block md:-translate-x-px"
                    }), E.jsx("div", {
                        className: "space-y-10 md:space-y-0",
                        children: [{
                            step: "01",
                            title: "You reach out",
                            desc: "Tell me about your project — what it is, what you need, and when you need it."
                        }, {
                            step: "02",
                            title: "We align",
                            desc: "We agree on scope, timeline, and price. No surprises."
                        }, {
                            step: "03",
                            title: "I build it",
                            desc: "Clean code, smooth motion, direct updates. You see progress as it happens."
                        }, {
                            step: "04",
                            title: "You launch",
                            desc: "Delivered on time. Pixel-perfect. Ready to impress."
                        }].map((e, i) => E.jsxs(Ct.div, {
                            initial: {
                                opacity: 0,
                                y: 20
                            },
                            whileInView: {
                                opacity: 1,
                                y: 0
                            },
                            viewport: {
                                once: !0
                            },
                            transition: {
                                delay: i * .1
                            },
                            className: `relative flex flex-col md:flex-row gap-6 md:gap-16 items-start md:items-center pb-10 md:pb-12 ${i%2===1?"md:flex-row-reverse":""}`,
                            "data-testid": `step-process-${i}`,
                            children: [E.jsxs("div", {
                                className: "md:w-1/2 flex items-start gap-4",
                                children: [E.jsx("div", {
                                    className: "relative z-10 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-mono text-sm font-bold shrink-0 shadow-md",
                                    children: e.step
                                }), E.jsxs("div", {
                                    className: i % 2 === 1 ? "md:text-right" : "",
                                    children: [E.jsx("h3", {
                                        className: "font-serif font-bold text-xl mb-1",
                                        children: e.title
                                    }), E.jsx("p", {
                                        className: "text-muted-foreground leading-relaxed",
                                        children: e.desc
                                    })]
                                })]
                            }), E.jsx("div", {
                                className: "md:w-1/2"
                            })]
                        }, i))
                    })]
                })]
            })
        }), E.jsx("section", {
            className: "py-20 px-6",
            children: E.jsx("div", {
                className: "container mx-auto max-w-3xl text-center",
                children: E.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 20
                    },
                    whileInView: {
                        opacity: 1,
                        y: 0
                    },
                    viewport: {
                        once: !0
                    },
                    children: [E.jsx("h2", {
                        className: "text-3xl md:text-4xl font-serif font-bold mb-4",
                        children: "Got a project in mind?"
                    }), E.jsx("p", {
                        className: "text-muted-foreground text-lg mb-8 max-w-xl mx-auto",
                        children: "I'm available right now and fully focused. Let's build something worth showing off."
                    }), E.jsx(me, {
                        href: "/contact",
                        className: "inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-10 py-4 rounded-full font-medium transition-transform hover:scale-105",
                        "data-testid": "link-home-cta",
                        children: "Let's talk"
                    })]
                })
            })
        })]
    })
}
const W3 = [{
    icon: lA,
    label: "100% focused",
    desc: "Every project gets my full attention, no juggling."
}, {
    icon: nA,
    label: "Direct comms",
    desc: "You talk to the person writing your code."
}, {
    icon: dA,
    label: "Fast delivery",
    desc: "Most small projects delivered in 5–7 days."
}, {
    icon: ZE,
    label: "Fair pricing",
    desc: "Honest rates while I build my reputation."
}];

function $3() {
    return E.jsx("section", {
        className: "py-24 px-6",
        children: E.jsxs("div", {
            className: "container mx-auto max-w-5xl",
            children: [E.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5
                },
                className: "mb-16",
                children: [E.jsx("span", {
                    className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                    children: "About me"
                }), E.jsxs("h1", {
                    className: "text-4xl md:text-5xl font-serif font-bold mb-6",
                    children: ["Honest work,", E.jsx("br", {}), "direct communication."]
                }), E.jsx("div", {
                    className: "h-1 w-16 bg-primary rounded-full"
                })]
            }), E.jsxs("div", {
                className: "grid md:grid-cols-2 gap-16 items-start",
                children: [E.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        duration: .5,
                        delay: .1
                    },
                    className: "space-y-6 text-muted-foreground leading-relaxed text-lg",
                    children: [E.jsx("p", {
                        children: "I'm relatively new to freelancing — and that's actually a strength. Every project gets my undivided attention, fresh eyes, and zero template thinking."
                    }), E.jsx("p", {
                        children: "No portfolio of past clients yet. But that means when you hire me, you're not getting leftover attention from a dozen other accounts. You're my focus."
                    }), E.jsx("p", {
                        children: "You get direct communication. No account managers, no middlemen, no ticket systems. You talk directly to the person writing your code."
                    }), E.jsx("p", {
                        children: "I offer fair, transparent pricing while building my name — fueled by a genuine passion for animation and clean, fast web experiences."
                    }), E.jsxs("div", {
                        className: "pt-4 flex flex-wrap gap-4",
                        children: [E.jsx(me, {
                            href: "/services",
                            className: "bg-primary text-primary-foreground px-6 py-3 rounded-full font-medium hover:bg-primary/90 transition-colors",
                            "data-testid": "link-about-services",
                            children: "See what I build"
                        }), E.jsx(me, {
                            href: "/contact",
                            className: "border border-border px-6 py-3 rounded-full font-medium hover:bg-muted transition-colors",
                            "data-testid": "link-about-contact",
                            children: "Get in touch"
                        })]
                    })]
                }), E.jsx("div", {
                    className: "grid grid-cols-2 gap-4",
                    children: W3.map((e, i) => E.jsxs(Ct.div, {
                        initial: {
                            opacity: 0,
                            y: 20
                        },
                        animate: {
                            opacity: 1,
                            y: 0
                        },
                        transition: {
                            duration: .4,
                            delay: .2 + i * .1
                        },
                        className: "bg-white p-6 rounded-2xl border border-border/50 shadow-sm flex flex-col gap-3",
                        "data-testid": `card-stat-${i}`,
                        children: [E.jsx("div", {
                            className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary",
                            children: E.jsx(e.icon, {
                                className: "w-5 h-5"
                            })
                        }), E.jsx("span", {
                            className: "font-serif font-semibold text-base",
                            children: e.label
                        }), E.jsx("span", {
                            className: "text-muted-foreground text-sm leading-relaxed",
                            children: e.desc
                        })]
                    }, i))
                })]
            })]
        })
    })
}
const J3 = [{
    icon: gb,
    title: "Business Websites",
    desc: "Professional, fast-loading websites that represent your brand online. Clean design, clear messaging, and built to convert visitors into customers.",
    tags: ["React", "Responsive", "SEO-ready"]
}, {
    icon: vb,
    title: "Landing Pages",
    desc: "Focused, high-converting pages built for one goal — capturing leads, promoting a product, or launching a campaign. No distractions, just results.",
    tags: ["CRO-focused", "Fast-loading", "Mobile-first"]
}, {
    icon: bb,
    title: "E-commerce Stores",
    desc: "Online stores built to sell. Clean product pages, smooth checkout flow, and a shopping experience that builds trust and drives purchases.",
    tags: ["Shopify / Custom", "Secure checkout", "Product pages"]
}, {
    icon: yb,
    title: "Portfolio Websites",
    desc: "Personal sites for creatives, developers, and professionals that actually represent who you are — not a template with your name swapped in.",
    tags: ["Custom design", "Showcase-ready", "Animated"]
}];

function tN() {
    return E.jsx("section", {
        className: "py-24 px-6",
        children: E.jsxs("div", {
            className: "container mx-auto max-w-5xl",
            children: [E.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5
                },
                className: "text-center mb-16",
                children: [E.jsx("span", {
                    className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                    children: "Services"
                }), E.jsx("h1", {
                    className: "text-4xl md:text-5xl font-serif font-bold mb-4",
                    children: "What I Build"
                }), E.jsx("p", {
                    className: "text-muted-foreground text-lg max-w-xl mx-auto",
                    children: "Every project is built from scratch — no templates, no shortcuts, no recycled code."
                })]
            }), E.jsx("div", {
                className: "grid md:grid-cols-2 gap-6 mb-16",
                children: J3.map((e, i) => E.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        y: 24
                    },
                    animate: {
                        opacity: 1,
                        y: 0
                    },
                    transition: {
                        duration: .4,
                        delay: .1 + i * .1
                    },
                    className: "group bg-white p-8 rounded-3xl border border-border shadow-sm hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/5 transition-all duration-300",
                    "data-testid": `card-service-${i}`,
                    children: [E.jsx("div", {
                        className: "w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform",
                        children: E.jsx(e.icon, {
                            className: "w-6 h-6"
                        })
                    }), E.jsx("h2", {
                        className: "font-serif font-bold text-xl mb-3",
                        children: e.title
                    }), E.jsx("p", {
                        className: "text-muted-foreground leading-relaxed mb-6",
                        children: e.desc
                    }), E.jsx("div", {
                        className: "flex flex-wrap gap-2",
                        children: e.tags.map(a => E.jsx("span", {
                            className: "font-mono text-xs px-3 py-1 bg-background border border-border rounded-full text-muted-foreground",
                            children: a
                        }, a))
                    })]
                }, i))
            }), E.jsx(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .4,
                    delay: .5
                },
                className: "text-center",
                children: E.jsx(me, {
                    href: "/contact",
                    className: "inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors",
                    "data-testid": "link-services-contact",
                    children: "Start a project"
                })
            })]
        })
    })
}
const eN = [{
    num: "01",
    title: "Fresh perspective",
    desc: "No bad habits, no recycled templates. Every project starts from scratch with your goals in mind."
}, {
    num: "02",
    title: "Direct contact",
    desc: "You message me, I reply. No account managers, no ticket systems, no delays."
}, {
    num: "03",
    title: "Fast turnaround",
    desc: "Small projects typically delivered in 5–7 days. No bloated agency timelines."
}, {
    num: "04",
    title: "Fair pricing",
    desc: "Building a reputation means every client gets my best work at honest rates."
}];

function nN() {
    return E.jsx("section", {
        className: "py-24 px-6",
        children: E.jsxs("div", {
            className: "container mx-auto max-w-4xl",
            children: [E.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5
                },
                className: "mb-16",
                children: [E.jsx("span", {
                    className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                    children: "Why choose me"
                }), E.jsx("h1", {
                    className: "text-4xl md:text-5xl font-serif font-bold mb-4",
                    children: "Why Work With Me"
                }), E.jsx("p", {
                    className: "text-muted-foreground text-lg max-w-xl",
                    children: "I'm not the biggest name. But I might be the best choice for your project right now."
                })]
            }), E.jsx("div", {
                className: "space-y-0 divide-y divide-border mb-16",
                children: eN.map((e, i) => E.jsxs(Ct.div, {
                    initial: {
                        opacity: 0,
                        x: -20
                    },
                    animate: {
                        opacity: 1,
                        x: 0
                    },
                    transition: {
                        duration: .4,
                        delay: .1 + i * .1
                    },
                    className: "group flex flex-col md:flex-row gap-4 md:gap-12 items-start py-10 hover:bg-primary/5 px-4 -mx-4 rounded-2xl transition-colors",
                    "data-testid": `item-reason-${i}`,
                    children: [E.jsx("div", {
                        className: "font-mono font-bold text-primary text-2xl shrink-0 group-hover:scale-110 transition-transform",
                        children: e.num
                    }), E.jsxs("div", {
                        children: [E.jsx("h2", {
                            className: "font-serif font-bold text-2xl mb-3",
                            children: e.title
                        }), E.jsx("p", {
                            className: "text-muted-foreground leading-relaxed text-lg",
                            children: e.desc
                        })]
                    })]
                }, i))
            }), E.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .4,
                    delay: .5
                },
                className: "bg-primary/5 border border-primary/20 rounded-3xl p-8 md:p-12 text-center",
                children: [E.jsx("h2", {
                    className: "font-serif font-bold text-2xl mb-3",
                    children: "Ready to get started?"
                }), E.jsx("p", {
                    className: "text-muted-foreground mb-6",
                    children: "Drop me a message and let's talk about your project."
                }), E.jsx(me, {
                    href: "/contact",
                    className: "inline-block bg-primary text-primary-foreground px-8 py-4 rounded-full font-medium hover:bg-primary/90 transition-colors",
                    "data-testid": "link-whyme-contact",
                    children: "Get in touch"
                })]
            })]
        })
    })
}
var tS = {
        color: void 0,
        size: void 0,
        className: void 0,
        style: void 0,
        attr: void 0
    },
    E0 = yi.createContext && yi.createContext(tS),
    iN = ["attr", "size", "title"];

function sN(e, i) {
    if (e == null) return {};
    var a, r, l = aN(e, i);
    if (Object.getOwnPropertySymbols) {
        var f = Object.getOwnPropertySymbols(e);
        for (r = 0; r < f.length; r++) a = f[r], i.indexOf(a) === -1 && {}.propertyIsEnumerable.call(e, a) && (l[a] = e[a])
    }
    return l
}

function aN(e, i) {
    if (e == null) return {};
    var a = {};
    for (var r in e)
        if ({}.hasOwnProperty.call(e, r)) {
            if (i.indexOf(r) !== -1) continue;
            a[r] = e[r]
        }
    return a
}

function wl() {
    return wl = Object.assign ? Object.assign.bind() : function(e) {
        for (var i = 1; i < arguments.length; i++) {
            var a = arguments[i];
            for (var r in a)({}).hasOwnProperty.call(a, r) && (e[r] = a[r])
        }
        return e
    }, wl.apply(null, arguments)
}

function A0(e, i) {
    var a = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
        var r = Object.getOwnPropertySymbols(e);
        i && (r = r.filter(function(l) {
            return Object.getOwnPropertyDescriptor(e, l).enumerable
        })), a.push.apply(a, r)
    }
    return a
}

function Tl(e) {
    for (var i = 1; i < arguments.length; i++) {
        var a = arguments[i] != null ? arguments[i] : {};
        i % 2 ? A0(Object(a), !0).forEach(function(r) {
            rN(e, r, a[r])
        }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(a)) : A0(Object(a)).forEach(function(r) {
            Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(a, r))
        })
    }
    return e
}

function rN(e, i, a) {
    return (i = oN(i)) in e ? Object.defineProperty(e, i, {
        value: a,
        enumerable: !0,
        configurable: !0,
        writable: !0
    }) : e[i] = a, e
}

function oN(e) {
    var i = lN(e, "string");
    return typeof i == "symbol" ? i : i + ""
}

function lN(e, i) {
    if (typeof e != "object" || !e) return e;
    var a = e[Symbol.toPrimitive];
    if (a !== void 0) {
        var r = a.call(e, i);
        if (typeof r != "object") return r;
        throw new TypeError("@@toPrimitive must return a primitive value.")
    }
    return (i === "string" ? String : Number)(e)
}

function eS(e) {
    return e && e.map((i, a) => yi.createElement(i.tag, Tl({
        key: a
    }, i.attr), eS(i.child)))
}

function nS(e) {
    return i => yi.createElement(uN, wl({
        attr: Tl({}, e.attr)
    }, i), eS(e.child))
}

function uN(e) {
    var i = a => {
        var r = e.attr,
            l = e.size,
            f = e.title,
            c = sN(e, iN),
            h = l || a.size || "1em",
            p;
        return a.className && (p = a.className), e.className && (p = (p ? p + " " : "") + e.className), yi.createElement("svg", wl({
            stroke: "currentColor",
            fill: "currentColor",
            strokeWidth: "0"
        }, a.attr, r, c, {
            className: p,
            style: Tl(Tl({
                color: e.color || a.color
            }, a.style), e.style),
            height: h,
            width: h,
            xmlns: "http://www.w3.org/2000/svg"
        }), f && yi.createElement("title", null, f), e.children)
    };
    return E0 !== void 0 ? yi.createElement(E0.Consumer, null, a => i(a)) : i(tS)
}

function cN(e) {
    return nS({
        attr: {
            role: "img",
            viewBox: "0 0 24 24"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z"
            },
            child: []
        }]
    })(e)
}

function fN(e) {
    return nS({
        attr: {
            role: "img",
            viewBox: "0 0 24 24"
        },
        child: [{
            tag: "path",
            attr: {
                d: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"
            },
            child: []
        }]
    })(e)
}
const dN = [{
        href: "tel:+919327694677",
        icon: aA,
        label: "Phone / WhatsApp",
        sub: "+91 93276 94677",
        color: "text-primary",
        testId: "link-contact-phone"
    }, {
        href: "mailto:contactwithus47@gmail.com",
        icon: tA,
        label: "Email",
        sub: "contactwithus47@gmail.com",
        color: "text-primary",
        testId: "link-contact-email"
    }],
    hN = [{
        href: "https://www.instagram.com/krish_nimavat_47",
        Icon: fN,
        label: "Instagram",
        testId: "link-contact-instagram"
    }, {
        href: "https://x.com/KrishNimavt47",
        Icon: cN,
        label: "X",
        testId: "link-contact-x"
    }, {
        href: "https://www.linkedin.com/in/krish-nimavat-08a80541b",
        Icon: $E,
        label: "LinkedIn",
        testId: "link-contact-linkedin"
    }];

function mN() {
    return E.jsx("section", {
        className: "py-24 px-6",
        children: E.jsxs("div", {
            className: "container mx-auto max-w-3xl",
            children: [E.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5
                },
                className: "text-center mb-14",
                children: [E.jsx("span", {
                    className: "font-mono text-xs font-medium text-secondary tracking-widest uppercase mb-4 block",
                    children: "Contact"
                }), E.jsx("h1", {
                    className: "text-4xl md:text-5xl font-serif font-bold mb-4",
                    children: "Let's Build Something"
                }), E.jsx("p", {
                    className: "text-lg text-muted-foreground max-w-lg mx-auto",
                    children: "Got a project in mind? I'd love to hear it. Pick your preferred way to reach me:"
                })]
            }), E.jsxs(Ct.div, {
                initial: {
                    opacity: 0,
                    y: 20
                },
                animate: {
                    opacity: 1,
                    y: 0
                },
                transition: {
                    duration: .5,
                    delay: .15
                },
                className: "bg-white rounded-3xl border border-border shadow-lg p-5 sm:p-8 md:p-12",
                children: [E.jsx("div", {
                    className: "flex flex-col gap-4 mb-8",
                    children: dN.map(e => E.jsxs("a", {
                        href: e.href,
                        className: "flex items-center gap-3 bg-background hover:bg-muted border border-border py-4 px-4 rounded-2xl font-medium transition-colors group min-w-0",
                        "data-testid": e.testId,
                        children: [E.jsx("div", {
                            className: "w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform",
                            children: E.jsx(e.icon, {
                                className: `w-5 h-5 ${e.color}`
                            })
                        }), E.jsxs("div", {
                            className: "text-left min-w-0 flex-1",
                            children: [E.jsx("div", {
                                className: "font-semibold text-sm leading-snug",
                                children: e.label
                            }), E.jsx("div", {
                                className: "text-xs text-muted-foreground font-mono mt-0.5 break-all",
                                children: e.sub
                            })]
                        })]
                    }, e.href))
                }), E.jsx("div", {
                    className: "h-px bg-border mb-8"
                }), E.jsx("p", {
                    className: "text-sm font-mono text-muted-foreground mb-4 text-center",
                    children: "Or find me on"
                }), E.jsx("div", {
                    className: "grid grid-cols-3 gap-4",
                    children: hN.map(e => E.jsxs("a", {
                        href: e.href,
                        target: "_blank",
                        rel: "noreferrer",
                        className: "flex flex-col items-center justify-center gap-2 bg-background hover:bg-muted border border-border py-5 rounded-2xl transition-colors group",
                        "data-testid": e.testId,
                        children: [E.jsx(e.Icon, {
                            className: "w-6 h-6 text-foreground group-hover:text-primary transition-colors"
                        }), E.jsx("span", {
                            className: "text-xs font-medium",
                            children: e.label
                        })]
                    }, e.href))
                })]
            })]
        })
    })
}
const pN = new c2;

function yN() {
    return E.jsx(d2, {
        client: pN,
        children: E.jsxs(HC, {
            children: [E.jsx(G3, {
                children: E.jsxs(z2, {
                    children: [E.jsx(Wa, {
                        path: "/",
                        component: I3
                    }), E.jsx(Wa, {
                        path: "/about",
                        component: $3
                    }), E.jsx(Wa, {
                        path: "/services",
                        component: tN
                    }), E.jsx(Wa, {
                        path: "/why-me",
                        component: nN
                    }), E.jsx(Wa, {
                        path: "/contact",
                        component: mN
                    })]
                })
            }), E.jsx(oR, {})]
        })
    })
}
zT.createRoot(document.getElementById("root")).render(E.jsx(yN, {}));