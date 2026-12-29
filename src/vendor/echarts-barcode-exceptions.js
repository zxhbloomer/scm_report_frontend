function i(t, e) {
    if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function r(t, e) {
    if (!t) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return !e || "object" != typeof e && "function" != typeof e ? t : e;
}
function a(t, e) {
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
}
var o = function() {
    function t(e, n) {
        i(this, t);
        var a = r(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
        return a.name = "InvalidInputException", a.symbology = e, a.input = n, a.message = '"' + a.input + '" is not a valid input for ' + a.symbology, a;
    }
    return a(t, Error), t;
}(), s = function() {
    function t() {
        i(this, t);
        var e = r(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
        return e.name = "InvalidElementException", e.message = "Not supported type to render on", e;
    }
    return a(t, Error), t;
}(), l = function() {
    function t() {
        i(this, t);
        var e = r(this, (t.__proto__ || Object.getPrototypeOf(t)).call(this));
        return e.name = "NoElementException", e.message = "No element to render on.", e;
    }
    return a(t, Error), t;
}();
export { o as InvalidInputException, s as InvalidElementException, l as NoElementException };
