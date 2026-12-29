(function(e) {
    var n;
    n = function() {
        "use strict";
        function t(t, e) {
            return t(e = {
                exports: {}
            }, e.exports), e.exports;
        }
        "undefined" != typeof window ? window : void 0 !== e || "undefined" != typeof self && self;
        var n = t(function(t, e) {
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
        }), i = t(function(t, e) {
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
        }), r = i.svg, a = i.xlink, o = {};
        o[r.name] = r.uri;
        o[a.name] = a.uri;
        var s, l = function(t, e) {
            void 0 === t && (t = "");
            var i = function(t) {
                return Object.keys(t).map(function(e) {
                    return e + '="' + t[e].toString().replace(/"/g, "&quot;") + '"';
                }).join(" ");
            }(n(o, e || {}));
            return "<svg " + i + ">" + t + "</svg>";
        }, c = i.svg, u = i.xlink, A = {
            attrs: (s = {
                style: [
                    "position: absolute",
                    "width: 0",
                    "height: 0"
                ].join("; "),
                "aria-hidden": "true"
            }, s[c.name] = c.uri, s[u.name] = u.uri, s)
        }, h = function(t) {
            this.config = n(A, t || {});
            this.symbols = [];
        };
        h.prototype.add = function(t) {
            var e = this.symbols, n = this.find(t.id);
            return n ? (e[e.indexOf(n)] = t, !1) : (e.push(t), !0);
        };
        h.prototype.remove = function(t) {
            var e = this.symbols, n = this.find(t);
            return !!n && (e.splice(e.indexOf(n), 1), n.destroy(), !0);
        };
        h.prototype.find = function(t) {
            return this.symbols.filter(function(e) {
                return e.id === t;
            })[0] || null;
        };
        h.prototype.has = function(t) {
            return null !== this.find(t);
        };
        h.prototype.stringify = function() {
            var t = this.config.attrs, e = this.symbols.map(function(t) {
                return t.stringify();
            }).join("");
            return l(e, t);
        };
        h.prototype.toString = function() {
            return this.stringify();
        };
        h.prototype.destroy = function() {
            this.symbols.forEach(function(t) {
                return t.destroy();
            });
        };
        var d = function(t) {
            var e = t.id, n = t.viewBox, i = t.content;
            this.id = e;
            this.viewBox = n;
            this.content = i;
        };
        d.prototype.stringify = function() {
            return this.content;
        };
        d.prototype.toString = function() {
            return this.stringify();
        };
        d.prototype.destroy = function() {
            var t = this;
            [
                "id",
                "viewBox",
                "content"
            ].forEach(function(e) {
                return delete t[e];
            });
        };
        var f = function(t) {
            var e = !!document.importNode, n = (new DOMParser).parseFromString(t, "image/svg+xml").documentElement;
            return e ? document.importNode(n, !0) : n;
        }, p = function(t) {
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
                return f(l(t)).childNodes[0];
            }, e.prototype.unmount = function() {
                this.node.parentNode.removeChild(this.node);
            }, Object.defineProperties(e.prototype, n), e;
        }(d), g = {
            autoConfigure: !0,
            mountTo: "body",
            syncUrlsWithBaseTag: !1,
            listenLocationChangeEvent: !0,
            locationChangeEvent: "locationChange",
            locationChangeAngularEmitter: !1,
            usagesToUpdate: "use[*|href]",
            moveGradientsOutsideSymbol: !1
        }, v = function(t) {
            return Array.prototype.slice.call(t, 0);
        }, m = function() {
            return /firefox/i.test(navigator.userAgent);
        }, y = function() {
            return /msie/i.test(navigator.userAgent) || /trident/i.test(navigator.userAgent);
        }, w = function() {
            return /edge/i.test(navigator.userAgent);
        }, b = function(t) {
            return (t || window.location.href).split("#")[0];
        }, x = function(t) {
            angular.module("ng").run([
                "$rootScope",
                function(e) {
                    e.$on("$locationChangeSuccess", function(e, n, i) {
                        !function(t, e) {
                            var n = document.createEvent("CustomEvent");
                            n.initCustomEvent(t, !1, !1, e);
                            window.dispatchEvent(n);
                        }(t, {
                            oldUrl: i,
                            newUrl: n
                        });
                    });
                }
            ]);
        }, B = function(t, e) {
            return void 0 === e && (e = "linearGradient, radialGradient, pattern, mask, clipPath"), v(t.querySelectorAll("symbol")).forEach(function(t) {
                v(t.querySelectorAll(e)).forEach(function(e) {
                    t.parentNode.insertBefore(e, t);
                });
            }), t;
        }, C = i.xlink.uri, _ = "xlink:href", S = /[{}|\\\^\[\]`"<>]/g;
        function k(t) {
            return t.replace(S, function(t) {
                return "%" + t[0].charCodeAt(0).toString(16).toUpperCase();
            });
        }
        var I, L = [
            "clipPath",
            "colorProfile",
            "src",
            "cursor",
            "fill",
            "filter",
            "marker",
            "markerStart",
            "markerMid",
            "markerEnd",
            "mask",
            "stroke",
            "style"
        ], M = L.map(function(t) {
            return "[" + t + "]";
        }).join(","), T = function(t, e, n, i) {
            var r = k(n), a = k(i), o = function(t, e) {
                return v(t).reduce(function(t, n) {
                    if (!n.attributes) return t;
                    var i = v(n.attributes), r = e ? i.filter(e) : i;
                    return t.concat(r);
                }, []);
            }(t.querySelectorAll(M), function(t) {
                var e = t.localName, n = t.value;
                return -1 !== L.indexOf(e) && -1 !== n.indexOf("url(" + r);
            });
            o.forEach(function(t) {
                return t.value = t.value.replace(new RegExp(r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g"), a);
            });
            (function(t, e, n) {
                v(t).forEach(function(t) {
                    var i = t.getAttribute(_);
                    if (i && 0 === i.indexOf(e)) {
                        var r = i.replace(e, n);
                        t.setAttributeNS(C, _, r);
                    }
                });
            })(e, r, a);
        }, D = "mount", F = "symbol_mount", E = function(t) {
            function e(e) {
                var i = this;
                void 0 === e && (e = {});
                t.call(this, n(g, e));
                var r, a = (r = r || Object.create(null), {
                    on: function(t, e) {
                        (r[t] || (r[t] = [])).push(e);
                    },
                    off: function(t, e) {
                        r[t] && r[t].splice(r[t].indexOf(e) >>> 0, 1);
                    },
                    emit: function(t, e) {
                        (r[t] || []).map(function(t) {
                            t(e);
                        });
                        (r["*"] || []).map(function(n) {
                            n(t, e);
                        });
                    }
                });
                this._emitter = a;
                this.node = null;
                var o = this.config;
                if (o.autoConfigure && this._autoConfigure(e), o.syncUrlsWithBaseTag) {
                    var s = document.getElementsByTagName("base")[0].getAttribute("href");
                    a.on(D, function() {
                        return i.updateUrls("#", s);
                    });
                }
                var l = this._handleLocationChange.bind(this);
                this._handleLocationChange = l;
                o.listenLocationChangeEvent && window.addEventListener(o.locationChangeEvent, l);
                o.locationChangeAngularEmitter && x(o.locationChangeEvent);
                a.on(D, function(t) {
                    o.moveGradientsOutsideSymbol && B(t);
                });
                a.on(F, function(t) {
                    var e;
                    o.moveGradientsOutsideSymbol && B(t.parentNode);
                    (y() || w()) && (e = [], v(t.querySelectorAll("style")).forEach(function(t) {
                        t.textContent += "";
                        e.push(t);
                    }));
                });
            }
            t && (e.__proto__ = t);
            e.prototype = Object.create(t && t.prototype);
            e.prototype.constructor = e;
            var i = {
                isMounted: {}
            };
            return i.isMounted.get = function() {
                return !!this.node;
            }, e.prototype._autoConfigure = function(t) {
                var e = this.config;
                void 0 === t.syncUrlsWithBaseTag && (e.syncUrlsWithBaseTag = void 0 !== document.getElementsByTagName("base")[0]);
                void 0 === t.locationChangeAngularEmitter && (e.locationChangeAngularEmitter = void 0 !== window.angular);
                void 0 === t.moveGradientsOutsideSymbol && (e.moveGradientsOutsideSymbol = m());
            }, e.prototype._handleLocationChange = function(t) {
                var e = t.detail, n = e.oldUrl, i = e.newUrl;
                this.updateUrls(n, i);
            }, e.prototype.add = function(e) {
                var n = t.prototype.add.call(this, e);
                return this.isMounted && n && (e.mount(this.node), this._emitter.emit(F, e.node)), n;
            }, e.prototype.attach = function(t) {
                var e = this, n = this;
                if (n.isMounted) return n.node;
                var i = "string" == typeof t ? document.querySelector(t) : t;
                return n.node = i, this.symbols.forEach(function(t) {
                    t.mount(n.node);
                    e._emitter.emit(F, t.node);
                }), v(i.querySelectorAll("symbol")).forEach(function(t) {
                    var e = p.createFromExistingNode(t);
                    e.node = t;
                    n.add(e);
                }), this._emitter.emit(D, i), i;
            }, e.prototype.destroy = function() {
                var t = this, e = t.config, n = t.symbols, i = t._emitter;
                n.forEach(function(t) {
                    return t.destroy();
                });
                i.off("*");
                window.removeEventListener(e.locationChangeEvent, this._handleLocationChange);
                this.isMounted && this.unmount();
            }, e.prototype.mount = function(t, e) {
                void 0 === t && (t = this.config.mountTo);
                void 0 === e && (e = !1);
                var n = this;
                if (n.isMounted) return n.node;
                var i = "string" == typeof t ? document.querySelector(t) : t, r = n.render();
                return this.node = r, e && i.childNodes[0] ? i.insertBefore(r, i.childNodes[0]) : i.appendChild(r), this._emitter.emit(D, r), r;
            }, e.prototype.render = function() {
                return f(this.stringify());
            }, e.prototype.unmount = function() {
                this.node.parentNode.removeChild(this.node);
            }, e.prototype.updateUrls = function(t, e) {
                if (!this.isMounted) return !1;
                var n = document.querySelectorAll(this.config.usagesToUpdate);
                return T(this.node, n, b(t) + "#", b(e) + "#"), !0;
            }, Object.defineProperties(e.prototype, i), e;
        }(h), O = t(function(t) {
            var e, n, i, r, a, o;
            t.exports = (n = [], i = document, r = i.documentElement.doScroll, a = "DOMContentLoaded", (o = (r ? /^loaded|^c/ : /^loaded|^i|^c/).test(i.readyState)) || i.addEventListener(a, e = function() {
                for(i.removeEventListener(a, e), o = 1; e = n.shift();)e();
            }), function(t) {
                o ? setTimeout(t, 0) : n.push(t);
            });
        }), P = "__SVG_SPRITE_NODE__", N = "__SVG_SPRITE__";
        window[N] ? I = window[N] : (I = new E({
            attrs: {
                id: P,
                "aria-hidden": "true"
            }
        }), window[N] = I);
        var U = function() {
            var t = document.getElementById(P);
            t ? I.attach(t) : I.mount(document.body, !0);
        };
        return document.body ? U() : O(U), I;
    };
    module.exports = n();
}).call(this, require("./module-161.js"));
