import * as i from "./zrender-util.js";
export const layout = function(t, e) {
    e = e || {};
    var n = t.coordinateSystem, r = t.axis, a = {}, o = r.position, s = r.orient, l = n.getRect(), c = [
        l.x,
        l.x + l.width,
        l.y,
        l.y + l.height
    ], u = {
        horizontal: {
            top: c[2],
            bottom: c[3]
        },
        vertical: {
            left: c[0],
            right: c[1]
        }
    };
    a.position = [
        "vertical" === s ? u.vertical[o] : c[0],
        "horizontal" === s ? u.horizontal[o] : c[3]
    ];
    a.rotation = Math.PI / 2 * ({
        horizontal: 0,
        vertical: 1
    })[s];
    a.labelDirection = a.tickDirection = a.nameDirection = ({
        top: -1,
        bottom: 1,
        right: 1,
        left: -1
    })[o];
    t.get("axisTick.inside") && (a.tickDirection = -a.tickDirection);
    i.retrieve(e.labelInside, t.get("axisLabel.inside")) && (a.labelDirection = -a.labelDirection);
    var A = e.rotate;
    return null == A && (A = t.get("axisLabel.rotate")), a.labelRotation = "top" === o ? -A : A, a.z2 = 1, a;
};
