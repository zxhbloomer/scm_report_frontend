import * as i from "./zrender-util.js";
function r(t, e) {
    var n = this.getAxis(), i = e instanceof Array ? e[0] : e, r = (t instanceof Array ? t[0] : t) / 2;
    return "category" === n.type ? n.getBandWidth() : Math.abs(n.dataToCoord(i - r) - n.dataToCoord(i + r));
}
export default function(t) {
    var e = t.getRect();
    return {
        coordSys: {
            type: "singleAxis",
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
