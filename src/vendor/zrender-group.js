import * as util from "./zrender-util.js";
import Element from "./zrender-element.js";
import BoundingRect from "./zrender-bounding-rect.js";
var i = util, r = Element, a = BoundingRect, o = function(t) {
    for(var e in t = t || {}, r.call(this, t), t)t.hasOwnProperty(e) && (this[e] = t[e]);
    this._children = [];
    this.__storage = null;
    this.__dirty = !0;
};
o.prototype = {
    constructor: o,
    isGroup: !0,
    type: "group",
    silent: !1,
    children: function() {
        return this._children.slice();
    },
    childAt: function(t) {
        return this._children[t];
    },
    childOfName: function(t) {
        for(var e = this._children, n = 0; n < e.length; n++)if (e[n].name === t) return e[n];
    },
    childCount: function() {
        return this._children.length;
    },
    add: function(t) {
        return t && t !== this && t.parent !== this && (this._children.push(t), this._doAdd(t)), this;
    },
    addBefore: function(t, e) {
        if (t && t !== this && t.parent !== this && e && e.parent === this) {
            var n = this._children, i = n.indexOf(e);
            i >= 0 && (n.splice(i, 0, t), this._doAdd(t));
        }
        return this;
    },
    _doAdd: function(t) {
        t.parent && t.parent.remove(t);
        t.parent = this;
        var e = this.__storage, n = this.__zr;
        e && e !== t.__storage && (e.addToStorage(t), t instanceof o && t.addChildrenToStorage(e));
        n && n.refresh();
    },
    remove: function(t) {
        var e = this.__zr, n = this.__storage, r = this._children, a = i.indexOf(r, t);
        return a < 0 || (r.splice(a, 1), t.parent = null, n && (n.delFromStorage(t), t instanceof o && t.delChildrenFromStorage(n)), e && e.refresh()), this;
    },
    removeAll: function() {
        var t, e, n = this._children, i = this.__storage;
        for(e = 0; e < n.length; e++)t = n[e], i && (i.delFromStorage(t), t instanceof o && t.delChildrenFromStorage(i)), t.parent = null;
        return n.length = 0, this;
    },
    eachChild: function(t, e) {
        for(var n = this._children, i = 0; i < n.length; i++){
            var r = n[i];
            t.call(e, r, i);
        }
        return this;
    },
    traverse: function(t, e) {
        for(var n = 0; n < this._children.length; n++){
            var i = this._children[n];
            t.call(e, i);
            "group" === i.type && i.traverse(t, e);
        }
        return this;
    },
    addChildrenToStorage: function(t) {
        for(var e = 0; e < this._children.length; e++){
            var n = this._children[e];
            t.addToStorage(n);
            n instanceof o && n.addChildrenToStorage(t);
        }
    },
    delChildrenFromStorage: function(t) {
        for(var e = 0; e < this._children.length; e++){
            var n = this._children[e];
            t.delFromStorage(n);
            n instanceof o && n.delChildrenFromStorage(t);
        }
    },
    dirty: function() {
        return this.__dirty = !0, this.__zr && this.__zr.refresh(), this;
    },
    getBoundingRect: function(t) {
        for(var e = null, n = new a(0, 0, 0, 0), i = t || this._children, r = [], o = 0; o < i.length; o++){
            var s = i[o];
            if (!s.ignore && !s.invisible) {
                var l = s.getBoundingRect(), c = s.getLocalTransform(r);
                c ? (n.copy(l), n.applyTransform(c), (e = e || n.clone()).union(n)) : (e = e || l.clone()).union(l);
            }
        }
        return e || n;
    }
};
i.inherits(o, r);
var s = o;
export default s;
