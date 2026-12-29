import * as i from "./echarts-barcode-code128-renderer.js";
import * as r from "./echarts-barcode-code128-auto.js";
function o(t, e) {
    if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !e || "object" != typeof e && "function" != typeof e ? t : e;
}
var s = function(t) {
    function e(t, n) {
        if (function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, e), /^[\x00-\x7F\xC8-\xD3]+$/.test(t)) var i = o(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, (0, r.default)(t), n));
        else i = o(this, (e.__proto__ || Object.getPrototypeOf(e)).call(this, t, n));
        return o(i);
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
    }(e, t), e;
}(i.default);
export default s;
