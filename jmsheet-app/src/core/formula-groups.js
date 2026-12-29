// Native formula template and extension metadata extracted from the compiled fork.
export const normalFormulas = [
  '=SUM()', '=AVERAGE()', '=MIN()', '=MAX()', '=countnz()',
];

export const databaseFormulas = ['=DBSUM()', '=DBAVERAGE()', '=DBMIN()', '=DBMAX()'];

export const dateFormulas = [
  '=date()', '=day()', '=month()', '=time()', '=hour()', '=year()', '=now()', '=nowstr()',
];

export const mathFormulas = ['=abs()', '=ceil()', '=floor()', '=round()', '=trunc()', '=vaild()'];
export const stringFormulas = ['=cnmoney()', '=concat()', '=lower()', '=upper()', '=date_str()'];
export const colorFormulas = ['=color()', '=rowcolor()'];
export const conditionalFormulas = ['=case()', '=if()'];
export const typeCheckFormulas = ['=isdate()', '=istime()', '=isnumber()', '=intval()', '=strval()'];

export const formulaGroupMeta = {
  1: { type: 'rightFollowExten', value: 'follow', desc: '跟随分组扩展', color: 'red' },
  2: { type: 'fillForm', value: 'dataSet', desc: '有数据集默认值', color: 'red' },
  3: { type: 'dynamicMerge', value: 1, desc: '动态合并单元格', color: 'red' },
};

export const mergeCellTip = 'mergeCellTip';
