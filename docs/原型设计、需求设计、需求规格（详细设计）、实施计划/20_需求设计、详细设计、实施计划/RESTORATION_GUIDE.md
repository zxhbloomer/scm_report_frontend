# `scm_report_frontend` 代码还原与工程规划指南

> 本文档为独立新建的完整还原指南，基于对 `scm_report_frontend`（78 个文件）和 `yuweichuli/scm-report`（1,092 个文件）的实测扫描结果编写，直接指导后续的目录规划、`jmsheet` 还原、其他业务 JS 还原、CSS 还原、注释编写及压缩/混淆代码还原。

---

## 零、 当前工程现状诊断与风险清单

在开始还原 `jmsheet` 及配套资源前，先明确当前 `scm_report_frontend` 存在的核心问题：

1. **两套前端技术栈不能直接混编**：
   - 当前 `scm_report_frontend/` 是 **Vue 3 (`3.3.4`) + Vite (`8.4.6`) + Ant Design Vue (`4.2.6`) + ECharts (`5.6.0`)**，实际承载的是 **SCM-BI 拖拽大屏（`/drag/*`）**。
   - 待还原的 `jmsheet.js` 是 **JimuReport v1.7.4** 的表格设计器/填报内核，内嵌 **Vue 2 + View Design (iView) `4.7.0` + ECharts `4.9.0` + jsPDF `1.5.3` + html2canvas `1.4.1` + viewerjs `1.11.6`**，由 Webpack 4 打包为单文件，供 Java FreeMarker `.ftl` 宿主页直接 `<script>` 引入。
   - **结论**：必须通过独立子目录隔离构建（见第一节），禁止把 `jmsheet` 源码直接塞进当前 Vue 3 的 `src/` 中与 Vite 混编。
2. **源目录存在多份不一致的 `jmsheet` 构建产物（关键隐患）**：
   - `jmreport/desreport_/corelib/jmsheet.js`（4.86 MB / 131,133 行，已格式化）vs `static/jmreport/desreport_/corelib/jmsheet.js`（2.56 MB / 199 行，压缩版）。
   - `jmreport/desreport_/corelib/jmsheet.css`（79.8 KB / 19 行，含 **39** 组 `[data-v-*]`）vs `static/jmreport/desreport_/corelib/jmsheet.css`（99.0 KB / 4,813 行，含 **40** 组 `[data-v-*]`，且有 **13** 个 hash 在另一份中不存在）。
   - `jmreport/desreport_/corelib/jmsheet_formater.js`（4.23 MB / 148,110 行）是旧备份 `static/.../jmsheet.js.back20250214` 的格式化版（文件头均为 jsPDF 1.5.3），**不要误当成当前主包**。
   - **结论**：开工第一步必须确认 Spring Boot 运行时实际命中的 `jmsheet.js` + `jmsheet.css` 配对版本，严禁交叉混用两份目录的文件。
3. **当前 `scm_report_frontend` 自身待修复项**：
   - `package.json` 声明了 `smoke:*`、`test:*`、`unpack`、`scan:vendors` 等脚本，但当前缺少 `scripts/` 目录。
   - `src/composables/useWidgetData.js` 读取 `localStorage.getItem('DRAG_APP_ID')`，而 `src/enums/httpEnum.js` 与 `src/utils/http/client.js` 使用的是 `'Drag-App-Id'`。
   - `src/config/pageConfig.js` 的 `flattenComponents` 展开 `item.group && item.props.elements`，但 `src/engines/DragEngine.vue` 的 `findItem` / `removeFromTree` 遍历的是 `item.children`，分组内子组件在设计态无法正常选中/删除。
   - **签名密钥差异（注意区分两套接口）**：`scm_report_frontend/src/config/runtimeConfig.js` 的默认密钥为 `dd05f1c54d63749eda95f9fa6d49v442a`（拖拽大屏 `/drag/*`），而 `yuweichuli` 中的 `js/biz/SignMd5Util.js` 为 `aa05f1c54d63749eda95f9fa6d49v442a`（报表 `/jmreport/*`）。
4. **回填路径与历史参照目录**：
   - 后端实际路径在 `yuweichuli/scm-report/src/main/resources/`（包含 `jmreport/desreport_/` 与 `static/jmreport/desreport_/` 两处静态目录）。
   - `yuweichuli/scm-report/src/main/resources/static_ÓÐ×¢ÊÍ°æ±¾/`（GBK 乱码目录名，即“有注释版本”）保留了老版 `design.js`、`report_view.js`、`row.cycle.js`、`row.express.js`、`apis.js`、`request.js` 等带注释文件，是极其宝贵的业务语义参考。

---

## 一、 目录规划与文件保存位置

采用 **“保留现有 Vue 3 BI 主工程 + 独立 `jmsheet-app/` 子工程 + 独立 `legacy-scripts/` + 临时 `work/` 反编译区”** 的结构，所有产物边界清晰、互不污染：

```text
scm_report_frontend/
├── RESTORATION_GUIDE.md             # 本文档
├── package.json                     # [保留] 现有 Vue 3 + Vite 大屏主工程
├── vite.config.js                   # [保留] 大屏主工程构建配置
├── eslint.config.js                 # [保留] ESLint 配置
├── index.html                       # [保留] 大屏主工程入口
├── src/                             # [保留] 现有 Vue 3 BI 拖拽大屏源码（/drag/*）
│   ├── api/                         # dragPage / dragDataset / online / system / http / legacy
│   ├── components/                  # chart / common / container / designer / form / media / table
│   ├── composables/                 # usePageLoader / useWidgetData / useDesignerHistory
│   ├── config/                      # runtimeConfig / pageConfig / designerCatalog
│   ├── engines/                     # DragEngine.vue / ViewEngine.vue
│   ├── enums/                       # httpEnum.js
│   └── utils/                       # chartOptions / designerGeometry / typeGuards / http/*
│
├── jmsheet-app/                     # ★ [新建] 独立 Vue 2 + Webpack 4 报表表格工程（产单文件 jmsheet.js/css）
│   ├── package.json                 # 锁定 vue@2.6.14 / view-design@4.7.0 / echarts@4.9.0 / jspdf@1.5.3
│   ├── vue.config.js                # 禁用 splitChunks / filenameHashing: false / svg-sprite-loader
│   ├── babel.config.js
│   ├── public/
│   │   ├── icons/                   # 仅拷入 CSS 实际引用的 58 个图标（剩余 20 个未引用先归档排查）
│   │   ├── logo.png
│   │   └── jiade.jpg
│   └── src/
│       ├── main.js                  # 入口：挂载 SVG sprite + window.x.spreadsheet 等全部宿主契约
│       ├── api/
│       │   └── jmreport.js          # 从 jmsheet.js 提取的 14+ 个 /jmreport/* 接口封装
│       ├── core/                    # 对照 x-spreadsheet 还原：data_proxy / formula / history / format / cell_range 等
│       ├── canvas/                  # 对照 x-spreadsheet 还原：draw / draw_box 等 Canvas 绘制引擎
│       ├── component/               # 对照 x-spreadsheet 还原：toolbar / contextmenu / editor / sheet / table 等
│       ├── locale/                  # zh-cn.js / en.js / de.js / nl.js（含从 corelib/locale/ 对齐的词条）
│       ├── biz/                     # 积木二开纯新增模块（循环块、分版、动态合并、斜线、打印、导出、填报逻辑）
│       ├── components/              # Vue 2 业务弹窗与填报控件（*.vue，默认保留 render(h)）
│       ├── icons/                   # 65 个独立 SVG（去掉 -usage 副本，symbolId: sheet-svg-icon-[name]）
│       ├── vendor-shims/            # 13 个三方库代理转发文件（禁止直接删除原始模块 ID 引用）
│       ├── styles/
│       │   ├── base/                # jmsheet.css 非 scoped 全局样式拆解（见第四节）
│       │   ├── components/          # 39~40 组 [data-v-*] 还原到对应 *.vue <style scoped>
│       │   ├── report.css           # 来自 corelib/report.css（宿主页基础排版）
│       │   └── cust.css             # 来自 corelib/cust.css（定制覆写样式）
│       └── utils/                   # 公共工具函数（日期/颜色/DOM/XSS/拷贝/下载）
│
├── legacy-scripts/                  # ★ [新建] 宿主页 .ftl 外挂独立 JS 的可编辑源码区
│   ├── README.md                    # 文件与 .ftl 引用关系表
│   ├── core/
│   │   ├── api.js                   # ← js/core/api.js
│   │   └── request.js               # ← js/core/request.js
│   ├── biz/
│   │   ├── design.js                # ← js/biz/design.js（优先取 jmreport/ 下 5,528 行已格式化版）
│   │   ├── view.js                  # ← js/biz/view.js
│   │   ├── manager.js               # ← js/biz/manager.js
│   │   ├── row.cycle.js             # ← js/biz/row.cycle.js
│   │   ├── row.express.js           # ← js/biz/row.express.js
│   │   └── signMd5Util.js           # ← js/biz/SignMd5Util.js（保留 /jmreport/* 独立密钥）
│   ├── config/
│   │   ├── chartTypeList.js         # ← js/config/chart_type_list.js
│   │   └── mapTypeList.js           # ← js/config/map_type_list.js（数据体大，按需拆分 GeoJSON）
│   ├── jquery/
│   │   └── jquery.excel.js          # ← jquery/jquery.excel.js
│   └── util.js                      # ← js/util.js
│
├── docs/                            # ★ [新建] 还原过程审计与映射文档
│   ├── host-contract.md             # .ftl 宿主页全局变量、DOM 挂载点、localStorage 契约表
│   ├── module-manifest.json         # jmsheet 模块分类清单（VENDOR / POLYFILL / SPRITE / KERNEL / BIZ）
│   ├── svg-icons-manifest.md        # 65 个 sheet-svg-icon-* 与来源映射
│   ├── css-scope-manifest.md        # data-v-<hash> ↔ 组件文件名映射
│   └── restore-progress.md          # 逐文件还原进度、校验状态、回归结果
│
├── scripts/                         # ★ [新建] 自动化解包、解码、分类、校验脚本
│   ├── decode-escapes.mjs           # 解码 \xNN / \uNNNN 转义符
│   ├── classify-modules.mjs         # 自动识别三方库/内核/业务模块
│   ├── extract-svg-sprite.mjs       # 提取 65 个独立 SVG 到 jmsheet-app/src/icons/
│   ├── split-scoped-css.mjs         # 按 [data-v-*] 拆分 jmsheet.css
│   └── verify-bundle.mjs            # 校验单文件产物、图标路径完整性、window 导出契约
│
└── .decompile-work/                 # ★ [临时区，加入 .gitignore] 不提交到业务源码
    ├── raw/                         # 原始待还原文件只读快照（jmsheet.js/css + 校验 SHA256）
    ├── 01-unpacked/                 # Webpack 解包产物
    ├── 02-decoded/                  # 字符转义还原 + 常量折叠产物
    └── ref-x-spreadsheet/           # 开源底座对照（myliang/x-spreadsheet，仅比对不直替）
```

### 文件保存归属速查原则

| 源文件来源（`yuweichuli/scm-report/src/main/resources/`） | 保存位置 | 处理策略 |
| :--- | :--- | :--- |
| `jmreport/desreport_/corelib/jmsheet.js` + `jmsheet.css` | `.decompile-work/raw/` → `jmsheet-app/src/` | 完整拆包、剥离三方库、还原可读工程并单文件回填 |
| `static/jmreport/desreport_/corelib/jmsheet.js` + `jmsheet.css` | `.decompile-work/raw/`（先核对与上一行的构建一致性） | 确定运行时真正生效的一套后再正式开工 |
| `corelib/icons/*`（78 个文件，CSS 实际引用 58 个） | `jmsheet-app/public/icons/` | 保持原哈希文件名与 `url(icons/<hash>.png)` 引用 |
| `corelib/locale/{zh-cn,en,de,nl}.js` | `jmsheet-app/src/locale/` | 保留外部覆盖机制（`x.spreadsheet.locale(...)`） |
| `corelib/report.css`、`corelib/cust.css` | `jmsheet-app/src/styles/` | 原样纳入并补充分区注释 |
| `js/biz/*`、`js/core/*`、`js/config/*`、`js/util.js`、`jquery/jquery.excel.js` | `legacy-scripts/` | 独立还原，保留全局变量契约，不打进 `jmsheet.js` |
| `cdn/*`、`codemirror/*`、`jquery/jquery-3.4.1.min.js`、`js/dayjs.min.js` | **不还原** | 属标准三方库，后续如需升级统一走 npm 或固定 CDN |
| `corelib/jmsheet_formater.js`、`*.back20250214` | **仅作历史备份对比** | 不进入还原主线 |
| `static_ÓÐ×¢ÊÍ°æ±¾/` | **只读语义参考** | GBK 目录名仅用于人工/AI 查阅旧注释，严禁直接覆盖新版代码 |

---

## 二、 `jmsheet.js` 代码还原指导

### 2.1 阶段 0：确认唯一基准源（必做）

1. 在 `yuweichuli/scm-report` 启动或查看资源映射配置，确定实际被浏览器加载的是 `resources/jmreport/desreport_/corelib/` 还是 `resources/static/jmreport/desreport_/corelib/`。
2. 对两套 `jmsheet.js` 与 `jmsheet.css` 分别记录 SHA-256、`[data-v-*]` 集合、字节数，写入 `docs/restore-progress.md`。
3. **只以实际生效的那一对作为还原输入**；另一套仅在查缺补漏时对照。
4. 明确 `myliang/x-spreadsheet` 仅作目录结构与 AST diff 参考，**禁止直接替换**二开内核（禁止混淆无关仓库 `fefeding/jmsheet`）。

### 2.2 阶段 1：Webpack 4 拆包与预处理

实测 `jmsheet.js` 为标准 **Webpack 4 bootstrap**（`!function(t){ var e={}; function n(i){...} n.m=t; n.c=e; ... }`）：

1. 若选用 `jmreport/.../jmsheet.js`（131,133 行已格式化版），直接交给解包器即可；若选用 `static/.../jmsheet.js`（199 行压缩版），先做格式化再解包，避免行号难以定位。
2. 使用 `@wakaru/cli` 或 `webcrack` 拆包到 `.decompile-work/01-unpacked/`：
   ```bash
   npx @wakaru/cli .decompile-work/raw/jmsheet.js --unpack --level standard -o .decompile-work/01-unpacked/
   ```
3. 对拆出的模块先运行 `scripts/decode-escapes.mjs`，把 `\xNN` 和 `\uNNNN` 统一还原为可读字符（详见第六节）。
4. **门禁**：成功产出入口模块与独立模块文件，无语法解析中断。

### 2.3 阶段 2：模块自动分类与 13 个三方库剥离

运行 `scripts/classify-modules.mjs` 输出 `docs/module-manifest.json`，将模块划分为 5 类：

| 分类标记 | 识别特征 | 处理方式 |
| :--- | :--- | :--- |
| `VENDOR:*` | `vue`、`view-design`、`echarts`、`lodash`、`html2canvas`、`jspdf`、`file-saver`、`qrcode`、`jsbarcode`、`viewerjs`、`xss`、`dayjs`、`clipboard` | **禁止直接删文件**；保留模块入口改为一行代理 `module.exports = require('<pkg>')`，版本锁死（`echarts@4.9.0`、`jspdf@1.5.3`、`html2canvas@1.4.1`、`viewerjs@1.11.6`、`view-design@4.7.0`） |
| `POLYFILL:core-js` | `core-js`、`regeneratorRuntime` | 替换为 Babel/core-js 统一引入 |
| `SPRITE:svg` | `__SVG_SPRITE_NODE__`、`sheet-svg-icon-` | 实测共 130 个引用 = **65 个独立图标 + 65 个 `-usage` 副本**，仅提取 65 个基础 `<symbol>` 到 `jmsheet-app/src/icons/<name>.svg`，在 `main.js` 顶部全量 `require.context('./icons', false, /\.svg$/)` |
| `KERNEL:x-spreadsheet` | `jm-sheet`、`cell-selected`、`dataValidation`、`DataProxy` | 按 `core/`、`component/`、`canvas/`、`locale/` 映射回 `ref-x-spreadsheet/src/` 做 AST 级比对：无差异采用原版，有二开差异仅移植 diff 块 |
| `BIZ_OR_SHARED` | 含 `/jmreport/*` 请求、循环块、分版、动态合并、斜线表头、打印、填报逻辑 | 归入 `src/api/jmreport.js`、`src/biz/`、`src/components/`，逐模块语义重命名与补注释 |

### 2.4 阶段 3：Vue 2 组件与 `render(h)` 还原

实测 `jmsheet.js` 中的 Vue 组件包装器经过 Terser 压缩，没有 `normalizeComponent` 字面量，但保留了清晰特征：

1. 在拆包产物中搜索同时包含 `_scopeId = "data-v-"` 与 `staticRenderFns` 的辅助模块。
2. 以该辅助模块为锚点，提取全部调用它的组件模块（其参数签名中的 `scopeId` 对应 `jmsheet.css` 的 `[data-v-<hash>]`；无 `scopeId` 的组件复用全局或 View Design 样式）。
3. 封装为 `jmsheet-app/src/components/<SemanticName>.vue`：
   - **严禁**对 Vue 2 使用仅支持 Vue 3 的 `--vue-sfc` 自动转换工具；
   - **默认保留 `render(h)` 与 `staticRenderFns`**，只在确需大改某个弹窗 UI 时手工转 `<template>`，降低行为回归风险；
   - 在 `<script>` 顶部注释原始模块 ID、原始 `data-v-<hash>`、主要 props/events 和关联后端接口。

### 2.5 阶段 4：严格保留宿主页契约（红线）

实测 `templates/jmreport/desreport/{index,view,demo}.ftl` 与 `jmsheet.js` 的契约如下，重构时**严禁破坏**：

- **必须继续挂载的全局对象**（实测在 `jmsheet.js` 中存在赋值）：
  `window.x`（`x.spreadsheet` / `x.spreadsheet.locale` / `x.spreadsheet_xxtoken` / `x.spreadsheet.isLimitUse`）、`window.vm`、`window.viewApp`、`window.tableRef`、`window.treeRef`、`window.JsBarcode`、`window.Viewer`、`window.dayjs`、`window.filterXSS`、`window.filterCSS`、`window.xkeydownEsc`（并排查 `tmp` / `abc` / `_this` / `data` 是否被外部 `.ftl` 或 `js/biz/*.js` 引用，未引用者局部化）。
- **必须继续读取的宿主上下文**：
  - 全局实例 `xs`（`xs.data`、`xs.sheet`、`xs.tip`、`xs.data.settings.viewUrl`）；
  - `getRequestUrl()` 返回的 `token`、`tenantId`、`shareToken`；
  - `localStorage` 键：`JmReport-Access-Token`、`JmReport-Tenant-Id`、`JmReport-Share-Token`、`safariPrintTipFlag`；
  - DOM 挂载点：`#jm-sheet-wrapper`、`#fillFormView-app`、`#uiView-app`。
- **单文件输出强制约束**：
  `vue.config.js` 中必须设置 `filenameHashing: false`、`splitChunks: false`、删除默认 `app` 入口并重建 `jmsheet` 入口、禁用 `html`/`preload`/`prefetch` 插件、`css.loaderOptions.css.url: false`，确保只输出一个 `jmsheet.js` 和一个 `jmsheet.css`。

### 2.6 阶段 5：渐进式重构与回归门槛

- 每迁移 5~10 个模块必须执行一次 `npm run build` 并运行 `scripts/verify-bundle.mjs`。
- 验收必须同时覆盖 3 个宿主页：`index.ftl`（设计器）、`view.ftl`（预览/填报/打印）、`demo.ftl`（演示页）。
- 核心回归项：单元格编辑与公式计算、图表渲染、循环块与分版、动态合并与斜线、二维码/条形码与 PDF 打印、填报提交与校验、无 404 图标请求、无新增控制台报错。

---

## 三、 其他 JS 代码还原指导

除 `jmsheet.js` 外，`jmreport/desreport_/` 下还有 **12 个自定义业务/配置 JS 文件**。它们**不被 Webpack 打包进 `jmsheet.js`**，而是由 `.ftl` 直接按顺序 `<script>` 引入，因此应单独还原到 `legacy-scripts/`。

### 3.1 逐文件还原清单与优先级

| 优先级 | 源文件 | 体量 | 核心职责 | 还原要点 |
| :---: | :--- | :--- | :--- | :--- |
| P0 | `js/core/api.js` | 5.9 KB / 12 L | `/jmreport/*` 全量 URL 字典与 `getUrl` / `getHasTokenUrl` | 格式化后按业务模块分组加注释，**保持导出对象 `api` 的全部键名与 URL 拼装不变** |
| P0 | `js/core/request.js` | 4.6 KB / 11 L | Axios 封装、401/错误弹窗、Token 头注入 | 解码 `\uNNNN` 中文提示（如 `登录超时,或未登录系统`），对照 `static_ÓÐ×¢ÊÍ°æ±¾/.../request.js` 补齐拦截器注释 |
| P0 | `js/biz/SignMd5Util.js` | 2.2 KB / 6 L | `/jmreport/*` 请求签名 `X-Sign` | **注意密钥与 BI 大屏不同**（此处为 `aa05...`），不要与 `src/config/runtimeConfig.js`（`dd05...`）合并覆盖 |
| P0 | `js/biz/row.express.js` | 1.4 KB / 3 L | `RowExpress` 行扩展公式重写（SUM/AVG/MAX/MIN） | 解码 `\x3d` → `=` 等正则转义，对照“有注释版本”逐条标注正则分组含义 |
| P0 | `js/biz/row.cycle.js` | 4.0 KB / 8 L | `RowCycleTrans` 循环块/动态行展开引擎 | 重点理清 `begin`、`end`、`moveRow`、`cycleCells`、`cycleData` 数据流，补充边界条件注释 |
| P1 | `js/util.js` | 1.2 KB / 3 L | `util.setting2Option` 等配置转换工具 | 补充递归转换与下划线拆分示例注释 |
| P1 | `js/biz/manager.js` | 3.2 KB / 7 L | 报表列表页 `list.ftl` 管理逻辑 | 还原函数参数与接口回调注释 |
| P1 | `js/biz/view.js` | 73.8 KB / 166 L | 预览页/填报页 Vue 根实例 `rpViewInst` | 先格式化与转义解码；重点审查文件中 **5 处 `eval(`** 的动态表达式用途，注释输入来源与安全边界；保留全局 `xs` / `view` 契约 |
| P1 | `js/biz/design.js` | 235 KB / 5,528 L（`jmreport/` 版已格式化） | 设计器页 `index.ftl` Vue 根实例 `vm` | **直接基于 `jmreport/` 下已格式化的 5,528 行版本**（勿从 `static/` 277 行压缩版重新格式化）；按 `data` / `created` / `computed` / `methods` 分区补注释，对照“有注释版本”的 `design.js` 恢复语义；审查 **1 处 `eval(`** |
| P2 | `js/config/chart_type_list.js` | 5.2 KB / 10 L | 设计器图表类型与默认 option 配置表 | 格式化并标注每个图表类型 key 与 ECharts 4.9.0 兼容字段 |
| P2 | `js/config/map_type_list.js` | 561 KB / 1,107 L | 省市地图配置与 GeoJSON 索引 | 仅格式化元数据头部，大体积坐标数组保持紧凑或单独拆分为 JSON |
| P2 | `jquery/jquery.excel.js` | 3.5 KB / 7 L | jQuery Excel 导入/处理小插件 | 核查是否仍被 `.ftl` 引用，若仍在用则格式化加注释；无引用则在清单中标记待废弃 |

### 3.2 通用还原规则

1. **禁止擅自改写运行语义**：外挂脚本之间通过全局作用域共享 `baseFull`、`token`、`api`、`vm`、`xs`、`util`、`SignMd5Util`、`RowCycleTrans`、`RowExpress`，还原阶段**不要**强行改成 ES Module `import/export`，除非同步改造所有 `.ftl` 加载方式。
2. **先格式化再语义补注，最后再考虑拆分**：大文件如 `design.js`（5,528 行）和 `view.js`（166 行）可先用 Prettier 统一缩进、用注释分段标记功能域（数据源、图表设置、单元格操作、循环块、打印导出、权限分享），功能稳定后再决定是否拆模块。
3. **三方 JS 一律不还原**：`vue.min.js`、`iview.min.js`、`axios.min.js`、`qs.min.js`、`html2canvas.min.js`、`canvas2image.js`、`layui.js`、`cron.js`、`codemirror/*`、`jquery-3.4.1.min.js`、`md5.min.js`、`xss-0.3.3.min.js`、`dayjs.min.js` 均为三方库，直接保留原文件或由 npm 锁定版本。

---

## 四、 CSS 代码还原指导

### 4.1 现有 CSS 文件盘点

| 文件 | 实测情况 | 归属与策略 |
| :--- | :--- | :--- |
| `static/.../corelib/jmsheet.css` | 99.0 KB / 4,813 行（**已格式化**），**40** 组 `data-v-*`，58 个 `icons/*` 引用 | 确认与主 `jmsheet.js` 匹配后作为拆分输入；**优先使用格式化版节省排版成本** |
| `jmreport/.../corelib/jmsheet.css` | 79.8 KB / 19 行（压缩），**39** 组 `data-v-*` | 先与上一行做 `[data-v-*]` 全量 diff，确认那 13 个差异 hash 对应哪份 `jmsheet.js` |
| `static/.../corelib/report.css` | 655 B / 37 行（已格式化） | 直接迁入 `jmsheet-app/src/styles/report.css` 并补注释 |
| `corelib/cust.css` | 2.7 KB / 1 行（压缩） | Prettier 格式化后迁入 `jmsheet-app/src/styles/cust.css`，标注每条覆写针对哪个 UI 组件 |
| `cdn/iview/iview.css`、`cdn/layui/**/*.css`、`codemirror/**/*.css` | 标准三方样式 | **禁止手工重写/还原**，按依赖库版本直接引入 |

### 4.2 `jmsheet.css` 拆分与还原四步法

1. **先分离全局与 Scoped**：
   使用 `scripts/split-scoped-css.mjs` 基于正则 `\[data-v-([a-f0-9]{8})\]` 将规则分成两桶：
   - **Scoped 桶（39~40 组）**：按 `scopeId` 输出到 `jmsheet-app/src/styles/components/<scopeId>.css`，同步生成 `docs/css-scope-manifest.md`，后续与 Vue 2 组件逐一配对迁移进 `.vue` 的 `<style scoped>`，去掉选择器上硬编码的 `[data-v-xxxxxxxx]`（交给 `vue-loader` 重新生成）。
   - **全局桶**：按视觉职责拆到 `jmsheet-app/src/styles/base/` 下：
     - `reset-and-vars.css`（基础重置、字体、滚动条）
     - `sheet-grid.css`（`.jm-sheet-*`、工具栏、表头、选区、边框、冻结窗格）
     - `contextmenu-and-modal.css`（右键菜单、弹窗、下拉、调色板）
     - `print-and-animation.css`（`@media print`、`@keyframes`）
2. **资源路径与图标保护**：
   - CSS 内共有 **58** 个唯一 `icons/<hash>.<ext>` 引用，在 `corelib/icons/` 中 **0 缺失**（另 20 个未引用图标先放入归档清单确认是否由 JS 动态拼接使用）。
   - 保持 `url(icons/<hash>.<ext>)` 原样，在 `vue.config.js` 开启 `css.loaderOptions.css.url: false`，防止构建器改写路径导致 Spring Boot 非根 `context-path` 下 404。
   - **data URI 内联小图标**（如 `data:image/png;base64,...`）保持原样，不要盲目拆成外链。
3. **保护宿主页隔离选择器**：
   实测 `view.ftl` 中存在关键隔离规则：
   ```css
   #jm-sheet-wrapper *:not(#fillFormView-app, #fillFormView-app *, #uiView-app *)
   ```
   还原 CSS 时**严禁**提高全局重置选择器优先级（例如新增无作用域的 `* { margin: 0 }`、`button { ... }`），避免污染在线填报区 `#fillFormView-app` 或 iView 弹窗。
4. **视觉回归校验**：
   - 保持原选择器特异度（specificity）与声明顺序，不要在还原阶段顺手把 `!important` 全部删掉；
   - 每次合并拆分完一批 CSS，对比还原前后设计器工具栏图标、选中框虚线、右键菜单层级（`z-index`）、表格字体与打印分页样式。

---

## 五、 注释规范要求

**强制要求：所有新建、还原、重命名、拆分出的代码文件都必须包含清晰中文注释。** 注释重点解释 **“业务意图、契约约束、边界条件和原始出处”**，禁止写复述代码的废话（如 `// i 加 1`）。

### 5.1 文件头注释（必填）

- **JS / Vue 还原文件**：
  ```javascript
  /**
   * @file 循环块动态行展开引擎（RowCycleTrans）
   * @source yuweichuli/scm-report/src/main/resources/jmreport/desreport_/js/biz/row.cycle.js
   * @reference static_有注释版本/jmreport/desreport/js/biz/row.cycle.js
   * @globals 依赖全局 RowExpress；被 view.js 调用
   * @status 已解码格式化并补注（逻辑与原包保持等价）
   */
  ```
- **Vue 2 组件（`jmsheet-app/src/components/*.vue`）**额外注明：
  - 原始 Webpack 模块 ID（如 `@module 1234`）
  - 原始样式作用域（如 `@scopeId data-v-3f87c67a` 或 `none`）
  - 对外契约（`props` / `emits` / 依赖的 `window.xs` 或接口路径）
- **CSS 文件**：顶部注明对应源文件和适用页面（`index.ftl` / `view.ftl` / `demo.ftl`），关键区块用 `/* === 分区名 === */` 标示。

### 5.2 函数 / 类 / 方法 JSDoc 注释（必填）

核心函数、类方法、API 封装、工具函数均需注明：用途、关键参数类型与含义、返回值、副作用（如是否原地修改入参、是否操作 `localStorage` / `window` / DOM）。

```javascript
/**
 * 将报表设计器配置对象转换为 ECharts option 结构。
 * @param {Record<string, any>} setting 单元格/图表属性面板原始配置（含下划线扁平键）
 * @returns {Record<string, any>} 供 ECharts 4.9.0 使用的 option 对象（深层键已展开）
 * @note 数组字段做浅拷贝，防止多图表实例共享引用互相污染
 */
```

### 5.3 关键位置行内注释（必填）

以下 6 类位置**必须**写明原因：
1. **全局契约与兼容性代码**（如 `window.x.spreadsheet_xxtoken`、`domianURL` 等历史拼写不能改）；
2. **正则与魔法数字**（逐段解释捕获组、偏移量、像素补偿、分页高度等）；
3. **安全相关位置**（`eval()`、`innerHTML`、`filterXSS`、`signatureSecret`、动态 URL 拼接）；
4. **已知 Bug / 历史兼容分支**（例如为什么保留某个看似冗余的判断）；
5. **与 `x-spreadsheet` 开源原版的二开差异块**（统一使用 `// [JM-DIFF] <差异说明>` 标记，便于后续升级检索）；
6. **未确认语义的变量或字段**（统一使用 `// [TODO-VERIFY] <待确认事项>`，**禁止靠猜乱命名误导后续维护**）。

### 5.4 注释校验标准

- 提交前抽查：文件头、导出函数、正则、魔法常量、`[JM-DIFF]` 覆盖率 100%；
- 绝不允许出现未解释的 `eval`、`new Function` 或硬编码密钥。

---

## 六、 混淆与压缩代码还原指导

### 6.1 实测混淆程度评估（先定性再选工具）

经对 `jmsheet.js`、`js/biz/*.js`、`js/core/*.js` 全量特征扫描：

- **不存在重度商业混淆**：`_0x[a-f0-9]{4,}` 命名计数为 **0**，无 `sojson` / `javascript-obfuscator` 控制流平坦化、无反调试死循环陷阱、无加密字符串旋转数组。
- **实际属于“标准打包压缩 + 字符转义”**：
  1. **Webpack 4 模块封装 + Terser 压缩**：变量名缩短为单字母（`t/e/n/i/r`）、`!0`/`!1`/`void 0`、逗号表达式合并、三元表达式嵌套、无用分支折叠。
  2. **十六进制与 Unicode 字符串转义**：`jmsheet.js` 约 456 处、`design.js` 约 266 处、`view.js` 约 110 处（例如 `\x3d` → `=`、`\u767b\u5f55\u8d85\u65f6` → `"登录超时"`）。
  3. **少量动态代码执行**：`js/biz/design.js` 1 处 `eval(`、`js/biz/view.js` 5 处 `eval(`（用于解析后台/设计器下发的表达式或配置函数）。

### 6.2 六步标准化还原流水线

严格按“**确定性机械转换在前 → AST 语义重命名在后 → 人工/AI 审校兜底**”顺序执行，每一步保留输出目录便于 diff 回溯：

#### 第 1 步：格式化与字符转义解码（零风险）
- 用 Babel AST（或 `scripts/decode-escapes.mjs`）仅针对**字符串字面量与正则字面量中的安全转义**进行解码，还原 `\xNN` 与 `\uNNNN` 为真实字符（注意：保留 `\n`、`\r`、`\t`、`\\`、`\x00` 等控制字符以及会导致正则语义改变的转义，不要用粗暴的字符串全局替换）。
- 随后用 Prettier 统一格式化，便于阅读与 diff。

#### 第 2 步：AST 语法解压缩（确定性等价变换）
使用 `@wakaru/cli`（`--level standard`）或 Babel 插件自动完成以下**语义等价**变换：
- `!0` → `true`，`!1` → `false`，`void 0` → `undefined`；
- 拆分顶层逗号表达式序列为独立语句；
- 展开 `&&` / `||` 作为控制流语句的简写为 `if (...) { ... }`（仅限语句位置，不动表达式返回值）；
- 还原 `var` / 箭头函数 / 解构 / 模板字符串；
- 折叠纯常量表达式（如 `"a" + "b"` → `"ab"`）。

#### 第 3 步：Webpack 运行时与模块边界还原
- 识别并剥离 `__webpack_require__`、`n.d`、`n.r`、`n.t`、`n.n`、`n.o` 等 Webpack 4 辅助函数，还原为标准 `import` / `export`（仅限 `jmsheet-app/` 内模块；`legacy-scripts/` 保持全局脚本风格）。
- 将 `VENDOR:*` 入口替换为 `node_modules` 代理转发，**立刻消除 70%+ 无关噪声代码**，把人工精力集中到真正业务模块。

#### 第 4 步：三方对照与交叉引用恢复符号名
- 对表格内核模块：与 `.decompile-work/ref-x-spreadsheet/src/` 做 `difft`（Difftastic）AST 结构比对，直接恢复原版类名、方法名与参数名；仅对 `[JM-DIFF]` 差异部分做人工标注。
- 对外挂业务 JS 与 `jmsheet` 新增业务：优先对照 `static_ÓÐ×¢ÊÍ°æ±¾/` 中的同名文件（`design.js`、`report_view.js`、`row.cycle.js`、`row.express.js`、`apis.js`、`request.js`）以及后端 Java Controller/VO 字段名（`yuweichuli/scm-report/src/main/java/org/jeecg/modules/jmreport/desreport/`）恢复精确业务命名。
- 命名难以完全确定的剩余压缩变量，再使用 AST 重命名工具（如 `flowname` 或人工逐函数重命名）处理；**重命名必须基于作用域绑定（binding），严禁文本查找替换**。

#### 第 5 步：动态 `eval` 与危险模式专项梳理
- 对 `design.js`（1 处）和 `view.js`（5 处）逐个定位上下文，记录：
  - 输入字符串来源（接口返回 / 单元格表达式 / 增强 JS 配置）；
  - 作用范围（是否访问 `this` / `xs` / `vm` / 局部变量）；
  - 是否可安全替换为 `JSON.parse` 或显式白名单函数；**若涉及业务增强脚本且无法确认全量场景，保持原逻辑并加 `[SECURITY-NOTE]` 注释，禁止盲删**。

#### 第 6 步：等价性验证（防“越还原越错”）
- **语法门禁**：ESLint / Babel parser 零语法错误。
- **构建门禁**：`jmsheet-app` 执行 `npm run build` 零报错，确认仅产出一个 `jmsheet.js` + 一个 `jmsheet.css`。
- **契约门禁**：运行 `scripts/verify-bundle.mjs` 断言 `window.x.spreadsheet`、`window.vm`、`window.viewApp`、`window.JsBarcode`、`window.Viewer` 等全部挂载且 58 个图标路径全部存在。
- **运行时冒烟**：分别在 `index.ftl`、`view.ftl`、`demo.ftl` 验证页面加载、公式求值、循环块展开、图表渲染、打印导出与填报提交。

### 6.3 混淆/压缩还原红线

1. **禁止跳过备份**：原始文件只读存放于 `.decompile-work/raw/`，所有改造只在复制出的目标目录进行。
2. **禁止一次性大批量重写未验证**：遵循“每还原 5~10 个模块 → 构建 → 冒烟校验 → 提交记录”的小步节奏。
3. **禁止猜测性命名伪装成确定事实**：没有证据支持的变量一律保留清晰占位名并标注 `// [TODO-VERIFY]`，避免污染后续排查。
4. **禁止把反编译代码里的死代码/奇怪分支盲目删除**：先查清是否是旧浏览器兼容、Safari 打印提示或权限校验兜底，确认不可达且无副作用后再清理。

---

## 七、 推荐执行顺序（Checklist）

1. **[ ]** 修复 `scm_report_frontend` 既有小问题（统一 `Drag-App-Id`、补齐 `FindItem/RemoveFromTree` 对 `props.elements` 的支持、清理或补全缺失的 `scripts/` 引用）。
2. **[ ]** 核实后端运行时命中的唯一一套 `jmsheet.js` + `jmsheet.css`（解决 39 vs 40 组 `data-v-*` 差异），生成 `docs/host-contract.md` 与 SHA-256 基线。
3. **[ ]** 搭建 `scripts/` 自动化工具（解码、分类、SVG 提取、CSS 拆分、产物校验），完成 `jmsheet.js` 拆包并导出 `docs/module-manifest.json`。
4. **[ ]** 初始化 `jmsheet-app/`（Vue 2 + Webpack 4 + 锁定三方库版本 + 65 个 SVG + 58 个图标），跑通**首次单文件 `npm run build`**。
5. **[ ]** 并行推进 `legacy-scripts/` 中 12 个外挂 JS 的格式化、转义解码与补注（优先 P0：`api.js`、`request.js`、`SignMd5Util.js`、`row.express.js`、`row.cycle.js`）。
6. **[ ]** 拆分并还原 `jmsheet.css`（全局桶 + 39~40 组 scoped 样式）及 `report.css`、`cust.css`。
7. **[ ]** 对照 `x-spreadsheet`、`static_ÓÐ×¢ÊÍ°æ±¾/` 和 Java 后端源码，分批完成 `jmsheet-app` 内核与业务模块语义重命名、Vue 2 组件封装与全量中文注释。
8. **[ ]** 回填测试 `index.ftl` / `view.ftl` / `demo.ftl`，完成全链路回归并更新 `docs/restore-progress.md`。
