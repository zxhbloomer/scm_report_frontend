// Native reconstruction of frozen production Be data mutation commands.
// The explicit receiver is data; dynamic calls and callback timing are preserved.
export function changeData(data, callback) {
  data.history.add(data.getData());
  callback();
  data.change(data.getData());
}

export function deleteCell(data, mode = "all") {
  const n = data.selector;
  data.changeData(function () {
    data.rows.deleteCells(n.range, mode, data);
    if (mode === "all" || mode === "format" || mode === "configAndFormat") {
      data.merges.deleteWithin(n.range);
    }
  });
}
