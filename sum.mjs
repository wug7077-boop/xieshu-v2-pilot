export function sum(a, b) {
  return a + b;
}

export function sumAll(...values) {
  return values.reduce(sum, 0);
}

export function sumPositive(...values) {
  return values.filter(value => typeof value === 'number' && value > 0).reduce(sum, 0);
}
