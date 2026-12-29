import * as i from "./zrender-util.js";
var r = i.each;
function a(t, e) {
    return t && t.hasOwnProperty && t.hasOwnProperty(e);
}
export default function(t) {
    var e = t && t.visualMap;
    i.isArray(e) || (e = e ? [
        e
    ] : []);
    r(e, function(t) {
        if (t) {
            a(t, "splitList") && !a(t, "pieces") && (t.pieces = t.splitList, delete t.splitList);
            var e = t.pieces;
            e && i.isArray(e) && r(e, function(t) {
                i.isObject(t) && (a(t, "start") && !a(t, "min") && (t.min = t.start), a(t, "end") && !a(t, "max") && (t.max = t.end));
            });
        }
    });
};
