var i = require("./module-23.js"), r = "\0_ec_interaction_mutex";
function a(t) {
    return t[r] || (t[r] = {});
}
i.registerAction({
    type: "takeGlobalCursor",
    event: "globalCursorTaken",
    update: "update"
}, function() {});
exports.take = function(t, e, n) {
    a(t)[e] = n;
};
exports.release = function(t, e, n) {
    var i = a(t);
    i[e] === n && (i[e] = null);
};
exports.isTaken = function(t, e) {
    return !!a(t)[e];
};
