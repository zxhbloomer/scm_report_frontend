import * as i from "./zrender-util.js";
var exported = function(t) {
    for(var e = 0; e < t.length; e++)t[e][1] || (t[e][1] = t[e][0]);
    return function(e, n, r) {
        for(var a = {}, o = 0; o < t.length; o++){
            var s = t[o][1];
            if (!(n && i.indexOf(n, s) >= 0 || r && i.indexOf(r, s) < 0)) {
                var l = e.getShallow(s);
                null != l && (a[t[o][0]] = l);
            }
        }
        return a;
    };
};

export default exported;
