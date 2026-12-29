// Native extraction of the fork renderer diagonal rich-text helper.

function N(t, e, n, i) {
    var r = this.ctx, a = t.split("|");
    2 == a.length ? "lefttop" == e.lineStart ? (this.line([
        e.x,
        e.y
    ], [
        e.x + e.width,
        e.y + e.height
    ]), this.fillText(a[0], n, i + e.height / 5), this.fillText(a[1], n + e.width - r.measureText(a[1]).width - 2 * e.padding, i - e.height / 5)) : "leftbottom" == e.lineStart && (this.line([
        e.x,
        e.y + e.height
    ], [
        e.x + e.width,
        e.y
    ]), this.fillText(a[0], n, i - e.height / 5), this.fillText(a[1], n + e.width - r.measureText(a[1]).width - 2 * e.padding, i + e.height / 5)) : 3 == a.length && ("lefttop" == e.lineStart ? (this.line([
        e.x,
        e.y
    ], [
        e.x + 2 * e.width / 3,
        e.y + e.height
    ]), this.line([
        e.x,
        e.y
    ], [
        e.x + e.width,
        e.y + 2 * e.height / 3
    ]), this.fillText(a[0], n, i + e.height / 4), this.fillText(a[1], n + e.width - 2 * e.padding - r.measureText(a[1]).width, i + e.height / 3), this.fillText(a[2], n + e.width - r.measureText(a[2]).width - 2 * e.padding, i - e.height / 4)) : "leftbottom" == e.lineStart && (this.line([
        e.x,
        e.y + e.height
    ], [
        e.x + 2 * e.width / 3,
        e.y
    ]), this.line([
        e.x,
        e.y + e.height
    ], [
        e.x + e.width,
        e.y + e.height / 3
    ]), this.fillText(a[0], n, i - e.height / 4), this.fillText(a[1], n + 2 * e.width / 3, i - e.height / 4), this.fillText(a[2], n + e.width - r.measureText(a[2]).width - 2 * e.padding, i + e.height / 4)));
}

export default N;
