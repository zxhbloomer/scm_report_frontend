import * as s from "./echarts-barcode-ean-renderer.js";
var i, r = function() {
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
}(), a = function t(e, n, i) {
    null === e && (e = Function.prototype);
    var r = Object.getOwnPropertyDescriptor(e, n);
    if (void 0 === r) {
        var a = Object.getPrototypeOf(e);
        return null === a ? void 0 : t(a, n, i);
    }
    if ("value" in r) return r.value;
    var o = r.get;
    return void 0 !== o ? o.call(i) : void 0;
};
var l = function(t) {
    return (10 - t.substr(0, 7).split("").map(function(t) {
        return +t;
    }).reduce(function(t, e, n) {
        return n % 2 ? t + e : t + 3 * e;
    }, 0) % 10) % 10;
}, c = function(t) {
    function e(t, n) {
        return function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e), -1 !== t.search(/^[0-9]{7}$/) && (t += l(t)), function(t, e) {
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
                return -1 !== this.data.search(/^[0-9]{8}$/) && +this.data[7] === l(this.data);
            }
        },
        {
            key: "leftText",
            value: function() {
                return a(e.prototype.__proto__ || Object.getPrototypeOf(e.prototype), "leftText", this).call(this, 0, 4);
            }
        },
        {
            key: "leftEncode",
            value: function() {
                var t = this.data.substr(0, 4);
                return a(e.prototype.__proto__ || Object.getPrototypeOf(e.prototype), "leftEncode", this).call(this, t, "LLLL");
            }
        },
        {
            key: "rightText",
            value: function() {
                return a(e.prototype.__proto__ || Object.getPrototypeOf(e.prototype), "rightText", this).call(this, 4, 4);
            }
        },
        {
            key: "rightEncode",
            value: function() {
                var t = this.data.substr(4, 4);
                return a(e.prototype.__proto__ || Object.getPrototypeOf(e.prototype), "rightEncode", this).call(this, t, "RRRR");
            }
        }
    ]), e;
}(s.default);
export default c;
