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
var r = function() {
    function t(e) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, t);
        this.api = e;
    }
    return i(t, [
        {
            key: "handleCatch",
            value: function(t) {
                if ("InvalidInputException" !== t.name) throw t;
                if (this.api._options.valid === this.api._defaults.valid) throw t.message;
                this.api._options.valid(!1);
                this.api.render = function() {};
            }
        },
        {
            key: "wrapBarcodeCall",
            value: function(t) {
                try {
                    var e = t.apply(void 0, arguments);
                    return this.api._options.valid(!0), e;
                } catch (t) {
                    return this.handleCatch(t), this.api;
                }
            }
        }
    ]), t;
}();
export default r;
