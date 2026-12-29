var i = require("./module-3.js"), r = require("./module-104.js"), a = require("./module-1117.js"), o = require("./module-522.js"), s = require("./module-200.js"), l = require("./module-109.js"), c = require("./module-132.js");
module.exports = function(t, e, n, u, A) {
    for(var h = new a(u), d = 0; d < t.length; d++)h.addNode(i.retrieve(t[d].id, t[d].name, d), d);
    var f = [], p = [], g = 0;
    for(d = 0; d < e.length; d++){
        var v = e[d], m = v.source, y = v.target;
        h.addEdge(m, y, g) && (p.push(v), f.push(i.retrieve(v.id, m + " > " + y)), g++);
    }
    var w, b = n.get("coordinateSystem");
    if ("cartesian2d" === b || "polar" === b) w = c(t, n);
    else {
        var x = l.get(b), B = x && "view" !== x.type && x.dimensions || [];
        i.indexOf(B, "value") < 0 && B.concat([
            "value"
        ]);
        var C = s(t, {
            coordDimensions: B
        });
        (w = new r(C, n)).initData(t);
    }
    var _ = new r([
        "value"
    ], n);
    return _.initData(p, f), A && A(w, _), o({
        mainData: w,
        struct: h,
        structAttr: "graph",
        datas: {
            node: w,
            edge: _
        },
        datasAttr: {
            node: "data",
            edge: "edgeData"
        }
    }), h.update(), h;
};
