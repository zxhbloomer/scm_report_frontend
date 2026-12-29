import * as i from "./zrender-util.js";
var r = i.createHashMap, a = i.each;
function o(t) {
    a(t, function(e, n) {
        var i = [], r = [
            NaN,
            NaN
        ], a = [
            e.stackResultDimension,
            e.stackedOverDimension
        ], o = e.data, s = e.isStackedByIndex, l = o.map(a, function(a, l, c) {
            var u, A, h = o.get(e.stackedDimension, c);
            if (isNaN(h)) return r;
            s ? A = o.getRawIndex(c) : u = o.get(e.stackedByDimension, c);
            for(var d = NaN, f = n - 1; f >= 0; f--){
                var p = t[f];
                if (s || (A = p.data.rawIndexOf(p.stackedByDimension, u)), A >= 0) {
                    var g = p.data.getByRawIndex(p.stackResultDimension, A);
                    if (h >= 0 && g > 0 || h <= 0 && g < 0) {
                        h += g;
                        d = g;
                        break;
                    }
                }
            }
            return i[0] = h, i[1] = d, i;
        });
        o.hostModel.setData(l);
        e.data = l;
    });
}
export default function(t) {
    var e = r();
    t.eachSeries(function(t) {
        var n = t.get("stack");
        if (n) {
            var i = e.get(n) || e.set(n, []), r = t.getData(), a = {
                stackResultDimension: r.getCalculationInfo("stackResultDimension"),
                stackedOverDimension: r.getCalculationInfo("stackedOverDimension"),
                stackedDimension: r.getCalculationInfo("stackedDimension"),
                stackedByDimension: r.getCalculationInfo("stackedByDimension"),
                isStackedByIndex: r.getCalculationInfo("isStackedByIndex"),
                data: r,
                seriesModel: t
            };
            if (!a.stackedDimension || !a.isStackedByIndex && !a.stackedByDimension) return;
            i.length && r.setCalculationInfo("stackedOnSeries", i[i.length - 1].seriesModel);
            i.push(a);
        }
    });
    e.each(o);
};
