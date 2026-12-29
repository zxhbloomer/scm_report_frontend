var n = function(t, e) {
    this.image = t;
    this.repeat = e;
    this.type = "pattern";
};
n.prototype.getCanvasPattern = function(t) {
    return t.createPattern(this.image, this.repeat || "repeat");
};
var i = n;
export default i;
