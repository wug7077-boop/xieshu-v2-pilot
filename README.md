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
测试覆盖见 `test/`，校验命令为 `node --test`。

## 门禁执行计划

运行 `xieshu governance run-gates --timing local-ci` 后用 `xieshu governance verify` 核验。总入口 [run-gates.mjs](scripts/run-gates.mjs) 一次运行全部 Node 测试，分别记录依赖边界、测试卫生、接口契约与全量测试。单独运行 `node --test` 用于排查。

[治理清单](docs/code-governance.json)登记[执行计划](docs/gate-plan.json)。[Pilot CI](.github/workflows/pilot.yml) 在 PR、重测和合并队列使用同一入口，上传逐项报告及独立的交付回执。重测按新基线生成合并快照。

### 如何区分首轮与重测

在同一次 Actions 运行中，按尝试次数下载 `gate-report-main-<运行号>-<次数>` 和对应的 `delivery-verification-…`。解压后核对两份文件的候选、基线、实际受测提交、运行号与尝试次数。候选不变时，重测仍可能使用新的合并快照。

首轮报告不能用于证明重测通过。合并后查看主线时，只有与该提交匹配的报告才会显示为已核验。
