// Native port of decompiled entry Row collection (jt). Keep fork-specific form and expression behavior.
import { cloneDeep, rangeSum } from './helper.js';
import { expr2expr } from './alphabet.js';

export class Row {
  constructor({ len, height, minRowResizerHeight }) {
    this._ = {};
    this.len = len;
    this.height = height;
    this.minRowResizerHeight = minRowResizerHeight;
  }

  getHeight(ri) {
    const row = this.get(ri);
    return row && row.height ? row.height : this.height;
  }

  setHeight(ri, height) {
    this.getOrNew(ri).height = height;
  }

  setAutoLineHeight(ri, height) {
    const row = this.getOrNew(ri);
    if (height > (row.height || this.height)) row.height = height;
  }

  setStyle(ri, style) {
    this.getOrNew(ri).style = style;
  }

  sumHeight(min, max, exceptSet) {
    return rangeSum(min, max, ri => (exceptSet && exceptSet.has(ri) ? 0 : this.getHeight(ri)));
  }

  totalHeight() {
    return this.sumHeight(0, this.len);
  }

  get(ri) {
    return this._[ri];
  }

  getOrNew(ri) {
    this._[ri] = this._[ri] || { cells: {} };
    return this._[ri];
  }

  getCell(ri, ci) {
    const row = this.get(ri);
    return row !== undefined && row.cells !== undefined && row.cells[ci] !== undefined ? row.cells[ci] : null;
  }

  getCellMerge(ri, ci) {
    const cell = this.getCell(ri, ci);
    return cell && cell.merge ? cell.merge : [0, 0];
  }

  getCellOrNew(ri, ci) {
    const row = this.getOrNew(ri);
    row.cells[ci] = row.cells[ci] || {};
    return row.cells[ci];
  }

  setCell(ri, ci, data, mode = 'all') {
    const row = this.getOrNew(ri);
    if (mode === 'all') {
      row.cells[ci] = data;
    } else if (mode === 'text') {
      row.cells[ci] = row.cells[ci] || {};
      row.cells[ci].text = data.text;
    } else if (mode === 'format') {
      row.cells[ci] = row.cells[ci] || {};
      row.cells[ci].style = data.style;
      if (data.merge) row.cells[ci].merge = data.merge;
    }
  }

  setCellText(ri, ci, text) {
    const cell = this.getCellOrNew(ri, ci);
    if (text === '') delete cell.text;
    else cell.text = text;
  }

  copyPaste(sourceRange, targetRange, mode, adjustFormulas = false, progress = () => {}) {
    const { sri, sci, eri, eci } = sourceRange;
    const { sri: tsri, sci: tsci, eri: teri, eci: teci } = targetRange;
    const [rowStep, colStep] = sourceRange.size();
    const [targetRows, targetCols] = targetRange.size();
    let forward = true;
    let offset = 0;
    if (teri < sri || teci < sci) {
      forward = false;
      offset = teri < sri ? targetRows : targetCols;
    }
    for (let ri = sri; ri <= eri; ri += 1) {
      if (!this._[ri]) continue;
      for (let ci = sci; ci <= eci; ci += 1) {
        if (!this._[ri].cells || !this._[ri].cells[ci]) continue;
        for (let targetRi = tsri; targetRi <= teri; targetRi += rowStep) {
          for (let targetCi = tsci; targetCi <= teci; targetCi += colStep) {
            const destRi = targetRi + (ri - sri);
            const destCi = targetCi + (ci - sci);
            const cell = cloneDeep(this._[ri].cells[ci]);
            if (adjustFormulas && cell && cell.text && cell.text.length > 0) {
              const text = cell.text;
              let shift = targetCi - tsci + (targetRi - tsri) + 2;
              if (!forward) shift -= offset + 1;
              if (text[0] === '=') {
                cell.text = text.replace(/\w{1,3}\d/g, token => {
                  let rowShift = 0;
                  let colShift = 0;
                  if (sri === tsri) rowShift = shift - 1;
                  else colShift = shift - 1;
                  return expr2expr(token, rowShift, colShift);
                });
              } else {
                const match = /[\\.\d]+$/.exec(text);
                if (match !== null) {
                  const value = Number(match[0]) + shift - 1;
                  cell.text = text.substring(0, match.index) + value;
                }
              }
            }
            if (cell != null && cell.fillForm && xs.sheet != null && xs.sheet.fillFormView) {
              cell.text = '';
              cell.fillForm.value = '';
            }
            if (cell != null && cell.fillForm && xs.sheet != null && xs.sheet.fillFormDesign) {
              cell.fillForm.field = 'key_'.concat(+new Date(), '_') + Math.random().toString().substr(-6);
            }
            this.setCell(destRi, destCi, cell, mode);
            progress(destRi, destCi, cell);
          }
        }
      }
    }
  }

  cutPaste(source, target) {
    const next = {};
    this.each(ri => {
      this.eachCells(ri, ci => {
        let nextRi = Number.parseInt(ri, 10);
        let nextCi = Number.parseInt(ci, 10);
        // Preserve the recovered fork's Number.isInteger(...).call(...) path, including its TypeError.
        if (Number.isInteger(source).call(source, ri, ci)) {
          nextRi = target.sri + (nextRi - source.sri);
          nextCi = target.sci + (nextCi - source.sci);
        }
        next[nextRi] = next[nextRi] || { cells: {} };
        next[nextRi].cells[nextCi] = this._[ri].cells[ci];
      });
    });
    this._ = next;
  }
  insert(ri, count = 1) {
    const next = {};
    this.each((oldRi, row) => {
      let nextRi = Number.parseInt(oldRi, 10);
      if (nextRi >= ri) nextRi += count;
      next[nextRi] = row;
    });
    if (xs.sheet != null && xs.sheet.fillFormDesign) {
      const previous = next[ri - 1] != null ? next[ri - 1] : {};
      for (let i = ri; i < ri + count; i += 1) {
        next[i] = { cells: {}, height: (previous == null ? undefined : previous.height) || this.height };
      }
    }
    this._ = next;
    this.len += count;
  }

  delete(start, end, options = {}) {
    const count = end - start + 1;
    const next = {};
    this.each((oldRi, row) => {
      const numericRi = Number.parseInt(oldRi, 10);
      if (numericRi < start) {
        next[numericRi] = row;
      } else if (oldRi > end) {
        next[numericRi - count] = row;
      } else if (row.cells) {
        Object.values(row.cells).forEach(cell => {
          if (cell.text) {
            setTimeout(() => { this.deleteDataExp(cell.text, options); }, 0);
          }
        });
      }
    });
    this._ = next;
    this.len -= count;
  }

  insertColumn(ci, count = 1) {
    this.each(ri => {
      const cells = {};
      this.eachCells(ri, (oldCi, cell) => {
        let nextCi = Number.parseInt(oldCi, 10);
        if (nextCi >= ci) nextCi += count;
        cells[nextCi] = cell;
      });
      this._[ri].cells = cells;
    });
  }

  deleteColumn(start, end, options) {
    const count = end - start + 1;
    this.each(ri => {
      const cells = {};
      this.eachCells(ri, (oldCi, cell) => {
        const numericCi = Number.parseInt(oldCi, 10);
        if (numericCi < start) {
          cells[numericCi] = cell;
        } else if (numericCi > end) {
          cells[numericCi - count] = cell;
        } else if (cell) {
          setTimeout(() => { this.deleteDataExp(cell, options); }, 0);
        }
      });
      this._[ri].cells = cells;
    });
  }

  deleteCells(range, mode = 'all', options = {}) {
    range.each((ri, ci) => { this.deleteCell(ri, ci, mode, options); });
  }

  deleteCell(ri, ci, mode = 'all', options = {}) {
    const row = this.get(ri);
    if (row !== null) {
      const cell = this.getCell(ri, ci);
      if (cell !== null) {
        if (mode === 'all') {
          delete row.cells[ci];
        } else if (mode === 'text') {
          if (cell.text) {
            const text = cell.text;
            delete cell.text;
            this.deleteLayer(cell);
            this.deleteDataExp(text, options);
          }
          if (cell.value) delete cell.value;
          if (cell.fillForm) {
            const sheet = xs.sheet;
            if (sheet !== null && sheet !== undefined) {
              sheet.fillFormDesign.delComponent({ cell, ri, ci });
            }
          }
        } else if (mode === 'configAndFormat') {
          if (cell.style !== undefined) delete cell.style;
          if (cell.merge) delete cell.merge;
          const aggregate = cell.aggregate;
          if (aggregate && cell.text) {
            if (aggregate === 'dynamic' || aggregate === 'select') {
              cell.text = cell.text.replace(/dynamic\((.+)\)/, '$1');
            } else if (aggregate === 'group' && cell.direction === 'right') {
              cell.text = cell.text.replace(/groupRight\((.+)\)/, '$1');
            } else if (aggregate === 'group') {
              cell.text = cell.text.replace(/group\((.+)\)/, '$1');
            }
          }
          if (cell.fillForm) {
            const sheet = xs.sheet;
            if (sheet !== null && sheet !== undefined) {
              sheet.fillFormDesign.delComponent({ cell, ri, ci });
            }
          }
          Object.keys(cell).forEach(key => { if (key !== 'text') delete cell[key]; });
          const { data, sheet } = xs;
          const { width, height } = data.getRect(sheet.selector.range);
          setTimeout(() => {
            sheet.onSettingEvent('clickcell', Object.assign({}, data.getCell(ri, ci), { ri, ci, width, height }));
          }, 0);
        } else if (mode === 'format') {
          if (cell.style !== undefined) delete cell.style;
          if (cell.merge) delete cell.merge;
        } else if (mode === 'merge') {
          if (cell.merge) delete cell.merge;
          if (cell.height) delete cell.height;
        }
      }
    }
  }
  each(callback) {
    Object.entries(this._).forEach(([ri, row]) => { callback(ri, row); });
  }

  eachCells(ri, callback) {
    if (this._[ri] && this._[ri].cells) {
      Object.entries(this._[ri].cells).forEach(([ci, cell]) => { callback(ci, cell); });
    }
  }

  setData(data) {
    if (data.len) {
      this.len = data.len;
      delete data.len;
    }
    this._ = data;
  }

  getData() {
    return Object.assign({ len: this.len }, this._);
  }

  getSelfData() {
    return this._;
  }

  getMaxRange() {
    let maxRow = 0;
    let maxCol = 0;
    this.each((ri, row) => {
      const numericRi = Number.parseInt(ri, 10);
      if (numericRi > maxRow) maxRow = numericRi;
      if (row.cells) {
        const keys = Object.keys(row.cells);
        for (let i = 0; i < keys.length; i += 1) {
          const numericCi = Number.parseInt(keys[i], 10);
          if (numericCi > maxCol) maxCol = numericCi;
        }
      }
    });
    return { maxRow, maxCol };
  }

  deleteRow(ri) {
    delete this._[ri];
  }

  deleteLayer(cell) {
    if (cell.rendered && cell.display) {
      const element = document.getElementById(cell.rendered);
      if (element) element.remove();
      const layers = xs.sheet.cellLayerList;
      console.log('cellLayerList', layers);
      const index = layers.findIndex(item => item.rendered === cell.rendered);
      if (index !== -1) layers.splice(index, 1);
      delete cell.rendered;
      delete cell.display;
      delete cell.config;
    }
  }

  deleteDataExp(text, options) {
    const prefixes = ['=DBSUM', '=DBAVERAGE', '=DBMIN', '=DBMAX'];
    const indexOf = text.indexOf;
    const matched = prefixes.find(prefix => indexOf.call(text, prefix) !== -1);
    if (!matched) return;
    const entries = Object.entries(options.rows._);
    let stillUsed = false;
    search: for (let i = 0; i < entries.length; i += 1) {
      const row = entries[i][1];
      if (!row.cells) continue;
      const cells = Object.entries(row.cells);
      for (let j = 0; j < cells.length; j += 1) {
        const cell = cells[j][1];
        if (cell && cell.text && cell.text === text) {
          stillUsed = true;
          break search;
        }
      }
    }
    if (stillUsed) return;
    if (options.dbexps && options.dbexps.length) {
      const index = options.dbexps.findIndex(item => item === text);
      if (index !== -1) options.dbexps.splice(index, 1);
    }
    options.dbExpression.removeExp(text);
  }
}

export default Row;