import helper from './helper.js';
import isPlainObject from './is-plain-object.js';
import cleanRows from './row-cleaning.js';
import cleanCols from './col-cleaning.js';

export default function prepareSubmitData(payload) {
  const context = this;
  return new Promise((resolve) => {
    if (context.isSubmitForm === 0) {
      const report = helper.cloneDeep(payload);
      if (isPlainObject(report.rows)) {
        report.rows = cleanRows.call(context, report.rows);
        report.rows = cleanCols.call(context, report.rows);
        resolve(report);
      } else resolve(payload);
    } else resolve(payload);
  });
}
