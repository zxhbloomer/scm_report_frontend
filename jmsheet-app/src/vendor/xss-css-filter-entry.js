import * as i from "./xss-default-whitelist.js";
import r from "./xss-css-filter.js";
var _e = function(t, e) {
    return new r(e).process(t);
};
for(var a in _e.FilterCSS = r, i)_e[a] = i[a];
"undefined" != typeof window && (window.filterCSS = _e);
export default _e;
