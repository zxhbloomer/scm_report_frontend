var i = require("./module-500.js"), r = i.parseSVG, a = i.makeViewBoxTransform, o = require("./module-172.js"), s = require("./module-353.js"), l = require("./module-3.js"), c = l.assert, u = l.createHashMap, A = require("./module-66.js"), h = (0, require("./module-47.js").makeInner)(), d = {
    load: function(t, e) {
        var n = h(e).originRoot;
        if (n) return {
            root: n,
            boundingRect: h(e).boundingRect
        };
        var i = f(e);
        return h(e).originRoot = i.root, h(e).boundingRect = i.boundingRect, i;
    },
    makeGraphic: function(t, e, n) {
        var i = h(e), r = i.rootMap || (i.rootMap = u()), a = r.get(n);
        if (a) return a;
        var o = i.originRoot, s = i.boundingRect;
        return i.originRootHostKey ? a = f(e, s).root : (i.originRootHostKey = n, a = o), r.set(n, a);
    },
    removeGraphic: function(t, e, n) {
        var i = h(e), r = i.rootMap;
        r && r.removeKey(n);
        n === i.originRootHostKey && (i.originRootHostKey = null);
    }
};
function f(t, e) {
    var n, i, l = t.svgXML;
    try {
        i = (n = l && r(l, {
            ignoreViewBox: !0,
            ignoreRootClip: !0
        }) || {}).root;
        c(null != i);
    } catch (t) {
        throw new Error("Invalid svg format\n" + t.message);
    }
    var u = n.width, h = n.height, d = n.viewBoxRect;
    if (e || (e = null == u || null == h ? i.getBoundingRect() : new A(0, 0, 0, 0), null != u && (e.width = u), null != h && (e.height = h)), d) {
        var f = a(d, e.width, e.height), p = i;
        (i = new o).add(p);
        p.scale = f.scale;
        p.position = f.position;
    }
    return i.setClipPath(new s({
        shape: e.plain()
    })), {
        root: i,
        boundingRect: e
    };
}
module.exports = d;
