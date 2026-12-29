import Path from "./zrender-path.js";
import * as PathBuildHelper from "./zrender-path-build-helper.js";
var i = Path, r = PathBuildHelper, a = i.extend({
    type: "polyline",
    shape: {
        points: null,
        smooth: !1,
        smoothConstraint: null
    },
    style: {
        stroke: "#000",
        fill: null
    },
    buildPath: function(t, e) {
        r.buildPath(t, e, !1);
    }
});
export default a;
