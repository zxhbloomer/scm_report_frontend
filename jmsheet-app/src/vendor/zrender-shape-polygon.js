import Path from "./zrender-path.js";
import * as PathBuildHelper from "./zrender-path-build-helper.js";
var i = Path, r = PathBuildHelper, a = i.extend({
    type: "polygon",
    shape: {
        points: null,
        smooth: !1,
        smoothConstraint: null
    },
    buildPath: function(t, e) {
        r.buildPath(t, e, !0);
    }
});
export default a;
