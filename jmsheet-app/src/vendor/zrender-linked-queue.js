"use strict";
var i = function() {
    this.head = null;
    this.tail = null;
};
i.prototype = {
    add: function(t) {
        var e = {
            item: t,
            next: null
        }, n = this.tail;
        n ? n.next = e : this.head = e;
        this.tail = e;
    },
    get: function() {
        var t = this.head;
        if (t) return null === (this.head = t.next) && (this.tail = null), t.item;
    }
};
export default i;
