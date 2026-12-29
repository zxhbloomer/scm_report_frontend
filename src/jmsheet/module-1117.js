require("./module-51.js").__DEV__;
var i = require("./module-3.js"), r = require("./module-130.js").enableClassCheck;
function a(t) {
    return "_EC_" + t;
}
var o = function(t) {
    this._directed = t || !1;
    this.nodes = [];
    this.edges = [];
    this._nodesMap = {};
    this._edgesMap = {};
    this.data;
    this.edgeData;
}, s = o.prototype;
function l(t, e) {
    this.id = null == t ? "" : t;
    this.inEdges = [];
    this.outEdges = [];
    this.edges = [];
    this.hostGraph;
    this.dataIndex = null == e ? -1 : e;
}
function c(t, e, n) {
    this.node1 = t;
    this.node2 = e;
    this.dataIndex = null == n ? -1 : n;
}
s.type = "graph";
s.isDirected = function() {
    return this._directed;
};
s.addNode = function(t, e) {
    t = null == t ? "" + e : "" + t;
    var n = this._nodesMap;
    if (!n[a(t)]) {
        var i = new l(t, e);
        return i.hostGraph = this, this.nodes.push(i), n[a(t)] = i, i;
    }
};
s.getNodeByIndex = function(t) {
    var e = this.data.getRawIndex(t);
    return this.nodes[e];
};
s.getNodeById = function(t) {
    return this._nodesMap[a(t)];
};
s.addEdge = function(t, e, n) {
    var i = this._nodesMap, r = this._edgesMap;
    if ("number" == typeof t && (t = this.nodes[t]), "number" == typeof e && (e = this.nodes[e]), l.isInstance(t) || (t = i[a(t)]), l.isInstance(e) || (e = i[a(e)]), t && e) {
        var o = t.id + "-" + e.id, s = new c(t, e, n);
        return s.hostGraph = this, this._directed && (t.outEdges.push(s), e.inEdges.push(s)), t.edges.push(s), t !== e && e.edges.push(s), this.edges.push(s), r[o] = s, s;
    }
};
s.getEdgeByIndex = function(t) {
    var e = this.edgeData.getRawIndex(t);
    return this.edges[e];
};
s.getEdge = function(t, e) {
    l.isInstance(t) && (t = t.id);
    l.isInstance(e) && (e = e.id);
    var n = this._edgesMap;
    return this._directed ? n[t + "-" + e] : n[t + "-" + e] || n[e + "-" + t];
};
s.eachNode = function(t, e) {
    for(var n = this.nodes, i = n.length, r = 0; r < i; r++)n[r].dataIndex >= 0 && t.call(e, n[r], r);
};
s.eachEdge = function(t, e) {
    for(var n = this.edges, i = n.length, r = 0; r < i; r++)n[r].dataIndex >= 0 && n[r].node1.dataIndex >= 0 && n[r].node2.dataIndex >= 0 && t.call(e, n[r], r);
};
s.breadthFirstTraverse = function(t, e, n, i) {
    if (l.isInstance(e) || (e = this._nodesMap[a(e)]), e) {
        for(var r = "out" === n ? "outEdges" : "in" === n ? "inEdges" : "edges", o = 0; o < this.nodes.length; o++)this.nodes[o].__visited = !1;
        if (!t.call(i, e, null)) for(var s = [
            e
        ]; s.length;){
            var c = s.shift(), u = c[r];
            for(o = 0; o < u.length; o++){
                var A = u[o], h = A.node1 === c ? A.node2 : A.node1;
                if (!h.__visited) {
                    if (t.call(i, h, c)) return;
                    s.push(h);
                    h.__visited = !0;
                }
            }
        }
    }
};
s.update = function() {
    for(var t = this.data, e = this.edgeData, n = this.nodes, i = this.edges, r = 0, a = n.length; r < a; r++)n[r].dataIndex = -1;
    for(r = 0, a = t.count(); r < a; r++)n[t.getRawIndex(r)].dataIndex = r;
    e.filterSelf(function(t) {
        var n = i[e.getRawIndex(t)];
        return n.node1.dataIndex >= 0 && n.node2.dataIndex >= 0;
    });
    for(r = 0, a = i.length; r < a; r++)i[r].dataIndex = -1;
    for(r = 0, a = e.count(); r < a; r++)i[e.getRawIndex(r)].dataIndex = r;
};
s.clone = function() {
    for(var t = new o(this._directed), e = this.nodes, n = this.edges, i = 0; i < e.length; i++)t.addNode(e[i].id, e[i].dataIndex);
    for(i = 0; i < n.length; i++){
        var r = n[i];
        t.addEdge(r.node1.id, r.node2.id, r.dataIndex);
    }
    return t;
};
l.prototype = {
    constructor: l,
    degree: function() {
        return this.edges.length;
    },
    inDegree: function() {
        return this.inEdges.length;
    },
    outDegree: function() {
        return this.outEdges.length;
    },
    getModel: function(t) {
        if (!(this.dataIndex < 0)) return this.hostGraph.data.getItemModel(this.dataIndex).getModel(t);
    }
};
c.prototype.getModel = function(t) {
    if (!(this.dataIndex < 0)) return this.hostGraph.edgeData.getItemModel(this.dataIndex).getModel(t);
};
var u = function(t, e) {
    return {
        getValue: function(n) {
            var i = this[t][e];
            return i.get(i.getDimension(n || "value"), this.dataIndex);
        },
        setVisual: function(n, i) {
            this.dataIndex >= 0 && this[t][e].setItemVisual(this.dataIndex, n, i);
        },
        getVisual: function(n, i) {
            return this[t][e].getItemVisual(this.dataIndex, n, i);
        },
        setLayout: function(n, i) {
            this.dataIndex >= 0 && this[t][e].setItemLayout(this.dataIndex, n, i);
        },
        getLayout: function() {
            return this[t][e].getItemLayout(this.dataIndex);
        },
        getGraphicEl: function() {
            return this[t][e].getItemGraphicEl(this.dataIndex);
        },
        getRawIndex: function() {
            return this[t][e].getRawIndex(this.dataIndex);
        }
    };
};
i.mixin(l, u("hostGraph", "data"));
i.mixin(c, u("hostGraph", "edgeData"));
o.Node = l;
o.Edge = c;
r(l);
r(c);
var A = o;
module.exports = A;
