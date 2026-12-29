import * as i from "./zrender-util.js";
function r(t) {
    for(var e = []; t;)(t = t.parentNode) && e.push(t);
    return e.reverse();
}
export const retrieveTargetInfo = function(t, e, n) {
    if (t && i.indexOf(e, t.type) >= 0) {
        var r = n.getData().tree.root, a = t.targetNode;
        if ("string" == typeof a && (a = r.getNodeById(a)), a && r.contains(a)) return {
            node: a
        };
        var o = t.targetNodeId;
        if (null != o && (a = r.getNodeById(o))) return {
            node: a
        };
    }
};
export const getPathToRoot = r;
export const aboveViewRoot = function(t, e) {
    var n = r(t);
    return i.indexOf(n, e) >= 0;
};
export const wrapTreePathInfo = function(t, e) {
    for(var n = []; t;){
        var i = t.dataIndex;
        n.push({
            name: t.name,
            dataIndex: i,
            value: e.getRawValue(i)
        });
        t = t.parentNode;
    }
    return n.reverse(), n;
};
