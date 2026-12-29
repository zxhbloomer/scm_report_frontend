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
        return function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e), t = t.toUpperCase(), n.mod43 && (t += function(t) {
            return s[t];
        }(function(t) {
            for(var e = 0, n = 0; n < t.length; n++)e += u(t[n]);
            return e %= 43;
        }(t))), function(t, e) {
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
                for(var t = c("*"), e = 0; e < this.data.length; e++)t += c(this.data[e]) + "0";
                return {
                    data: t += c("*"),
                    text: this.text
                };
            }
        },
        {
            key: "valid",
            value: function() {
                return -1 !== this.data.search(/^[0-9A-Z\-\.\ \$\/\+\%]+$/);
            }
        }
    ]), e;
}(((i = a) && i.__esModule ? i : {
    default: i
}).default), s = [
    "0",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
    "G",
    "H",
    "I",
    "J",
    "K",
    "L",
    "M",
    "N",
    "O",
    "P",
    "Q",
    "R",
    "S",
    "T",
    "U",
    "V",
    "W",
    "X",
    "Y",
    "Z",
    "-",
    ".",
    " ",
    "$",
    "/",
    "+",
    "%",
    "*"
], l = [
    20957,
    29783,
    23639,
    30485,
    20951,
    29813,
    23669,
    20855,
    29789,
    23645,
    29975,
    23831,
    30533,
    22295,
    30149,
    24005,
    21623,
    29981,
    23837,
    22301,
    30023,
    23879,
    30545,
    22343,
    30161,
    24017,
    21959,
    30065,
    23921,
    22385,
    29015,
    18263,
    29141,
    17879,
    29045,
    18293,
    17783,
    29021,
    18269,
    17477,
    17489,
    17681,
    20753,
    35770
];
function c(t) {
    return function(t) {
        return l[t].toString(2);
    }(u(t));
}
function u(t) {
    return s.indexOf(t);
}
export { o as CODE39 };
