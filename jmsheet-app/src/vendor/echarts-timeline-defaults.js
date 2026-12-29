import * as i from "./zrender-util.js";
function r(t) {
    var e = t.itemStyle || (t.itemStyle = {}), n = e.emphasis || (e.emphasis = {}), r = t.label || t.label || {}, o = r.normal || (r.normal = {}), s = {
        normal: 1,
        emphasis: 1
    };
    i.each(r, function(t, e) {
        s[e] || a(o, e) || (o[e] = t);
    });
    n.label && !a(r, "emphasis") && (r.emphasis = n.label, delete n.label);
}
function a(t, e) {
    return t.hasOwnProperty(e);
}
export default function(t) {
    var e = t && t.timeline;
    i.isArray(e) || (e = e ? [
        e
    ] : []);
    i.each(e, function(t) {
        t && function(t) {
            var e = t.type, n = {
                number: "value",
                time: "time"
            };
            n[e] && (t.axisType = n[e], delete t.type);
            if (r(t), a(t, "controlPosition")) {
                var o = t.controlStyle || (t.controlStyle = {});
                a(o, "position") || (o.position = t.controlPosition);
                "none" !== o.position || a(o, "show") || (o.show = !1, delete o.position);
                delete t.controlPosition;
            }
            i.each(t.data || [], function(t) {
                i.isObject(t) && !i.isArray(t) && (!a(t, "value") && a(t, "name") && (t.value = t.name), r(t));
            });
        }(t);
    });
};
