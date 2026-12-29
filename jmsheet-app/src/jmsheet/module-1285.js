var i = require("./module-3.js"), r = require("./module-245.js"), a = require("./module-149.js"), o = "\0_ec_dataZoom_roams";
function s(t) {
    var e = t.getZr();
    return e[o] || (e[o] = {});
}
function l(t) {
    i.each(t, function(e, n) {
        e.count || (e.controller.dispose(), delete t[n]);
    });
}
function c(t, e) {
    t.dispatchAction({
        type: "dataZoom",
        batch: e
    });
}
exports.register = function(t, e) {
    var n = s(t), o = e.dataZoomId, u = e.coordId;
    i.each(n, function(t, n) {
        var r = t.dataZoomInfos;
        r[o] && i.indexOf(e.allCoordIds, u) < 0 && (delete r[o], t.count--);
    });
    l(n);
    var A = n[u];
    A || ((A = n[u] = {
        coordId: u,
        dataZoomInfos: {},
        count: 0
    }).controller = function(t, e) {
        var n = new r(t.getZr());
        return i.each([
            "pan",
            "zoom",
            "scrollMove"
        ], function(t) {
            n.on(t, function(n) {
                var r = [];
                i.each(e.dataZoomInfos, function(i) {
                    if (n.isAvailableBehavior(i.dataZoomModel.option)) {
                        var a = (i.getRange || {})[t], o = a && a(e.controller, n);
                        !i.dataZoomModel.get("disabled", !0) && o && r.push({
                            dataZoomId: i.dataZoomId,
                            start: o[0],
                            end: o[1]
                        });
                    }
                });
                r.length && e.dispatchAction(r);
            });
        }), n;
    }(t, A), A.dispatchAction = i.curry(c, t));
    !A.dataZoomInfos[o] && A.count++;
    A.dataZoomInfos[o] = e;
    var h, d, f, p, g, v = (h = A.dataZoomInfos, f = "type_", p = {
        type_true: 2,
        type_move: 1,
        type_false: 0,
        type_undefined: -1
    }, g = !0, i.each(h, function(t) {
        var e = t.dataZoomModel, n = !e.get("disabled", !0) && (!e.get("zoomLock", !0) || "move");
        p[f + n] > p[f + d] && (d = n);
        g &= e.get("preventDefaultMouseMove", !0);
    }), {
        controlType: d,
        opt: {
            zoomOnMouseWheel: !0,
            moveOnMouseMove: !0,
            moveOnMouseWheel: !0,
            preventDefaultMouseMove: !!g
        }
    });
    A.controller.enable(v.controlType, v.opt);
    A.controller.setPointerChecker(e.containsPoint);
    a.createOrUpdate(A, "dispatchAction", e.dataZoomModel.get("throttle", !0), "fixRate");
};
exports.unregister = function(t, e) {
    var n = s(t);
    i.each(n, function(t) {
        t.controller.dispose();
        var n = t.dataZoomInfos;
        n[e] && (delete n[e], t.count--);
    });
    l(n);
};
exports.generateCoordId = function(t) {
    return t.type + "\0_" + t.id;
};
