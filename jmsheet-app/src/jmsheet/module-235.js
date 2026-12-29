var i = require("./module-3.js"), r = require("./module-130.js").parseClassType, a = 0;
exports.getUID = function(t) {
    return [
        t || "",
        a++,
        Math.random().toFixed(5)
    ].join("_");
};
exports.enableSubTypeDefaulter = function(t) {
    var e = {};
    return t.registerSubTypeDefaulter = function(t, n) {
        t = r(t);
        e[t.main] = n;
    }, t.determineSubType = function(n, i) {
        var a = i.type;
        if (!a) {
            var o = r(n).main;
            t.hasSubTypes(n) && e[o] && (a = e[o](i));
        }
        return a;
    }, t;
};
exports.enableTopologicalTravel = function(t, e) {
    function n(t, e) {
        return t[e] || (t[e] = {
            predecessor: [],
            successor: []
        }), t[e];
    }
    t.topologicalTravel = function(t, r, a, o) {
        if (t.length) {
            var s = function(t) {
                var r = {}, a = [];
                return i.each(t, function(o) {
                    var s = n(r, o), l = function(t, e) {
                        var n = [];
                        return i.each(t, function(t) {
                            i.indexOf(e, t) >= 0 && n.push(t);
                        }), n;
                    }(s.originalDeps = e(o), t);
                    s.entryCount = l.length;
                    0 === s.entryCount && a.push(o);
                    i.each(l, function(t) {
                        i.indexOf(s.predecessor, t) < 0 && s.predecessor.push(t);
                        var e = n(r, t);
                        i.indexOf(e.successor, t) < 0 && e.successor.push(o);
                    });
                }), {
                    graph: r,
                    noEntryList: a
                };
            }(r), l = s.graph, c = s.noEntryList, u = {};
            for(i.each(t, function(t) {
                u[t] = !0;
            }); c.length;){
                var A = c.pop(), h = l[A], d = !!u[A];
                d && (a.call(o, A, h.originalDeps.slice()), delete u[A]);
                i.each(h.successor, d ? p : f);
            }
            i.each(u, function() {
                throw new Error("Circle dependency may exists");
            });
        }
        function f(t) {
            l[t].entryCount--;
            0 === l[t].entryCount && c.push(t);
        }
        function p(t) {
            u[t] = !0;
            f(t);
        }
    };
};
