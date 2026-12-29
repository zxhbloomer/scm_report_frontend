import * as i from "./zrender-util.js";
var r = {
    getMin: function(t) {
        var e = this.option, n = t || null == e.rangeStart ? e.min : e.rangeStart;
        return this.axis && null != n && "dataMin" !== n && "function" != typeof n && !i.eqNaN(n) && (n = this.axis.scale.parse(n)), n;
    },
    getMax: function(t) {
        var e = this.option, n = t || null == e.rangeEnd ? e.max : e.rangeEnd;
        return this.axis && null != n && "dataMax" !== n && "function" != typeof n && !i.eqNaN(n) && (n = this.axis.scale.parse(n)), n;
    },
    getNeedCrossZero: function() {
        var t = this.option;
        return null == t.rangeStart && null == t.rangeEnd && !t.scale;
    },
    getCoordSysModel: i.noop,
    setRange: function(t, e) {
        this.option.rangeStart = t;
        this.option.rangeEnd = e;
    },
    resetRange: function() {
        this.option.rangeStart = this.option.rangeEnd = null;
    }
};
export default r;
