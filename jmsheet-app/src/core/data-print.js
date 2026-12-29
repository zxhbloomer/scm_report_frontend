import { CellRange } from "./cell-range.js";

export function changePrintDegree(data, t) {
    data.printDegree = t == 0 ? 1 : t;
}

export function calcEndRowNum(data, t, e) {
    let n = Number(e);
    const rows = data.rows;
    while (t > 0) {
        rows.sumHeight(e, ++n);
    }
    return n;
}

export function calcAllHeight(data, t, e) {
    return data.rows.sumHeight(t, e);
}

export function calcBackendRange(data, t, e) {
    let a = 0;
    var n = data.rows, i = data.cols, r = data.exceptRowSet, o = 0, s = n.len, l = i.len, c = Number(e), u = Number(t), A = 0;
    for (; A < n.len && (r.has(A) || (o += n.getHeight(A), s = A), !(o > c)); A += 1);
    for (let h = 0; h < i.len && (l = h, !((a += i.getWidth(h)) > u)); h += 1);
    return new CellRange(0, 0, s, l, a, o);
}

export function changeElHeight(data, t) {
    data.printElHeight = t;
}

export function changeElWidth(data, t) {
    data.printElWidth = t;
}

export function setPrintPaperInfo(data, t, e) {
    data.printPaperWidth = t;
    data.printPaperHeight = e;
}
