var i = require("./module-23.js"), r = require("./module-542.js"), a = require("./module-150.js"), o = require("./module-153.js"), s = a.toolbox.restore;
function l(t) {
    this.model = t;
}
l.defaultOption = {
    show: !0,
    icon: "M3.8,33.4 M47,18.9h9.8V8.7 M56.3,20.1 C52.1,9,40.5,0.6,26.8,2.1C12.6,3.7,1.6,16.2,2.1,30.6 M13,41.1H3.1v10.2 M3.7,39.9c4.2,11.1,15.8,19.5,29.5,18 c14.2-1.6,25.2-14.1,24.7-28.5",
    title: s.title
};
l.prototype.onclick = function(t, e, n) {
    r.clear(t);
    e.dispatchAction({
        type: "restore",
        from: this.uid
    });
};
o.register("restore", l);
i.registerAction({
    type: "restore",
    event: "restore",
    update: "prepareAndUpdate"
}, function(t, e) {
    e.resetOption("recreate");
});
var c = l;
module.exports = c;
