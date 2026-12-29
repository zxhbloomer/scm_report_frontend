# scm_report_frontend

独立构建的 JimuReport / jmsheet 浏览器脚本工程。产物为 `jmsheet.js`、`jmsheet.css` 与 `icons/`，不覆盖后端仓库中的任何原件。当前代码是反编译、模块兼容修复并局部原生改写后的工程候选，不是原厂可维护源码。阶段 4 分批原生迁移仍在进行：普通原生应用 JS 累计 74 个，另有九个旧内建包装入口直接导出宿主标准函数；阶段 5 已在 `src/vendor/` 归位 278 个语义 ES 模块；第八十三批归位 zrender 动画状态、矩形文本、Element／Displayable、Path、Group、Circle，第八十四批归位扇形、环、弧、椭圆、仪表指针、贝塞尔曲线、多边形、折线、直线、矩形与 ECharts 平滑折线／多边形十一个模块，均保留旧薄桥；第八十五批归位 ECharts 布局、zrender Text／Image／IncrementalDisplayable、ECharts 轴命名、SVG 字符串路径与 CompoundPath 七个模块，均保留旧薄桥；第八十六批归位 zrender Storage、ECharts 树布局辅助、桑基／矩形树图／日历布局、tooltip DOM 渲染器、SVG displayables 与饼图布局八个模块，均保留旧薄桥；第八十七批归位 SVG defs、visualMap 布局、地图加载、关系图 view 矩形布局、树图 view、树图视觉、VML painter、DataZoom 轴代理八个模块，均保留旧薄桥；第八十八批归位 SVG 渐变、裁剪、滤镜定义与 XSS 兼容入口四个模块，均保留旧薄桥；第八十九批归位 SVG painter、ECharts 图形工具与 SVG 解析器三个模块，均保留旧薄桥。旧 `module-*` 中 278 个为引用 `../vendor/` 的兼容包装，其余 1,180 个未引用 vendor（其中 65 个图标定义为原生 ES 模块）；ECharts／zrender 主库及其余未迁模块仍不完整，不等于阶段 5 全量完成。阶段 6 截至第八十九批仍为 36 个原生 SFC；65 个自定义 SVG 图标定义均为标准 ES 模块并单列。整体仍是局部推进，阶段 4 余项、阶段 5 其余、阶段 6 其余、40 组 scoped CSS 与真实业务验收未完成；逐批证据以主记录为准。

## 环境与命令

- 已验证环境：Windows、Node.js v26.13.0、npm 11.20.0。脚本已设置 `NODE_OPTIONS=--openssl-legacy-provider`，适配 Vue CLI 4 的构建链。
- `npm install`：按 `package-lock.json` 安装依赖。
- `npm run build`：输出到本工程 `dist/`。当前配置不生成 source map，也不生成 HTML 入口文件。
- `npm run serve -- --host 127.0.0.1 --port 18098`：开发编译；`/jmsheet.js`、`/jmsheet.css` 可访问。开发代理把 `/jmreport` 转发至 `http://localhost:8098`，与后端当前默认 `dev` 配置一致。

## 在浏览器中使用

生产构建是需要后端或其他页面提供宿主容器的 JS/CSS，不是独立网站。保留 `dist/` 中资源相对位置，并在页面中先加载样式、后加载脚本：

```html
<link rel="stylesheet" href="dist/jmsheet.css">
<div id="jm-sheet-wrapper" style="width: 1200px; height: 620px"></div>
<script src="dist/jmsheet.js"></script>
<script>
const sheet = x.spreadsheet('#jm-sheet-wrapper', {});
</script>
```

入口已包含 Vue、iView 兼容依赖与 `zh-cn` 语言包初始化，不需再按旧 FTL 的顺序引入 Vue、iView、axios、zh-cn.js 或 jQuery。业务宿主若自行加载同一页面，仍需单独验证全局名称与加载顺序。

## 目录

- `src/main.js`：注册宿主 Vue、加载拆分核心、中文语言包与样式。
- `src/jmsheet/`：仍保留 1,459 个 JS 文件（入口及 1,458 个 `module-*` 文件，其中部分已改薄为兼容桥）；尚未完成旧模块消除。
- `src/component/`、`src/core/`、`src/config/`、`src/helpers/`：截至第十九批已分批新增 60 个原生 JS 模块（`core/` 44、`helpers/` 8、`component/` 1、`config/` 3、`render/` 4）；另在第十六至十八批试点 `Label.vue`、`ComponentPanel.vue`、`ColorAlpha.vue`、`IsMultiple.vue`、`InputText.vue`、`Precision.vue` 六个 SFC，合计 10 个生产文件（四新 SFC＋四桥＋纠正两个试点作用域字段）；前六批保留 Element、History、ExpressionMap、Clipboard、Filter、Sort、Alphabet、CellRange、Selector、Scroll、默认配置、AutoFilter、Col、Validator、Validation、Validations、helper、Row、endpoints、Merges、字体／公式目录及分组等。第七批新增 `border-fill`、`can-paste-range`、`paste-range`、`cut-range`、`cell-border`、`row-hit-test`、`column-hit-test` 并更新入口接线；第八批新增原生 `i18n`，保留内置词典、当前语言、window 注入回退与延迟翻译语义，`module-15.js` 改为对应兼容桥。Validator、Formula、`can-paste-range` 已直接引用原生翻译。第九批新增 `is-plain-object`、`row-cleaning`、`col-cleaning`、`submit-data`、`border` 并接线入口：保留保存前清理顺序、样式与保留标志、空列处理、与 oracle 的数组 helper 适配一致的 `Reflect.construct(Array, …)` 单元素稀疏行为及多模式边框语义，纠正了原生行清理遗漏“文本为 null／未提供但带样式”的最终样式校验；第九批后入口直接引用的原生模块为 25 个。第十批把入口的数组类对象复制、自身键收集／对象展开、校验结果构造和历史通知辅助归位：新增 `helpers/array-like-to-array.js`（保留 UTF-16 与稀疏复制边界）、`helpers/object-spread.js`（保留奇偶源的值／描述符差异和 symbol）、`helpers/validation-result.js`，在既有 `core/history.js` 导出原通知逻辑并保持默认历史栈不变。入口直接引用去重后为 28 个原生模块（31 处 require），但旧 `Bt`／`qt`／`ue` 只见声明未见进一步引用，`_t`／`ce` 只被旧迭代回退辅助调用，活跃的 `Ae` 有 6 处调用；其余仍经旧模块兼容桥或导出别名接入。第十一批新增原生 `core/precision.js`、`core/toast.js`、`core/format.js`（`a=formats`、`b=formatMap`、`c=formatValue`、`d=assetFormats`），分别桥接旧 `module-303.js`、`module-306.js`、`module-56.js`；保留积木的精确计算、`ty-msg` 提示 DOM／延时移除、13 个显示格式与 3 个资源格式目录（仅元数据）、延迟翻译及日期回退。原生格式仍引用旧 vendor `moment` 及其扩展，不能视为 vendor 已归位。第十二批新增原生 `core/app-utils.js`、`core/formula-renderer.js`、`config/print.js`，分别桥接旧 `module-12.js`、`module-249.js`、`module-182.js`；保留应用工具命名导出、只读模式的公式栈求值与排除判断、打印尺寸／DPI 及宽松 margin 语义。公式渲染器仍委托外部函数渲染器，实际工程只注册元数据处不补写函数引擎；app-utils 与打印配置也仍有旧运行库／DOM／全局依赖。 第十三批新增原生 `core/image-style.js`、`core/image-draw.js`、`core/image-background.js`、`core/html-render.js`、`core/formula-cache.js`，以 `module-81.js`、`module-159.js` 为兼容桥，保留图片内联样式、cover／contain 绘制、背景重复、HTML 延迟任务与公式缓存单例。函数级主要证据是旧 raw 对拍；这些文件不等于完整的图片画布、富文本引擎或已归位 vendor。 第十四批新增原生 `core/event.js` 与 `helpers/copy-array.js`、`compose.js`、`is-length.js`、`is-index.js`，将 `module-58.js`、`module-308.js`、`module-311.js`、`module-313.js`、`module-314.js` 改为兼容桥；保留共享事件表的可写引用、通配与发射中增删顺序、重复／假值解除监听及四个辅助函数的原边界，不把它称为新的业务事件协议或完整工具库。 第二十一至二十三批增补：阶段 6 共新增 11 个 SFC 并改 11 个旧桥，其中本批为 `DateFormat.vue`、`DateShowType.vue`、`DefaultVal.vue`、`DepartmentDefault.vue`、`HAlign.vue` 与对应 `module-{1436,1437,1438,1439,1440}.js`，保留配置字段、宽松比较、watch、编辑器调用、系统变量校验与提示；累计 21 个原生 SFC。
- 第十五批新增 `src/render/` 的四个原生模块：`device-pixel.js`（设备像素比及缩放取整）、`cell-box.js`（单元格绘制框几何）、`text-decoration.js`（装饰线位置）与 `rich-text.js`（斜线富文本分段绘制）。它们由旧 `module-59.js` 顶部引入，后者仅替换这些辅助定义；`CanvasRenderer` 主体 `U` 仍为 raw 实现，未迁完整画布渲染管线或 vendor。原生帮助函数没有单独浏览器导出，隔离回归覆盖已有初始化、富文本和图片渲染夹具，未验证全部偏移、文本度量和画布像素输出。
- `reference/x-spreadsheet/`：上游只读对照仓库（固定提交 `0c55f3ee1e708002eaef280432d6efeaeabdc886`），非构建入口、非积木原厂源码、不进入产物。
- `src/locale/zh-cn.js`：由后端 `static/jmreport/desreport_/corelib/locale/zh-cn.js` 拆包恢复的注册代码与词典。
- `src/styles/jmsheet.css`：后端同源样式副本；图标保留相对路径，资源位于 `public/icons/`，78 个文件随构建复制到 `dist/icons/`。
- `public/icons/`、`dist/`：开发用图标原件与已构建交付物。

## 验证范围

第二十三批验证状态（历史）：`npm run build` 退出 0，仍仅四条既有警告；最终 `dist/jmsheet.js` 2,804,052 字节、SHA-256 `9C7297762C0491DB1CDEC7A6ACD9536A058993020D396EC752548D4533F9DB2B`；`dist/jmsheet.css` 81,210 字节、哈希 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。`src` 递归 1,521 个 JS、21 个 `.vue`；原生 ES 模块仍为 60 个（`core/` 44、`helpers/` 8、`component/` 1、`config/` 3、`render/` 4），原生 SFC 21 个，入口直接引用去重 28 个；第二十批另将九个旧标准内建包装入口直接原生化。源级差分 13／13 场景通过，最终 dist 隔离 Chrome 既有夹具烟测与批前规范化结果一致；证据与边界见主记录 §28–§32，不证明所有原型、奇异接收者、旧浏览器回退或真实业务。

未完成：阶段 4 的其余内核／入口原生改写、阶段 5 业务与第三方库归位、阶段 6 其余 `.vue` 组件与 scoped 样式拆分（当前 `.vue` 文件数 29，仍非全部组件完成）。真实后端接口联调、登录态／权限、报表保存、导出、实际打印流程、完整公式函数引擎与图表等业务等价验收也未完成。详细证据、边界和文件清单见 `../docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md` §10–§34。

## 阶段 6 试点（第十六批局部）

- 新增原生 Vue 2 SFC `src/component/Label.vue`，`src/jmsheet/module-385.js` 改为桥接；输入事件显式恢复原 `trim` 语义，scope 仍沿用旧 CSS；本批仅 2 个生产文件，是单组件试点，非 5–10 文件批次，也不代表阶段 6 完成。
- `npm run build` 通过；产物 JS 2,808,133 字节（SHA-256 `4765771E72CBBF756A6C8BBE4652A559EE05060B7DFB184EB89B3B7590D6B56D`），CSS 哈希未变。隔离 Chrome 既有夹具加载成功，但未覆盖 Label 交互。
- Label 的随后只读评审及 `trim` 修正复核见主记录 §25；仍缺真实宿主挂载与完整逐项业务验证。


### 阶段 6 试点增补（第十七批局部）

- 新增 `src/component/ComponentPanel.vue`，`src/jmsheet/module-623.js` 改 `exports.a` 兼容桥；保留原分组、拖放事件顺序、旧依赖及 `data-v-4613efa3` 样式作用域。仍为 2 个生产文件，不构成 5–10 文件完整批次。
- 构建通过；最终 JS 2,808,135 字节，SHA-256 `FDFB71590272FB636C4A468C058EB4A88838B4BDDE2E378642E0C6250531208C`，CSS 哈希未变。既有 Chrome 夹具未覆盖组件交互。
- 独立只读评审限本批通过，无新确认 P0／P1／P2；未独立重建、未运行真实拖放或真实后端。


### 阶段 6 增补（第十八批：四个小组件 SFC 与作用域纠正）

- 新增原生 `src/component/ColorAlpha.vue`、`IsMultiple.vue`、`InputText.vue`、`Precision.vue`；旧 `src/jmsheet/module-1433.js`、`module-1442.js`、`module-1441.js`、`module-1451.js` 改为定义不可枚举 `__esModule` 并导出 SFC 默认值的兼容桥，维持动态组件注册表互操作。实际改 10 个生产文件（含纠正既有两个试点）。
- Vue 2 运行时及 vue-loader 只识别 `_scopeId`，不识别初稿／前两个试点写入的 `__scopeId`。已将六个 SFC 统一纠正为 `_scopeId`，最终产物可检出全部六个字段。Label、ComponentPanel 原有 scoped CSS 规则的作用域匹配条件恢复；四个新组件的 hash 在现存 CSS 中无规则，未伪造或新增样式。
- `npm run build` 最终退出 0（仍仅既有四条警告）；`dist/jmsheet.js` **2,808,743 字节**，SHA-256 `CA2BF82D727DA82E59169432B7326A640C75A35E5ADC4A63B28CAA8B80CABB4B`；CSS 81,210 字节，哈希 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源目录递归 1,520 JS、6 `.vue`，累计原生 JS 模块仍 59。
- 临时 Node 编译夹具以 raw 原 render 为 oracle，对四个新模板的 render 树、attrs 透传、固定／动态键 `v-model` 的 `$set` 回调比较，共 18 项通过；仅 mock，不是真实组件挂载。隔离 Chrome 旧初始化／富文本／图片夹具剔除随机 `rendered` 叶子后与批前相等，`errors`／`exceptions` 为空；未挂载新组件。完整 scoped CSS 视觉、拖放／校验／弹窗交互、真实后端业务仍未验证；主记录 §27。独立只读评审最终限本批通过，无已确认 P0／P1／P2，并纠正了此前对 `__scopeId` 无影响的判断边界；评审未独立重建、重跑或挂载组件。


### 阶段 4 增补（第十九批：七个内建入口拆除旧依赖链）

- 新增原生 [array-method.js](src/helpers/array-method.js)，仅保留接收者方法读取；将 `src/jmsheet/module-8.js`、`21`、`100`、`206` 改为导出原生 `parseInt`、`setTimeout`、`Number.isNaN`、`parseFloat`，将 `module-9.js`、`22`、`181` 改为经 native helper 读取 `map`／`indexOf`／`reduce`。旧模块仍为可直接调用的 CommonJS 形状，未改消费者。本批实际 8 个生产文件，未改依赖、配置、main／entry、CSS 或后端。
- 最终构建退出 0，仅既有四条警告；`dist/jmsheet.js` **2,804,834 字节**，SHA-256 `20D85409FEA304DB3E04016BED2255EB5ABDFE8BE09C78A4ECEC97B4DC1E2822`；CSS 81,210 字节、哈希未变。源 JS 1,521、`.vue` 6、`module-*` 1,458；原生 JS 累计 60。
- 临时 Node 对拍 320 项全过（报告 SHA-256 `D467BF9CDF64242B3EFC7E9EF8643FCF1A019FC803B55466D61F27A15D34ED67`）；它不证明原型被修改／species／跨 realm 等奇异情况。隔离 Chrome 既有夹具两侧剔除随机 `rendered` 后相等，错误／异常数组为空；不含新组件挂载或完整业务验收。完整证据及评审见主记录 §28。独立只读评审限本批通过、无 P0／P1；其 P2 验证范围（宿主／原型 monkeypatch、species、历史转换／继承陷阱 shim 额外分支、跨运行时及全部真实调用点不覆盖）已明列，不扩大为完整业务或全工程验收。

### 阶段 4 增补（第二十批：九个标准内建入口直接原生化）

- 修改 `src/jmsheet/module-{1319,697,720,726,749,824,835,850,942}.js`，直接导出宿主 `Object.freeze`、`Array.isArray`、`Object.keys`、`Object.getOwnPropertySymbols`、`Object.assign`、`Number.isInteger`、`Object.entries`、`Object.values`、`Date.now`。未新增原生 ES 模块，旧兼容依赖链仍有其他消费者，不能称 vendor 全部移除。
- 最终构建退出 0、既有四条警告；JS 2,802,198 B、SHA-256 `A3B624296CB809846EF4E10D26CAECAE1F679AAC3F8393EB79C720B9BF0BCB24`；CSS 哈希未变。Node 对拍 55/55 通过；隔离 Chrome 剔除非确定 `rendered` 后与批前相等，错误／未捕获异常为空。
- 直接绑定宿主内建使本批入口依赖运行环境自身支持这些标准函数，原有回退不再经这些入口生效；当前宿主 V8/Chrome 已验证，旧浏览器、移除全部 polyfill 的发布兼容未验证。完整数据与边界见主记录 §29。
- 独立 frontend-reviewer 只读评审限本批通过，无未关闭 P0/P1/P2；P2 两种 JSON 规范化摘要已说明并复算，未独立重建或运行测试。


### 阶段 6 增补（第二十一批：五个表单配置小组件 SFC）

- 新增原生 `src/component/IsRangTime.vue`、`MaxUploadNum.vue`、`Placeholder.vue`、`SwitchClose.vue`、`SwitchOpen.vue`；将 `src/jmsheet/module-{1443,1445,1450,1453,1454}.js` 改为兼容桥并默认导出组件。共 **10 个生产文件**，保留原模板的 attrs 透传、配置字段与失焦默认值语义及 `_scopeId`。未改依赖、锁、配置、main／entry、CSS 或后端，未提交或推送。
- `npm run build` 退出 0，仅既有四条警告；最终 JS **2,802,921 B**，SHA-256 `8D051C64DF26B0C125828214E8116F10834AC0AFDB1C31F5884B43CAAF548C1C`；CSS 81,210 B，SHA-256 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源目录递归 JS 1,521、.vue 11、module-* 1,458；累计原生 JS 模块仍 60。构建含五个组件名及 scope hash；这不证明完整业务。
- 临时 Node 差分以 Vue 2.6.14、jsdom 8.5、模板编译器挂载原桥／新 SFC，Input、InputNumber、i-switch、i-input 使用记录桩。**5/5 通过**：覆盖字段更新、attrs、事件、警告数组、DOM 及默认值（N／Y）。属源级编译挂载对拍，未挂载最终 dist 内组件，未接真实 iView／视觉样式。该夹具 warnings 为空只限所挂实例。
- 最终 dist 的既有隔离 Chrome 初始化夹具 errors／exceptions 为空，去除随机 rendered 字段后与批前相等；不含这五个组件的挂载。完整指纹、证据与边界见主记录 §30；独立 frontend-reviewer 只读评审限本批可接受，无 P0/P1/P2，未独立重建或重跑。

### 阶段 6 增补（第二十二批：区域类型、数值边界、操作属性与单位 SFC）

- 新增原生 `src/component/AreaType.vue`、`MaxValue.vue`、`MinValue.vue`、`OperationAttr.vue`、`Unit.vue`；将 `src/jmsheet/module-{1429,1446,1447,1448,1456}.js` 改为薄兼容桥并默认导出组件。共 **10 个生产文件**，保留原选项顺序、字段（含原拼写 `moenyUnit`）、文案、attrs 透传、动态 disabled 表达式与 `_scopeId`。未改依赖、锁、配置、main／entry、CSS 或后端，未提交或推送。
- `npm run build` 退出 0，仅既有四条警告；最终 JS **2,803,414 B**，SHA-256 `27919684BF9D3271D96BA366456C26F6A3F91E89DA0D262DF5F5C306BD54BF96`；CSS 81,210 B，SHA-256 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源目录递归 JS 1,521、.vue 16、module-* 1,458；累计原生 JS 模块 60、原生 SFC 16。既有 CSS 中 113eb1da／e9fc33aa／5b94d218 规则与新 SFC 的 scope 匹配；3c83a268／48833221 无既有规则，本批未增删 CSS。
- 临时 Node 源级挂载对拍使用 Vue 2.6.14、jsdom 8.5、模板编译器和记录桩（Select、Option、InputNumber、Checkbox、Input），**5/5 通过**：AreaType 三选项及选中值；MaxValue／MinValue 字段写入、限制开关驱动 disabled；OperationAttr 三个开关相互独立；Unit 前后缀选项、单位写入及静态 type="text" 对传入 attrs 的实际表现；两侧 attrs、DOM、状态、警告数组一致。属源级桩挂载，未挂载最终 dist 内新组件、未接真实 iView 或测焦点／键盘／像素样式；warnings 为空只限所挂实例。
- 最终 dist 的既有隔离 Chrome 初始化夹具 errors／exceptions 为空，去除随机 rendered 字段后与批前相等；不含这五个组件的挂载。完整指纹、动作证据与边界见主记录 §31。独立 frontend-reviewer 只读评审限本批通过，未发现 P0／P1／P2；确认五个桥可经既有注册链读取默认导出，未独立重建或重跑，未将桩挂载外推至真实宿主或完整业务。评审闭环见 §31.5。

## 第二十三批验证边界

- 源级对拍直接编译五个原生 SFC，与批前保留的旧模块在受控 jsdom、Vue 2.6.14、控件桩及测试运行时上对照，覆盖 DOM／作用域、模型更新、宽松比较、watch、nullish、trim、警告和编辑器调用；原生解析 `DefaultVal.vue`、`DepartmentDefault.vue` 从触发器上的 v-model 改为显式 `:value` 与 `@input` 以恢复原编译回调的字符串 trim，随后 13／13 场景通过。报告在临时目录 `%TEMP%/jimu-analysis/batch23/component-diff-report.json`，SHA-256 `5586EA68684BC69B6567AB169452861A5FB6D421790DA0A919932A7661F94E7D`。这是源级受控验证，不是最终 webpack 新组件挂载或真实 iView 事件测试。
- 最终 dist 在全新 profile 的 headless Chrome 中仅加载自身 CSS／JS，与批前 dist 采集的既有初始化／富文本／图片烟测在剔除随机 `rendered` 后规范 JSON 哈希均为 `947D71EC569A469B9C9AC87E58BB0CDE77788A9612C4D8EEA7970AF5052E2E22`，errors／exceptions 均为空；不等于新五个组件在真实页面中交互、完整渲染或后端业务验收。
- 测试夹具、临时对拍脚本与报告不作交付；本批未改后端、依赖锁、构建配置、入口、全局样式，未提交或推送。
- 独立只读评审 frontend-reviewer 通过，仅限第二十三批源码语义与现有验证证据：无已确认 P0／P1／P2。核实五组件与旧 raw 语义、显式回调修复、默认导出注册链及最终指纹／计数；未发现本批引入的接线性阻断。评审未修改文件、未独立重建或运行测试／浏览器；构建、源级 13／13、Chrome 既有夹具结果仍属实施侧实测，不证明新组件在最终宿主或真实业务中全部可用。

## 第二十四批验证边界（四个默认值选择组件）

- 新增原生 `src/component/ColorDefaultVal.vue`、`DateDefaultVal.vue`、`JAreaLinkageDefault.vue`、`TimeDefaultVal.vue`，把 `src/jmsheet/module-{1434,1435,1444,1455}.js` 改为薄兼容桥，实际 **8 个生产文件**。保留原选项、固定属性、动态表达式、事件、原拼写与四组 `_scopeId`；本批四模板与 raw 一致，均未透传 `$attrs`。既有 CSS 已含对应规则，本批未增删 CSS；未改依赖、锁、配置、main／entry 或后端，未提交／推送。
- `npm run build` 退出 0，仅既有四条警告；最终 `dist/jmsheet.js` **2,804,202 B**，SHA-256 `F7D18E24C827958853DEEACB5A1394DBF545E6448B53196F24D3D46D4A975EB5`；`dist/jmsheet.css` **81,210 B**，SHA-256 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。递归源 JS 1,521、`.vue` **25**、module-* 1,458；累计原生 JS 模块 60（另有前批九个内建入口直接导出）、原生 SFC **25**；dist 80 含 78 图标，入口 86,804 B／`16D21107…6EB113F` 未改。
- 临时 Node 源级对拍：Vue 2.6.14、jsdom 8.5、模板编译器和受控控件／编辑器桩，对批前 raw 与生产 SFC 比较 DOM、状态、事件、警告与调用次序；`%TEMP%/jimu-analysis/batch24/component-diff-report.json` 为 **19 场景／19 检查全部通过**，2,233 B，SHA-256 `E01BE5B668BD0CBDC72044730B600DF80FB0A242A3719BF66EF616A529F73BCC`。只证明受控源级语义，不证明最终 bundle 新组件挂载、真实 iView、全部异常输入或完整业务；临时夹具和报告不是交付。
- 最终与批前 dist 各在全新 profile 的 headless Chrome 中只加载自身 CSS／JS 和既有初始化／富文本／图片夹具，去除随机 `rendered` 后规范 JSON 同为 5,970 字符，SHA-256 `947D71EC569A469B9C9AC87E58BB0CDE77788A9612C4D8EEA7970AF5052E2E22`，errors／exceptions 为空；不含四新组件真实挂载，不证明像素、后端登录／权限／保存／导出或真实业务。
- 独立只读评审 frontend-reviewer 结论：限本批通过，无已确认 P0／P1／P2。评审曾误称四组件保留 `$attrs`，回查 raw／原生模板后撤回；两边均无透传且语义等价。评审未修改、未独立重建或跑测；其消息中的检查数与报告不一致处以实测 19 项为准。完整语义、指纹与评审见主记录 §33。阶段 4 余项、阶段 5、阶段 6 余量／完整 scoped CSS 与真实业务验收仍未完成。

## 第二十五批验证边界（角色／用户默认值、BindKey、ChooseComponent）

- 新增原生 src/component/RoleDefaultVal.vue、UserDefaultVal.vue、BindKey.vue、ChooseComponent.vue，把 src/jmsheet/module-{1452,1457,1431,1432}.js 改为薄兼容桥；实际 8 个生产文件。Role／User 保留 picker 与文本 Input 分支、显式 trim、布尔 clearable、无文本 v-model、角色 realname／roleName 区别、原选人事件、数组默认值与浅拷贝（缺 id 保留 undefined）；Role 文本可清除、User 不带该属性，两组件无 $attrs 透传。BindKey 保留 $attrs、字段 watch、输入 trim、原警告、重复检查、空值 500ms 恢复与 nextTick 行为；ChooseComponent 保留原 scope、真实注册表 d()、toggleComponent 事件、立即深 watch 与特定空值分支的 nextTick 恢复。未改后端、依赖／锁、配置、CSS、main／entry，未提交／推送。
- npm run build 退出 0，仅既有四条警告；最终 dist/jmsheet.js **2,803,813 B**，SHA-256 **75C00E40EDA2BBF4A23F1751B844B0546D94304818400C53E24E59373A68A88B**；dist/jmsheet.css **81,210 B**，SHA-256 **0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC** 未变。批前 JS 为 2,804,202 B／F7D18E24C827958853DEEACB5A1394DBF545E6448B53196F24D3D46D4A975EB5。源递归 JS 1,521、.vue **29**、module-* 1,458；累计原生 JS 60（core 44、helpers 8、component 1、config 3、render 4；另有前批九个内建入口直接导出）、原生 SFC **29**；dist 80 含 78 图标，entry 86,804 B／16D21107F965CE905EF3F36F28E473ACD422125B0ACBE051F79A522406EB113F 未改。
- 受控源级差分（Vue 2.6.14、编译器和 jsdom 8.5，记录用 iView／sheet／message 等桩）最终 26／26 项检查通过、0 失败；报告位于临时目录 %TEMP%/jimu-analysis/batch25/component-diff-report.json，7,019 B，SHA-256 0FFCA5AB8DCF0D1FA086B6AA84FBB37E594A0DFAA3BF5384CE16883D8CC125C4。比较模式、DOM、attrs、scope、输入与事件、警告、调用顺序、定时器、注册表和值；不是最终 bundle 中四组件挂载，不是真实 iView／网络／持久化或完整业务证明。
- 最终与批前 dist 分别仅在隔离 Chrome 初始化／富文本／图片既有夹具回归：两侧 errors／exceptions 为空，Vue 2.6.14、zh-cn、样式规则 770、canvas 1、工具栏 37；差异仅随机 rendered，剔除后规范 JSON 均 5,970 字符、SHA-256 947D71EC569A469B9C9AC87E58BB0CDE77788A9612C4D8EEA7970AF5052E2E22。该夹具不含本批组件交互，不证明画布像素、真实资源或后端业务。临时夹具、报告与备份不是交付。
- 独立只读评审 frontend-reviewer 结论：**限第二十五批源码语义和已有受控证据通过，无已确认 P0／P1／P2**。核实实际 Boolean clearable、默认值数组和 checkedData、错误与恢复行为、动态注册表链及指纹；未修改、未重建或独立跑测，报告是实施侧实测且没有逐场景完整观察日志。阶段 4 余项、阶段 5、阶段 6 其余组件／完整 scoped CSS 与真实业务验收仍未完成。详见主记录 §34。

## 第二十六批验证边界（字典选择弹窗、角色选择弹窗与面板空壳）

- 新增原生 src/component/CheckedDictModal.vue、JRoleModal.vue、DesignViewPanel.vue，将 src/jmsheet/module-{320,384,1428}.js 改为薄兼容桥，实际 **6 个生产文件**。保留弹窗原始 props、事件、查询与选择流程、`_scopeId` 和原导出形状；DesignViewPanel 仅对应原规范化结果被丢弃的空壳及 scope，不称为已投用面板。初版统一加 `__esModule`／`default` 曾使最终产物报未捕获的 undefined 错误，已恢复原模块导出形状并重建，SFC 源码未因修复改动。未改后端、依赖／锁、配置、CSS、main／entry，未提交／推送。
- 最终 `npm run build` 退出 0，仅既有四条警告；`dist/jmsheet.js` **2,802,199 B**，SHA-256 **83DDB7A7898EA9BF8472B15333A1A1AACF908F8F89E865E127DE440E432A0750**；`dist/jmsheet.css` **81,210 B**，SHA-256 **0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC** 未变。源递归 JS 1,521、.vue **32**、module-* 1,458；累计原生 JS 60、原生 SFC **32**；dist 80 含 78 图标，entry 86,804 B／16D21107F965CE905EF3F36F28E473ACD422125B0ACBE051F79A522406EB113F 未改。
- 受控 Node 源级差分采用 Vue 2.6.14、完整构建、编译器、jsdom 8.5 及记录用组件／请求／消息／定时器桩：临时 `%TEMP%/jimu-analysis/batch26/component-diff-report.json` 1,447 B，SHA-256 **AEA27F41B0DA157E81C588CEAA12BA97748EC1509C2CA036454BF9C8CC7F82D6**，**16 个场景全部通过**（字典弹窗 7、角色弹窗 9），warnings 与 compileErrors 均为空；覆盖初始／成功／失败、过滤分页、表单选择、多选与单选、搜索与防抖清定时器、空确认警告、确认／取消事件及创建字典设置等。比较 DOM、props、状态、事件、消息、请求与定时器等；不等于真实 iView、网络或最终 bundle 中新组件挂载。
- 面板空壳另测：临时 `batch26/panel-check-report.json` 236 B，SHA-256 698502001A586DAFBFDD30B5FCA8BD84120BE2F892FA31074DDF0628BE1FF929，确认名称 designViewPanel、scope data-v-2e0d8693、空 div、空 data，及原模块空导出；不计入上述 16 个场景。
- 修桥后最终 dist 以仅含真实 CSS／JS 原字节和自写同步烟测的隔离 Chrome 页面检查；报告 `%TEMP%/jimu-analysis/batch26/sync-native-v2.json` 204 B，SHA-256 **21DBF8956C7ED7E250EF00822E428FE63E2630BE02F8BD58B375FACD3A49B6FD**，与批前副本同哈希：Vue 2.6.14、zh-cn、770 样式规则、canvas 1、toolbar 37、默认 rows 100／cols 26，写入／重绘／回读两项值与 canvas 保留，errors／exceptions 为空。确认修桥后未再出现加载错误；不证明本批弹窗在最终产物中的真实交互、真实后端业务、像素或导出。异步图片／富文本旧夹具本次两侧均停在 pending，不计通过；未据此归因产品故障。临时脚本、夹具、报告与备份不是交付。
- 独立只读评审 frontend-reviewer 最终结论：**通过，仅限第二十六批源码／接线／现有证据范围；无已确认 P0／P1／P2**。评审未修改、未重建、未跑测试；其初报检查数已将面板列入 16 项，复核磁盘报告后撤回，明确 16 项为字典 7 加角色 9，面板壳另列。既有初始化烟测不证明最终包实际挂载新组件。主记录 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §35 已同步。阶段 4 余项、阶段 5、阶段 6 其余组件／完整 scoped CSS 与真实业务验收仍未完成。

## 第二十七批验证边界（数据源选项、数据绑定、校验设置）

- 新增原生 `src/component/Options.vue`、`BindDb.vue`、`Verify.vue`，将 `src/jmsheet/module-{1449,1430,1458}.js` 改为薄兼容桥，共 **6 个生产文件**。保留原组件名／props／default 导出、四类数据源及弹窗与表字典加载、绑定拖放与回滚及旧 cloneDeep、校验预置／动态正则／错误提示与浅克隆取消；保留四组原 scope（后三者与已有 CSS 关联），Options 仅补齐初稿漏掉的 scope、静态 v-for 索引，BindDb 修一次查找与内层 page 声明，其余模板及状态语义按 raw 保留。未改后端、依赖／锁、配置、CSS、main／entry，未提交／推送。
- 最终 `npm run build` 退出 0，仅既有四条警告；`dist/jmsheet.js` **2,797,175 B**，SHA-256 `EFA0AB24A44B64B7CD83E38596423C7BD1AB996FD833E2305B19B4242B9297A9`；`dist/jmsheet.css` 81,210 B，SHA-256 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源递归 JS 1,521、`.vue` **35**、module-* 1,458；累计原生 JS 60（另有前批九个内建入口直接导出）、原生 SFC **35**；dist 80 含 78 图标，entry 86,804 B／`16D21107F965CE905EF3F36F28E473ACD422125B0ACBE051F79A522406EB113F` 未改。
- 实施侧 Node 受控源级差分（Vue 2.6.14 完整构建、模板编译器、jsdom 8.5、组件／HTTP／消息／事件／fake timer 桩）**14 场景、107 checks 全部通过，0 失败**；报告 `%TEMP%/jimu-analysis/batch27/component-diff-report.json` 7,452 B，SHA-256 `2FB0C5A6D97501F36287743AA04D7A0F86F7CBB21A5115C7AEFF887F4E5E8E48`。Options 5／37、BindDb 5／33、Verify 4／37；汇总 12 条警告来自 raw 已存在的可写 prop 与空行 key，0 编译错误。固定 3／10／100／200ms 只属受控计时结果，不外推所有调度、输入域、真实 iView 或最终包挂载。
- 隔离 Chrome 既有基础烟测：最终与批前 dist JS／CSS 各生成 204 B、同 SHA-256 `21DBF8956C7ED7E250EF00822E428FE63E2630BE02F8BD58B375FACD3A49B6FD`；errors／exceptions 为空，Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100 行／26 列，初始化／写入／回读／重绘通过。不含新组件真实挂载，不验证真实后端、权限、保存／导出、画布像素或完整业务。临时夹具、报告、备份不是交付。
- 独立只读评审 frontend-reviewer 限本批源码与现有证据可接受，无已确认 P0／P1；P2 为措辞边界（107 项检查／14 场景／12 保留警告不得外推真实控件、最终挂载或全部输入，固定 100ms 结果不外推所有调度）。本段及主记录 §36 已按边界记录；评审回填复核确认场景／检查数与警告来源一致，**P2 关闭**（仅文档措辞，不外推全项目验收）；评审未改文件、未重建或运行测试／浏览器。阶段 4 余项、阶段 5、阶段 6 余量与真实业务仍未完成。主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §36。

## 第二十八批验证边界（用户选择弹窗、组件注册表与空组件占位）

- 新增 `src/component/JUserModal.vue`、`src/core/component-registry.js`、`src/component/StepSize.js`，改 `src/jmsheet/module-{321,1344,153}.js` 为薄兼容桥，共 **6 个生产文件**。保留 JUser 原始 props、`_scopeId` `data-v-60bfc7d6`、multiple／single 选择、宽松 id、预选重置、搜索定时清理、分页、成功／取消事件与确认克隆；修正初稿 Page 误嵌套，按原模板置于 data-area 闭合之后。registry 保留普通对象共享单例及命名 register／get；StepSize 只等价旧规范化空普通对象，未伪造可挂载 SFC。桥保留 raw321 的 `exports.a`、raw1344 的 `__esModule`／default 及 raw153 的命名导出。未改后端、依赖／锁、配置、CSS、main／entry，未提交／推送。
- 最终 `npm run build` 退出 0，仅既有四条警告；`dist/jmsheet.js` **2,796,058 B**，SHA-256 `D0E57BE663B822501E7E1DF91111A199110811CCB136AC6846382752F6287A70`；`dist/jmsheet.css` **81,210 B**，`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。递归源码 JS 1,523、`.vue` **36**、module-* 1,458；累计原生普通 JS 62（另有前批九个内建入口直接导出）、SFC **36**；dist 80 含 78 图标，entry 86,804 B／`16D21107F965CE905EF3F36F28E473ACD422125B0ACBE051F79A522406EB113F` 未改。
- 实施侧 Node 受控源级差分（Vue 2.6.14 完整构建、编译器、jsdom 8.5、记录用控件／HTTP／消息／定时器桩）报告 `%TEMP%/jimu-analysis/batch28/component-diff-report.json` 2,270 B，SHA-256 `9168A0A3C0AD0921730F3A6575C2A3DA80EA4058F0992682D46B54DA4F8B3576`：JUserModal **4 场景／33 快照／70 检查全过**，0 失败、0 Vue 警告、0 Vue 错误，覆盖空结果警告与 loading 恢复、multiple 预选／取消重选／搜索／分页／确认取消、single 选择／子事件／取消／确认、失败重试。另 registry／空 StepSize 8 项受控检查通过。不是真实 iView、真实网络或最终包中新组件挂载。
- 最终与批前 dist 的隔离 Chrome 同步基础烟测报告各 204 B、字节相同，SHA-256 `21DBF8956C7ED7E250EF00822E428FE63E2630BE02F8BD58B375FACD3A49B6FD`；errors／exceptions 空，Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100 行／26 列，初始化／写入／回读／重绘通过。不含新弹窗真实挂载，不验证真实后端、权限、保存／导出、画布像素或完整业务。临时脚本、报告、备份和夹具不是交付。
- 独立只读评审 frontend-reviewer 结论：**限本批静态源码与现有证据通过，无已确认 P0／P1／P2**。核对最终模板／状态调用、三桥导出和旧消费、scope 既有 15 处字面匹配、报告 4 场景／33 快照／70 检查／0 失败及各指纹；未改文件、未重建或独立运行测试／浏览器。同步烟测不证明最终包真实弹窗、真实 iView、完整业务或原厂源码；阶段 4 余项、阶段 5、阶段 6 其余与 40 组 scoped CSS 完整还原仍未完成。主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §37。

## 第二十九批：SVG 图标定义标准 ES 模块化

- 仅改 `src/jmsheet/module-1362.js` 至 `module-1369.js` 八个原图标定义：标准 ES `import SvgIcon from '../jmsheet/module-17.js'`、`import SvgSprite from '../jmsheet/module-18.js'`，以原对象字面量构造 `new SvgIcon(...)`，再 `SvgSprite.add(icon)` 并 `export default icon`。id／use／viewBox／content 的字节和对象引用注册顺序保持；未改 vendor17／18、其他源码、入口、CSS、配置、依赖／锁或后端，未提交／推送。首次提取多带左括号造成语法错误，修正生产源码后重跑成功。
- 最终 `npm run build` 退出 0，仅既有四条警告；`dist/jmsheet.js` **2,795,754 B**，SHA-256 `78A227808AE9B091A703B80CB3F801AB691DDD71579F33D7CA7F844C144FF4A9`；`dist/jmsheet.css` 81,210 B，SHA-256 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。src 递归 JS **1,523**（含 entry 与 module-* 1,458）、`.vue` **36**、CSS 1；dist 80 含 78 图标。前批原生普通 JS 62／九入口直接导出／原生 SFC 36 的口径不变，本批八模块分列为标准 ES 图标定义。后端 `git status --short` 为空。
- 隔离 Chrome 批前／最终各自 dist 与 CSS 的 file 夹具：`%TEMP%/jimu-analysis/batch29/baseline.json` 与 `native.json` 各 **76,088 B**、同 SHA-256 `1B9CFA2AE4A6D30D0CA356E75164B608DDF429E30A8ADE2EAAED878B936501E1`，Node 深比较相等，errors／exceptions 空；Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100×26，写入回读和重绘通过。两侧均捕获 **65 个 SVG symbol**，全部 id／outerHTML 相同，含本批八图标。仅初始化／基础写入回读／SVG 注册 DOM 对拍；临时夹具、报告与备份不是交付。
- 独立只读评审 frontend-reviewer：**限本批八个图标定义语义及现有证据通过，无已确认 P0／P1／P2**。逐项确认定义 id／use／viewBox 相同、content UTF-8 字节相同，vendor 导出／注册接线及 module1361 引用保持，核对指纹和两侧报告；评审未改文件、未重建、未独立运行测试或浏览器，也未独立验证首次失败过程。无待关闭项；不证明真实后端、业务组件挂载、画布像素、原厂源码或阶段 4／5／6 整体完成。主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §38。

## 第三十批验证边界（续迁八个 SVG 图标定义）

- 本批仅改 `src/jmsheet/module-1370.js` 至 `module-1377.js` 八个生产文件：JCheckbox、JDepartment、JMoney、JRadio、JRole、JSelect、JSelectTree、JSwitch。从原对象保留 id／use／viewBox／content，沿用标准 ES 导入 SvgIcon／SvgSprite、原对象构造、add 和默认导出同一实例；module1361 动态加载表及 vendor17／18、入口、其他源码、CSS、配置、依赖或后端均未改，未提交／推送。
- `npm run build` 最终退出 0，仅既有四条警告。dist/jmsheet.js **2,795,450 B**，SHA-256 `896D16D93BCDB9FDF3379B28B82F5110EE680DB0208DB3A41CFD72387B1575B8`；dist/jmsheet.css 81,210 B、`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源递归 JS 1,523／`.vue` 36／CSS 1，dist 80（icons 78）；前批原生普通 JS 62／九入口导出／SFC 36 口径不变，图标定义累计十六项单列，不计作核心类或 SFC。八源及产物指纹见主记录 §39。
- 隔离 Chrome file 夹具只加载各自 dist CSS／JS：批前与最终报告 `%TEMP%/jimu-analysis/batch30/baseline.json`、`native.json` 各 **76,091 B**，SHA-256 均 `56C5B2A5DE91FB55DF6B2BB3E8E4C0A31E4AFDC1153251EDA84BB7AB5032AD24`，Node 深比较相等；errors／exceptions 空，Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100×26，写入回读／重绘通过。两侧 65 个注册符号 id／outerHTML 全一致，含八个新图标。临时备份与报告不是交付；上述烟测不证明真实 iView、真实后端／登录／保存／导出、完整公式或画布像素。
- 独立只读评审 frontend-reviewer：**限本批八个 SVG 定义语义、接线和现有烟测与注册 DOM 对拍证据通过，无已确认 P0／P1／P2**。核对四属性及 content 字节、构造注册导出引用、注册表对应、vendor17／18 未改、源码计数与产物指纹、两份报告符号一致；评审未改文件、未重建、未跑测试或浏览器，构建结论取自实施记录。不据此宣称真实 iView／完整公式／画布像素／真实后端业务或阶段 4／5／6 完成。主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §39。

## 第三十一批验证边界（续迁十个 SVG 图标定义）

- 本批仅改 `src/jmsheet/module-1378.js` 至 `module-1387.js` 十个生产文件：JUploadFile、JUploadImage、JUser、TimePicker、input-text、input-textarea、continueFill、del、delDB、download。以标准 ES import／export 保留静态 id／use／viewBox／content 及同一图标的构造、注册、默认导出约定；module1361、vendor17／18、入口、其他源码、CSS、配置、依赖／锁及后端未改，未提交／推送。十源指纹见主记录 §40。
- `npm run build` 退出 0，仅既有四条警告。dist/jmsheet.js **2,795,070 B**，SHA-256 `3AFF722D0A0486DB02A6A2A6E066D63C0BFD77E3FAFAED6DFF19B1205FDEC7AC`；dist/jmsheet.css 81,210 B、`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源递归 JS 1,523／`.vue` 36／CSS 1，dist 80（icons 78）；原生普通 JS 62／九入口直接导出／SFC 36 口径不变，图标定义累计二十六项单列。
- 隔离 Chrome file 夹具仅加载批前／最终各自 dist CSS／JS，做初始化、默认数据、两项写入回读、重绘和 SVG 注册 DOM 对拍。临时 runner 首次沿用上一批期望致两侧 pass=false，修正同一临时夹具的两处字符串后重跑；生产源码未因此修改。最终 `%TEMP%/jimu-analysis/batch31/baseline.json`、`native.json` 各 **76,094 B**、同 SHA-256 `19B94DE3D25ECDE33F9C9A9C965D28F8C2E437F79E29E239192377CECC4BBBA9`，Node 深比较相等，pass=true、errors／exceptions 空；Vue 2.6.14、zh-cn、770 条规则、canvas 1、toolbar 37、默认 100×26；65 个符号 id／outerHTML 全一致含本批十项。仅初始化／写入回读重绘／注册 DOM 证据，不证明真实 iView、完整公式、画布像素或真实后端业务。
- 独立只读评审 frontend-reviewer：**限本批十个 SVG 定义及现有验证证据范围通过，无已确认 P0／P1／P2**。十组属性全值与 content 的 UTF-8 字节、构造／注册／默认导出顺序、注册表十个 case、vendor 未替换、源指纹及两份报告均相符；早期夹具字符串不匹配不作为当前缺陷，评审未独立重跑 Chrome 验证修正或其他测试、重建，构建结论取自实施记录。通过范围不外推真实组件挂载／完整公式／画布像素／后端业务或整个阶段完成；累计 26 个图标定义单列。主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §40。

## 第三十二批验证边界（续迁十个 SVG 图标定义）

- 本批仅改 `src/jmsheet/module-1388.js` 至 `module-1397.js` 十个生产文件：empty、first、last、next、org、paging、prev、print、remove、rightMenu-copy。以标准 ES import／export 保留静态 id／use／viewBox／content 和构造／注册／默认导出同一对象约定；module1361、vendor17／18、其他源码、入口、CSS、配置、依赖／锁及后端未改，未提交／推送。十源指纹见主记录 §41。
- `npm run build` 退出 0，仅既有四条警告。dist/jmsheet.js **2,794,690 B**，SHA-256 `A9ED11EF9EB189A604EF9E9308A7D3A97704BAE1EC02B7EEC02FB734B3327BBE`；dist/jmsheet.css 81,210 B、`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源递归 JS 1,523／`.vue` 36／CSS 1，dist 80（icons 78）；原生普通 JS 62／九入口直接导出／SFC 36 口径不变，标准 ES 图标定义累计三十六项单列。
- 隔离 Chrome file 夹具仅加载批前／最终各自 dist CSS／JS，验证初始化、默认数据、两项写入回读、重绘及 SVG 注册 DOM。`%TEMP%/jimu-analysis/batch32/baseline.json`、`native.json` 各 **76,094 B**、同 SHA-256 `7DA5B33AF2C9545651E09A6C13B90C7AEEFB6EA4D308C8EE20D34D2FEEA77778`，Node 深比较相等，pass=true、errors／exceptions 空；Vue 2.6.14、zh-cn、770 条规则、canvas 1、toolbar 37、默认 100×26；65 个符号 id／outerHTML 全一致含本批十项。仅初始化／写入回读重绘／注册 DOM 证据，不证明真实 iView、完整公式、画布像素或后端业务。
- 独立只读评审 frontend-reviewer：**限本批十个 SVG 定义及现有验证证据范围通过，无已确认 P0／P1／P2**；核对定义全值与字节、注册接线、vendor 未替换、产物和报告指纹、源计数及后端空。评审未重建／独立运行测试或浏览器，构建依据实施记录；通过范围不证明真实组件挂载、完整公式、画布像素、后端业务或整个阶段完成。评审首次误抄报告哈希尾部，经联合复算确认应为 `7DA5B33AF2C9545651E09A6C13B90C7AEEFB6EA4D308C8EE20D34D2FEEA77778` 并正式更正，不影响限批结论。累计 36 个图标定义单列；主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §41。

## 第三十三批验证边界（续迁十个 SVG 图标定义）

- 本批仅改 `src/jmsheet/module-1398.js` 至 `module-1407.js` 十个生产文件：rightMenu-custom-group／cut／delete-column／delete-row／dynamic-merge／export-config／fixed-head／fixed-tail／hide／insert-column。标准 ES import／export 保留静态四属性、UTF-8 content、构造与注册顺序、默认导出同一实例；module1361、vendor17／18、其他源码、入口、CSS、配置、依赖／锁及后端未改，未提交／推送。十个源指纹见主记录 §42.2。
- `npm run build` 退出 0，仅既有四条警告。最终 dist/jmsheet.js **2,794,310 B**、SHA-256 `0FD572C6A93E2824A5ECDCA669374BC21AED6950CF5E72A5CEF443028D00FDEB`；dist/jmsheet.css 81,210 B、`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。src 递归 JS 1,523／`.vue` 36／CSS 1，dist 80（icons 78）；原生普通 JS 62／九入口直接导出／SFC 36 口径不变，图标定义累计四十六项单列。
- 隔离 Chrome file 夹具仅加载批前／最终各自 dist 并做初始化、默认数据、基础写入回读重绘和全部 symbol 对拍：`%TEMP%/jimu-analysis/batch33/baseline.json`、`native.json` 各 **76,094 B**、同 SHA-256 `9ECF57A1C7E0039CE24EB080798A9AAF2121389F77BF70CC5F50E6A47036D792`，Node 深比较相等，pass=true、errors／exceptions 空；Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100×26；65 个符号 id／outerHTML 全一致含本批十项。仅基础夹具证据，不证明真实 iView、完整公式、画布像素或真实后端业务。
- 独立只读评审 frontend-reviewer：**限本批十个 SVG 定义及现有证据范围通过，无已确认 P0／P1／P2**。核对十组属性全值与字节、大小哈希、构造注册导出、注册表与 vendor 未替换、产物指纹、源计数、后端空及两份报告；未改文件、重建或独立跑测试浏览器，构建依据实施记录。评审最初误述图标目录为 78 个 PNG，经实施枚举与评审复核正式更正为 **74 PNG、3 SVG、1 GIF，共 78 文件**，属回复计数错误，不影响限批结论。证据限基础夹具，不外推真实 iView、完整公式、画布像素或后端业务；累计 46 个图标定义单列。主记录见 D:/2026_project/00_scm/report/docs/原型设计、需求设计、需求规格（详细设计）、实施计划/20_需求设计、详细设计、实施计划/001-报表前端还原与工程化/001-报表前端还原与工程化-需求与设计记录.md §42。

## 第三十四批验证边界（续迁十个 SVG 图标定义）

- 仅改 `src/jmsheet/module-1408.js` 至 `module-1417.js` 十个生产文件：rightMenu-insert-row／loop-block／other／paste-format／paste-value／paste／subTableOrCollection／zoned-edition、role、save。标准 ES import／export 保留静态四属性、UTF-8 content、构造与注册顺序、默认导出同一实例；vendor17／18、module1361、其他源码、入口、CSS、配置、依赖／锁与后端未改，未提交／推送。十源指纹见主记录 §43.2。
- `npm run build` 退出 0，仅既有四条警告。最终 dist/jmsheet.js **2,793,930 B**，SHA-256 `F16466783688FEAEF3940CE4E280893787EE20A2336D164DF4E1C9D81981C4F1`；dist/jmsheet.css 81,210 B、`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。src 递归 JS 1,523／`.vue` 36／module-* 1,458；dist 80 项（icons 78 文件＝74 PNG、3 SVG、1 GIF）。原生普通 JS 62／九入口直接导出／SFC 36 口径不变，标准 ES 图标定义累计五十六项单列。
- 隔离 Chrome file 夹具加载批前／最终各自 dist CSS／JS，完成初始化、默认数据、基础写入回读重绘与全部 65 个 symbol id／outerHTML 对拍：`%TEMP%/jimu-analysis/batch34/baseline.json`、`native.json` 各 **76,094 B**、同 SHA-256 `2602F383AA78046B20134EC1ED251DD87BA6C6D5D0FD03F49ABAD3C0D3F94CE1`，Node 深比较相等，pass=true、errors／exceptions 空；Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100×26；65 个符号 id／outerHTML 全一致含本批十项。只限基础夹具，不证明真实 iView、完整公式、画布像素或真实后端业务。
- 独立 `frontend-reviewer` 最终只读结论：**限本批通过，无已确认 P0／P1／P2**。核对十项定义／注册、指纹、产物与报告；未改文件、重建或独立跑测试／浏览器。累计标准 ES 图标 56 项单列，证据边界限于基础夹具；主记录 §43.5。

## 第三十五批验证边界（余下九个 SVG 图标定义收尾）

- 仅改 `src/jmsheet/module-1418.js` 至 `module-1426.js` 九个生产文件：skip／sort-down／sort-up／subTable_add／subTable_del／success／toogleDefaultValue／total／verify。保留静态四属性全值、UTF-8 content 字节、构造／注册顺序及默认导出同一实例；其他源码、vendor17／18、module1361、入口、配置、CSS、依赖锁与后端未改，未提交／推送。九源码指纹见主记录 §44.2。
- 原件 1362..1426 共 65 项，本批补齐余下九项并逐一确认全为标准 ES 构造。`npm run build` 退出 0，仅既有四条警告。最终 dist/jmsheet.js **2,793,588 B**，SHA-256 `E89A3FCB1B9B1D368AA1004A5A31860EEBE39523D7E732983F092E817851572B`；dist/jmsheet.css 81,210 B、`0620E540…491ABC` 未变。src 递归 JS 1,523（module-* 1,458）、`.vue` 36、独立 CSS 1；dist 80 项，icons 78 文件＝74 PNG＋3 SVG＋1 GIF。原生普通 JS 62／九入口直接导出／SFC 36 口径不变，标准 ES 图标定义 **65 项单列**，不与普通原生 JS／SFC 混算。
- 隔离 Chrome file 夹具对拍批前／最终 dist：`%TEMP%/jimu-analysis/batch35/baseline.json`、`native.json` 各 76,094 B，实测同 SHA-256 `57A42E2D6C62F2D6330A1A3968371A60D9714E4E0FF1A673D65ACFEF41E924F7`，Node 深比较相等；pass=true、errors／exceptions 空；Vue 2.6.14、zh-cn、770 规则、canvas 1、toolbar 37、默认 100×26。全部 65 个 symbol id／outerHTML 一致，含本批九项。仅基础夹具证据，不证明真实 iView、公式求值、画布像素或完整业务；阶段4余项／5／6其余未完成。
- 独立 `frontend-reviewer` 最终只读结论：**限本批通过，无已确认 P0／P1／P2**。确认 1362–1426 全部 65 项定义及注册表映射、源码与产物指纹、图标构成和报告一致；未改文件／重建／跑测。65 项仅指 SVG 定义单列，不外推其余阶段完成。主记录 §44.5。

## 第三十六批验证边界（组件元数据与默认配置原生 ES）

- 实际 7 个生产文件：新增 `src/config/component-metadata.js` 与 `src/config/component-metadata/` 下 input-components／date-file-components／organization-components／defaults／attribute-groups 五个模块，仅改 `src/jmsheet/module-97.js` 为薄桥。原 19 个组件定义、14 个属性组、每次新对象/数组的表单与收集工厂以及共享基础配置单例保持；八个图片引用继续只读旧资源模块。其余源码、后端、依赖锁、配置、CSS、main、entry 未改，未提交推送。
- 最终 `npm run build` 退出 0，仅既有四条警告。`dist/jmsheet.js` 2,793,703 B、SHA-256 `8241E5EB3E44B05CECF7FCC02AE8669D39460D874B40AB60A4E079C371B743AF`；`dist/jmsheet.css` 81,210 B、`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。src 递归 JS 1,529（module-* 1,458）、`.vue` 36、dist 80 项（icons 74 PNG＋3 SVG＋1 GIF）。此前普通原生 JS 62 个＋本批六个元数据模块＝68（仅重写的桥不另计）；SFC 36、65 图标定义单列不变。
- 源级 Node 差分报告 725 B、SHA-256 `4108A19F3022A2D79216251E748375237CF13367710A4B32D6D528F2EF30A304`，14/14 通过：键序与无 __esModule、基础共享单例、三工厂重复调用及可变性隔离、19 组件与 14 属性组。隔离 Chrome 仅加载各自 dist 的既有同步夹具报告各 76,088 B、同 SHA-256 `1B9CFA2AE4A6D30D0CA356E75164B608DDF429E30A8ADE2EAAED878B936501E1`，深相等，errors／exceptions 空，初始化/写入回读/重绘/65 symbol 一致。不代表真实 iView 新挂载、完整业务或接口验收；阶段4余项／5／6其余未完成。独立 `frontend-reviewer` 正式只读结论：限本批可接受，无已确认 P0／P1／P2；核对七模块接口、键序、默认值、工厂形状、单例接线及指纹报告。评审未改文件、未独立重建或运行测试浏览器；证据仅所列源级对拍与隔离初始化，不外推真实 iView、完整业务或穷举输入。详见主记录 §45.5。

## 第三十七批验证边界（上下文注册表原生 ES）

- 实际 5 个生产文件：新增 `src/config/context-module.js`、`component-context.js`、`svg-context.js`；仅改 `src/jmsheet/module-1332.js`、`module-1361.js` 为薄桥。网络注册表事实：组件上下文 33 项，SVG 上下文 65 项；工厂原生实现保留 `r` 名称／参数长度／id／keys／resolve、懒加载、缓存和 `MODULE_NOT_FOUND` Error 语义。旧桥保留 CommonJS `module.exports` 函数形状且不添加 `__esModule`。未改后端、依赖锁、配置、CSS、main、entry、vendor 或其他源码，未提交／推送。
- 最终 `npm run build` 退出 0，仅既有四条警告。`dist/jmsheet.js` 2,792,961 B，SHA-256 `92E223FEC0650984ED9E0D1B7172C8983E6997A9D71F02C3741A77F31589F6BA`；CSS 81,210 B，`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。源指纹见主记录 §46.2。src 递归 JS 1,532（module-* 1,458）、`.vue` 36；dist 80 项（icons 78＝74 PNG＋3 SVG＋1 GIF）。
- Node 实施侧 raw／原生差分报告 16 项通过（两上下文各 8 项），目标用记录加载次数的 stub 替代，只验证调度与映射，不执行真实目标。隔离 Chrome 批前／最终各只加载自身 dist，两侧报告 76,088 B 同 SHA-256 `1B9CFA2AE4A6D30D0CA356E75164B608DDF429E30A8ADE2EAAED878B936501E1`，深相等，基础初始化／写入回读重绘与 65 个 symbol DOM 一致，errors／exceptions 空。夹具边界不等于完整业务、真实后端或真实 iView 新挂载。
- 独立 `frontend-reviewer` 限本批只读通过，无已确认 P0／P1／P2；核对最终 context-module 708 B 指纹与 98 项映射／loader 接线、源及产物计数和现有证据，未独立重建／跑测。普通原生 JS 累计 71、SFC 36、标准 ES 图标定义 65 项单列口径不变；仅本批局部完成，阶段4余项／5／6其余未完成。

## 第三十八批验证边界（FillFormDesign 原生类）

- 实际仅 2 个生产文件：新增 `src/core/fill-form-design.js`（9,238 B，SHA-256 `487FE1D7605B9102384A344694703E6AABA51DE879A319AEA7281850F79391EE`），仅将 `src/jmsheet/module-614.js` 改为无 `__esModule` 的 `exports.a` 薄桥（166 B，`0A5B2D0D9F1354990272092575F40D025EA26CBF683C09A4A0C1D4CAFF42D0BB`）。原表单状态、事件总线、process shim 及三个 Vue 选项供应者继续由旧模块提供，Vue／xs／vm 等运行时全局与 DOM 挂载顺序保留；不称这些依赖或 vendor 已迁移。未改后端、依赖锁、配置、CSS、main、entry、vendor 或其他源码，未提交／推送。
- 最终 `npm run build` 退出 0，仅既有四条警告（module-302 动态 require 与三条体积建议）。`dist/jmsheet.js` 2,791,304 B，SHA-256 `0A49FB43B21B6CE8B4742611F1CF7C116B341E6A4447B66FBF484C99ADB9C91E`；CSS 81,210 B，SHA-256 `0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变。entry 未改，86,804 B，`16D21107F965CE905EF3F36F28E473ACD422125B0ACBE051F79A522406EB113F`。src 递归 JS 1,533（module-* 1,458）、`.vue` 36；dist 80 项（icons 78＝74 PNG＋3 SVG＋1 GIF）。普通原生 JS 累计 72（本批 +1，仅重写桥不另计），另有九个旧内建入口直接导出；SFC 36、标准 ES 图标定义 65 项单列。
- 实施侧受控源码级对拍在 `%TEMP%/jimu-analysis/batch38/semantic-diff-report.json`（1,549 B，SHA-256 `3AED98A9FEE03EF7847604D7FAC467B6C03F77526EE75140B69028A386B7890B`）：raw／native 16 场景全过、failed=0，覆盖构造挂载、事件、选中／默认值／删除、星号、配置回写、滚动与尺寸、setDataSet、reload。差分暴露并修正原生初稿四个误用 objectSpread 的 computed-key 赋值分支，改为 `{ [row]: {} }`／`{ [col]: {} }`。该测试是带受控依赖桩与 jsdom 的源码级对拍，不等同真实 Vue 选项组件／iView、全部输入域或后端业务。
- 隔离 Chrome 仅各自加载批前／最终 dist：两侧报告各 76,094 B，同 SHA-256 `6031864C147FD344A8269FDD4C01BE97B7C14A2A1F9B2FF63D8ED2997F1959B7`，深相等；基础初始化、写入回读重绘、65 个 symbol DOM 一致，errors／exceptions 空。此夹具未走 submitForm 路径，不证明新 FillFormDesign 在最终打包版的真实交互、画布像素或真实后端登录／权限／保存／导出。
- 独立 `frontend-reviewer` 限本批只读通过，无未关闭 P0／P1／P2；实际核对原生类、原件／桥／消费接线、补强报告、指纹与计数，未改文件、未独立重建／跑测。主记录见 §47。仅本批局部完成，阶段4余项、阶段5、阶段6其余与真实业务验收仍未完成。

## 第三十九批验证边界（CanvasRenderer 原生类与真实像素对拍）

- 本批仅改 2 个生产文件：新增 `src/render/canvas-renderer.js`（16,470 B，SHA-256 `443CB2F516FAF28EE42E1AD4847C3372415255D9347F207DEE506B4230A508D6`；543 行、标准 ES `export class CanvasRenderer`，构造器与 34 方法保留原 raw 二开行为），`src/jmsheet/module-59.js` 改为 CJS 薄桥（535 B，`7667C67D8AA7A49310AB91BE001F509CE8A12AB8A8DCA92FFA261C70E5B8614B`，仍导出 a/b/c/d/e/f，无 `__esModule`）。依赖只读引用既有原生 pixel／CellBox／文本 helper、配方与 vendor 桥；没有改后端、依赖锁、配置、CSS、main、entry、其他模块或 vendor，未提交／推送。
- 最终 `npm run build` 退出 0，仅既有四条警告。`dist/jmsheet.js` 2,790,013 B，SHA-256 `F33C3D55022271F523F7457285F12B56467DB2D90C693057716F0E973546F785`；CSS 81,210 B，`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变；entry 未改。src 递归 JS 1,534（module-* 1,458）、`.vue` 36；dist 80 项（icons 78＝74 PNG＋3 SVG＋1 GIF）。普通原生 JS 累计 73（本批 +1，仅重写桥不另计），另九个旧内建入口直接导出；SFC 36、标准 ES 图标定义 65 项单列。主记录 §48.2。
- 首次实际渲染发现初版保留了 webpack interop 的零参别名二次调用，出现三次 `TypeError: Cannot convert undefined or null to object`；修正 AST 归一 40 处调用并补回原 forEach 辅助 import 后重建重测。最终真实 Chrome 独立 dist 的富样式／边框／公式文本／合并冻结夹具批前、最终各 524 B，报告 SHA-256 均 `C0CE30EE0563424583304A299C3A9C34F9CC7395A074672B5ECE388742F3819B`，深相等；749×347，墨水 78,751，RGBA 指纹 `50EDB417`，errors／exceptions 空。
- 直接驱动真实 `xs.sheet.table.draw`／Canvas2D 的 45 探针（含等待真实 Image 的异步路径）两侧各 14,782 B，报告 SHA-256 均 `F027840A191A3DEFEA5E046659D983A805D94C187DC448DB0746F4BE548BE0AF`，逐字段深相等，ok=true、failed=[]、最终 errors／exceptions 为 0。37 项正墨；8 项有意无墨／量测／复位反例一致：strokeBorders-none、groupArrow-ignore、measure-only、resize-basic、print-degree-2、resize-while-print、resizePrint、drawMark-none。证据仅在 `%TEMP%/jimu-analysis/batch39`，为实施侧脚本与本机 Chrome 结果，不证明打印链路、跨浏览器字体、全部输入或真实业务。
- 独立 `frontend-reviewer` 正式只读结论：限本批可接受，未发现 P0／P1／P2；核对最终原生类／桥、旧消费接线、与 raw 的关键差异、dist／CSS／指纹和两个对拍报告，确认 direct 45 项无失败及两侧结果相同。未改文件、未独立重建／运行 Node／Chrome／联网；报告仅支持夹具探针与初始化画布非空，不外推真实字体排版、全部 Canvas 输出、真实 iView 或后端业务。主记录 §48.5。总目标仍 active，本批仅将 CanvasRenderer 纳入原生工程，阶段4余项、阶段5及阶段6其余 SFC／scoped CSS 与真实业务验收未完成。


## 第四十批验证边界（TableRenderer 原生类、两个 vendor 对象语义归位）

- 本批实际 6 个生产文件：新增 `src/render/table-renderer.js`（40,726 B，SHA-256 `49C4C35B84D8C1278A57CF9DB29A107C40568C5E6B8AAD99714E94BD51D98686`；标准 `export class TableRenderer`，构造器与 24 个实例方法，保留积木二开渲染辅助与逻辑）；`src/jmsheet/module-248.js` 为 111 B CJS 薄桥，仍只 `exports.a`，SHA-256 `86FBFD95620682B168A59EE998D7E9CED8CF0F1D812076CADB12C0C80FD6DF42`。原生类依赖以 33 个默认导入＋10 个命名空间导入接既有桥／vendor，归一 93 处 interop 双层调用（含 `new` 包装），保留真正零参调用与局部同名绑定。
- 阶段 5 小范围试点：`src/vendor/echarts-locale-zh-cn.js`（3,243 B，SHA-256 `C62DE264681C2985A915E322709E1B1F50A46A0811053E3E0A64EA526FA4D506`）为原 module-150 纯中文 locale 对象的默认导出；`src/jmsheet/module-150.js` 124 B 薄桥（`65DDEB93EB728ACF8FBEB98F79D41C6EB056DCB0D936CB98DE6569313F43310D`）保持旧消费者直接 require 得对象。`src/vendor/zrender-box-layout.js`（435 B，SHA-256 `6B7984DB582B9D3086FBCF5565A92B576F321824101C418E82FB908BD4209DD0`）为原 module-1034 getBoxLayoutParams 对象；`src/jmsheet/module-1034.js` 122 B 薄桥（`40C3461A391E50F439FEC7AA8396E304DB3AA3F35FEC141B501F1348506B4FF3`）。仅两个纯对象，ECharts／zrender 主库及全量 vendor 未迁，不能称阶段 5 完成。
- 最终 `npm run build` 退出 0，仅既有四条警告。`dist/jmsheet.js` 2,788,985 B，SHA-256 `9BA51195599EA768D58D2A3F5BA326CB809B450175FA0A781AD13FB5060B6D18`；CSS 81,210 B，`0620E540B6AEE5C9E4905F364826CEA2A648007168F2C9FD4AFF181B3C491ABC` 未变；entry 未改。src 递归 JS 1,537（module-* 1,458）、`.vue` 36；dist 80 项（icons 78＝74 PNG＋3 SVG＋1 GIF）。普通原生应用 JS 累计 74（本批 +1，仅改桥不另计），另九个旧内建入口直接导出；SFC 36、标准 ES 图标定义 65 项单列，本批两个 vendor 语义 ES 对象也单列。未改后端、依赖锁、配置、CSS、main、entry，未提交／推送。
- 实施侧真实 Chrome 隔离夹具（`%TEMP%/jimu-analysis/batch40`，批前第三十九批 dist 与最终工程 dist 分别加载）：富文本／字体／颜色／边框／背景／换行／合并冻结／行列尺寸／公式文本绘制，批前／最终各 524 B，报告 SHA-256 均 `c0ce30ee0563424583304a299c3a9c34f9cc7395a074672b5ece388742f3819b`，深相等；749×347，墨水 78,751、checksum 478,267,696、RGBA FNV `50edb417`，ok=true、errors／exceptions 空。实例 API 报告各 847 B，均 `ef4bc337e878144d352e131657d3b5d4fdf2b1e35ee80d7147a63be3446f2287`：原型 25 名（含 constructor）、ownKeys、层注册/查询/清除结果、addRowHeight(0,10) 发一次 refreshScrollEvent detail={} 两侧一致。vendor 对象对拍 4/4：locale 深相等、布局方法对三组接收者返回值与 get 读取顺序一致。仅列出的夹具与对象语义，不证明全量渲染、打印/PDF、ECharts 实际图表、跨浏览器或真实后端业务。主记录 §49。

- 独立 `frontend-reviewer` 正式只读评审结论（第四十批）：限本批可接受，未发现 P0／P1／P2；核对六份生产源码、raw／消费者形状、AST 别名归一与裸零参调用、既有构建／Chrome／vendor 对象证据及指纹。评审未改文件、未独立重建或跑测试；证据只限实施侧夹具，不外推全量渲染、vendor 全分支、重打包或真实业务。主记录 §49.5。总目标仍 active，本批只是局部进展，阶段 4 余项、阶段 5 全量、阶段 6 其余 SFC／40 组 scoped CSS 与真实业务验收未完成。

### 第四十一批：五个 ECharts vendor 模块语义 ES 化（阶段 5 局部）

- 实际仅 10 个生产文件：新增 `src/vendor/echarts-easing.js`（3,705 B，SHA-256 `056b3422223c68928e4756ec69a6053874f01024345db9550cfc8b116fd49c4b`）、`echarts-default-theme.js`（910 B，`2e16cdce02f05fc51e0f99a65b5d6193f6eaa7fb5b5c5b491b5782bc131f3dc3`）、`echarts-color-palette.js`（757 B，`22e6ccdb6a213e53618ed098a787050f756f808c77e77c1c035a85fc77216bfd`）、`echarts-dark-theme.js`（2,521 B，`f63674e9bea17ada8947fc0d82e4240f0767973379b25df9c4505ae0ae8bde98`）、`echarts-sampling.js`（1,288 B，`b35c6514a9dfe0fd594bb3ddc14611fd187bb05cc30119df8d03599c3779e620`）；`src/jmsheet/module-{1013,1035,1044,1045,1056}.js` 改薄桥，均 `module.exports = exported.default || exported`，不加 `__esModule`，旧消费者仍直接得到对象或函数。前五个原始模块均无 require、仅一个 `module.exports =`，只替换为 `export default `，保留原表达式与闭包；sampling 保留内置采样映射与自定义函数选择。
- `npm run build` 退出 0，仅既有四条警告。最终 `dist/jmsheet.js` 2,789,498 B，SHA-256 `6b5243a1cf971c2008659d482835ce2edf018e044339c06a1c4054fc514c3f0d`；CSS 81,210 B，`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变；entry 未改。src 递归 JS 1,542（module-* 1,458）、`.vue` 36、独立 CSS 1；dist 80（icons 78＝74 PNG＋3 SVG＋1 GIF）。普通原生应用 JS 仍 74（另九入口直接导出），SFC 36、图标定义 65 单列，vendor 语义 ES 模块累计 7（前批 2＋本批 5）单列；未改后端、依赖锁、配置、CSS、main、entry，未提交／推送。
- 实施侧 Node 对拍报告 `%TEMP%/jimu-analysis/batch41/semantic-diff-report.json` 3,891 B，SHA-256 `354b40322e7df392a5d9cdbfb8bfe91140565c12001737e5b0d623ffa1a99d50`：340 检查、失败 0。覆盖键顺序／own names、31 easing 各 10 输入含 NaN、主题／调色板深值，以及 sampling 三种 seriesType 形状和 average／min／max／sum／nearest／自定义函数／undefined／未知 lttb 的 reset 调用与输出。仅受控源码级夹具，不穷尽真实 ECharts 图表／动画。
- 隔离 Chrome 绘制回归（`%TEMP%/jimu-analysis/batch41`，两侧仅各自 CSS／JS＋既有 runner）：批前备份与最终 dist 分别产 `draw-baseline.json`／`draw-native.json`，各 524 B，均 SHA-256 `c0ce30ee0563424583304a299c3a9c34f9cc7395a074672b5ece388742f3819b`，深相等、ok=true、errors／exceptions 空；749×347、墨水 78,751、checksum 478,267,696、RGBA FNV `50edb417`，仅证明基础初始化与本批前后既有绘制夹具未退化，不证明实际 ECharts 端到端业务。主记录 §50。总目标保持 active，本批仅阶段 5 局部。
- 独立 `frontend-reviewer` 最终只读结论：限本批通过，无已确认 P0／P1／P2；核对五原生源码与桥、现盘指纹／计数及既有报告，未改文件、未重建或独立重跑。评审明确 340 项为实施侧受控源码级夹具、Chrome 为基础绘制回归，不外推真实 ECharts 全端到端、所有旧消费者、navigator 分支、打印导出或业务验收。详见主记录 §50.5。

## 第八十二批验证边界（格式化、路径、动画、文字渲染、饼图标签）

- 本批实际 12 个生产文件：新增 `src/vendor/` 下 `echarts-format.js`（5,324 B）、`zrender-path-transform.js`（2,665 B）、`zrender-path-contain-point.js`（10,852 B）、`zrender-animation.js`（3,396 B）、`zrender-text-render.js`（15,391 B）、`echarts-pie-label-layout.js`（8,893 B）；`src/jmsheet/module-{62,1024,1021,1016,285,1072}.js` 改为旧消费者仍可直接 `require` 的 CJS 薄桥，不要求旧调用方切 ESM。
- `npm run build` 退出码 0，仅既有四类警告；最终 `dist/jmsheet.js` 2,811,276 B／SHA-256 `82867197797d794f71bd860bdcc013ae8f855f5d7da50fc09baf898d157cc34f`；`dist/jmsheet.css` 仍 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc`。`src/` 共 1,802 文件（JS 1,765、Vue 36、CSS 1），vendor 230，旧模块 1,458 个中 230 个引用 vendor，余 1,228 个未引用 vendor；SFC 与 scoped CSS 未增。
- 外部 Node v26.13.0 受控差异对拍共 37,568 检查、0 失败：`verify-core.mjs` 37,318（格式化、路径变换、路径命中）；`verify-animation.mjs` 4（动画时间线与真实 Animator 接线）；`verify-text.mjs` 202（普通／富文本绘制调用顺序与最终上下文状态）；`verify-pie.mjs` 44（饼图标签布局、避让、旋转、截断与随机输入）。对拍用冻结旧原件与最终原生模块，不代表真实浏览器、字体、Canvas 像素或后端验收。
- 对拍中发现并修复：`getTextRect` 第 6–8 个实参实际为 rich／truncate／lineHeight，须按旧包装的转发顺序接线；Animation 构造器不新增旧对象没有的自有键；路径变换须逐命令同步读写游标。矩形 R 作为首命令在旧实现中即抛错，原生保持同一边界，已与正常路径分开断言。
- 独立只读复核最终结论：本批无已证实的 P0／P1，未改文件、未重跑全矩阵；圆弧连续子路径、`contain` 入参及 `beginPath()` 生命周期上的疑点经冻结原件单进程复测撤回，属于旧新共有行为或未证实能由真实消费者触发的边界风险。评审过程中一度误把非冻结对象当作旧原件，最终以冻结 `module-1021.raw.js`（SHA-256 `0a1ca33046be39e8d4c5c0bf0f22376e166f9583941fd882334335fdb7820905`）与最终原生对照更正。

## 第八十三批验证边界（动画状态、文本混入、Element／Displayable、Path、Group、Circle）

- 本批实际 14 个生产文件：新增 `src/vendor/` 下 `zrender-animation-state.js`、`zrender-rect-text-mixin.js`、`zrender-element.js`、`zrender-displayable.js`、`zrender-path.js`、`zrender-group.js`、`zrender-circle.js`；`src/jmsheet/module-{1011,483,477,233,72,172,491}.js` 改为默认导出保持原形状的 CJS 薄桥，旧消费者不改。完整指纹与限制见主记录 §93。
- 第83批最终 `npm run build` 退出 0，仅既有四类警告；当批 `dist/jmsheet.js` 2,811,617 B／SHA-256 `180e7b83c48f255c4d1bc7bee9d9f746b9906bd483fd9d378b9021aa0a9a1a6e`；CSS 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变。第84批构建后总览以本页开头和下一节为准。
- 外部 Node 受控差分最终 185 项＋1 项手工检查、0 失败：Path 61、Group 29、Displayable 13、Element 16、RectTextMixin 12、Circle 42、AnimationState 12，加抽象 id 手工断言。独立只读复核重跑通过、未证实 P0／P1／P2；其差分旧 raw 的 require 仍进入最终桥，不构成独立旧实现的全隔离对拍，也不证明浏览器、图表或业务验收。该批文档为事后补记，无新增生产改动。

## 第八十四批验证边界（十一项几何与折线／多边形形状）

- 本批实际 22 个生产文件：新增 `src/vendor/` 下 `zrender-shape-sector.js`、`zrender-shape-ring.js`、`zrender-shape-arc.js`、`zrender-shape-ellipse.js`、`zrender-shape-gauge-pointer.js`、`zrender-shape-bezier-curve.js`、`zrender-shape-polygon.js`、`zrender-shape-polyline.js`、`zrender-shape-line.js`、`zrender-shape-rect.js`、`echarts-polyline-polygon.js`；`src/jmsheet/module-{1025,1026,1030,1046,1133,1029,493,495,496,353,511}.js` 改为旧消费者可直接 require 的 CJS 薄桥，前十个默认导出，511 显式命名导出 Polyline／Polygon。旧消费者不改，完整指纹见主记录 §94。
- 最终 `npm run build` 退出 0，仅既有四类警告；`dist/jmsheet.js` **2,812,765 B**／SHA-256 `a9c56e8bd006350fe3e3c51cde1c5290d3450c27b033e64c868e7167bb2b1aee`；CSS 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变；dist 80 项。src 1,820 文件＝JS 1,783＋Vue 36＋CSS 1；vendor 248、旧桥 248、未引用 vendor 的旧模块 1,210；普通原生应用 JS 74、SFC 36、scoped CSS 未做均未变。
- Node v26.13.0 外部受控差分 **220 项＋13 项手工断言全过、0 失败**：sector 8、ring 6、arc 7、ellipse 7、gauge pointer 9、bezier 80、polygon 14、polyline 14、line 21、rect 16、Polyline 16、Polygon 22。保留旧 `module-1029` 的 pointAt／tangentAt 严格 null 与 buildPath 松散 null 分派差异；实测数值三次控制点 pointAt 得 (30,57.5)，buildPath 截取终点为 (42.5,32.5)，冻结旧件与原生相同，属旧有行为，不是本批新增回归。验证不证明浏览器像素、图表集成或后端业务验收，旧 raw 的依赖仍进入最终桥。
- 独立只读复核独立重跑通过，通读桥与导出、核对真实消费及代表性行为，最终无已证实 P0／P1／P2；曾把默认数值属性误作显式 undefined，经直接实测撤回该分派描述。复核不改文件、不提交推送。整包目标继续保持进行中，下一批按真实依赖推进；不以单批完成收束。



## 第八十五批验证边界（布局、文本、图像、增量显示与路径族）

- 本批实际 14 个生产文件：新增 `src/vendor/` 下 `echarts-layout.js`、`zrender-text.js`、`zrender-image.js`、`zrender-incremental-displayable.js`、`echarts-axis-naming.js`、`zrender-path-from-string.js`、`zrender-compound-path.js`；`src/jmsheet/module-{61,173,196,356,375,486,1031}.js` 改为 CJS 薄桥，61／375／486 显式重导出命名成员，其余默认导出兼容；旧消费者不改。完整指纹与限制见主记录 §95。
- 最终 `npm run build` 退出 0，仅既有四类警告；`dist/jmsheet.js` **2,814,301 B**／SHA-256 `5675bbc00ca00ef96c1dded513d8fa2f15fc5a71cabee9f7075b8b53c589db92`；CSS 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变；dist 80 项。src 1,827 文件＝JS 1,790＋Vue 36＋CSS 1；vendor 255、旧桥 255、未引用 vendor 的旧模块 1,203；普通原生应用 JS 74、SFC 36、全局 CSS 1、带 scoped 的 Vue 0，均未变。
- 最终受控差分 **1,786 项＋11 项手工断言通过，失败 0**：布局 1,222、Text 81、Image 80、IncrementalDisplayable 56、轴命名 26、SVG 字符串路径与合并 267、CompoundPath 54。另有 1 项旧新共同的 null paths 读取 length TypeError，仅记错误等价，不计通过。发现并修复原生 Text 对缺省／null 文本的测量语义；其余失败为探针假设。旧 raw 的依赖仍进入最终桥，Canvas／图片／增量项为受控桩，不证明浏览器像素、真实图片异步、运行时整链、图表或后端验收。
- 独立只读复核独立重跑退出 0，通读七新原生、七冻结原件、薄桥及真实消费，未证实 P0／P1／P2；未改文件、未提交推送。整包目标仍 active：阶段 5 其余 1,203 个旧模块、阶段 4 余项、阶段 6 的 SFC／40 组 scoped CSS 与真实宿主验收仍未完成，下一批按真实依赖继续。

## 第八十六批验证边界（zrender Storage、图表布局、SVG displayables、tooltip DOM）

- 本批实际 16 个生产文件：新增 `src/vendor/` 下 `zrender-storage.js`、`echarts-tree-layout-helper.js`、`echarts-sankey-layout.js`、`echarts-treemap-layout.js`、`echarts-calendar-layout.js`、`echarts-tooltip-dom-renderer.js`、`zrender-svg-displayables.js`、`echarts-pie-series-layout.js`；`src/jmsheet/module-{1010,523,1154,1114,1227,1246,381,1071}.js` 改为保持旧导出形状的 CJS 薄桥，旧消费者不改。完整指纹、导出契约与限制见主记录 §96。
- 第86批最终 `npm run build` 退出 0，仅既有四类警告；`dist/jmsheet.js` 2,815,448 B／SHA-256 `f8de028229695727ca8a8ddeb632d06643ea2bb6bb97b9dd4272973204f0d9b3`；CSS 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变。构建后 vendor 263、旧薄桥 263、未引用 vendor 的旧模块 1,195；普通原生应用 JS 74、SFC 36、全局 CSS 1、scoped 块 0 未变。
- 外部 Node 受控差分 232 项＋6 项手工检查通过，FAIL 0、ERROR_PARITY 0：SVG 显示对象 19、树布局 15、Storage 5、饼图布局 14、矩形树图布局 16、桑基布局 7、日历布局 140、tooltip DOM 16。日历字符串日期累加异常经冻结旧件确认并按旧行为保留；最终手工检查核对旧新一致、首周前空位及范围外转换。
- 独立只读复核 `batch86-reviewer` 重跑通过并通读八原生、八冻结件与薄桥，核对真实布局／Renderer／tooltip 消费，无已证实 P0／P1／P2。旧 raw 的依赖仍进入最终桥，Canvas／DOM 为受控桩，证据不覆盖真实浏览器像素、事件、运行时集成或后端验收。阶段 4 余项、阶段 5 其余、阶段 6 的 SFC／40 组 scoped CSS、真实宿主与整包验收仍未完成。

## 第八十七批验证边界（SVG defs、视觉映射、地图加载、图／树布局、VML、DataZoom）

- 本批新增 8 个原生 ES 模块：`zrender-svg-defs.js`、`echarts-visualmap-layout.js`、`echarts-geo-resource-loader.js`、`echarts-graph-view-rect-layout.js`、`echarts-tree-view-layout.js`、`echarts-treemap-visual.js`、`zrender-vml-painter.js`、`echarts-data-zoom-axis-proxy.js`；`module-{383,556,1089,1129,1105,1113,1293,1239}.js` 为兼容薄桥。完整指纹、导出、恢复事故与证据边界见主记录 §97。
- 最终 `npm run build` 退出 0，仅既有四类警告；`dist/jmsheet.js` 2,815,868 B／SHA-256 `3dffc9b2002a5b7cda828ac811ad5badf8d1da35106f2f2256c7ad9f147ee33b`；CSS 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变。vendor 271 文件、旧薄桥 271、未引用 vendor 的旧模块 1,187；普通原生应用 JS 74、SFC 36、全局 CSS 1、scoped 块 0 未变。
- 外部 Node 受控差分 **123 项＋3 项手工通过，FAIL 0、ERROR_PARITY 0**：视觉映射对齐 43、DataZoom 轴代理 44、地图加载 7、树图视觉 7、树图 view 布局 9、关系图矩形布局 6、恢复图布局 5、SVG defs 1、VML painter 1；手工为缺 defs、树图导出形状、恢复哈希确认。
- **命名覆盖事故与恢复**：首次把 1129 新实现写入既有 `echarts-graph-view-layout.js`，覆盖了 module-1127 的原生实现。最终按 batch80 冻结旧原件恢复语义 ESM 到原路径（6,197 B／SHA-256 `5841b72b57498b9315e9ed0ee81b2e95c7de6b0654c30dab7a3283b84d4cb12b`），1129 改用独立 `echarts-graph-view-rect-layout.js`，两旧桥均指向正确。事故前1127原生哈希 `27f4ba56…` 的原字节未找回，不宣称原哈希或逐字节恢复；恢复实现经冻结原件5项受控差分通过，固定点、边数据、非空力迭代回调未全支覆盖。
- 独立只读复核 `batch87-reviewer` 在最终恢复重建后重跑123差分＋3手工通过，未见本批新增可证实 P0／P1／P2；受控桩不等价于真实浏览器、IE VML渲染、SVG像素、业务联调或整包验收。阶段4余项、阶段5其余、阶段6的SFC／40组scoped CSS、真实宿主与整包验收仍未完成。

## 第八十八批验证边界（SVG 渐变／裁剪／滤镜定义、XSS 兼容入口）

- 本批新增原生 `zrender-svg-gradient-defs.js`、`zrender-svg-clip-path-defs.js`、`zrender-svg-filter-defs.js`、`xss-compat-entry.js`；`module-{1297,1298,1299,605}.js` 为兼容薄桥。职责、完整指纹和限制见主记录 §98。
- 最终构建exit0，仅既有四类警告；`dist/jmsheet.js` 2,816,211 B／SHA-256 `7ef70300379e38103222a08520d1d2de6f6249cefe3f77d5476e60d91da333cd`；CSS指纹未变。vendor 275文件、薄桥275、未引用vendor旧模块1,183；普通原生应用JS74、SFC36、全局CSS1、scoped块0未变。
- 外部Node受控差分退出0：1297渐变DOM、1298裁剪构造、605 XSS清洗及属性形状为正常对照通过；1299滤镜原始夹具两侧同抛 `TypeError: Cannot read properties of undefined (reading 'shadowBlur')`，只计错误行为一致，不计正常绘制通过。手工检查605默认可调用、自引用、清洗及window绑定。
- 独立只读复核重跑通过并核对最终dist哈希，另补受控裁剪空路径、无阴影清理及文本／形状阴影更新与旧件一致；无已证实P0／P1／P2。原始验证未覆盖全部更新、回收、嵌套裁剪分支；补充桩不等价于真实SVG像素、滤镜效果或Worker运行，也不代表整包验收完成。

## 第八十九批验证边界（SVG painter／图形工具／SVG 解析器）

- 新增原生 `zrender-svg-painter.js`、`echarts-graphic-util.js`、`zrender-svg-parser.js`，`module-{1295,32,500}.js` 为兼容薄桥；完整指纹与限制见主记录 §99。旧消费者不改，未提交、未推送、未改锁依赖或后端资源。
- 最终 `npm run build` 退出0，仅既有四类警告；`dist/jmsheet.js` 2,816,209 B／SHA-256 `f9e185cad3f4e4c2fb9209c34e62b03e7cea4932ddc3deb8e4d59744eb932b12`；CSS 81,210 B／`0620e540b6aee5c9e4905f364826cea2a648007168f2c9fd4aff181b3c491abc` 未变。vendor 278、旧薄桥278、未引用vendor旧模块1,180；普通原生应用JS74、SFC36、全局CSS1、scoped块0未变。
- 外部Node受控差分退出0：32图形工具34项、500解析器6项、1295画笔2项，共42项＋2项手工通过，FAIL 0、ERROR_PARITY 0。覆盖导出／构造、纯函数、SVG rect/circle解析及矩形／圆实际刷入受控SVG DOM；不证明全部分支或真实浏览器像素。
- 独立只读复核重跑通过并核对51命名导出、17构造器原型和真实旧桥形态，未见本批新增可证实P0／P1／P2。阶段4余项、阶段5其余、阶段6的SFC／40组scoped CSS、真实宿主联调与整包验收仍未完成。
