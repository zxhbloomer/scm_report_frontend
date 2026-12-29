import * as i from './zrender-util.js';
import r from './zrender-env.js';
import a from './zrender-group.js';
import o from './zrender-timsort.js';
function s(t, e) {
    return t.zlevel === e.zlevel ? t.z === e.z ? t.z2 - e.z2 : t.z - e.z : t.zlevel - e.zlevel;
}
var l = function() {
    this._roots = [];
    this._displayList = [];
    this._displayListLen = 0;
};
l.prototype = {
    constructor: l,
    traverse: function(t, e) {
        for(var n = 0; n < this._roots.length; n++)this._roots[n].traverse(t, e);
    },
    getDisplayList: function(t, e) {
        return e = e || !1, t && this.updateDisplayList(e), this._displayList;
    },
    updateDisplayList: function(t) {
        this._displayListLen = 0;
        for(var e = this._roots, n = this._displayList, i = 0, a = e.length; i < a; i++)this._updateAndAddDisplayable(e[i], null, t);
        n.length = this._displayListLen;
        r.canvasSupported && o(n, s);
    },
    _updateAndAddDisplayable: function(t, e, n) {
        if (!t.ignore || n) {
            t.beforeUpdate();
            t.__dirty && t.update();
            t.afterUpdate();
            var i = t.clipPath;
            if (i) {
                e = e ? e.slice() : [];
                for(var r = i, a = t; r;)r.parent = a, r.updateTransform(), e.push(r), a = r, r = r.clipPath;
            }
            if (t.isGroup) {
                for(var o = t._children, s = 0; s < o.length; s++){
                    var l = o[s];
                    t.__dirty && (l.__dirty = !0);
                    this._updateAndAddDisplayable(l, e, n);
                }
                t.__dirty = !1;
            } else t.__clipPaths = e, this._displayList[this._displayListLen++] = t;
        }
    },
    addRoot: function(t) {
        t.__storage !== this && (t instanceof a && t.addChildrenToStorage(this), this.addToStorage(t), this._roots.push(t));
    },
    delRoot: function(t) {
        if (null == t) {
            for(var e = 0; e < this._roots.length; e++){
                var n = this._roots[e];
                n instanceof a && n.delChildrenFromStorage(this);
            }
            return this._roots = [], this._displayList = [], void (this._displayListLen = 0);
        }
        if (t instanceof Array) {
            e = 0;
            for(var r = t.length; e < r; e++)this.delRoot(t[e]);
        } else {
            var o = i.indexOf(this._roots, t);
            o >= 0 && (this.delFromStorage(t), this._roots.splice(o, 1), t instanceof a && t.delChildrenFromStorage(this));
        }
    },
    addToStorage: function(t) {
        return t && (t.__storage = this, t.dirty(!1)), this;
    },
    delFromStorage: function(t) {
        return t && (t.__storage = null), this;
    },
    dispose: function() {
        this._renderList = this._roots = null;
    },
    displayableSortFunc: s
};
var c = l;
export default c;