var n = function(t) {
    this.colorStops = t || [];
};
n.prototype = {
    constructor: n,
    addColorStop: function(t, e) {
        this.colorStops.push({
            offset: t,
            color: e
        });
    }
};
var i = n;
export default i;
