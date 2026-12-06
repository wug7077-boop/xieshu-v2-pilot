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

项目资料落点见 [文档治理](docs/document-governance.md)。
