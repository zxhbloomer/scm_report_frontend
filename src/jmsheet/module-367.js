var i = require("./module-3.js"), r = require("./module-522.js"), a = require("./module-104.js"), o = require("./module-200.js"), s = function(t, e) {
    this.name = t || "";
    this.depth = 0;
    this.height = 0;
    this.parentNode = null;
    this.dataIndex = -1;
    this.children = [];
    this.viewChildren = [];
    this.hostTree = e;
};
function l(t) {
    this.root;
    this.data;
    this._nodes = [];
    this.hostModel = t;
}
s.prototype = {
    constructor: s,
    isRemoved: function() {
        return this.dataIndex < 0;
    },
    eachNode: function(t, e, n) {
        "function" == typeof t && (n = e, e = t, t = null);
        t = t || {};
        i.isString(t) && (t = {
            order: t
        });
        var r, a = t.order || "preorder", o = this[t.attr || "children"];
        "preorder" === a && (r = e.call(n, this));
        for(var s = 0; !r && s < o.length; s++)o[s].eachNode(t, e, n);
        "postorder" === a && e.call(n, this);
    },
    updateDepthAndHeight: function(t) {
        var e = 0;
        this.depth = t;
        for(var n = 0; n < this.children.length; n++){
            var i = this.children[n];
            i.updateDepthAndHeight(t + 1);
            i.height > e && (e = i.height);
        }
        this.height = e + 1;
    },
    getNodeById: function(t) {
        if (this.getId() === t) return this;
        for(var e = 0, n = this.children, i = n.length; e < i; e++){
            var r = n[e].getNodeById(t);
            if (r) return r;
        }
    },
    contains: function(t) {
        if (t === this) return !0;
        for(var e = 0, n = this.children, i = n.length; e < i; e++){
            var r = n[e].contains(t);
            if (r) return r;
        }
    },
    getAncestors: function(t) {
        for(var e = [], n = t ? this : this.parentNode; n;)e.push(n), n = n.parentNode;
        return e.reverse(), e;
    },
    getValue: function(t) {
        var e = this.hostTree.data;
        return e.get(e.getDimension(t || "value"), this.dataIndex);
    },
    setLayout: function(t, e) {
        this.dataIndex >= 0 && this.hostTree.data.setItemLayout(this.dataIndex, t, e);
    },
    getLayout: function() {
        return this.hostTree.data.getItemLayout(this.dataIndex);
    },
    getModel: function(t) {
        if (!(this.dataIndex < 0)) return this.hostTree.data.getItemModel(this.dataIndex).getModel(t);
    },
    setVisual: function(t, e) {
        this.dataIndex >= 0 && this.hostTree.data.setItemVisual(this.dataIndex, t, e);
    },
    getVisual: function(t, e) {
        return this.hostTree.data.getItemVisual(this.dataIndex, t, e);
    },
    getRawIndex: function() {
        return this.hostTree.data.getRawIndex(this.dataIndex);
    },
    getId: function() {
        return this.hostTree.data.getId(this.dataIndex);
    },
    isAncestorOf: function(t) {
        for(var e = t.parentNode; e;){
            if (e === this) return !0;
            e = e.parentNode;
        }
        return !1;
    },
    isDescendantOf: function(t) {
        return t !== this && t.isAncestorOf(this);
    }
};
l.prototype = {
    constructor: l,
    type: "tree",
    eachNode: function(t, e, n) {
        this.root.eachNode(t, e, n);
    },
    getNodeByDataIndex: function(t) {
        var e = this.data.getRawIndex(t);
        return this._nodes[e];
    },
    getNodeByName: function(t) {
        return this.root.getNodeByName(t);
    },
    update: function() {
        for(var t = this.data, e = this._nodes, n = 0, i = e.length; n < i; n++)e[n].dataIndex = -1;
        for(n = 0, i = t.count(); n < i; n++)e[t.getRawIndex(n)].dataIndex = n;
    },
    clearLayouts: function() {
        this.data.clearItemLayouts();
    }
};
l.createTree = function(t, e, n) {
    var c = new l(e), u = [], A = 1;
    !function t(e, n) {
        var r = e.value;
        A = Math.max(A, i.isArray(r) ? r.length : 1);
        u.push(e);
        var a = new s(e.name, c);
        n ? function(t, e) {
            var n = e.children;
            if (t.parentNode === e) return;
            n.push(t);
            t.parentNode = e;
        }(a, n) : c.root = a;
        c._nodes.push(a);
        var o = e.children;
        if (o) for(var l = 0; l < o.length; l++)t(o[l], a);
    }(t);
    c.root.updateDepthAndHeight(0);
    var h = o(u, {
        coordDimensions: [
            "value"
        ],
        dimensionsCount: A
    }), d = new a(h, e);
    return d.initData(u), n && n(d), r({
        mainData: d,
        struct: c,
        structAttr: "tree"
    }), c.update(), c;
};
var c = l;
module.exports = c;
