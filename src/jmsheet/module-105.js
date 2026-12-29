var i = require("./module-3.js"), r = require("./module-32.js"), a = require("./module-66.js"), o = require("./module-99.js").calculateTextPosition, s = r.extendShape({
    type: "triangle",
    shape: {
        cx: 0,
        cy: 0,
        width: 0,
        height: 0
    },
    buildPath: function(t, e) {
        var n = e.cx, i = e.cy, r = e.width / 2, a = e.height / 2;
        t.moveTo(n, i - a);
        t.lineTo(n + r, i + a);
        t.lineTo(n - r, i + a);
        t.closePath();
    }
}), l = r.extendShape({
    type: "diamond",
    shape: {
        cx: 0,
        cy: 0,
        width: 0,
        height: 0
    },
    buildPath: function(t, e) {
        var n = e.cx, i = e.cy, r = e.width / 2, a = e.height / 2;
        t.moveTo(n, i - a);
        t.lineTo(n + r, i);
        t.lineTo(n, i + a);
        t.lineTo(n - r, i);
        t.closePath();
    }
}), c = r.extendShape({
    type: "pin",
    shape: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    },
    buildPath: function(t, e) {
        var n = e.x, i = e.y, r = e.width / 5 * 3, a = Math.max(r, e.height), o = r / 2, s = o * o / (a - o), l = i - a + o + s, c = Math.asin(s / o), u = Math.cos(c) * o, A = Math.sin(c), h = Math.cos(c), d = .6 * o, f = .7 * o;
        t.moveTo(n - u, l + s);
        t.arc(n, l, o, Math.PI - c, 2 * Math.PI + c);
        t.bezierCurveTo(n + u - A * d, l + s + h * d, n, i - f, n, i);
        t.bezierCurveTo(n, i - f, n - u + A * d, l + s + h * d, n - u, l + s);
        t.closePath();
    }
}), u = r.extendShape({
    type: "arrow",
    shape: {
        x: 0,
        y: 0,
        width: 0,
        height: 0
    },
    buildPath: function(t, e) {
        var n = e.height, i = e.width, r = e.x, a = e.y, o = i / 3 * 2;
        t.moveTo(r, a);
        t.lineTo(r + o, a + n);
        t.lineTo(r, a + n / 4 * 3);
        t.lineTo(r - o, a + n);
        t.lineTo(r, a);
        t.closePath();
    }
}), A = {
    line: r.Line,
    rect: r.Rect,
    roundRect: r.Rect,
    square: r.Rect,
    circle: r.Circle,
    diamond: l,
    pin: c,
    arrow: u,
    triangle: s
}, h = {
    line: function(t, e, n, i, r) {
        r.x1 = t;
        r.y1 = e + i / 2;
        r.x2 = t + n;
        r.y2 = e + i / 2;
    },
    rect: function(t, e, n, i, r) {
        r.x = t;
        r.y = e;
        r.width = n;
        r.height = i;
    },
    roundRect: function(t, e, n, i, r) {
        r.x = t;
        r.y = e;
        r.width = n;
        r.height = i;
        r.r = Math.min(n, i) / 4;
    },
    square: function(t, e, n, i, r) {
        var a = Math.min(n, i);
        r.x = t;
        r.y = e;
        r.width = a;
        r.height = a;
    },
    circle: function(t, e, n, i, r) {
        r.cx = t + n / 2;
        r.cy = e + i / 2;
        r.r = Math.min(n, i) / 2;
    },
    diamond: function(t, e, n, i, r) {
        r.cx = t + n / 2;
        r.cy = e + i / 2;
        r.width = n;
        r.height = i;
    },
    pin: function(t, e, n, i, r) {
        r.x = t + n / 2;
        r.y = e + i / 2;
        r.width = n;
        r.height = i;
    },
    arrow: function(t, e, n, i, r) {
        r.x = t + n / 2;
        r.y = e + i / 2;
        r.width = n;
        r.height = i;
    },
    triangle: function(t, e, n, i, r) {
        r.cx = t + n / 2;
        r.cy = e + i / 2;
        r.width = n;
        r.height = i;
    }
}, d = {};
i.each(A, function(t, e) {
    d[e] = new t;
});
var f = r.extendShape({
    type: "symbol",
    shape: {
        symbolType: "",
        x: 0,
        y: 0,
        width: 0,
        height: 0
    },
    calculateTextPosition: function(t, e, n) {
        var i = o(t, e, n), r = this.shape;
        return r && "pin" === r.symbolType && "inside" === e.textPosition && (i.y = n.y + .4 * n.height), i;
    },
    buildPath: function(t, e, n) {
        var i = e.symbolType;
        if ("none" !== i) {
            var r = d[i];
            r || (r = d[i = "rect"]);
            h[i](e.x, e.y, e.width, e.height, r.shape);
            r.buildPath(t, r.shape, n);
        }
    }
});
function p(t, e) {
    if ("image" !== this.type) {
        var n = this.style, i = this.shape;
        i && "line" === i.symbolType ? n.stroke = t : this.__isEmptyBrush ? (n.stroke = t, n.fill = e || "#fff") : (n.fill && (n.fill = t), n.stroke && (n.stroke = t));
        this.dirty(!1);
    }
}
exports.createSymbol = function(t, e, n, i, o, s, l) {
    var c, u = 0 === t.indexOf("empty");
    return u && (t = t.substr(5, 1).toLowerCase() + t.substr(6)), (c = 0 === t.indexOf("image://") ? r.makeImage(t.slice(8), new a(e, n, i, o), l ? "center" : "cover") : 0 === t.indexOf("path://") ? r.makePath(t.slice(7), {}, new a(e, n, i, o), l ? "center" : "cover") : new f({
        shape: {
            symbolType: t,
            x: e,
            y: n,
            width: i,
            height: o
        }
    })).__isEmptyBrush = u, c.setColor = p, c.setColor(s), c;
};
