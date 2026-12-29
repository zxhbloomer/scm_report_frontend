// 原生还原：Be 的循环区块增删查与区域判定（行为以冻结生产入口为准）。
// 列表方法调用与成员读取次序保留；此处不承担打印范围计算或业务输出。

function copyIndexed(value) {
    const length = value.length;
    const copy = Array(length);
    for (let i = 0; i < length; i++) copy[i] = value[i];
    return copy;
}

function toArrayResult(value) {
    if (Array.isArray(value)) return copyIndexed(value);
    if (value != null) {
        const iterator = value[Symbol.iterator];
        if (iterator != null) return Array.from(value);
        const alternate = value["@@iterator"];
        if (alternate != null) {
            const source = alternate.call(value), items = [];
            for (;;) {
                const step = source.next();
                if (step.done) return items;
                items.push(step.value);
            }
        }
    }
    if (typeof value === "string") return copyIndexed(value);
    if (value != null) {
        let type = Object.prototype.toString.call(value).slice(8, -1);
        if (type === "Object" && value.constructor) type = value.constructor.name;
        if (type === "Map" || type === "Set") return Array.from(value);
        if (type === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(type)) return copyIndexed(value);
    }
    throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}

export function getNextLoopBlockIndex(data, listName) {
    listName || (listName = "loopBlockList");
    const blocks = data[listName];
    let max = 0;
    if (blocks && blocks.length > 0) {
        for (const block of blocks) {
            if (block.index > max) max = block.index;
        }
    }
    return max + 1;
}

export function cancleLoopBlock(data, index, listName) {
    listName || (listName = "loopBlockList");
    let removed;
    const blocks = data[listName];
    const filtered = blocks.filter(function(item) {
        return item.index == index && (removed = item), item.index != index;
    });
    data[listName] = toArrayResult(filtered);
    return removed;
}

export function addLoopBlock(data, item, listName) {
    listName || (listName = "loopBlockList");
    data[listName].push(item);
}

export function isDuplicateLoopBlock(data, target, listName) {
    listName || (listName = "loopBlockList");
    const list = data[listName];
    if (!list || 0 == list.length) return false;
    let found = false;
    for (let r = 0; r < list.length; r++) {
        const block = list[r], sri = block.sri, eri = block.eri, sci = block.sci, eci = block.eci;
        found = found || data.onePointInArea(sri, eri, sci, eci, target.sri, target.sci);
        found = found || data.onePointInArea(sri, eri, sci, eci, target.eri, target.sci);
        found = found || data.onePointInArea(sri, eri, sci, eci, target.eri, target.eci);
        found = found || data.onePointInArea(sri, eri, sci, eci, target.sri, target.eci);
        if (1 == found) break;
    }
    return found;
}

export function onePointInArea(_data, sri, eri, sci, eci, row, col) {
    return sri <= row && eri >= row && sci <= col && eci >= col;
}
