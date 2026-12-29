var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-149.js"), o = require("./module-1139.js");
require("./module-529.js");
require("./module-1142.js");
require("./module-1144.js");
i.extendComponentView({
    type: "parallel",
    render: function(t, e, n) {
        this._model = t;
        this._api = n;
        this._handlers || (this._handlers = {}, r.each(s, function(t, e) {
            n.getZr().on(e, this._handlers[e] = r.bind(t, this));
        }, this));
        a.createOrUpdate(this, "_throttledDispatchExpand", t.get("axisExpandRate"), "fixRate");
    },
    dispose: function(t, e) {
        r.each(this._handlers, function(t, n) {
            e.getZr().off(n, t);
        });
        this._handlers = null;
    },
    _throttledDispatchExpand: function(t) {
        this._dispatchExpand(t);
    },
    _dispatchExpand: function(t) {
        t && this._api.dispatchAction(r.extend({
            type: "parallelAxisExpand"
        }, t));
    }
});
var s = {
    mousedown: function(t) {
        l(this, "click") && (this._mouseDownPoint = [
            t.offsetX,
            t.offsetY
        ]);
    },
    mouseup: function(t) {
        var e = this._mouseDownPoint;
        if (l(this, "click") && e) {
            var n = [
                t.offsetX,
                t.offsetY
            ];
            if (Math.pow(e[0] - n[0], 2) + Math.pow(e[1] - n[1], 2) > 5) return;
            var i = this._model.coordinateSystem.getSlidedAxisExpandWindow([
                t.offsetX,
                t.offsetY
            ]);
            "none" !== i.behavior && this._dispatchExpand({
                axisExpandWindow: i.axisExpandWindow
            });
        }
        this._mouseDownPoint = null;
    },
    mousemove: function(t) {
        if (!this._mouseDownPoint && l(this, "mousemove")) {
            var e = this._model, n = e.coordinateSystem.getSlidedAxisExpandWindow([
                t.offsetX,
                t.offsetY
            ]), i = n.behavior;
            "jump" === i && this._throttledDispatchExpand.debounceNextCall(e.get("axisExpandDebounce"));
            this._throttledDispatchExpand("none" === i ? null : {
                axisExpandWindow: n.axisExpandWindow,
                animation: "jump" === i && null
            });
        }
    }
};
function l(t, e) {
    var n = t._model;
    return n.get("axisExpandable") && n.get("axisExpandTriggerOn") === e;
}
i.registerPreprocessor(o);
