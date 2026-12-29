import * as i from "./zrender-util.js";
function r(t, e) {
    return e = e || [
        0,
        0
    ], i.map([
        "x",
        "y"
    ], function(n, i) {
        var r = this.getAxis(n), a = e[i], o = t[i] / 2;
        return "category" === r.type ? r.getBandWidth() : Math.abs(r.dataToCoord(a - o) - r.dataToCoord(a + o));
    }, this);
}
export default function(t) {
    var e = t.grid.getRect();
    return {
        coordSys: {
            type: "cartesian2d",
            x: e.x,
            y: e.y,
            width: e.width,
            height: e.height
        },
        api: {
            coord: function(e) {
                return t.dataToPoint(e);
            },
            size: i.bind(r, t)
        }
    };
};
