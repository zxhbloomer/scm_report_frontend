require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = ".", a = "___EC__COMPONENT__CONTAINER___";
function o(t) {
    var e = {
        main: "",
        sub: ""
    };
    return t && (t = t.split(r), e.main = t[0] || "", e.sub = t[1] || ""), e;
}
var s = 0;
function l(t, e) {
    var n = i.slice(arguments, 2);
    return this.superClass.prototype[e].apply(t, n);
}
function c(t, e, n) {
    return this.superClass.prototype[e].apply(t, n);
}
exports.parseClassType = o;
exports.enableClassExtend = function(t, e) {
    t.$constructor = t;
    t.extend = function(t) {
        var e = this, n = function() {
            t.$constructor ? t.$constructor.apply(this, arguments) : e.apply(this, arguments);
        };
        return i.extend(n.prototype, t), n.extend = this.extend, n.superCall = l, n.superApply = c, i.inherits(n, this), n.superClass = e, n;
    };
};
exports.enableClassCheck = function(t) {
    var e = [
        "__\0is_clz",
        s++,
        Math.random().toFixed(3)
    ].join("_");
    t.prototype[e] = !0;
    t.isInstance = function(t) {
        return !(!t || !t[e]);
    };
};
exports.enableClassManagement = function(t, e) {
    e = e || {};
    var n = {};
    if (t.registerClass = function(t, e) {
        if (e) if (function(t) {
            i.assert(/^[a-zA-Z0-9_]+([.][a-zA-Z0-9_]+)?$/.test(t), 'componentType "' + t + '" illegal');
        }(e), (e = o(e)).sub) {
            if (e.sub !== a) {
                var r = function(t) {
                    var e = n[t.main];
                    e && e[a] || ((e = n[t.main] = {})[a] = !0);
                    return e;
                }(e);
                r[e.sub] = t;
            }
        } else n[e.main] = t;
        return t;
    }, t.getClass = function(t, e, i) {
        var r = n[t];
        if (r && r[a] && (r = e ? r[e] : null), i && !r) throw new Error(e ? "Component " + t + "." + (e || "") + " not exists. Load it first." : t + ".type should be specified.");
        return r;
    }, t.getClassesByMainType = function(t) {
        t = o(t);
        var e = [], r = n[t.main];
        return r && r[a] ? i.each(r, function(t, n) {
            n !== a && e.push(t);
        }) : e.push(r), e;
    }, t.hasClass = function(t) {
        return t = o(t), !!n[t.main];
    }, t.getAllClassMainTypes = function() {
        var t = [];
        return i.each(n, function(e, n) {
            t.push(n);
        }), t;
    }, t.hasSubTypes = function(t) {
        t = o(t);
        var e = n[t.main];
        return e && e[a];
    }, t.parseClassType = o, e.registerWhenExtend) {
        var r = t.extend;
        r && (t.extend = function(e) {
            var n = r.call(this, e);
            return t.registerClass(n, e.type);
        });
    }
    return t;
};
exports.setReadOnly = function(t, e) {};
