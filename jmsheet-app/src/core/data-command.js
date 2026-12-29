// Native wrappers for Be's history and clipboard command boundaries.
// The host keeps ownership of the history stack, clipboard state and mutation callbacks.
export function canUndo(data) {
    return data.history.canUndo();
}

export function canRedo(data) {
    return data.history.canRedo();
}

export function undo(data) {
    data.history.undo(data.getData(), function (snapshot) {
        data.setData(snapshot);
    });
}

export function redo(data) {
    data.history.redo(data.getData(), function (snapshot) {
        data.setData(snapshot);
    });
}

export function copy(data) {
    data.clipboard.copy(data.selector.range);
}

export function cut(data) {
    data.clipboard.cut(data.selector.range);
}

export function clearClipboard(data) {
    data.clipboard.clear();
}
