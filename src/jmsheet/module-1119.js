var i = require("./module-32.js"), r = require("./module-65.js"), a = i.Line.prototype, o = i.BezierCurve.prototype;
function s(t) {
    return isNaN(+t.cpx1) || isNaN(+t.cpy1);
}
var l = i.extendShape({
    type: "ec-line",
    style: {
        stroke: "#000",
        fill: null
    },
    shape: {
        x1: 0,
        y1: 0,
        x2: 0,
        y2: 0,
        percent: 1,
        cpx1: null,
        cpy1: null
    },
    buildPath: function(t, e) {
        this[s(e) ? "_buildPathLine" : "_buildPathCurve"](t, e);
    },
    _buildPathLine: a.buildPath,
    _buildPathCurve: o.buildPath,
    pointAt: function(t) {
        return this[s(this.shape) ? "_pointAtLine" : "_pointAtCurve"](t);
    },
    _pointAtLine: a.pointAt,
    _pointAtCurve: o.pointAt,
    tangentAt: function(t) {
        var e = this.shape, n = s(e) ? [
            e.x2 - e.x1,
            e.y2 - e.y1
        ] : this._tangentAtCurve(t);
        return r.normalize(n, n);
    },
    _tangentAtCurve: o.tangentAt
});
module.exports = l;
