import * as i from "./zrender-util.js";
import * as r from "./echarts-data-normalization.js";
export default function(t, e) {
    var n, a = [], o = t.seriesIndex;
    if (null == o || !(n = e.getSeriesByIndex(o))) return {
        point: []
    };
    var s = n.getData(), l = r.queryDataIndex(s, t);
    if (null == l || l < 0 || i.isArray(l)) return {
        point: []
    };
    var c = s.getItemGraphicEl(l), u = n.coordinateSystem;
    if (n.getTooltipPosition) a = n.getTooltipPosition(l) || [];
    else if (u && u.dataToPoint) a = u.dataToPoint(s.getValues(i.map(u.dimensions, function(t) {
        return s.mapDimension(t);
    }), l, !0)) || [];
    else if (c) {
        var A = c.getBoundingRect().clone();
        A.applyTransform(c.transform);
        a = [
            A.x + A.width / 2,
            A.y + A.height / 2
        ];
    }
    return {
        point: a,
        el: c
    };
};
