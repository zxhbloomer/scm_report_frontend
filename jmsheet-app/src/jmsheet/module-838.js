"use strict";
require("./module-839.js");
require("./module-406.js");
var i = require("./module-54.js"), r = require("./module-139.js");
i.JSON || (i.JSON = {
    stringify: JSON.stringify
});
module.exports = function(t, e, n) {
    return r(i.JSON.stringify, null, arguments);
};
