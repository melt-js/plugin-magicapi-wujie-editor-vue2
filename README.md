# magic-api 控制台（Coolma HEL 插件）

这是 Coolma 集成的 magic-api v1.7.5 控制台静态构建，以 HEL 远程视图方式接入 Coolma 桌面端，用于独立预览和视图分发。

## 上游与许可

- 上游项目：[magic-api](https://gitee.com/ssssssss-team/magic-api)（v1.7.5，revision `6249077c`）
- 上游许可证：[`licenses/magic-api-LICENSE.txt`](licenses/magic-api-LICENSE.txt)（MIT，Copyright (c) 2020 小东）
- 运行时依赖归属：[`licenses/THIRD-PARTY-NOTICES.md`](licenses/THIRD-PARTY-NOTICES.md)
- 本仓库许可证：[`LICENSE`](LICENSE)（MIT）

magic-api 及其商标归上游权利人所有。本构建由 Coolma 集成维护，不代表 magic-api 官方发布或背书。

GitHub Pages 由独立仓库 [`melt-js/plugin-magicapi-wujie-editor-vue2`](https://github.com/melt-js/plugin-magicapi-wujie-editor-vue2) 发布；Pages 只上传构建产物，不包含 Coolma 主仓库源码。

## 在 Coolma 中导入

```text
coolma://remote-view/import?metaUrl=https%3A%2F%2Fmelt-js.github.io%2Fplugin-magicapi-wujie-editor-vue2%2Fhel-meta.json
```

对应的远程清单地址是：

<https://melt-js.github.io/plugin-magicapi-wujie-editor-vue2/hel-meta.json>

客户端仍会执行来源信任、资源校验和导入确认。

## 关于预览数据

不带 `?base=` 打开站点时进入**界面预览**：请求被包内置 mock 接管，返回示例接口与按脚本字段生成的数据，因此可以在没有后端的情况下浏览与调试整套控制台。

接真实后端请加 `?base=http://<host>:<port>/magic/web`（以及可选的 `?server=`）。预览提示条 10 秒后自动消失。

## 移动端

≤820px 自动切移动端布局：资源树变悬浮抽屉、三种抽屉同宽同底边、顶栏吸顶、顶部与底部 tab 行可横向滑动、底部面板可拖动调整高度。点左上角 logo 可开关当前资源类型的抽屉。
