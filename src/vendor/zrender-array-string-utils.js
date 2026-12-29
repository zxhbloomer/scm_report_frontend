export const arrayStringUtils = {
    indexOf: function(t, e) {
        var n, i;
        if (Array.prototype.indexOf) return t.indexOf(e);
        for(n = 0, i = t.length; n < i; n++)if (t[n] === e) return n;
        return -1;
    },
    forEach: function(t, e, n) {
        var i, r;
        if (Array.prototype.forEach) return t.forEach(e, n);
        for(i = 0, r = t.length; i < r; i++)e.call(n, t[i], i, t);
    },
    trim: function(t) {
        return String.prototype.trim ? t.trim() : t.replace(/(^\s*)|(\s*$)/g, "");
    },
    trimRight: function(t) {
        return String.prototype.trimRight ? t.trimRight() : t.replace(/(\s*$)/g, "");
    }
};
