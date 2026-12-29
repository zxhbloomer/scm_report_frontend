export default function(t) {
    return {
        seriesType: t,
        reset: function(t, e) {
            var n = e.findComponents({
                mainType: "legend"
            });
            if (n && n.length) {
                var i = t.getData();
                i.filterSelf(function(t) {
                    for(var e = i.getName(t), r = 0; r < n.length; r++)if (!n[r].isSelected(e)) return !1;
                    return !0;
                });
            }
        }
    };
};
