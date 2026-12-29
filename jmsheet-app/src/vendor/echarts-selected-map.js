import * as i from "./zrender-util.js";
var r = {
    updateSelectedMap: function(t) {
        this._targetList = i.isArray(t) ? t.slice() : [];
        this._selectTargetMap = i.reduce(t || [], function(t, e) {
            return t.set(e.name, e), t;
        }, i.createHashMap());
    },
    select: function(t, e) {
        var n = null != e ? this._targetList[e] : this._selectTargetMap.get(t);
        "single" === this.get("selectedMode") && this._selectTargetMap.each(function(t) {
            t.selected = !1;
        });
        n && (n.selected = !0);
    },
    unSelect: function(t, e) {
        var n = null != e ? this._targetList[e] : this._selectTargetMap.get(t);
        n && (n.selected = !1);
    },
    toggleSelected: function(t, e) {
        var n = null != e ? this._targetList[e] : this._selectTargetMap.get(t);
        if (null != n) return this[n.selected ? "unSelect" : "select"](t, e), n.selected;
    },
    isSelected: function(t, e) {
        var n = null != e ? this._targetList[e] : this._selectTargetMap.get(t);
        return n && n.selected;
    }
};
export default r;
