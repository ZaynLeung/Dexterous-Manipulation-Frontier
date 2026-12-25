# 灵巧操作技术知识网络

[在线图谱（GitHub Pages）](https://zaynleung.github.io/Dexterous-Manipulation-Frontier/knowledge-network/) · [返回资源目录](../README.md)

## 打开与使用

克隆仓库后，用浏览器打开 [index.html](index.html) 即可离线浏览，不需要后端、数据库、构建步骤或 CDN。节点里的「查看对应主题文档」链接指向 GitHub 上的主题章节；离线时可按同一路径打开本地文档。

- 用技术组、关系下拉框缩小范围，或用右侧搜索定位节点；跨组路线请选「全部技术组」。
- 点击节点查看技术定义及相邻关系；点击边或右侧关系列表，查看方向与具体说明。
- 默认只标注当前关注的边；打开「全部边标签」可显示全图关系名称。滚轮缩放、拖动空白平移、拖动节点调整布局；双击空白可适配视图。

交互参考 `people-network` 的力导向布局、搜索和详情面板；此处是独立静态实现。可视化依赖本地的 D3 7.9.0（[许可证](vendor/D3-LICENSE)），不依赖参考项目的代码或数据。

## 补充知识：文档与图谱一起维护

1. **先改主题页。** 在 [资源目录](../README.md#contents) 中找到合适的技术章节，补充技术或更新资源表，不往根目录堆表格。
2. **判断是否需新节点。** 仅补论文或项目时，确认它归入已有节点对应的章节，不新建论文节点。若揭示了新的技术路线、细分或关系，在同一个提交更新 [图谱数据](graph-data.js)。新类别可在主题索引或主题页增加链接和章节。
3. **添加节点。** `id` 使用稳定的小写英文短横线串；`group` 取已有分类 ID；`section` 从仓库根开始，指向主题页或其标题锚点，而非论文。给节点写一句说明，便于搜索和浏览。
4. **添加有方向的边。** `source` 和 `target` 是节点 ID，`type` 从 `types` 中选择，`note` 解释具体关系。分类是父类 → 细分；发展是基础路线 → 能力扩展，不主张历史因果；支撑是工具、数据或感知技术 → 使用者；应用是方法 → 任务；融合是组件 → 组合技术或协同组件。必要时加跨组边，避免孤立节点。

例如，若把「域随机化」独立为技术细分，先在 [强化学习](../docs/methods/reinforcement-learning.md) 页补一个 `## Domain Randomization` 小节，再向 `nodes` 和 `edges` 分别加入以下记录（示例并未预置）：

```js
// nodes
{ id: 'domain-randomization', label: '域随机化', group: 'methods',
  description: '在训练中改变模拟参数，使策略适应环境和设备差异。',
  section: 'docs/methods/reinforcement-learning.md#domain-randomization' },

// edges
{ source: 'sim-to-real', target: 'domain-randomization', type: 'classification',
  note: '域随机化是缩小模拟与实机差距的一类训练手段。' },
{ source: 'gpu-simulation', target: 'domain-randomization', type: 'support',
  note: '并行仿真可以批量采样不同物理参数及传感条件。' },
```

5. **校验并预览。** 从仓库根目录运行 `node knowledge-network/validate.cjs`（Node.js 20+，无需安装包）。检查范围包括节点及关系的引用、主题文件和锚点、技术细分覆盖、图连通性和文档本地链接。最后刷新浏览器，搜索新技术，检查两端、箭头方向和主题链接。

## 部署

[Pages 工作流](../.github/workflows/knowledge-network.yml) 在 `main` 更新时校验并发布静态图谱，不发布论文文档。首次启用需将 GitHub 仓库 **Settings → Pages → Build and deployment → Source** 设为 **GitHub Actions**。也可直接本地打开，不依赖部署结果。
