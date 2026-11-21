export function sum(a, b) {
  return a + b;
}

export function sumAll(...values) {
  return values.reduce(sum, 0);
}

export function sumIterable(values) {
  let total = 0;
  for (const value of values) {
    if (typeof value !== 'number') {
      throw new TypeError(`sumIterable 仅接受数字元素，收到: ${typeof value}`);
    }
    total += value;
  }
  return total;
}
