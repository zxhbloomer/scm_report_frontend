// Native Merges collection. Range geometry stays in the native CellRange class.
import CellRange from './cell-range.js';

export class Merges {
  constructor(items = []) {
    this._ = items;
  }

  forEach(callback) {
    this._.forEach(callback);
  }

  deleteWithin(range) {
    this._ = this._.filter((item) => !item.within(range));
  }

  getFirstIncludes(row, col) {
    for (let i = 0; i < this._.length; i += 1) {
      const range = this._[i];
      if (range.includes(row, col)) return range;
    }
    return null;
  }

  filterIntersects(range) {
    return new Merges(this._.filter((item) => item.intersects(range)));
  }

  intersects(range) {
    for (let i = 0; i < this._.length; i += 1) {
      if (this._[i].intersects(range)) return true;
    }
    return false;
  }

  union(range) {
    let result = range;
    this._.forEach((item) => {
      if (item.intersects(result)) result = item.union(result); // Preserve receiver/argument order of the original call.
    });
    return result;
  }

  add(range) {
    this.deleteWithin(range);
    this._.push(range);
  }

  shift(type, index, delta, callback) {
    this._.forEach((range) => {
      const { sri, sci, eri, eci } = range;
      if (type === 'row') {
        if (sri >= index) {
          range.sri += delta;
          range.eri += delta;
        } else if (sri < index && index <= eri) {
          range.eri += delta;
          callback(sri, sci, delta, 0);
        }
      } else if (type === 'column') {
        if (sci >= index) {
          range.sci += delta;
          range.eci += delta;
        } else if (sci < index && index <= eci) {
          range.eci += delta;
          callback(sri, sci, 0, delta);
        }
      }
    });
  }

  move(start, rowDelta, colDelta) {
    this._.forEach((range) => {
      if (range.within(start)) {
        range.eri += rowDelta;
        range.sri += rowDelta;
        range.sci += colDelta;
        range.eci += colDelta;
      }
    });
  }

  setData(data) {
    this._ = data.map((range) => CellRange.valueOf(range));
    return this;
  }

  getData() {
    return this._.map((range) => range.toString());
  }

  isMerged(row, col) {
    let merged = false;
    for (let i = 0; i < this._.length; i += 1) {
      const { sri, sci, eri, eci } = this._[i];
      // Preserve the compiled loose comparisons and its sequential result semantics.
      if (sri == row && sci == col) merged = false;
      else if (row >= sri && row <= eri && col >= sci && col <= eci) {
        merged = true;
        break;
      }
    }
    return merged;
  }
}

export default Merges;
