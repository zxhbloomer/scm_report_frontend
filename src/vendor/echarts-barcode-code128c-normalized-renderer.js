import * as o from "./echarts-barcode-code128c-renderer.js";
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
    var e = t.substr(0, 13).split("").map(function(t) {
        return parseInt(t, 10);
    }).reduce(function(t, e, n) {
        return t + e * (3 - n % 2 * 2);
    }, 0);
    return 10 * Math.ceil(e / 10) - e;
}, l = function(t) {
    function e(t, n) {
        return function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e), -1 !== t.search(/^[0-9]{13}$/) && (t += s(t)), function(t, e) {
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
    }(e, t), r(e, [
        {
            key: "valid",
            value: function() {
                return -1 !== this.data.search(/^[0-9]{14}$/) && +this.data[13] === s(this.data);
            }
        }
    ]), e;
}(o.default);
export default l;
