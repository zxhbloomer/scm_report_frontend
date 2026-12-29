var n = function() {
    this.head = null;
    this.tail = null;
    this._len = 0;
}, i = n.prototype;
i.insert = function(t) {
    var e = new r(t);
    return this.insertEntry(e), e;
};
i.insertEntry = function(t) {
    this.head ? (this.tail.next = t, t.prev = this.tail, t.next = null, this.tail = t) : this.head = this.tail = t;
    this._len++;
};
i.remove = function(t) {
    var e = t.prev, n = t.next;
    e ? e.next = n : this.head = n;
    n ? n.prev = e : this.tail = e;
    t.next = t.prev = null;
    this._len--;
};
i.len = function() {
    return this._len;
};
i.clear = function() {
    this.head = this.tail = null;
    this._len = 0;
};
var r = function(t) {
    this.value = t;
    this.next;
    this.prev;
}, a = function(t) {
    this._list = new n;
    this._map = {};
    this._maxSize = t || 10;
    this._lastRemovedEntry = null;
}, o = a.prototype;
o.put = function(t, e) {
    var n = this._list, i = this._map, a = null;
    if (null == i[t]) {
        var o = n.len(), s = this._lastRemovedEntry;
        if (o >= this._maxSize && o > 0) {
            var l = n.head;
            n.remove(l);
            delete i[l.key];
            a = l.value;
            this._lastRemovedEntry = l;
        }
        s ? s.value = e : s = new r(e);
        s.key = t;
        n.insertEntry(s);
        i[t] = s;
    }
    return a;
};
o.get = function(t) {
    var e = this._map[t], n = this._list;
    if (null != e) return e !== n.tail && (n.remove(e), n.insertEntry(e)), e.value;
};
o.clear = function() {
    this._list.clear();
    this._map = {};
};
var s = a;
export default s;
