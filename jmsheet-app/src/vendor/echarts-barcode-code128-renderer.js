import * as o from "../vendor/echarts-text-model.js";
import * as s from "../vendor/echarts-barcode-code128-constants.js";

var r = function() {
    function t(t, e) {
        for(var n = 0; n < e.length; n++){
            var i = e[n];
            i.enumerable = i.enumerable || !1;
            i.configurable = !0;
            "value" in i && (i.writable = !0);
            Object.defineProperty(t, i.key, i);
        }
    }
    return function(e, n, i) {
        return n && t(e.prototype, n), i && t(e, i), e;
    };
}();
var l = function(t) {
    function e(t, n) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
        var i = function(t, e) {
            if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !e || "object" != typeof e && "function" != typeof e ? t : e;
        }(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t.substring(1), n));
        return i.bytes = t.split("").map(function(t) {
            return t.charCodeAt(0);
        }), i;
    }
    return function(t, e) {
        if ("function" != typeof e && null !== e) throw new TypeError("Super expression must either be null or a function, not " + typeof e);
        t.prototype = Object.create(e && e.prototype, {
            constructor: {
                value: t,
                enumerable: !1,
                writable: !0,
                configurable: !0
            }
        });
        e && (Object.setPrototypeOf ? Object.setPrototypeOf(t, e) : t.__proto__ = e);
    }(e, t), r(e, [
        {
            key: "valid",
            value: function() {
                return /^[\x00-\x7F\xC8-\xD3]+$/.test(this.data);
            }
        },
        {
            key: "encode",
            value: function() {
                var t = this.bytes, n = t.shift() - 105, i = s.SET_BY_CODE[n];
                if (void 0 === i) throw new RangeError("The encoding does not start with a start character.");
                !0 === this.shouldEncodeAsEan128() && t.unshift(s.FNC1);
                var r = e.next(t, 1, i);
                return {
                    text: this.text === this.data ? this.text.replace(/[^\x20-\x7E]/g, "") : this.text,
                    data: e.getBar(n) + r.result + e.getBar((r.checksum + n) % s.MODULO) + e.getBar(s.STOP)
                };
            }
        },
        {
            key: "shouldEncodeAsEan128",
            value: function() {
                var t = this.options.ean128 || !1;
                return "string" == typeof t && (t = "true" === t.toLowerCase()), t;
            }
        }
    ], [
        {
            key: "getBar",
            value: function(t) {
                return s.BARS[t] ? s.BARS[t].toString() : "";
            }
        },
        {
            key: "correctIndex",
            value: function(t, e) {
                if (e === s.SET_A) {
                    var n = t.shift();
                    return n < 32 ? n + 64 : n - 32;
                }
                return e === s.SET_B ? t.shift() - 32 : 10 * (t.shift() - 48) + t.shift() - 48;
            }
        },
        {
            key: "next",
            value: function(t, n, i) {
                if (!t.length) return {
                    result: "",
                    checksum: 0
                };
                var r = void 0, a = void 0;
                if (t[0] >= 200) {
                    a = t.shift() - 105;
                    var o = s.SWAP[a];
                    void 0 !== o ? r = e.next(t, n + 1, o) : (i !== s.SET_A && i !== s.SET_B || a !== s.SHIFT || (t[0] = i === s.SET_A ? t[0] > 95 ? t[0] - 96 : t[0] : t[0] < 32 ? t[0] + 96 : t[0]), r = e.next(t, n + 1, i));
                } else a = e.correctIndex(t, i), r = e.next(t, n + 1, i);
                var l = a * n;
                return {
                    result: e.getBar(a) + r.result,
                    checksum: l + r.checksum
                };
            }
        }
    ]), e;
}(o.default);
export default l;
