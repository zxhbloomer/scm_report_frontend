var n;
n = function() {
    return this;
}();
try {
    n = n || new Function("return this")();
} catch (t) {
    "object" == typeof window && (n = window);
}
module.exports = n;
