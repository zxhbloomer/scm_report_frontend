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
    function t(e, n, i) {
        !function(t, e) {
            if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
        }(this, t);
        this.object = e;
        this.encodings = n;
        this.options = i;
    }
    return i(t, [
        {
            key: "render",
            value: function() {
                this.object.encodings = this.encodings;
            }
        }
    ]), t;
}();
export default r;
