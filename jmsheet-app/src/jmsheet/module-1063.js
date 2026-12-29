var i = require("./module-23.js"), r = require("./module-3.js"), a = require("./module-290.js"), o = a.layout, s = a.largeLayout;
require("./module-361.js");
require("./module-1064.js");
require("./module-1065.js");
require("./module-242.js");
i.registerLayout(i.PRIORITY.VISUAL.LAYOUT, r.curry(o, "bar"));
i.registerLayout(i.PRIORITY.VISUAL.PROGRESSIVE_LAYOUT, s);
i.registerVisual({
    seriesType: "bar",
    reset: function(t) {
        t.getData().setVisual("legendSymbol", "roundRect");
    }
});
