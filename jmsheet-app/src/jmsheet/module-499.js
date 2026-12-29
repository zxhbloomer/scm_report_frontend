var i = require("./module-79.js"), r = require("./module-287.js"), a = require("./module-131.js").detectSourceFormat, o = require("./module-237.js").SERIES_LAYOUT_BY_COLUMN;
i.extend({
    type: "dataset",
    defaultOption: {
        seriesLayoutBy: o,
        sourceHeader: null,
        dimensions: null,
        source: null
    },
    optionUpdated: function() {
        a(this);
    }
});
r.extend({
    type: "dataset"
});
