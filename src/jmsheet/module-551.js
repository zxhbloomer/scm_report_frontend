require("./module-79.js").registerSubTypeDefaulter("visualMap", function(t) {
    return t.categories || (t.pieces ? t.pieces.length > 0 : t.splitNumber > 0) && !t.calculable ? "piecewise" : "continuous";
});
