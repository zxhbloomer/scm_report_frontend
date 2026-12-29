var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-293.js"), o = require("./module-1190.js");
require("./module-1191.js");
require("./module-1192.js");
require("./module-539.js");
i.registerPreprocessor(function(t) {
    if (t) {
        (!t.axisPointer || 0 === t.axisPointer.length) && (t.axisPointer = {});
        var e = t.axisPointer.link;
        e && !r.isArray(e) && (t.axisPointer.link = [
            e
        ]);
    }
});
i.registerProcessor(i.PRIORITY.PROCESSOR.STATISTIC, function(t, e) {
    t.getComponent("axisPointer").coordSysAxesInfo = a.collect(t, e);
});
i.registerAction({
    type: "updateAxisPointer",
    event: "updateAxisPointer",
    update: ":updateAxisPointer"
}, o);
