export function sum(a, b) {
  return a + b;
}

export function sumAll(...values) {
  // 全是数字时复用补偿求和，保住大数抵消中的小数；否则保持 JavaScript 加法的原有行为。
  if (values.every((value) => typeof value === 'number')) {
    return sumIterable(values);
  }
  return values.reduce(sum, 0);
}

export function sumIterable(values) {
  let total = 0;
  // Neumaier 补偿：把每一步的舍入误差累计到 compensation，最后一次性补回。
  let compensation = 0;
  for (const value of values) {
    if (typeof value !== 'number') {
      throw new TypeError(`sumIterable 仅接受数字元素，收到: ${typeof value}`);
    }
    const next = total + value;
    // 非有限值（Infinity/NaN/溢出）不参与补偿，保持 JavaScript 加法的原有结果。
    if (Number.isFinite(next)) {
      if (Math.abs(total) >= Math.abs(value)) {
        compensation += (total - next) + value;
      } else {
        compensation += (value - next) + total;
      }
    }
    total = next;
  }
  return total + compensation;
}
