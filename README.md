# 协枢 v2 单 PR 试点

验证从失败的候选到人工批准合并的完整路径。校验命令为 `node --test`。

`sumIterable` 可直接对 TypedArray 求和：

```js
import { sumIterable } from './sum.mjs';

// 大数相互抵消时，中间的小值不会因舍入丢失
console.log(sumIterable(new Float64Array([1e16, 1, -1e16]))); // 1
```

`average` 复用同一补偿求和计算可迭代序列的平均值，空序列返回 `0`：

```js
import { average } from './sum.mjs';

// 大数相互抵消时，平均值仍然保住中间的小值
console.log(average([1e16, 1, -1e16])); // 0.3333333333333333
```

`clamp` 把数值限制在 `[min, max]` 闭区间内，参数不是数字或为 `NaN` 时抛出 `TypeError`，`min` 大于 `max` 时抛出 `RangeError`：

```js
import { clamp } from './sum.mjs';

// 低于下界的值取下界，区间内的值原样返回
console.log(clamp(-3, 1, 10)); // 1
console.log(clamp(5, 1, 10)); // 5
```

项目资料落点见 [文档治理](docs/document-governance.md)。

## 协枢交付验证

`candidate-test` 在 PR 的组合提交和合并队列中运行 `node --test`。协枢批准合并后重跑同一 Actions 工作流，按本轮回执核对候选提交、目标基线和实际受测提交。回执可在 Actions 的 Artifacts 中下载。
