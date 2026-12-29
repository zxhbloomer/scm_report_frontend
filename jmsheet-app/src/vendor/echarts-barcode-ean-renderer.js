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
import * as base103 from "../vendor/echarts-text-model.js";
var s = function(t) {
    function e(t, n) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e);
        var i = function(t, e) {
            if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
            return !e || "object" != typeof e && "function" != typeof e ? t : e;
        }(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t, n));
        return i.fontSize = !n.flat && n.fontSize > 10 * n.width ? 10 * n.width : n.fontSize, i.guardHeight = n.height + i.fontSize / 2 + n.textMargin, i;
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
            key: "encode",
            value: function() {
                return this.options.flat ? this.encodeFlat() : this.encodeGuarded();
            }
        },
        {
            key: "leftText",
            value: function(t, e) {
                return this.text.substr(t, e);
            }
        },
        {
            key: "leftEncode",
            value: function(t, e) {
                return (0, a.default)(t, e);
            }
        },
        {
            key: "rightText",
            value: function(t, e) {
                return this.text.substr(t, e);
            }
        },
        {
            key: "rightEncode",
            value: function(t, e) {
                return (0, a.default)(t, e);
            }
        },
        {
            key: "encodeGuarded",
            value: function() {
                var t = {
                    fontSize: this.fontSize
                }, e = {
                    height: this.guardHeight
                };
                return [
                    {
                        data: r.SIDE_BIN,
                        options: e
                    },
                    {
                        data: this.leftEncode(),
                        text: this.leftText(),
                        options: t
                    },
                    {
                        data: r.MIDDLE_BIN,
                        options: e
                    },
                    {
                        data: this.rightEncode(),
                        text: this.rightText(),
                        options: t
                    },
                    {
                        data: r.SIDE_BIN,
                        options: e
                    }
                ];
            }
        },
        {
            key: "encodeFlat",
            value: function() {
                return {
                    data: [
                        r.SIDE_BIN,
                        this.leftEncode(),
                        r.MIDDLE_BIN,
                        this.rightEncode(),
                        r.SIDE_BIN
                    ].join(""),
                    text: this.text
                };
            }
        }
    ]), e;
}(base103.default);
export default s;
