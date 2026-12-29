module.exports = function(t) {
    if (!t.webpackPolyfill) {
        var e = Object.create(t);
        e.children || (e.children = []);
        Object.defineProperty(e, "loaded", {
            enumerable: !0,
            get: function() {
                return e.l;
            }
        });
        Object.defineProperty(e, "id", {
            enumerable: !0,
            get: function() {
                return e.i;
            }
        });
        Object.defineProperty(e, "exports", {
            enumerable: !0
        });
        e.webpackPolyfill = 1;
    }
    return e;
};
