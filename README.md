# 矛盾的求索者 / The Archive

单页个人网站 MVP。核心人设是“矛盾的求索者（INTJ）”，视觉体系是“数字二元论”，作品展示策略是 “The Archive 地层档案”。

## 当前可交付方案

当前仓库已经改为不依赖 npm、Vite 或第三方运行时。

- 直接预览：打开 [dist/index.html](<D:/Projects/selfweb/dist/index.html:1>)
- 源码预览：打开 [index.html](<D:/Projects/selfweb/index.html:1>)
- 容器分发：使用 [Dockerfile](<D:/Projects/selfweb/Dockerfile:1>) 将 `dist/` 作为静态站点发布
- 站点档案：`assets/Jason.pdf` 与 `assets/dumpss.pdf` 已加入源码，`dist/assets/` 已同步静态分发版本

## 设计理念

页面被分成两层：

- 纸质表层：羊皮纸背景、炭黑正文、手写注记、纸纹理卡片和不规则撕裂边缘，表达归档、控制、沉积。
- 数字底层：Canvas 绘制的透视网格、发光切口、代码片段和粒子溢出，表达系统、证据、过载。

Archive 中不使用传统作品集语义，统一替换为：

- `Profile`：个人简介、公开链接与可下载档案入口。
- `Hypothesis`：每张卡片是一条未完成假设。
- `System Log`：时间线记录推论和修订。
- `Excavation`：把作品展示改写为发掘过程。

当前公开身份信息来自 `Jason.pdf` 与 `dumpss.pdf`：宋熙闻 / Jason / dumpSS，高一在读，关注前端开发、氛围编程、沉浸式交互与品牌视觉系统。页面正文只展示适合公开呈现的摘要信息，原始 CV 与作品集通过 PDF 链接提供。

公开链接：

- X: [https://x.com/RaveSkyer](https://x.com/RaveSkyer)
- GitHub: [https://github.com/dump-SS](https://github.com/dump-SS)

## 文件结构

```text
.
├── index.html
├── Dockerfile
├── README.md
├── dist/
│   ├── index.html
│   ├── main.js
│   ├── styles.css
│   └── assets/
│       ├── Jason.pdf
│       └── dumpss.pdf
├── assets/
│   ├── Jason.pdf
│   └── dumpss.pdf
└── src/
    ├── js/
    │   ├── app.js
    │   ├── archive.js
    │   ├── config.js
    │   └── three-layer.js
    └── styles/
        ├── digital.css
        ├── paper.css
        └── variables.css
```

## 运行方式

最简单的方式是直接打开 `dist/index.html`。

如果浏览器限制 `file://` 下的模块脚本，可以在项目根目录运行：

```bash
python -m http.server 4173
```

然后访问 `http://localhost:4173/dist/`。

## Docker

构建镜像：

```bash
docker build -t contradictory-seeker-archive .
```

运行容器：

```bash
docker run --rm -p 8080:80 contradictory-seeker-archive
```

然后访问 `http://localhost:8080`。

这个 Dockerfile 不执行 npm install，只是把 `dist/` 拷贝进 Nginx，因此适合当前受限环境。

## 可调整配置

源码侧的配置入口在 [src/js/config.js](<D:/Projects/selfweb/src/js/config.js:1>)：

```js
export const siteConfig = {
  colors: {
    paperBg: "#efe1c2",
    charcoal: "#191714",
    neon: "#49f6d3",
    accent: "#b84d35"
  },
  particles: {
    intensity: 1,
    maxCount: 150
  },
  effects: {
    enableThree: true,
    forceCssFallback: false
  }
};
```

虽然保留了 `forceCssFallback` 开关，但当前实现已经完全不依赖 Three.js；数字层统一由 Canvas + CSS 完成。

## 降级策略

站点会在以下条件下自动关闭 Canvas 全息动画，并保留 CSS 网格与 CSS 粒子降级：

- 用户系统开启 `prefers-reduced-motion: reduce`
- 设备为移动端或粗指针设备
- 浏览器暴露的 `navigator.deviceMemory <= 4`
- `forceCssFallback` 设置为 `true`

切口 reveal 仍由 CSS `clip-path` 驱动，因此交互不会消失。

## 验收标准

- 不依赖 npm 安装即可预览 `dist/index.html`
- 主背景为羊皮纸色，正文为炭黑色
- 卡片具备纸质纹理背景与不规则撕裂边缘
- CSS 变量包含 `--paper-bg`、`--charcoal`、`--neon`、`--accent`
- Archive 网格至少 6 张卡片，每张包含草稿缩略图、短句 Hypothesis、时间戳
- Hover、点击、Enter、Space 都能触发切口
- 切口以 200-400ms 爆发式展开，并 reveal 底层数字内容
- 切口触发后粒子从切口位置溢出，并在 600-900ms 内消散
- 移动端或低性能环境关闭 Canvas 全息动画，使用 CSS 降级效果
- `prefers-reduced-motion` 下禁用高频动画
- 全站文案语义使用 `Hypothesis / System Log / Excavation`

## 本地验证

桌面验证：

1. 打开 `dist/index.html`
2. 悬停 Archive 卡片，确认纸面被切开并显示代码片段
3. 使用 Tab 聚焦卡片，按 Enter 或 Space，确认键盘也能打开切口
4. 确认切口位置附近有发光边缘和粒子溢出

移动端降级验证：

1. 在浏览器开发者工具中切换到移动设备视口
2. 刷新页面
3. 检查 `body` 是否带有 `low-performance` 类
4. 点击 Archive 卡片，确认仍能 reveal 底层数字内容
5. 确认全息层不再连续绘制，但页面仍保留 CSS 网格氛围
