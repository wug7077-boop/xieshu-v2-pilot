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

function roundingError(a, b, rounded) {
  return Math.abs(a) >= Math.abs(b) ? (a - rounded) + b : (b - rounded) + a;
}

export function sumIterable(values) {
  let total = 0;
  // Neumaier 补偿同时记录主和的舍入误差，以及累加这些误差时的舍入误差。
  let compensation = 0;
  let compensationError = 0;
  for (const value of values) {
    if (typeof value !== 'number') {
      throw new TypeError(`sumIterable 仅接受数字元素，收到: ${typeof value}`);
    }
    const next = total + value;
    // 非有限值（Infinity/NaN/溢出）不参与补偿，保持 JavaScript 加法的原有结果。
    if (Number.isFinite(next)) {
      const error = roundingError(total, value, next);
      const nextCompensation = compensation + error;
      if (Number.isFinite(nextCompensation)) {
        compensationError += roundingError(compensation, error, nextCompensation);
      }
      compensation = nextCompensation;
    }
    total = next;
  }
  // 先合并主和与一阶补偿，再加回二阶补偿，保留抵消后的低位。
  return (total + compensation) + compensationError;
}

export function average(values) {
  let count = 0;
  // 包装成生成器在同一次遍历里顺带计数，一次性可迭代（如生成器）也能正确平均。
  function* counted() {
    for (const value of values) {
      count += 1;
      yield value;
    }
  }
  const total = sumIterable(counted());
  // 空序列没有平均值，按契约返回 0。
  return count === 0 ? 0 : total / count;
}

export function clamp(value, min, max) {
  // 任一参数不是数字或为 NaN 时按契约抛 TypeError，避免比较运算把坏值静默放行。
  for (const [name, argument] of Object.entries({ value, min, max })) {
    if (typeof argument !== 'number' || Number.isNaN(argument)) {
      throw new TypeError(`clamp 仅接受数字参数，${name} 收到: ${Number.isNaN(argument) ? 'NaN' : typeof argument}`);
    }
  }
  // 上下界写反按契约抛 RangeError，避免返回落在错误一侧的数字。
  if (min > max) {
    throw new RangeError(`clamp 的下界不能大于上界，收到 min: ${min}, max: ${max}`);
  }
  // 闭区间截断：低于下界取 min，高于上界取 max，其余原样返回。
  if (value < min) {
    return min;
  }
  if (value > max) {
    return max;
  }
  return value;
}
