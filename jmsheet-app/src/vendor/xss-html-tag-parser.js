import i from "../vendor/xss-array-string-utils.js";
function r(t) {
    var e, n = i.spaceIndex(t);
    return e = -1 === n ? t.slice(1, -1) : t.slice(1, n + 1), "/" === (e = i.trim(e).toLowerCase()).slice(0, 1) && (e = e.slice(1)), "/" === e.slice(-1) && (e = e.slice(0, -1)), e;
}
function a(t) {
    return "</" === t.slice(0, 2);
}
var o = /[^a-zA-Z0-9\\_:.-]/gim;
function s(t, e) {
    for(; e < t.length; e++){
        var n = t[e];
        if (" " !== n) return "=" === n ? e : -1;
    }
}
function l(t, e) {
    for(; e < t.length; e++){
        var n = t[e];
        if (" " !== n) return "'" === n || '"' === n ? e : -1;
    }
}
function c(t, e) {
    for(; e > 0; e--){
        var n = t[e];
        if (" " !== n) return "=" === n ? e : -1;
    }
}
function u(t) {
    return function(t) {
        return '"' === t[0] && '"' === t[t.length - 1] || "'" === t[0] && "'" === t[t.length - 1];
    }(t) ? t.substr(1, t.length - 2) : t;
}
export const parseTag = function(t, e, n) {
    "use strict";
    var i = "", o = 0, s = !1, l = !1, c = 0, u = t.length, A = "", h = "";
    t: for(c = 0; c < u; c++){
        var d = t.charAt(c);
        if (!1 === s) {
            if ("<" === d) {
                s = c;
                continue;
            }
        } else if (!1 === l) {
            if ("<" === d) {
                i += n(t.slice(o, c));
                s = c;
                o = c;
                continue;
            }
            if (">" === d || c === u - 1) {
                i += n(t.slice(o, s));
                A = r(h = t.slice(s, c + 1));
                i += e(s, i.length, A, h, a(h));
                o = c + 1;
                s = !1;
                continue;
            }
            if ('"' === d || "'" === d) for(var f = 1, p = t.charAt(c - f); "" === p.trim() || "=" === p;){
                if ("=" === p) {
                    l = d;
                    continue t;
                }
                p = t.charAt(c - ++f);
            }
        } else if (d === l) {
            l = !1;
            continue;
        }
    }
    return o < u && (i += n(t.substr(o))), i;
};
export const parseAttr = function(t, e) {
    "use strict";
    var n = 0, r = 0, a = [], A = !1, h = t.length;
    function d(t, n) {
        if (!((t = (t = i.trim(t)).replace(o, "").toLowerCase()).length < 1)) {
            var r = e(t, n || "");
            r && a.push(r);
        }
    }
    for(var f = 0; f < h; f++){
        var p, g = t.charAt(f);
        if (!1 !== A || "=" !== g) if (!1 === A || f !== r) if (/\s|\n|\t/.test(g)) {
            if (t = t.replace(/\s|\n|\t/g, " "), !1 === A) {
                if (-1 === (p = s(t, f))) {
                    d(i.trim(t.slice(n, f)));
                    A = !1;
                    n = f + 1;
                    continue;
                }
                f = p - 1;
                continue;
            }
            if (-1 === (p = c(t, f - 1))) {
                d(A, u(i.trim(t.slice(n, f))));
                A = !1;
                n = f + 1;
                continue;
            }
        } else ;
        else {
            if (-1 === (p = t.indexOf(g, f + 1))) break;
            d(A, i.trim(t.slice(r + 1, p)));
            A = !1;
            n = (f = p) + 1;
        }
        else A = t.slice(n, f), n = f + 1, r = '"' === t.charAt(n) || "'" === t.charAt(n) ? n : l(t, f + 1);
    }
    return n < t.length && (!1 === A ? d(t.slice(n)) : d(A, u(i.trim(t.slice(n))))), i.trim(a.join(" "));
};
