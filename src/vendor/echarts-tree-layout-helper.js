import * as i from './echarts-layout.js';
function r(t) {
    var e = t.children;
    return e.length && t.isExpand ? e[e.length - 1] : t.hierNode.thread;
}
function a(t) {
    var e = t.children;
    return e.length && t.isExpand ? e[0] : t.hierNode.thread;
}
function o(t, e, n) {
    return t.hierNode.ancestor.parentNode === e.parentNode ? t.hierNode.ancestor : n;
}
function s(t, e, n) {
    var i = n / (e.hierNode.i - t.hierNode.i);
    e.hierNode.change -= i;
    e.hierNode.shift += n;
    e.hierNode.modifier += n;
    e.hierNode.prelim += n;
    t.hierNode.change += i;
}
function l(t, e) {
    return t.parentNode === e.parentNode ? 1 : 2;
}
export const init = function(t) {
    t.hierNode = {
        defaultAncestor: null,
        ancestor: t,
        prelim: 0,
        modifier: 0,
        change: 0,
        shift: 0,
        i: 0,
        thread: null
    };
    for(var e, n, i = [
        t
    ]; e = i.pop();)if (n = e.children, e.isExpand && n.length) for(var r = n.length - 1; r >= 0; r--){
        var a = n[r];
        a.hierNode = {
            defaultAncestor: null,
            ancestor: a,
            prelim: 0,
            modifier: 0,
            change: 0,
            shift: 0,
            i: r,
            thread: null
        };
        i.push(a);
    }
};
export const firstWalk = function(t, e) {
    var n = t.isExpand ? t.children : [], i = t.parentNode.children, l = t.hierNode.i ? i[t.hierNode.i - 1] : null;
    if (n.length) {
        !function(t) {
            var e = t.children, n = e.length, i = 0, r = 0;
            for(; --n >= 0;){
                var a = e[n];
                a.hierNode.prelim += i;
                a.hierNode.modifier += i;
                r += a.hierNode.change;
                i += a.hierNode.shift + r;
            }
        }(t);
        var c = (n[0].hierNode.prelim + n[n.length - 1].hierNode.prelim) / 2;
        l ? (t.hierNode.prelim = l.hierNode.prelim + e(t, l), t.hierNode.modifier = t.hierNode.prelim - c) : t.hierNode.prelim = c;
    } else l && (t.hierNode.prelim = l.hierNode.prelim + e(t, l));
    t.parentNode.hierNode.defaultAncestor = function(t, e, n, i) {
        if (e) {
            for(var l = t, c = t, u = c.parentNode.children[0], A = e, h = l.hierNode.modifier, d = c.hierNode.modifier, f = u.hierNode.modifier, p = A.hierNode.modifier; A = r(A), c = a(c), A && c;){
                l = r(l);
                u = a(u);
                l.hierNode.ancestor = t;
                var g = A.hierNode.prelim + p - c.hierNode.prelim - d + i(A, c);
                g > 0 && (s(o(A, t, n), t, g), d += g, h += g);
                p += A.hierNode.modifier;
                d += c.hierNode.modifier;
                h += l.hierNode.modifier;
                f += u.hierNode.modifier;
            }
            A && !r(l) && (l.hierNode.thread = A, l.hierNode.modifier += p - h);
            c && !a(u) && (u.hierNode.thread = c, u.hierNode.modifier += d - f, n = t);
        }
        return n;
    }(t, l, t.parentNode.hierNode.defaultAncestor || i[0], e);
};
export const secondWalk = function(t) {
    var e = t.hierNode.prelim + t.parentNode.hierNode.modifier;
    t.setLayout({
        x: e
    }, !0);
    t.hierNode.modifier += t.parentNode.hierNode.modifier;
};
export const separation = function(t) {
    return arguments.length ? t : l;
};
export const radialCoordinate = function(t, e) {
    var n = {};
    return t -= Math.PI / 2, n.x = e * Math.cos(t), n.y = e * Math.sin(t), n;
};
export const getViewRect = function(t, e) {
    return i.getLayoutRect(t.getBoxLayoutParams(), {
        width: e.getWidth(),
        height: e.getHeight()
    });
};
