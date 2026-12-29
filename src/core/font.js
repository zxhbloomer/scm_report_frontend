// Native font metadata from the compiled fork: Chinese font choices and rounded px sizes.
export const baseFonts = [
  { key: '宋体', title: '宋体' },
  { key: '黑体', title: '黑体' },
  { key: '仿宋', title: '仿宋' },
  { key: '楷体', title: '楷体' },
  { key: '隶书', title: '隶书' },
  { key: '华文中宋', title: '华文中宋' },
  { key: '华文行楷', title: '华文行楷' },
  { key: 'Microsoft YaHei', title: '微软雅黑' },
  { key: 'Arial', title: 'Arial' },
  { key: 'Helvetica', title: 'Helvetica' },
  { key: 'Hiragino', title: '冬青黑体' },
  { key: 'Source Sans Pro', title: 'Source Sans Pro' },
  { key: 'Comic Sans MS', title: 'Comic Sans MS' },
  { key: 'Courier New', title: 'Courier New' },
  { key: 'Verdana', title: 'Verdana' },
  { key: 'Lato', title: 'Lato' },
];

export const fontSizes = [
  { pt: 7.5, px: 10 },
  { pt: 8, px: 11 },
  { pt: 9, px: 12 },
  { pt: 10, px: 13 },
  { pt: 10.5, px: 14 },
  { pt: 11, px: 15 },
  { pt: 12, px: 16 },
  { pt: 14, px: 18 },
  { pt: 15, px: 20 },
  { pt: 16, px: 21 },
  { pt: 18, px: 24 },
  { pt: 22, px: 29 },
  { pt: 24, px: 32 },
  { pt: 26, px: 34 },
  { pt: 36, px: 48 },
  { pt: 42, px: 56 },
];

export function getFontSizePxByPt(pt) {
  // Keep the fork's two explicit overrides and loose equality with its table calls.
  if (pt == 14) return 18;
  if (pt == 26) return 34;
  return Math.round(pt / (3 / 4));
}

export default { baseFonts, fontSizes, getFontSizePxByPt };
