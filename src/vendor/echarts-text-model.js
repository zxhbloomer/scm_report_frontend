export default function t(e, n) {
    !function(t, e) {
        if (!(t instanceof e)) throw new TypeError("Cannot call a class as a function");
    }(this, t);
    this.data = e;
    this.text = n.text || e;
    this.options = n;
};
