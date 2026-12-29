import * as a from "../vendor/echarts-barcode-boundary-constants.js";
import * as o from "../vendor/echarts-text-model.js";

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
var s = function(t) {
    function e() {
        return function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e), function(t, e) {
            if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !e || "object" != typeof e && "function" != typeof e ? t : e;
        }(this, (e.__proto__ || Object.getPrototypeOf(e)).apply(this, arguments));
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
                return -1 !== this.data.search(/^([0-9]{2})+$/);
            }
        },
        {
            key: "encode",
            value: function() {
                var t = this, e = this.data.match(/.{2}/g).map(function(e) {
                    return t.encodePair(e);
                }).join("");
                return {
                    data: a.START_BIN + e + a.END_BIN,
                    text: this.text
                };
            }
        },
        {
            key: "encodePair",
            value: function(t) {
                var e = a.BINARIES[t[1]];
                return a.BINARIES[t[0]].split("").map(function(t, n) {
                    return ("1" === t ? "111" : "1") + ("1" === e[n] ? "000" : "0");
                }).join("");
            }
        }
    ]), e;
}(o.default);
export default s;
