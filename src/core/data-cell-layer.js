// Native reconstruction of six frozen production Be layer helpers.
// Explicit data receiver; preserve dynamic collaborators, loose comparisons and ordering.
export function addCellLayerConfig(data, row, col, config) {
  const cell = data.getCell(row, col);
  if (cell) {
    let id = cell.config;
    if (!id) {
      const keys = Object.keys(data.displayConfig);
      id = keys && keys.length != 0 ? parseInt(keys[keys.length - 1]) + 1 : 1;
    }
    data.displayConfig[id] = config;
    cell.config = id;
    data.rows.setCell(row, col, cell);
  }
}

export function getCellLayerConfig(data, id) {
  let result = {};
  if (data.displayConfig && data.displayConfig[id]) {
    result = data.displayConfig[id];
  }
  return result;
}

export function getLayerCellIndex(data, rendered) {
  const rows = data.rows.getSelfData();
  const rowKeys = Object.keys(rows);
  const result = {};
  for (let r = 0; r < rowKeys.length; r += 1) {
    const row = rows[rowKeys[r]];
    if (row && row.cells) {
      const colKeys = Object.keys(row.cells);
      for (let s = 0; s < colKeys.length; s += 1) {
        const cell = row.cells[colKeys[s]];
        if (cell && cell.rendered == rendered) {
          result.row = rowKeys[r];
          result.col = colKeys[s];
          const rect = data.cellRect(rowKeys[r], colKeys[s]);
          result.height = rect.height;
          result.width = rect.width;
          break;
        }
      }
    }
  }
  return result;
}

export function getCellLayerSizeByCol(data, col) {
  const rows = data.rows.getSelfData();
  const rowKeys = Object.keys(rows);
  const result = [];
  for (let r = 0; r < rowKeys.length; r += 1) {
    const row = rows[rowKeys[r]];
    if (row && row.cells) {
      const colKeys = Object.keys(row.cells);
      for (let s = 0; s < colKeys.length; s += 1) {
        if (col == colKeys[s]) {
          const cell = row.cells[colKeys[s]];
          data.handleCellLayerSize(cell, rowKeys[r], col, result);
        }
      }
    }
  }
  return result;
}

export function handleCellLayerSize(data, cell, row, col, result) {
  if (!cell && 1 == data.merges.isMerged(row, col)) {
    const merge = data.merges.getFirstIncludes(row, col);
    const sri = merge.sri;
    const sci = merge.sci;
    const anchor = data.getCell(sri, sci);
    if (anchor) {
      cell = anchor;
      row = sri;
      col = sci;
    }
  }
  if (cell && cell.display && cell.rendered) {
    const rect = data.cellRect(row, col);
    let width = rect.width;
    let height = rect.height;
    const squareSize = width > height ? height : width;
    if ("qrcode" == cell.display) {
      width = squareSize;
      height = squareSize;
    }
    if (cell.config) {
      data.changeDisplayConfigSize(width, height, cell.config);
    } else {
      result.push({ id: cell.rendered, width: width, height: height });
    }
  }
}

export function getCellLayerSizeByRow(data, row) {
  const record = data.rows.get(row);
  const result = [];
  if (record && record.cells) {
    const keys = Object.keys(record.cells);
    for (let r = 0; r < keys.length; r += 1) {
      const cell = record.cells[keys[r]];
      data.handleCellLayerSize(cell, row, keys[r], result);
    }
  }
  return result;
}
