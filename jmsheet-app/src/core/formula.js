// Native formula catalogue metadata. The transitional locale namespace keeps lazy titles.
import { deferredTranslation } from './i18n.js';

export const baseFormulas = [
  { key: 'SUM', title: deferredTranslation('formula.sum') },
  { key: 'AVERAGE', title: deferredTranslation('formula.aveRage') },
  { key: 'MAX', title: deferredTranslation('formula.max') },
  { key: 'MIN', title: deferredTranslation('formula.min') },
  { key: 'ROW', title: deferredTranslation('formula.row') },
  { key: 'COUNTNZ', title: deferredTranslation('formula.countnz') },
  { key: 'DBSUM', title: deferredTranslation('formula.dbsum') },
  { key: 'DBAVERAGE', title: deferredTranslation('formula.dbavgRage') },
  { key: 'DBMAX', title: deferredTranslation('formula.dbmax') },
  { key: 'DBMIN', title: deferredTranslation('formula.dbmin') },
  { key: 'DATE', title: deferredTranslation('formula.date') },
  { key: 'YEAR', title: deferredTranslation('formula.year') },
  { key: 'MONTH', title: deferredTranslation('formula.month') },
  { key: 'DAY', title: deferredTranslation('formula.day') },
  { key: 'HOUR', title: deferredTranslation('formula.hour') },
  { key: 'TIME', title: deferredTranslation('formula.time') },
  { key: 'NOW', title: deferredTranslation('formula.now') },
  { key: 'NOWSTR', title: deferredTranslation('formula.nowstr') },
  { key: 'ABS', title: deferredTranslation('formula.abs') },
  { key: 'CEIL', title: deferredTranslation('formula.ceil') },
  { key: 'FLOOR', title: deferredTranslation('formula.floor') },
  { key: 'ROUND', title: deferredTranslation('formula.round') },
  { key: 'TRUNC', title: deferredTranslation('formula.trunc') },
  { key: 'RAND', title: deferredTranslation('formula.rand') },
  { key: 'VAILD', title: deferredTranslation('formula.vaild') },
  { key: 'CHAR', title: deferredTranslation('formula.char') },
  { key: 'CNMONEY', title: deferredTranslation('formula.cnmoney') },
  { key: 'CONCAT', title: deferredTranslation('formula.concat') },
  { key: 'LOWER', title: deferredTranslation('formula.lower') },
  { key: 'UPPER', title: deferredTranslation('formula.upper') },
  { key: 'DATE_STR', title: deferredTranslation('formula.date_str') },
  { key: 'COLOR', title: deferredTranslation('formula.color') },
  { key: 'ROWCOLOR', title: deferredTranslation('formula.rowcolor') },
  { key: 'CASE', title: deferredTranslation('formula.case') },
  { key: 'IF', title: deferredTranslation('formula.if') },
  { key: 'ISDATE', title: deferredTranslation('formula.isdate') },
  { key: 'ISTIME', title: deferredTranslation('formula.istime') },
  { key: 'ISNUMBER', title: deferredTranslation('formula.isnumber') },
  { key: 'INTVAL', title: deferredTranslation('formula.intval') },
];

export const formulaMap = {};
baseFormulas.forEach((formula) => {
  formulaMap[formula.key] = formula;
});

export const formulas = baseFormulas;
export default baseFormulas;
