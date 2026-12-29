import a from "./echarts-text-model.js";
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
var o = function(t) {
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
    }(e, t), r(e, [
        {
            key: "encode",
            value: function() {
                for(var t = "110", e = 0; e < this.data.length; e++){
                    var n = parseInt(this.data[e]).toString(2);
                    n = s(n, 4 - n.length);
                    for(var i = 0; i < n.length; i++)t += "0" == n[i] ? "100" : "110";
                }
                return {
                    data: t += "1001",
                    text: this.text
                };
            }
        },
        {
            key: "valid",
            value: function() {
                return -1 !== this.data.search(/^[0-9]+$/);
            }
        }
    ]), e;
}(a);
function s(t, e) {
    for(var n = 0; n < e; n++)t = "0" + t;
    return t;
}
export default o;
