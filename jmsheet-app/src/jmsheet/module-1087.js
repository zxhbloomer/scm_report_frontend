var i = require("./module-23.js");
require("./module-1088.js");
require("./module-1095.js");
require("./module-521.js");
require("./module-365.js");
var r = require("./module-1097.js"), a = require("./module-1098.js"), o = require("./module-1099.js"), s = require("./module-1100.js"), l = require("./module-518.js");
i.registerLayout(r);
i.registerVisual(a);
i.registerProcessor(i.PRIORITY.PROCESSOR.STATISTIC, o);
i.registerPreprocessor(s);
l("map", [
    {
        type: "mapToggleSelect",
        event: "mapselectchanged",
        method: "toggleSelected"
    },
    {
        type: "mapSelect",
        event: "mapselected",
        method: "select"
    },
    {
        type: "mapUnSelect",
        event: "mapunselected",
        method: "unSelect"
    }
]);
