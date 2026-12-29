import * as i from "./zrender-util.js";
import r from "./zrender-gradient.js";
var a = function(t, e, n, i, a, o) {
    this.x = null == t ? 0 : t;
    this.y = null == e ? 0 : e;
    this.x2 = null == n ? 1 : n;
    this.y2 = null == i ? 0 : i;
    this.type = "linear";
    this.global = o || !1;
    r.call(this, a);
};
a.prototype = {
    constructor: a
};
i.inherits(a, r);
var o = a;
export default o;
