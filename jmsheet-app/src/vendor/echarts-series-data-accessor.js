var n = function(t, e) {
    this.getAllNames = function() {
        var t = e();
        return t.mapArray(t.getName);
    };
    this.containName = function(t) {
        return e().indexOfName(t) >= 0;
    };
    this.indexOfName = function(e) {
        return t().indexOfName(e);
    };
    this.getItemVisual = function(e, n) {
        return t().getItemVisual(e, n);
    };
};
export default n;
