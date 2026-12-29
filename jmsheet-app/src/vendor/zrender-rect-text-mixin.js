import * as textRender from "./zrender-text-render.js";
import BoundingRect from "./zrender-bounding-rect.js";
import { WILL_BE_RESTORED } from "./zrender-context-cache-flags.js";
var i = textRender, r = BoundingRect, a = WILL_BE_RESTORED, o = new r, s = function() {};
s.prototype = {
    constructor: s,
    drawRectText: function(t, e) {
        var n = this.style;
        e = n.textRect || e;
        this.__dirty && i.normalizeTextStyle(n, !0);
        var r = n.text;
        if (null != r && (r += ""), i.needDrawText(r, n)) {
            t.save();
            var s = this.transform;
            n.transformText ? this.setTransform(t) : s && (o.copy(e), o.applyTransform(s), e = o);
            i.renderText(this, t, r, n, e, a);
            t.restore();
        }
    }
};
var l = s;
export default l;
