// Native port of the decompiled module-45 alphabet helpers; behavior kept fork-local.
const ALPHABETS = [
  'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J', 'K', 'L', 'M',
  'N', 'O', 'P', 'Q', 'R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z',
];

export function stringAt(index) {
  let str = '';
  let n = index;
  while (n >= ALPHABETS.length) {
    n /= ALPHABETS.length;
    n -= 1;
    str += ALPHABETS[parseInt(n, 10) % ALPHABETS.length];
  }
  const last = index % ALPHABETS.length;
  str += ALPHABETS[last];
  return str;
}

export function indexAt(str) {
  let ret = 0;
  for (let i = 0; i < str.length - 1; i += 1) {
    const digit = str.charCodeAt(i) - 65;
    const power = str.length - 1 - i;
    ret += Math.pow(ALPHABETS.length, power) + ALPHABETS.length * digit;
  }
  ret += str.charCodeAt(str.length - 1) - 65;
  return ret;
}

export function expr2xy(src) {
  let letters = '';
  let digits = '';
  for (let i = 0; i < src.length; i += 1) {
    const ch = src.charAt(i);
    if (ch >= '0' && ch <= '9') digits += ch;
    else letters += ch;
  }
  return [indexAt(letters), parseInt(digits, 10) - 1];
}

export function xy2expr(x, y) {
  return `${stringAt(x)}${y + 1}`;
}

export function expr2expr(src, xn, yn) {
  const [x, y] = expr2xy(src);
  // Preserve the fork guard: A-column or first-row references pass through unchanged.
  return x && y ? xy2expr(x + xn, y + yn) : src;
}
