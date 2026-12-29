import i from "./echarts-easing.js";
function r(t) {
    this._target = t.target;
    this._life = t.life || 1e3;
    this._delay = t.delay || 0;
    this._initialized = !1;
    this.loop = null != t.loop && t.loop;
    this.gap = t.gap || 0;
    this.easing = t.easing || "Linear";
    this.onframe = t.onframe;
    this.ondestroy = t.ondestroy;
    this.onrestart = t.onrestart;
    this._pausedTime = 0;
    this._paused = !1;
}
r.prototype = {
    constructor: r,
    step: function(t, e) {
        if (this._initialized || (this._startTime = t + this._delay, this._initialized = !0), this._paused) this._pausedTime += e;
        else {
            var n = (t - this._startTime - this._pausedTime) / this._life;
            if (!(n < 0)) {
                n = Math.min(n, 1);
                var r = this.easing, a = "string" == typeof r ? i[r] : r, o = "function" == typeof a ? a(n) : n;
                return this.fire("frame", o), 1 === n ? this.loop ? (this.restart(t), "restart") : (this._needsRemove = !0, "destroy") : null;
            }
        }
    },
    restart: function(t) {
        var e = (t - this._startTime - this._pausedTime) % this._life;
        this._startTime = t - e + this.gap;
        this._pausedTime = 0;
        this._needsRemove = !1;
    },
    fire: function(t, e) {
        this[t = "on" + t] && this[t](this._target, e);
    },
    pause: function() {
        this._paused = !0;
    },
    resume: function() {
        this._paused = !1;
    }
};
var a = r;
export default a;
