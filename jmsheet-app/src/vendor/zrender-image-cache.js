import LruListCache from "../vendor/zrender-lru-list-cache.js";
var i = new LruListCache(50);
function r() {
    var t = this.__cachedImgObj;
    this.onload = this.onerror = this.__cachedImgObj = null;
    for(var e = 0; e < t.pending.length; e++){
        var n = t.pending[e], i = n.cb;
        i && i(this, n.cbPayload);
        n.hostEl.dirty();
    }
    t.pending.length = 0;
}
function a(t) {
    return t && t.width && t.height;
}
export const findExistImage = function(t) {
    if ("string" == typeof t) {
        var e = i.get(t);
        return e && e.image;
    }
    return t;
};
export const createOrUpdateImage = function(t, e, n, o, s) {
    if (t) {
        if ("string" == typeof t) {
            if (e && e.__zrImageSrc === t || !n) return e;
            var l = i.get(t), c = {
                hostEl: n,
                cb: o,
                cbPayload: s
            };
            return l ? !a(e = l.image) && l.pending.push(c) : ((e = new Image).onload = e.onerror = r, i.put(t, e.__cachedImgObj = {
                image: e,
                pending: [
                    c
                ]
            }), e.src = e.__zrImageSrc = t), e;
        }
        return t;
    }
    return e;
};
export const isImageReady = a;
