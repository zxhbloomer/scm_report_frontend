import * as i from "../vendor/zrender-util.js";
var exported = function(t) {
    var e = t.polar;
    if (e) {
        i.isArray(e) || (e = [
            e
        ]);
        var n = [];
        i.each(e, function(e, r) {
            e.indicator ? (e.type && !e.shape && (e.shape = e.type), t.radar = t.radar || [], i.isArray(t.radar) || (t.radar = [
                t.radar
            ]), t.radar.push(e)) : n.push(e);
        });
        t.polar = n;
    }
    i.each(t.series, function(t) {
        t && "radar" === t.type && t.polarIndex && (t.radarIndex = t.polarIndex);
    });
};

export default exported;
