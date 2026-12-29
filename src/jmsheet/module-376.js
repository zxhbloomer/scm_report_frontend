var i = require("./module-23.js"), r = require("./module-3.js"), a = r.createHashMap, o = r.each;
i.registerProcessor({
    getTargetSeries: function(t) {
        var e = a();
        return t.eachComponent("dataZoom", function(t) {
            t.eachTargetAxis(function(t, n, i) {
                var r = i.getAxisProxy(t.name, n);
                o(r.getTargetSeriesModels(), function(t) {
                    e.set(t.uid, t);
                });
            });
        }), e;
    },
    modifyOutputEnd: !0,
    overallReset: function(t, e) {
        t.eachComponent("dataZoom", function(t) {
            t.eachTargetAxis(function(t, n, i) {
                i.getAxisProxy(t.name, n).reset(i, e);
            });
            t.eachTargetAxis(function(t, n, i) {
                i.getAxisProxy(t.name, n).filterData(i, e);
            });
        });
        t.eachComponent("dataZoom", function(t) {
            var e = t.findRepresentativeAxisProxy(), n = e.getDataPercentWindow(), i = e.getDataValueWindow();
            t.setCalculatedRange({
                start: n[0],
                end: n[1],
                startValue: i[0],
                endValue: i[1]
            });
        });
    }
});
