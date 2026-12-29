import * as i from "./zrender-util.js";
function r(t, e) {
    return e = e || [
        0,
        0
    ], i.map([
        0,
        1
    ], function(n) {
        var i = e[n], r = t[n] / 2, a = [], o = [];
        return a[n] = i - r, o[n] = i + r, a[1 - n] = o[1 - n] = e[1 - n], Math.abs(this.dataToPoint(a)[n] - this.dataToPoint(o)[n]);
    }, this);
}
export default function(t) {
    var e = t.getBoundingRect();
    return {
        coordSys: {
            type: "geo",
            x: e.x,
            y: e.y,
            width: e.width,
            height: e.height,
            zoom: t.getZoom()
        },
        api: {
            coord: function(e) {
                return t.dataToPoint(e);
            },
            size: i.bind(r, t)
        }
    };
};
