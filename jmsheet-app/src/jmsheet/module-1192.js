var i = require("./module-23.js"), r = require("./module-538.js"), a = i.extendComponentView({
    type: "axisPointer",
    render: function(t, e, n) {
        var i = e.getComponent("tooltip"), a = t.get("triggerOn") || i && i.get("triggerOn") || "mousemove|click";
        r.register("axisPointer", n, function(t, e, n) {
            "none" !== a && ("leave" === t || a.indexOf(t) >= 0) && n({
                type: "updateAxisPointer",
                currTrigger: t,
                x: e && e.offsetX,
                y: e && e.offsetY
            });
        });
    },
    remove: function(t, e) {
        r.unregister(e.getZr(), "axisPointer");
        a.superApply(this._model, "remove", arguments);
    },
    dispose: function(t, e) {
        r.unregister("axisPointer", e);
        a.superApply(this._model, "dispose", arguments);
    }
}), o = a;
module.exports = o;
