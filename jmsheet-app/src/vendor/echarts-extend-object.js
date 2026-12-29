var i = Object.assign || function(t) {
    for(var e = 1; e < arguments.length; e++){
        var n = arguments[e];
        for(var i in n)Object.prototype.hasOwnProperty.call(n, i) && (t[i] = n[i]);
    }
    return t;
};
export default function(t, e) {
    return i({}, t, e);
};
