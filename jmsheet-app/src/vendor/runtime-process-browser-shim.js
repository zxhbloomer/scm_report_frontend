var n, i, r = {};
function a() {
    throw new Error("setTimeout has not been defined");
}
function o() {
    throw new Error("clearTimeout has not been defined");
}
function s(t) {
    if (n === setTimeout) return setTimeout(t, 0);
    if ((n === a || !n) && setTimeout) return n = setTimeout, setTimeout(t, 0);
    try {
        return n(t, 0);
    } catch (e) {
        try {
            return n.call(null, t, 0);
        } catch (e) {
            return n.call(this, t, 0);
        }
    }
}
!function() {
    try {
        n = "function" == typeof setTimeout ? setTimeout : a;
    } catch (t) {
        n = a;
    }
    try {
        i = "function" == typeof clearTimeout ? clearTimeout : o;
    } catch (t) {
        i = o;
    }
}();
var l, c = [], u = !1, A = -1;
function h() {
    u && l && (u = !1, l.length ? c = l.concat(c) : A = -1, c.length && d());
}
function d() {
    if (!u) {
        var t = s(h);
        u = !0;
        for(var e = c.length; e;){
            for(l = c, c = []; ++A < e;)l && l[A].run();
            A = -1;
            e = c.length;
        }
        l = null;
        u = !1;
        (function(t) {
            if (i === clearTimeout) return clearTimeout(t);
            if ((i === o || !i) && clearTimeout) return i = clearTimeout, clearTimeout(t);
            try {
                return i(t);
            } catch (e) {
                try {
                    return i.call(null, t);
                } catch (e) {
                    return i.call(this, t);
                }
            }
        })(t);
    }
}
function f(t, e) {
    this.fun = t;
    this.array = e;
}
function p() {}
r.nextTick = function(t) {
    var e = new Array(arguments.length - 1);
    if (arguments.length > 1) for(var n = 1; n < arguments.length; n++)e[n - 1] = arguments[n];
    c.push(new f(t, e));
    1 !== c.length || u || s(d);
};
f.prototype.run = function() {
    this.fun.apply(null, this.array);
};
r.title = "browser";
r.browser = !0;
r.env = {};
r.argv = [];
r.version = "";
r.versions = {};
r.on = p;
r.addListener = p;
r.once = p;
r.off = p;
r.removeListener = p;
r.removeAllListeners = p;
r.emit = p;
r.prependListener = p;
r.prependOnceListener = p;
r.listeners = function(t) {
    return [];
};
r.binding = function(t) {
    throw new Error("process.binding is not supported");
};
r.cwd = function() {
    return "/";
};
r.chdir = function(t) {
    throw new Error("process.chdir is not supported");
};
r.umask = function() {
    return 0;
};

export default r;
