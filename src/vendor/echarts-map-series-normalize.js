import * as i from "./zrender-util.js";
export default function(t) {
    var e = [];
    i.each(t.series, function(t) {
        t && "map" === t.type && (e.push(t), t.map = t.map || t.mapType, i.defaults(t, t.mapLocation));
    });
};
