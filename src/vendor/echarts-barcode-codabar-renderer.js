import a from "./echarts-text-model.js";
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
}();
var o = function(t) {
    function e(t, n) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
        0 === t.search(/^[0-9\-\$\:\.\+\/]+$/) && (t = "A" + t + "A");
        var i = function(t, e) {
            if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !e || "object" != typeof e && "function" != typeof e ? t : e;
        }(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t.toUpperCase(), n));
        return i.text = i.options.text || i.text.replace(/[A-D]/g, ""), i;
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
                return -1 !== this.data.search(/^[A-D][0-9\-\$\:\.\+\/]+[A-D]$/);
            }
        },
        {
            key: "encode",
            value: function() {
                for(var t = [], e = this.getEncodings(), n = 0; n < this.data.length; n++)t.push(e[this.data.charAt(n)]), n !== this.data.length - 1 && t.push("0");
                return {
                    text: this.text,
                    data: t.join("")
                };
            }
        },
        {
            key: "getEncodings",
            value: function() {
                return {
                    0: "101010011",
                    1: "101011001",
                    2: "101001011",
                    3: "110010101",
                    4: "101101001",
                    5: "110101001",
                    6: "100101011",
                    7: "100101101",
                    8: "100110101",
                    9: "110100101",
                    "-": "101001101",
                    $: "101100101",
                    ":": "1101011011",
                    "/": "1101101011",
                    ".": "1101101101",
                    "+": "1011011011",
                    A: "1011001001",
                    B: "1001001011",
                    C: "1010010011",
                    D: "1010011001"
                };
            }
        }
    ]), e;
}(((i = a) && i.__esModule ? i : {
    default: i
}).default);
export { o as codabar };
