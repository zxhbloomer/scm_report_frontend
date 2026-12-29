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
import * as r from "../vendor/echarts-barcode-binary-decoder.js";
import * as base103 from "../vendor/echarts-text-model.js";

export { s as checksum };
var o = function(t) {
    function e(t, n) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
        -1 !== t.search(/^[0-9]{11}$/) && (t += s(t));
        var i = function(t, e) {
            if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !e || "object" != typeof e && "function" != typeof e ? t : e;
        }(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t, n));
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
                return -1 !== this.data.search(/^[0-9]{12}$/) && this.data[11] == s(this.data);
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
                return t += "101", t += (0, r.default)(this.data.substr(0, 6), "LLLLLL"), t += "01010", t += (0, r.default)(this.data.substr(6, 6), "RRRRRR"), {
                    data: t += "101",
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
                    text: this.text.substr(0, 1),
                    options: {
                        textAlign: "left",
                        fontSize: this.fontSize
                    }
                }), t.push({
                    data: "101" + (0, r.default)(this.data[0], "L"),
                    options: {
                        height: this.guardHeight
                    }
                }), t.push({
                    data: (0, r.default)(this.data.substr(1, 5), "LLLLL"),
                    text: this.text.substr(1, 5),
                    options: {
                        fontSize: this.fontSize
                    }
                }), t.push({
                    data: "01010",
                    options: {
                        height: this.guardHeight
                    }
                }), t.push({
                    data: (0, r.default)(this.data.substr(6, 5), "RRRRR"),
                    text: this.text.substr(6, 5),
                    options: {
                        fontSize: this.fontSize
                    }
                }), t.push({
                    data: (0, r.default)(this.data[11], "R") + "101",
                    options: {
                        height: this.guardHeight
                    }
                }), this.displayValue && t.push({
                    data: "00000000",
                    text: this.text.substr(11, 1),
                    options: {
                        textAlign: "right",
                        fontSize: this.fontSize
                    }
                }), t;
            }
        }
    ]), e;
}(base103.default);
function s(t) {
    var e, n = 0;
    for(e = 1; e < 11; e += 2)n += parseInt(t[e]);
    for(e = 0; e < 11; e += 2)n += 3 * parseInt(t[e]);
    return (10 - n % 10) % 10;
}
export default o;
