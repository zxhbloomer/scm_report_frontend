var i = require("./module-23.js"), r = require("./module-3.js");
require("./module-1069.js");
require("./module-1070.js");
var a = require("./module-518.js"), o = require("./module-294.js"), s = require("./module-1071.js"), l = require("./module-244.js");
a("pie", [
    {
        type: "pieToggleSelect",
        event: "pieselectchanged",
        method: "toggleSelected"
    },
    {
        type: "pieSelect",
        event: "pieselected",
        method: "select"
    },
    {
        type: "pieUnSelect",
        event: "pieunselected",
        method: "unSelect"
    }
]);
i.registerVisual(o("pie"));
i.registerLayout(r.curry(s, "pie"));
i.registerProcessor(l("pie"));
