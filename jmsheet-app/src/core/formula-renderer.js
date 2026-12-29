import { expr2xy, xy2expr } from './alphabet.js';

// The legacy formula cache is still a shared dependency of the formula data model.
const formulaCache = require('../jmsheet/module-159.js').a;

function resolveToken(token, resolveReference) {
  if (token[0] >= '0' && token[0] <= '9') return Number(token);
  if (token[0] === '"') return token.substring(1);
  const cached = formulaCache.get(token);
  if (cached) return cached;
  const [rowIndex, columnIndex] = expr2xy(token);
  return resolveReference(rowIndex, columnIndex);
}

function tokenize(formula) {
  const tokens = [];
  const stack = [];
  let current = [];
  let state = 0;
  let operator = '';
  let argumentCount = 1;
  for (let index = 0; index < formula.length; index += 1) {
    const character = formula.charAt(index);
    if (character === ' ') continue;
    if (character >= 'a' && character <= 'z') {
      current.push(character.toUpperCase());
    } else if ((character >= '0' && character <= '9') || (character >= 'A' && character <= 'Z') || character === '.') {
      current.push(character);
    } else if (character === '"') {
      for (index += 1; formula.charAt(index) !== '"';) {
        current.push(formula.charAt(index));
        index += 1;
      }
      tokens.push(`"${current.join('')}`);
      current = [];
    } else {
      if (character !== '(' && current.length > 0) tokens.push(current.join(''));
      if (character === ')') {
        let functionName = stack.pop();
        if (state === 2) {
          try {
            const [rightRow, rightColumn] = expr2xy(tokens.pop());
            const [leftRow, leftColumn] = expr2xy(tokens.pop());
            let count = 0;
            for (let row = leftRow; row <= rightRow; row += 1) {
              for (let column = leftColumn; column <= rightColumn; column += 1) {
                tokens.push(xy2expr(row, column));
                count += 1;
              }
            }
            tokens.push([functionName, count]);
          } catch (error) {
            // Keep the original silent failure for an invalid range expression.
          }
        } else if (state === 1 || state === 3) {
          if (state === 3) tokens.push(operator);
          tokens.push([functionName, argumentCount]);
          argumentCount = 1;
        } else {
          while (functionName !== '(') {
            tokens.push(functionName);
            if (stack.length <= 0) break;
            functionName = stack.pop();
          }
        }
        state = 0;
      } else if (character === '=' || character === '>' || character === '<') {
        const next = formula.charAt(index + 1);
        operator = character;
        if (next === '=' || next === '-') {
          operator += next;
          index += 1;
        }
        state = 3;
      } else if (character === ':') {
        state = 2;
      } else if (character === ',') {
        if (state === 3) tokens.push(operator);
        state = 1;
        argumentCount += 1;
      } else if (character === '(' && current.length > 0) {
        stack.push(current.join(''));
      } else {
        if (stack.length > 0 && (character === '+' || character === '-')) {
          let top = stack[stack.length - 1];
          if (top !== '(') tokens.push(stack.pop());
          if (top === '*' || top === '/') {
            while (stack.length > 0 && (top = stack[stack.length - 1]) !== '(') tokens.push(stack.pop());
          }
        }
        stack.push(character);
      }
      current = [];
    }
  }
  if (current.length > 0) tokens.push(current.join(''));
  while (stack.length > 0) tokens.push(stack.pop());
  return tokens;
}

function render(formula, getRenderer, resolveReference, excluded = []) {
  if (formula[0] !== '=') return formula;
  const tokens = tokenize(formula.substring(1));
  if (tokens.length <= 0) return formula;
  const stack = [];
  for (let index = 0; index < tokens.length; index += 1) {
    const token = tokens[index];
    const first = token[0];
    if (token === '+') {
      const right = stack.pop();
      stack.push(Number(stack.pop()) + Number(right));
    } else if (token === '-') {
      if (stack.length === 1) {
        stack.push(-1 * Number(stack.pop()));
      } else {
        const right = stack.pop();
        stack.push(Number(stack.pop()) - Number(right));
      }
    } else if (token === '*') {
      stack.push(Number(stack.pop()) * Number(stack.pop()));
    } else if (token === '/') {
      const divisor = stack.pop();
      stack.push(Number(stack.pop()) / Number(divisor));
    } else if (first === '=' || first === '>' || first === '<') {
      const right = stack.pop();
      const left = stack.pop();
      const comparison = first === '=' ? '==' : token;
      stack.push(new Function(`return ${left} ${comparison} ${right}`)());
    } else if (Array.isArray(token)) {
      const [functionName, argumentCount] = token;
      const args = [];
      for (let argIndex = 0; argIndex < argumentCount; argIndex += 1) args.push(stack.pop());
      stack.push(getRenderer[functionName].render(args.reverse()));
    } else if (formulaCache.hasKey(token)) {
      stack.push(formulaCache.get(token));
    } else {
      if (excluded.includes(token)) return 0;
      const value = resolveToken(token, resolveReference);
      if ((first >= 'a' && first <= 'z') || (first >= 'A' && first <= 'Z')) {
        excluded.push(token);
        formulaCache.put(token, value);
      }
      stack.push(value);
    }
  }
  return stack[0];
}

export { render };
export default { render };
