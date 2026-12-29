import * as i from "./zrender-util.js";
var r = {};
function a() {
    this._coordinateSystems = [];
}
a.prototype = {
    constructor: a,
    create: function(t, e) {
        var n = [];
        i.each(r, function(i, r) {
            var a = i.create(t, e);
            n = n.concat(a || []);
        });
        this._coordinateSystems = n;
    },
    update: function(t, e) {
        i.each(this._coordinateSystems, function(n) {
            n.update && n.update(t, e);
        });
    },
    getCoordinateSystems: function() {
        return this._coordinateSystems.slice();
    }
};
a.register = function(t, e) {
    r[t] = e;
};
a.get = function(t) {
    return r[t];
};
var o = a;
export default o;
