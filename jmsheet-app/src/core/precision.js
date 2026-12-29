/**
 * Decimal arithmetic used by display formatters.
 * Retains the legacy algorithm; equivalence is established only against the tested legacy fixtures,
 * not as a guarantee for arbitrary rounding boundaries or an arbitrary-precision decimal library.
 */
export class Precision {
  isInteger(value) {
    return Math.floor(value) === value;
  }

  toInteger(value) {
    const result = { times: 1, num: 0 };
    if (!value) return result;
    if (this.isInteger(value)) {
      result.num = value;
      return result;
    }
    const text = value + '';
    const point = text.indexOf('.');
    const times = Math.pow(10, text.substr(point + 1).length);
    const half = value < 0 ? -0.5 : 0.5;
    result.times = times;
    result.num = parseInt(value * times + half, 10);
    return result;
  }

  operation(left, right, operator) {
    const a = this.toInteger(left);
    const b = this.toInteger(right);
    const leftNum = a.num;
    const rightNum = b.num;
    const leftTimes = a.times;
    const rightTimes = b.times;
    const times = leftTimes > rightTimes ? leftTimes : rightTimes;
    switch (operator) {
      case 'add':
        return (leftTimes === rightTimes
          ? leftNum + rightNum
          : leftTimes > rightTimes
            ? leftNum + rightNum * (leftTimes / rightTimes)
            : leftNum * (rightTimes / leftTimes) + rightNum) / times;
      case 'subtract':
        return (leftTimes === rightTimes
          ? leftNum - rightNum
          : leftTimes > rightTimes
            ? leftNum - rightNum * (leftTimes / rightTimes)
            : leftNum * (rightTimes / leftTimes) - rightNum) / times;
      case 'multiply':
        return leftNum * rightNum / (leftTimes * rightTimes);
      case 'divide':
        return leftNum / rightNum * (rightTimes / leftTimes);
    }
  }

  add(...values) {
    return this.parseNumber(values).reduce((total, value) => this.operation(total, value, 'add'), 0);
  }

  subtract(...values) {
    const numbers = this.parseNumber(values);
    let total = numbers[0];
    for (let index = 1; index < numbers.length; index += 1) {
      total = this.operation(total, numbers[index], 'subtract');
    }
    return total;
  }

  multiply(...values) {
    return this.parseNumber(values).reduce((total, value) => this.operation(total, value, 'multiply'), 1);
  }

  divide(...values) {
    const numbers = this.parseNumber(values);
    let total = numbers[0];
    for (let index = 1; index < numbers.length; index += 1) {
      total = this.operation(total, numbers[index], 'divide');
    }
    return total;
  }

  parseNumber(values) {
    const result = [];
    values.forEach(value => result.push(parseFloat(value)));
    return result;
  }
}

export default Precision;
