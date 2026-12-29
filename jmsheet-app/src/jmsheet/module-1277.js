var i = require("./module-545.js"), r = require("./module-61.js"), a = r.mergeLayoutParam, o = r.getLayoutParams, s = i.extend({
    type: "legend.scroll",
    setScrollDataIndex: function(t) {
        this.option.scrollDataIndex = t;
    },
    defaultOption: {
        scrollDataIndex: 0,
        pageButtonItemGap: 5,
        pageButtonGap: null,
        pageButtonPosition: "end",
        pageFormatter: "{current}/{total}",
        pageIcons: {
            horizontal: [
                "M0,0L12,-10L12,10z",
                "M0,0L-12,-10L-12,10z"
            ],
            vertical: [
                "M0,0L20,0L10,-20z",
                "M0,0L20,0L10,20z"
            ]
        },
        pageIconColor: "#2f4554",
        pageIconInactiveColor: "#aaa",
        pageIconSize: 15,
        pageTextStyle: {
            color: "#333"
        },
        animationDurationUpdate: 800
    },
    init: function(t, e, n, i) {
        var r = o(t);
        s.superCall(this, "init", t, e, n, i);
        l(this, t, r);
    },
    mergeOption: function(t, e) {
        s.superCall(this, "mergeOption", t, e);
        l(this, this.option, t);
    }
});
function l(t, e, n) {
    var i = [
        1,
        1
    ];
    i[t.getOrient().index] = 0;
    a(e, n, {
        type: "box",
        ignoreSize: i
    });
}
var c = s;
module.exports = c;
