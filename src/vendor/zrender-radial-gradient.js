import * as i from "./zrender-util.js";
import r from "./zrender-gradient.js";
var a = function(t, e, n, i, a) {
    this.x = null == t ? .5 : t;
    this.y = null == e ? .5 : e;
    this.r = null == n ? .5 : n;
    this.type = "radial";
    this.global = a || !1;
    r.call(this, i);
};
a.prototype = {
    constructor: a
};
i.inherits(a, r);
var o = a;
export default o;
