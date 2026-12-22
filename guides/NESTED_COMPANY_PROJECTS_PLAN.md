# 将项目经验合并到工作经历的实施计划

采用方案 A。每家公司通过可选的 `projects` 字段直接管理项目。移除顶层 `projects` 和独立的"项目经验"章节。个人项目仍由 `individualProjects` 管理，开源贡献继续按仓库分组。

## 设计目标

读者可以在同一段工作经历中看到任职时间、岗位职责和项目成果。维护者只需编辑对应公司的配置，就能调整项目顺序或隐藏某个项目。

每个项目归属一家公司，按配置顺序展示。直接嵌套省去了 `companyId` 和关联查询。代价是译文多一层。移动项目时，需要同步移动对应译文。本次不保留旧配置的读取逻辑。

## 配置与译文

以下片段展示一家公司和一个项目。实际迁移时保留原有条目、字段和 ID。

### 中文原文

在 [resume.example.js](../src/conf/resume.example.js) 中，沿用模块的 `enabled` 和 `items` 结构。

```js
export default {
  companies: {
    enabled: true,
    items: [
      {
        id: "rabbit-tech",
        name: "上海兔飞猛进网络科技有限公司",
        startDate: "2022-06",
        endDate: null,
        position: "初级喂猫师",
        projects: {
          enabled: true,
          items: [
            {
              id: "spring-cat-care",
              name: "春节期间外高桥保税区上门喂猫",
              description: "春节期间为外出的主人照看猫咪。",
              highlights: [
                { id: "visit", text: "每次上门补充猫粮和饮用水，清理猫砂。" },
              ],
            },
          ],
        },
      },
    ],
  },
};
```

项目必填 `id` 和 `name`。同一家公司内的项目 ID 必须唯一。不同公司可以使用相同的项目 ID。项目下的 `tags`、`products`、`details` 和 `highlights` 仍用数组，每个数组内的条目按 ID 匹配。

保留可选的 `iconName`、`iconLink`、`description` 和 `descriptionHtml`。普通文本沿用 Vue 插值，只有可信的富文本字段可以渲染 HTML。日期沿用 `YYYY-MM`，`endDate: null` 表示至今。省略日期时不显示日期栏或分隔符。

### 英文译文

在 [en-US.example.js](../src/i18n/en-US.example.js) 中，依次按公司、项目和要点的 ID 查找译文。日期、链接、样式和开关只在原文中维护。

```js
export default {
  companies: {
    "rabbit-tech": {
      name: "Shanghai Rabbit Tech",
      position: "Junior Cat Sitter",
      projects: {
        "spring-cat-care": {
          name: "Lunar New Year Cat Visits in Waigaoqiao",
          description: "Cared for cats while their owners traveled over Lunar New Year.",
          highlights: {
            visit: { text: "Refilled food and water and cleaned litter boxes on each visit." },
          },
        },
      },
    },
  },
};
```

缺少译文时保留原文。显式填写空字符串时保留空值。只有已启用的项目及其可见内容参与可用语言判断。

## 页面与打印

章节依次为基本信息、工作经历、开源贡献、个人项目、技术分享、专业技能和其他。各章节沿用原有显隐规则。

每家公司保留一个时间轴节点。公司名称和任职时间居首，随后显示部门、职位、工作职责和产品徽章。项目排在产品徽章之后，沿用现有字体和配色。项目名称加粗，字号小于公司名称。标签紧随名称，可选日期靠右。正文依次展示简介、要点、明细和关联产品。

项目之间不增加横线，也不重复显示时间轴和章节标题。没有可见项目时，保留原有公司布局，不预留空白。

### 显隐规则

- 关闭 `companies.enabled` 时隐藏整段工作经历。关闭某家公司的 `enabled` 时隐藏该公司及其项目。
- 省略 `company.projects`、设置 `projects.enabled: false`、清空 `items` 或禁用全部项目时，只显示公司经历。
- 项目及子项默认启用。`enabled: false` 同时影响网页和打印。禁用项目时保留原文和译文。
- 公司设置 `hideInPrint: true` 时，打印隐藏整家公司及其项目。项目单独设置该字段时，只隐藏该项目。

### A4 分页

当前打印样式默认尽量让整条经历留在同一页。合并后，如果整家公司仍禁止分页，多项目经历容易在页尾留下大块空白。

- 没有可打印项目时，沿用公司的原有分页规则，包括所有项目都仅在打印时隐藏的情况。
- 有可打印项目时，允许在项目之间分页。公司标题、部门、职位和职责尽量同页。公司级 `allowPrintBreak` 只控制公司简介的拆分。
- 短项目默认尽量整块换页。长项目可设置 `allowPrintBreak: true`，优先在段落或列表项之间分页。项目标题尽量与正文开头同页。
- 保留现有孤行控制、`keep-together` 和打印时隐藏语言切换器的规则。浏览器无法保证每次都在句末分页，验收时需检查实际 PDF。

## 实施步骤

### 1. 迁移示例和译文

- [ ] 将 `spring-cat-care` 和 `holiday-dog-walking` 移到 `rabbit-tech` 下，将 `xinjiang` 移到 `meow-education` 下。英文译文同步移动，保留全部项目要点。
- [ ] 核对示例日期。`xinjiang` 的结束时间为 `2022-09`，晚于离职时间 `2022-06`。建议将示例项目结束时间调整为 `2022-06`。不自动修正用户填写的日期。
- [ ] 删除两份示例中的顶层 `projects`。仅修改公开示例，个人配置由使用者按相同结构迁移。

### 2. 解析配置并渲染页面

- [ ] 复用 [localize-resume.js](../src/i18n/localize-resume.js) 的递归翻译逻辑。先校验 ID 并翻译，再筛选可见条目。核对嵌套项目的错误信息能否定位到所属公司。
- [ ] 在 [resolve-resume.js](../src/utils/resolve-resume.js) 中移除顶层项目解析。为每家可见公司生成 `projects` 数组，复用现有条目过滤逻辑。缺省时返回空数组，保持输入对象不变。
- [ ] 在 [m-resume.vue](../src/components/m-resume.vue) 中移除独立项目章节。同步删除两个语言词典中的 `sections.projectExperience`。
- [ ] 在 [m-resume-experience.vue](../src/components/m-resume-experience.vue) 中按公司渲染项目，使用项目 ID 作为列表键。复用正文和徽章模板，保持开源贡献的仓库链接及列表行为。
- [ ] 在 [__m-resume.scss](../src/style/__m-resume.scss) 中限定项目标题和分页样式的作用范围。保留其他模块的样式。
- [ ] 更新 [README.md](../README.md) 和 [AGENTS.md](../AGENTS.md) 中的章节顺序、配置示例、翻译路径和打印说明。

### 3. 回归测试与验收

- [ ] 在 `test/unit/specs/localize-resume.spec.js` 中验证跨公司同名 ID、公司内重复 ID、项目重排、译文回退和禁用项目的语言判断。
- [ ] 在 `test/unit/specs/m-resume.spec.js` 中覆盖全部显隐组合、嵌套要点过滤和打印开关。验证公司没有项目时仍可渲染。
- [ ] 在 `test/e2e/specs/resume.spec.js` 中更新章节数量和顺序断言。切换中英文后，两家公司应分别显示 2 个和 1 个项目。确认每个项目只出现一次，开源贡献和个人项目保持独立。
- [ ] 用独立的长文本样例分别导出中英文 A4 PDF。检查页尾短项目、跨页长项目、项目标题和正文首行。验证隐藏项目后没有多余空白。
- [ ] 在仓库根目录依次运行以下命令。两种构建共用 `dist/`，每次构建后先验证对应产物。

```bash
export RESUME_PROFILE=example
npm run lint
npm run test
npm run build
npm run e2e:preview
npm run build:pages
npm run validate:pages
npm run e2e:pages
git diff --check
```

配置、译文、组件和测试应一起交付。若需回退，同步恢复这几部分，避免旧模板读取新配置后遗漏项目。
