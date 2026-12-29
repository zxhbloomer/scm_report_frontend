var i = function() {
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
import * as r from "../vendor/echarts-barcode-constants.js";
import * as a from "../vendor/echarts-barcode-binary-decoder.js";
import * as o from "../vendor/echarts-text-model.js";
var l = function(t) {
    function e(t, n) {
        return function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e), function(t, e) {
            if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !e || "object" != typeof e && "function" != typeof e ? t : e;
        }(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t, n));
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
    }(e, t), i(e, [
        {
            key: "valid",
            value: function() {
                return -1 !== this.data.search(/^[0-9]{5}$/);
            }
        },
        {
            key: "encode",
            value: function() {
                var t, e = r.EAN5_STRUCTURE[t = this.data, t.split("").map(function(t) {
                    return +t;
                }).reduce(function(t, e, n) {
                    return n % 2 ? t + 9 * e : t + 3 * e;
                }, 0) % 10];
                return {
                    data: "1011" + (0, a.default)(this.data, e, "01"),
                    text: this.text
                };
            }
        }
    ]), e;
}(o.default);
export default l;
