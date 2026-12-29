(function(e) {
    var n;
    n = function() {
        "use strict";
        var t = function(t) {
            var e = t.id, n = t.viewBox, i = t.content;
            this.id = e;
            this.viewBox = n;
            this.content = i;
        };
        function n(t, e) {
            return t(e = {
                exports: {}
            }, e.exports), e.exports;
        }
        t.prototype.stringify = function() {
            return this.content;
        };
        t.prototype.toString = function() {
            return this.stringify();
        };
        t.prototype.destroy = function() {
            var t = this;
            [
                "id",
                "viewBox",
                "content"
            ].forEach(function(e) {
                return delete t[e];
            });
        };
        "undefined" != typeof window ? window : void 0 !== e || "undefined" != typeof self && self;
        var i = n(function(t, e) {
            t.exports = function() {
                function t(t) {
                    return t && "object" == typeof t && "[object RegExp]" !== Object.prototype.toString.call(t) && "[object Date]" !== Object.prototype.toString.call(t);
                }
                function e(t) {
                    return Array.isArray(t) ? [] : {};
                }
                function n(n, i) {
                    return i && !0 === i.clone && t(n) ? a(e(n), n, i) : n;
                }
                function i(e, i, r) {
                    var o = e.slice();
                    return i.forEach(function(i, s) {
                        void 0 === o[s] ? o[s] = n(i, r) : t(i) ? o[s] = a(e[s], i, r) : -1 === e.indexOf(i) && o.push(n(i, r));
                    }), o;
                }
                function r(e, i, r) {
                    var o = {};
                    return t(e) && Object.keys(e).forEach(function(t) {
                        o[t] = n(e[t], r);
                    }), Object.keys(i).forEach(function(s) {
                        t(i[s]) && e[s] ? o[s] = a(e[s], i[s], r) : o[s] = n(i[s], r);
                    }), o;
                }
                function a(t, e, a) {
                    var o = Array.isArray(e), s = (a || {
                        arrayMerge: i
                    }).arrayMerge || i;
                    return o ? Array.isArray(t) ? s(t, e, a) : n(e, a) : r(t, e, a);
                }
                return a.all = function(t, e) {
                    if (!Array.isArray(t) || t.length < 2) throw new Error("first argument should be an array with at least two elements");
                    return t.reduce(function(t, n) {
                        return a(t, n, e);
                    });
                }, a;
            }();
        }), r = n(function(t, e) {
            e.default = {
                svg: {
                    name: "xmlns",
                    uri: "http://www.w3.org/2000/svg"
                },
                xlink: {
                    name: "xmlns:xlink",
                    uri: "http://www.w3.org/1999/xlink"
                }
            };
            t.exports = e.default;
        }), a = r.svg, o = r.xlink, s = {};
        s[a.name] = a.uri;
        s[o.name] = o.uri;
        var l = function(t, e) {
            void 0 === t && (t = "");
            var n = function(t) {
                return Object.keys(t).map(function(e) {
                    return e + '="' + t[e].toString().replace(/"/g, "&quot;") + '"';
                }).join(" ");
            }(i(s, e || {}));
            return "<svg " + n + ">" + t + "</svg>";
        }, c = function(t) {
            function e() {
                t.apply(this, arguments);
            }
            t && (e.__proto__ = t);
            e.prototype = Object.create(t && t.prototype);
            e.prototype.constructor = e;
            var n = {
                isMounted: {}
            };
            return n.isMounted.get = function() {
                return !!this.node;
            }, e.createFromExistingNode = function(t) {
                return new e({
                    id: t.getAttribute("id"),
                    viewBox: t.getAttribute("viewBox"),
                    content: t.outerHTML
                });
            }, e.prototype.destroy = function() {
                this.isMounted && this.unmount();
                t.prototype.destroy.call(this);
            }, e.prototype.mount = function(t) {
                if (this.isMounted) return this.node;
                var e = "string" == typeof t ? document.querySelector(t) : t, n = this.render();
                return this.node = n, e.appendChild(n), n;
            }, e.prototype.render = function() {
                var t = this.stringify();
                return function(t) {
                    var e = !!document.importNode, n = (new DOMParser).parseFromString(t, "image/svg+xml").documentElement;
                    return e ? document.importNode(n, !0) : n;
                }(l(t)).childNodes[0];
            }, e.prototype.unmount = function() {
                this.node.parentNode.removeChild(this.node);
            }, Object.defineProperties(e.prototype, n), e;
        }(t);
        return c;
    };
    module.exports = n();
}).call(this, require("./module-161.js"));
