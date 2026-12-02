# 协枢 v2 单 PR 试点

验证从失败的候选到人工批准合并的完整路径。校验命令为 `node --test`。

`sumIterable` 可直接对 TypedArray 求和：

```js
import { sumIterable } from './sum.mjs';

// 大数相互抵消时，中间的小值不会因舍入丢失
console.log(sumIterable(new Float64Array([1e16, 1, -1e16]))); // 1
```

项目资料落点见 [文档治理](docs/document-governance.md)。

## 协枢交付验证

`candidate-test` 在 PR 的组合提交和合并队列中运行 `node --test`。协枢批准合并后重跑同一 Actions 工作流，按本轮回执核对候选提交、目标基线和实际受测提交。回执可在 Actions 的 Artifacts 中下载。
