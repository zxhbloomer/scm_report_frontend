var i = require("./module-23.js");
require("./module-246.js");
require("./module-1244.js");
require("./module-1245.js");
i.registerAction({
    type: "showTip",
    event: "showTip",
    update: "tooltip:manuallyShowTip"
}, function() {});
i.registerAction({
    type: "hideTip",
    event: "hideTip",
    update: "tooltip:manuallyHideTip"
}, function() {});
