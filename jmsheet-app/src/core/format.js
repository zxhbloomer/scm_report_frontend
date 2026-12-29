import { deferredTranslation } from './i18n.js';
import Precision from './precision.js';
import moment from '../jmsheet/module-156.js';
import extendLocale from '../jmsheet/module-607.js';

// Date parsing still uses the bundled moment instance for its strict fallback formats.
moment.extend(extendLocale);
const precision = new Precision();
function callIndexOf(value, needle) {
  const method = value.indexOf;
  return method.call(value, needle);
}
const GROUP_DIGITS = /(\d)(?=(\d{3})+(?!\d))/g;
const dateUnits = ['年', '月', '日', '时', '分', '秒'];
const fallbackDateFormats = [
  'D/M/YYYY HH:mm:ss',
  'M/D/YYYY HH:mm:ss',
  'YYYY-M-D HH:mm:ss',
  'D-M-YYYY HH:mm:ss',
  'YYYY/MM/DD HH:mm:ss',
];

/** Group integral digits; date-like input is returned as a timestamp. */
function formatNumber(value) {
  if (/^(-?\d*.?\d*)$/.test(value) || typeof value === 'number') {
    if (0 == value) return 0;
    const parts = value.toString().split('.');
    const whole = parts[0];
    const fraction = parts.slice(1);
    const grouped = whole.replace(GROUP_DIGITS, '$1,');
    return fraction && fraction.length > 0
      ? `${grouped}.${fraction[0]}`
      : [grouped].concat(fraction);
  }
  if (callIndexOf(value, '-') >= 0 || callIndexOf(value, '/') >= 0) {
    return new Date(value.replace(/-/g, '/')).getTime();
  }
  let hasDateUnit = false;
  dateUnits.forEach(unit => {
    if (callIndexOf(value, unit) >= 0) {
      value = value.replace(unit, '/');
      hasDateUnit = true;
    }
  });
  return hasDateUnit ? new Date(value).getTime() : value;
}

const formats = [
  {
    key: 'normal',
    title: deferredTranslation('format.normal'),
    type: 'string',
    render: value => value,
  },
  {
    key: 'number',
    title: deferredTranslation('format.number'),
    type: 'number',
    label: '1,000.12',
    render: formatNumber,
  },
  {
    key: 'percent',
    title: deferredTranslation('format.percent'),
    type: 'number',
    label: '10.12%',
    render(value) {
      if ('0' == value) return '0%';
      if (!value) return '';
      const scaled = precision.multiply(value, 100);
      return scaled === 0 ? '0%' : formatAffix('', scaled, '%');
    },
  },
  {
    key: 'rmb',
    title: deferredTranslation('format.rmb'),
    type: 'number',
    label: '￥10.00',
    render: value => formatAffix('￥', value),
  },
  {
    key: 'usd',
    title: deferredTranslation('format.usd'),
    type: 'number',
    label: '$10.00',
    render: value => formatAffix('$', value),
  },
  {
    key: 'eur',
    title: deferredTranslation('format.eur'),
    type: 'number',
    label: '€10.00',
    render: value => formatAffix('€', value),
  },
  {
    key: 'year',
    title: deferredTranslation('format.year'),
    type: 'year',
    label: '2020年',
    render: value => formatDate(value, 'yyyy年'),
  },
  {
    key: 'month',
    title: deferredTranslation('format.month'),
    type: 'month',
    label: '10月',
    render: value => formatDate(value, 'MM月'),
  },
  {
    key: 'yearMonth',
    title: deferredTranslation('format.yearMonth'),
    type: 'yearMonth',
    label: '2020年10月',
    render: value => formatDate(value, 'yyyy年MM月'),
  },
  {
    key: 'date',
    title: deferredTranslation('format.date'),
    type: 'date',
    label: '2020/10/10',
    render: value => formatDate(value, 'yyyy/MM/dd'),
  },
  {
    key: 'date2',
    title: deferredTranslation('format.date2'),
    type: 'date',
    label: '2020年10月10日',
    render: value => formatDate(value, 'yyyy年MM月dd日'),
  },
  {
    key: 'time',
    title: deferredTranslation('format.time'),
    type: 'date',
    label: '10:10:10',
    render: value => formatDate(value, 'hh:mm:ss'),
  },
  {
    key: 'datetime',
    title: deferredTranslation('format.datetime'),
    type: 'date',
    label: '2020/10/10 10:10:10',
    render: value => formatDate(value, 'yyyy/MM/dd hh:mm:ss'),
  },
];

const formatMap = {};
formats.forEach(format => { formatMap[format.key] = format; });
const assetFormats = [
  { key: 'img', title: deferredTranslation('format.img') },
  { key: 'barcode', title: deferredTranslation('format.barcode') },
  { key: 'qrcode', title: deferredTranslation('format.qrcode') },
];

function formatDate(value, pattern) {
  let date = (function parseDate(input) {
    const text = input + '';
    if (callIndexOf(text, ',') > 0) input = input.replace(/,/g, '');
    if (/^\d+(\.\d+)?$/.test(input)) return new Date(1 * input);
    if (callIndexOf(input, '-') >= 0) input = input.replace(/-/g, '/');
    else {
      dateUnits.forEach(unit => {
        if (callIndexOf(input, unit) >= 0) input = input.replace(unit, '/');
      });
    }
    return new Date(input);
  })(value);
  if (!date || !date.getFullYear()) {
    let fallback = null;
    for (const format of fallbackDateFormats) {
      const candidate = moment(value, format, true);
      if (candidate.isValid()) { fallback = candidate.toDate(); break; }
    }
    if (!fallback) return value;
    date = fallback;
  }
  const tokens = {
    'M+': date.getMonth() + 1,
    'd+': date.getDate(),
    'h+': date.getHours(),
    'm+': date.getMinutes(),
    's+': date.getSeconds(),
    'q+': Math.floor((date.getMonth() + 3) / 3),
    S: date.getMilliseconds(),
  };
  const yearMatch = pattern.match(/(y+)/);
  if (yearMatch) {
    pattern = pattern.replace(yearMatch[1], (date.getFullYear() + '').substr(4 - yearMatch[1].length));
  }
  for (const token in tokens) {
    const match = pattern.match(new RegExp(`(${token})`));
    if (!match) continue;
    const replacement = match[1].length === 1
      ? tokens[token]
      : (`00${tokens[token]}`).substr((`${tokens[token]}`).length);
    pattern = pattern.replace(match[1], replacement);
  }
  return pattern;
}

function formatAffix(prefix, value, suffix) {
  if (!value) return '';
  const text = value + '';
  if (prefix) {
    return callIndexOf(text, prefix) == 0 ? value : prefix + formatNumber(value);
  }
  if (suffix) {
    return callIndexOf(text, suffix) == text.length - 1 ? value : formatNumber(value) + suffix;
  }
  return undefined;
}

/** Fixed decimals with optional legacy grouping; invalid input is left intact. */
function formatValue(value, decimalPlaces) {
  const number = parseFloat(value);
  if (value === '' || value === ' ') value = 0;
  else if (Number.isNaN(number)) return value;
  const places = parseInt(decimalPlaces);
  if (places <= 0) return `${parseInt(value)}`.replace(GROUP_DIGITS, '$1,');
  let factor = 1;
  for (let index = 0; index < places; index += 1) factor *= 10;
  const rounded = Math.round(value * factor) / factor;
  let text = rounded.toString();
  let point = callIndexOf(text, '.');
  if (point < 0) { point = text.length; text += '.'; }
  while (text.length <= point + places) text += '0';
  const parts = text.split('.');
  const whole = parts[0].replace(GROUP_DIGITS, '$1,');
  const fraction = parts.slice(1);
  return fraction.length > 0 ? `${whole}.${fraction[0]}` : whole;
}

export { formats, formatMap, assetFormats, formatNumber, formatDate, formatAffix, formatValue };
export default { formats, formatMap, assetFormats, formatValue };
