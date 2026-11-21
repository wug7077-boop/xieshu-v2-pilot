export function sum(a, b) {
  return a + b;
}

export function sumAll(...values) {
  return values.reduce(sum, 0);
}

export function product(...values) {
  return values.reduce((total, value) => total * value, 1);
}
