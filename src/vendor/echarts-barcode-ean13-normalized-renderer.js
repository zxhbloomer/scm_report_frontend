import * as r from "./echarts-barcode-binary-decoder.js";
import * as a from "./echarts-text-model.js";
import * as o from "./echarts-barcode-ean13-renderer.js";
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
function l(t, e) {
    if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !e || "object" != typeof e && "function" != typeof e ? t : e;
}
var c = [
    "XX00000XXX",
    "XX10000XXX",
    "XX20000XXX",
    "XXX00000XX",
    "XXXX00000X",
    "XXXXX00005",
    "XXXXX00006",
    "XXXXX00007",
    "XXXXX00008",
    "XXXXX00009"
], u = [
    [
        "EEEOOO",
        "OOOEEE"
    ],
    [
        "EEOEOO",
        "OOEOEE"
    ],
    [
        "EEOOEO",
        "OOEEOE"
    ],
    [
        "EEOOOE",
        "OOEEEO"
    ],
    [
        "EOEEOO",
        "OEOOEE"
    ],
    [
        "EOOEEO",
        "OEEOOE"
    ],
    [
        "EOOOEE",
        "OEEEOO"
    ],
    [
        "EOEOEO",
        "OEOEOE"
    ],
    [
        "EOEOOE",
        "OEOEEO"
    ],
    [
        "EOOEOE",
        "OEEOEO"
    ]
], A = function(t) {
    function e(t, n) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
        var i = l(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t, n));
        if (i.isValid = !1, -1 !== t.search(/^[0-9]{6}$/)) i.middleDigits = t, i.upcA = h(t, "0"), i.text = n.text || "" + i.upcA[0] + t + i.upcA[i.upcA.length - 1], i.isValid = !0;
        else {
            if (-1 === t.search(/^[01][0-9]{7}$/)) return l(i);
            if (i.middleDigits = t.substring(1, t.length - 1), i.upcA = h(i.middleDigits, t[0]), i.upcA[i.upcA.length - 1] !== t[t.length - 1]) return l(i);
            i.isValid = !0;
        }
        return i.displayValue = n.displayValue, n.fontSize > 10 * n.width ? i.fontSize = 10 * n.width : i.fontSize = n.fontSize, i.guardHeight = n.height + i.fontSize / 2 + n.textMargin, i;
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
                return this.isValid;
            }
        },
        {
            key: "encode",
            value: function() {
                return this.options.flat ? this.flatEncoding() : this.guardedEncoding();
            }
        },
        {
            key: "flatEncoding",
            value: function() {
                var t = "";
                return t += "101", t += this.encodeMiddleDigits(), {
                    data: t += "010101",
                    text: this.text
                };
            }
        },
        {
            key: "guardedEncoding",
            value: function() {
                var t = [];
                return this.displayValue && t.push({
                    data: "00000000",
                    text: this.text[0],
                    options: {
                        textAlign: "left",
                        fontSize: this.fontSize
                    }
                }), t.push({
                    data: "101",
                    options: {
                        height: this.guardHeight
                    }
                }), t.push({
                    data: this.encodeMiddleDigits(),
                    text: this.text.substring(1, 7),
                    options: {
                        fontSize: this.fontSize
                    }
                }), t.push({
                    data: "010101",
                    options: {
                        height: this.guardHeight
                    }
                }), this.displayValue && t.push({
                    data: "00000000",
                    text: this.text[7],
                    options: {
                        textAlign: "right",
                        fontSize: this.fontSize
                    }
                }), t;
            }
        },
        {
            key: "encodeMiddleDigits",
            value: function() {
                var t = this.upcA[0], e = this.upcA[this.upcA.length - 1], n = u[parseInt(e)][parseInt(t)];
                return (0, r.default)(this.middleDigits, n);
            }
        }
    ]), e;
}(a.default);
function h(t, e) {
    for(var n = parseInt(t[t.length - 1]), i = c[n], r = "", a = 0, s = 0; s < i.length; s++){
        var l = i[s];
        r += "X" === l ? t[a++] : l;
    }
    return "" + (r = "" + e + r) + (0, o.checksum)(r);
}
export default A;
