export function sum(a, b) {
  return a + b;
}

export function sumAll(...values) {
  return values.reduce(sum, 0);
}

export function sumIterable(values) {
  let total = 0;
  for (const value of values) {
    total += value;
  }
  return total;
}
