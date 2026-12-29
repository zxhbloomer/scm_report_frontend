import * as i from "./zrender-event-dispatcher.js";
var r = function() {
    this._track = [];
};
function a(t) {
    var e = t[1][0] - t[0][0], n = t[1][1] - t[0][1];
    return Math.sqrt(e * e + n * n);
}
r.prototype = {
    constructor: r,
    recognize: function(t, e, n) {
        return this._doTrack(t, e, n), this._recognize(t);
    },
    clear: function() {
        return this._track.length = 0, this;
    },
    _doTrack: function(t, e, n) {
        var r = t.touches;
        if (r) {
            for(var a = {
                points: [],
                touches: [],
                target: e,
                event: t
            }, o = 0, s = r.length; o < s; o++){
                var l = r[o], c = i.clientToLocal(n, l, {});
                a.points.push([
                    c.zrX,
                    c.zrY
                ]);
                a.touches.push(l);
            }
            this._track.push(a);
        }
    },
    _recognize: function(t) {
        for(var e in o)if (o.hasOwnProperty(e)) {
            var n = o[e](this._track, t);
            if (n) return n;
        }
    }
};
var o = {
    pinch: function(t, e) {
        var n = t.length;
        if (n) {
            var i, r = (t[n - 1] || {}).points, o = (t[n - 2] || {}).points || r;
            if (o && o.length > 1 && r && r.length > 1) {
                var s = a(r) / a(o);
                !isFinite(s) && (s = 1);
                e.pinchScale = s;
                var l = [
                    ((i = r)[0][0] + i[1][0]) / 2,
                    (i[0][1] + i[1][1]) / 2
                ];
                return e.pinchX = l[0], e.pinchY = l[1], {
                    type: "pinch",
                    target: t[0].target,
                    event: e
                };
            }
        }
    }
}, s = r;
export default s;
