# 协枢 v2 单 PR 试点

验证从失败的候选到人工批准合并的完整路径。校验命令为 `node --test`。

`sumIterable` 可直接对 TypedArray 求和：

```js
import { sumIterable } from './sum.mjs';

// 大数相互抵消时，中间的小值不会因舍入丢失
console.log(sumIterable(new Float64Array([1e16, 1, -1e16]))); // 1
```

项目资料落点见 [文档治理](docs/document-governance.md)。
