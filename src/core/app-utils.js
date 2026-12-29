// Native port of legacy application utilities; letter exports remain available through module-12.
const RANDOM_CHARS = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'.split('');
const FORMULA_IMAGE_PATTERN = /^#{[^.]+}$/;
const CELL_IMAGE_PATTERN = /^[#|$]{.+\..+}$/;
const objectToString = Object.prototype.toString;

export const imageDefaults = {
  text: 'http://jimureport.com/',
  width: 128,
  height: 128,
  colorDark: '#000000',
  colorLight: '#ffffff',
};

export const barcodeDefaults = {
  barcodeContent: 'jmreport',
  format: 'CODE128',
  width: 2,
  height: 100,
  displayValue: false,
  text: 'jmreport',
  fontOptions: '',
  font: 'monospace',
  textAlign: 'center',
  textPosition: 'bottom',
  textMargin: 2,
  fontSize: 20,
  background: '#fff',
  lineColor: '#000',
  margin: 10,
};

export const temporaryImageId = 'jm-print-temp-image';
export { FORMULA_IMAGE_PATTERN, CELL_IMAGE_PATTERN };

export function uploadFile(file, url, biz = 'excel_online') {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const form = new FormData();
    form.append('file', file);
    if (file.name) form.append('fileName', file.name);
    form.append('biz', biz);
    xhr.open('POST', url);
    let token = getRequestUrl().token;
    if (!token) token = window.localStorage.getItem('JmReport-Access-Token');
    if (token) {
      xhr.setRequestHeader('X-Access-Token', token);
      xhr.setRequestHeader('token', token);
    }
    xhr.send(form);
    xhr.onreadystatechange = function handleUploadResponse() {
      if (xhr.readyState === 4 && xhr.status == 200) {
        const response = JSON.parse(xhr.responseText);
        if (response.success) resolve(response);
        else reject(response.message);
      } else if (xhr.status == 404) {
        reject('请求不存在');
      }
    };
  });
}

export function fetchJson(url) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('GET', url);
    xhr.send(null);
    xhr.onreadystatechange = function handleJsonResponse() {
      if (xhr.readyState === 4 && xhr.status == 200) {
        const response = JSON.parse(xhr.responseText);
        if (response.success) resolve(response);
        else reject(response.message);
      }
    };
  });
}

export function randomString(length = 16) {
  let result = '';
  for (let index = 0; index < length; index += 1) {
    result += RANDOM_CHARS[parseInt(61 * Math.random())];
  }
  return result;
}

export function debounce(func, delay) {
  let timer = '';
  return function debouncedCall() {
    const context = this;
    const invoke = function invokeFunc() {
      func.apply(context);
    };
    if (timer) {
      clearTimeout(timer);
      timer = setTimeout(invoke, delay);
    } else {
      timer = setTimeout(invoke, delay);
    }
  };
}

export function maxValue(values) {
  const set = new Set(values);
  const sorted = Array.from(set);
  sorted.sort((left, right) => right - left);
  return sorted[0];
}

export function millimetersToPixels(value) {
  let dpi = 0;
  if (window.screen.deviceXDPI != null) {
    dpi = window.screen.deviceYDPI;
  } else {
    const element = document.createElement('DIV');
    element.style.cssText = 'width:1in;height:1in;position:absolute;left:0px;top:0px;z-index:99;visibility:hidden';
    document.body.appendChild(element);
    dpi = parseInt(element.offsetWidth);
    element.parentNode.removeChild(element);
  }
  return Math.floor(value / 25.41 * dpi);
}

export function objectTag(value, tag) {
  return objectToString.call(value) === `[object ${tag}]`;
}

export function isPlainObject(value) {
  return value !== null && objectTag(value, 'Object');
}

export function isString(value) {
  return typeof value === 'string';
}

export function isNumber(value) {
  return typeof value === 'number';
}

export function drawPatternFill(options) {
  const { cxt, text, color, boxW, boxH, fontSize, angle, hSpacing, vSpacing } = options;
  cxt.font = `${fontSize}px Arial`;
  cxt.fillStyle = `${color}`;
  const textWidth = cxt.measureText(text).width;
  const lineHeight = fontSize;
  cxt.save();
  cxt.rotate(angle * Math.PI / 180);
  for (let y = -boxH; y < 2 * boxH; y += lineHeight + vSpacing) {
    for (let x = -boxW; x < 2 * boxW; x += textWidth + hSpacing) cxt.fillText(text, x, y);
  }
  cxt.restore();
}

export function hexToRgba(hex, alpha) {
  const color = hex.replace(/^#/, '');
  const red = parseInt(color.substring(0, 2), 16);
  const green = parseInt(color.substring(2, 4), 16);
  const blue = parseInt(color.substring(4, 6), 16);
  return `rgba(${red}, ${green}, ${blue}, ${alpha})`;
}

export function resolveImageUrl(input, protocol = 'http') {
  let resolved = input;
  if (objectTag(input, 'String') && input && !input.startsWith(protocol)) {
    const settings = xs.data.settings;
    const localImage = settings.viewLocalImage;
    const prefix = input.startsWith('/') ? localImage : `${localImage}/`;
    resolved = `${settings.domain}${prefix}${input}`;
  }
  return resolved;
}

export function rangeRelation(source, target) {
  if (source.sri === target.sri && source.eri === target.eri && source.sci === target.sci && source.eci === target.eci) return 'equal';
  if (source.sri < target.sri && source.eri > target.eri && source.sci < target.sci && source.eci > target.eci) return 'contain';
  if (source.eri < target.sri || source.sci > target.eci || source.sri > target.eri || source.eci < target.sci) return 'empty';
  return 'intersect';
}

export function containsCell(range, cell) {
  return range.sri <= cell.ri && range.eri >= cell.ri && range.sci <= cell.ci && range.eci >= cell.ci;
}

export function forEachCellInRange({ range, callback }) {
  for (let ri = range.sri; ri <= range.eri; ri += 1) {
    for (let ci = range.sci; ci <= range.eci; ci += 1) {
      if (callback({ ri, ci }) === true) return;
    }
  }
}

export function uniqueId(length = 5) {
  return Number(Math.random().toString().substr(2, length) + Date.now()).toString(36);
}

export function excludeRange(ranges, start, end) {
  const result = [];
  ranges.forEach((entry) => {
    const [rawStart, rawEnd] = entry.split(':');
    const left = +rawStart;
    const right = +rawEnd;
    if (right < start || left > end) {
      result.push(`${left}:${right}`);
    } else {
      if (left < start) result.push(`${left}:${start - 1}`);
      if (right > end) result.push(`${end + 1}:${right}`);
    }
  });
  return result;
}

function mergeSortedRanges(ranges) {
  if (ranges.length === 0) return [];
  ranges.sort((left, right) => left.split(':')[0] - right.split(':')[0]);
  const merged = [];
  let begin = +ranges[0].split(':')[0];
  let finish = +ranges[0].split(':')[1];
  for (let index = 1; index < ranges.length; index += 1) {
    const parts = ranges[index].split(':');
    const nextBegin = +parts[0];
    const nextFinish = +parts[1];
    if (nextBegin <= finish + 1) {
      finish = Math.max(finish, nextFinish);
    } else {
      merged.push(`${begin}:${finish}`);
      begin = nextBegin;
      finish = nextFinish;
    }
  }
  merged.push(`${begin}:${finish}`);
  return merged;
}

export function mergeExcludedRanges(ranges, start, end) {
  const result = [];
  let overlapStart = null;
  let overlapEnd = null;
  ranges.forEach((entry) => {
    const [rawBegin, rawFinish] = entry.split(':');
    const begin = +rawBegin;
    const finish = +rawFinish;
    if (finish >= start && begin <= end) {
      if (overlapStart === null) overlapStart = Math.min(begin, start);
      overlapEnd = Math.max(finish, end);
    } else if (overlapStart !== null && begin <= overlapEnd) {
      overlapEnd = Math.max(finish, overlapEnd);
    } else {
      if (overlapStart !== null && overlapEnd !== null) {
        result.push(`${overlapStart}:${overlapEnd}`);
        overlapStart = null;
        overlapEnd = null;
      }
      result.push(`${begin}:${finish}`);
    }
  });
  if (overlapStart !== null && overlapEnd !== null) {
    result.push(`${overlapStart}:${overlapEnd}`);
  } else if (overlapStart === null && overlapEnd === null) {
    result.push(`${start}:${end}`);
  }
  return mergeSortedRanges(result);
}

export function isSafari() {
  const userAgent = navigator.userAgent;
  return /Safari/.test(userAgent) && !/Chrome/.test(userAgent);
}

export function removeTrailingEmptyRows(rows) {
  if (isPlainObject(rows) === false) return rows;
  let lastEmptyKey = -1;
  let emptyKeys = [];
  Object.entries(rows).forEach(([key, row]) => {
    if (key === 'len') return;
    console.log('rowKey:::', key, lastEmptyKey);
    const cells = row == null ? undefined : row.cells;
    if (cells) {
      const values = Object.values(cells);
      if (values.length) {
        let hasVisibleText = false;
        for (let index = 0; index < values.length; index += 1) {
          const cell = values[index];
          if (cell?.text != null) {
            if (cell.fillForm?.hidden !== true) {
              hasVisibleText = true;
              lastEmptyKey = -1;
              emptyKeys = [];
              break;
            }
            values[index] = {};
          }
          hasVisibleText = false;
        }
        if (hasVisibleText === false) {
          if (lastEmptyKey === -1) lastEmptyKey = key;
          emptyKeys.push(key);
        }
      } else {
        if (lastEmptyKey === -1) lastEmptyKey = key;
        emptyKeys.push(key);
      }
    } else {
      if (lastEmptyKey === -1) lastEmptyKey = key;
      emptyKeys.push(key);
    }
  });
  if (lastEmptyKey !== -1) {
    for (let index = 0, length = emptyKeys.length; index < length; index += 1) {
      delete rows[emptyKeys[index]];
      emptyKeys.splice(index, 1);
      index -= 1;
      length -= 1;
    }
  }
  return rows;
}
