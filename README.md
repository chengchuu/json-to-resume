# json-to-resume

这是一个便捷的 JSON 转简历工具。

[预览](#预览) | [下载](#下载) | [使用指南](#使用指南) | [本地启动](#本地启动)

## 预览

![Resume Demo](./images/json-to-resume-print-v1-w800.jpg)

演示地址：<https://chengchuu.github.io/json-to-resume/>

## 下载

```bash
git clone --filter=blob:none https://github.com/chengchuu/json-to-resume.git
```

## 使用指南

### 选择简历

直接启动项目会显示示例简历。要创建自己的简历，先把 `src/conf/resume.example.js` 复制为 `src/conf/resume.cat.js`，再在项目根目录的 `.env.local` 中写入以下内容。

```dotenv
RESUME_PROFILE=cat
```

`cat` 只是示例，你可以换成自己的名字或其他代称。后缀只能包含英文字母、数字、下划线和连字符。请确保简历和译文的文件后缀与 `RESUME_PROFILE` 的值一致。

| RESUME_PROFILE | 简历原文 | 英文译文（可选） |
| --- | --- | --- |
| `example`（默认） | `src/conf/resume.example.js` | `src/i18n/en-US.example.js` |
| `cat` | `src/conf/resume.cat.js` | `src/i18n/en-US.cat.js` |

在 macOS 或 Linux 上，运行 `RESUME_PROFILE=cat npm run dev` 可以临时预览自己的简历，运行 `RESUME_PROFILE=example npm run build` 可以构建示例简历。两条命令都不会修改 `.env.local`。

修改后缀或增删文件后，请重启开发服务器。指定的简历不存在时，启动和构建都会报错。

> **隐私提示**
>
> 为保护你的隐私，Git 默认忽略 `.env.local` 和按上述方式新建的个人简历及译文。这些文件不会随常规提交推送到远程仓库。示例文件已纳入版本控制，请勿直接在其中填写个人信息。
>
> 如果你希望将个人简历或译文提交到仓库，请自行修改项目根目录的 [`.gitignore`](./.gitignore)，只为需要提交的文件添加例外规则。

### 配置字段

| 字段 | 说明 | 示例 |
|:-----------------|:-------------------|:----------------------------------|
| locale           | 简历显示语言       | `zh-CN`                           |
| defaultLocale    | 原文语言       | `zh-CN`                           |
| title            | 简历标题           | 初级喂猫师                        |
| pageAndFileName  | 页面/文件标题      | 猫宁-初级喂猫师               |
| personInfo       | 个人信息           | -                                 |
| personInfo.left  | 个人信息 - 左边栏  | 姓名、性别                        |
| personInfo.right | 个人信息 - 右边栏  | 院校、专业                        |
| companies        | 工作经历           | -                                 |
| projects         | 项目经验           | -                                 |
| openSourceContributions | 开源贡献 | TypeScript、React |
| individualProjects | 个人项目         | 上门喂猫服务记录与照护交接清单    |
| writingAndSpeaking | 技术分享 | 技术文章、演讲、专利 |
| skills           | 专业技能           | 喂猫、遛狗、拍照、旅游、铲猫砂    |
| others | 其他（默认关闭） | 展览、自我总结、自定义主题和链接 |

### 显示或隐藏模块和条目

工作经历、项目经验、开源贡献、个人项目、技术分享、专业技能和其他统一用 `items` 存放条目。基本信息保留 `left`、`right` 两栏。除 `others` 模块默认关闭外，其他模块和所有条目的 `enabled` 默认为 `true`。

```js
projects: {
  enabled: true,
  items: [
    { id: "spring-cat-care", name: "春节上门喂猫" },
    { id: "holiday-dog-walking", name: "国庆节遛狗", enabled: false },
  ],
},
```

上例只显示第一个项目。将 `projects.enabled` 改为 `false` 即可隐藏整个模块，原文和译文都可以保留。

- `items: []` 或所有条目均已禁用时，整个模块连同标题、分隔线和间距一起隐藏。基本信息在两栏都没有可见条目时隐藏。
- 个人信息字段、标签（`tags`）、产品（`products`）、明细（`details`）和要点（`highlights`）也可以逐条设置 `enabled: false`。嵌套列表仍直接使用数组。
- `enabled: false` 同时影响网页和打印。如需仅在打印时隐藏某条经历，请使用 `hideInPrint: true`。
- 隐藏的内容仍可能包含在构建文件中。发布前请从简历和译文中移除不希望公开的信息。

### 句末标点

在简历配置和对应的译文文件中直接填写标点。完整的陈述句用中文句号（`。`）或英文句点（`.`）结尾。标题、名称、标签和链接文字末尾不加句号。

根据内容判断是否加句号。同样是 `name` 字段，“摄影作品：《窗台上的猫》”是标题，“社区活动：为第一次养猫的家庭举办新猫到家准备会。”是陈述句。句后有链接时，把句号写在正文末尾。页面不会自动补充句号。

### 列表链接

开源贡献中的 PR 和 Issue、个人项目、技术分享和其他模块都在正文后留出 8px，再显示链接。链接沿用原有颜色和下划线，无需添加中括号。行尾空间不足时，链接会整体移到下一行。只有链接本身超过可用行宽时才会折行。没有链接时不留间距。

### 开源贡献

`openSourceContributions` 位于项目经验和个人项目之间。每个仓库占一条时间线，点击仓库名称可打开 GitHub 仓库，点击编号可查看对应的 PR 或 Issue。示例引用公开记录演示链接格式，请替换为自己的贡献。

```js
openSourceContributions: {
  enabled: true,
  items: [
    {
      id: "typescript",
      name: "TypeScript",
      repository: "microsoft/TypeScript",
      contributions: [
        {
          id: "const-type-parameters",
          type: "pr",
          number: 51865,
          description: "为泛型参数引入 const 修饰符，让编译器在推断类型时保留字面量信息。",
        },
      ],
    },
  ],
},
```

`repository` 填写 `所有者/仓库名`，`type` 使用 `"pr"` 或 `"issue"`，`number` 填写正整数。模块、仓库和单条贡献都可设置 `enabled: false`。没有可见贡献的仓库会隐藏，所有仓库都隐藏时不显示章节。日期、标签、`hideInPrint` 和 `allowPrintBreak` 可在仓库上设置。

在独立译文文件中按仓库和贡献的 ID 提供译文。链接和编号沿用原文。

```js
openSourceContributions: {
  typescript: {
    contributions: {
      "const-type-parameters": { description: "Added const type parameters to preserve literal types during inference." },
    },
  },
},
```

### 个人项目

个人项目位于开源贡献和技术分享之间，沿用技术分享的列表样式。每项只显示项目名称和一个链接。将示例中的占位网址换成项目主页、源码仓库或在线演示地址。

```js
individualProjects: {
  enabled: true,
  items: [
    {
      id: "visit-log",
      name: "上门喂猫服务记录与照护交接清单",
      link: "https://example.com/projects/visit-log",
      linkContent: "在线预览",
    },
  ],
},
```

在英文译文文件中按项目 ID 翻译名称和链接文字，两种语言共用同一个网址。

```js
individualProjects: {
  "visit-log": { name: "Cat Sitting Visit Log and Handover Checklist", linkContent: "Live Demo" },
},
```

### 技术分享

在 `writingAndSpeaking.items` 中填写文章、演讲或专利。每项用 `name` 填写类型和标题，用 `link` 指定网址，用 `linkContent` 填写链接文字。译文文件通过 `writingAndSpeaking.<条目 ID>` 翻译标题和链接文字，共用原文中的网址。示例中的文章和演讲链接为占位地址，使用时请替换为自己的文章或幻灯片链接。

### 其他（可选）

将 `others.enabled` 设为 `true` 即可在专业技能之后显示此模块。示例包含展览、志愿服务、摄影作品、社区活动和自我总结。暂时不用的条目可以单独设置 `enabled: false`。省略 `title` 时，标题随语言显示为“其他”或“Additional Information”。自定义标题在两种语言中共用。

```js
others: {
  enabled: true,
  title: "社区活动",
  items: [
    { id: "meetup", name: "前端交流会", link: "https://example.com/", linkContent: "活动详情" },
    { id: "volunteer", name: "志愿服务", description: "协助活动签到和会场布置。" },
  ],
},
```

每项用 `name` 填写主题，链接和说明可选。省略 `linkContent` 时显示网址。独立译文按 `others.<条目 ID>` 提供 `name`、`description` 和 `linkContent`。

### 翻译简历

支持简体中文（`zh-CN`）和美式英语（`en-US`）。`defaultLocale` 指定原文语言，`locale` 指定显示语言，默认均为 `zh-CN`。两者相同时直接显示原文。如果原文是英语，中文译文应保存为 `src/i18n/zh-CN.<后缀>.js`。

简历右上角按固定顺序显示「中文 | English」。当前语言加粗且不可点击。点击带下划线的语言即可切换，也可以用 Tab 键选中后按回车键切换。

只有一种可用语言时，整个切换区都会隐藏。其他语言至少要有一处非空译文与已启用的内容匹配，才会显示在切换区。

切换后，正文、章节标题、日期格式和浏览器标题会一起更新。打印或导出 PDF 时保留当前语言，整个语言切换区自动隐藏。切换不会修改网址或保存偏好，刷新后优先使用 `locale` 指定的语言。如果该语言没有可用译文，章节标题和正文都会使用 `defaultLocale` 指定的原文语言。

例如，在 `src/conf/resume.cat.js` 中保留中文原文，将显示语言改为英语。以下为配置片段。

```js
locale: "en-US",
defaultLocale: "zh-CN",
title: "初级喂猫师",
companies: {
  enabled: true,
  items: [
    {
      id: "rabbit-tech",
      name: "上海兔飞猛进网络科技有限公司",
      startDate: "2022-06",
      endDate: null,
      highlights: [{ id: "health", text: "监测猫咪健康状况。" }],
    },
  ],
},
```

在 `src/i18n/en-US.cat.js` 中只填写需要翻译的文字。译文直接按条目 ID 匹配，无需添加 `items` 或 `enabled`。

```js
export default {
  title: "Junior Cat Sitter",
  companies: {
    "rabbit-tech": {
      name: "Shanghai Rabbit Tech",
      highlights: {
        health: { text: "Monitored the cats' health." },
      },
    },
  },
};
```

每个数组条目都需要稳定的字符串 `id`，同一列表内不能重复。译文按 `id` 匹配，调整顺序无需修改译文。个人信息左右两栏共用一组 ID，译文直接写成 `personInfo: { name: { value: "Mao Ning" } }`。

日期、链接地址、图标、配色、技能等级和打印选项只在原文中设置。缺少译文文件或某个字段时显示对应原文，显式填写 `""` 则留空。开发环境会提示缺少的译文文件和无法匹配的 ID。公共标题、标点和日期格式由 `src/i18n/zh-CN.js` 和 `src/i18n/en-US.js` 提供。

### 填写个人信息和日期

`personInfo.left` 和 `personInfo.right` 中的每一项都包含字段名和字段值。常用字段用 `labelKey` 指定，可选 `name`、`gender`、`email`、`school`、`major`、`degree`。自定义字段直接填写 `label`，无需添加冒号。

```js
personInfo: {
  enabled: true,
  left: [
    { id: "name", labelKey: "name", value: "猫宁" },
    { id: "website", label: "个人主页", value: "example.com" },
  ],
  right: [
    { id: "school", labelKey: "school", value: "江南猫科大学", startDate: "2017-09", endDate: "2021-06" },
  ],
},
```

个人信息、工作经历、项目经验和开源贡献的日期统一使用 `YYYY-MM`。例如，`startDate: "2022-06", endDate: null` 表示从 2022 年 6 月至今。只写 `startDate` 时仅显示该年月，无需显示日期时省略两个字段。

### 打印分页

打印时，浏览器会尽量将每条经历或每个项目保留在同一页。如果页尾留白过多，可在较长的条目中设置 `allowPrintBreak: true`，允许内容跨页。建议用 `highlights` 拆分要点，方便浏览器在列表项之间分页。

普通文本按原文显示。需要富文本时，可用 `descriptionHtml` 替代 `description`，用 `valueHtml` 替代个人信息或经历明细中的 `value`。这两个字段也可在译文中单独填写，只填写自己信任的 HTML。可在其中使用 `<p>` 划分段落，或用 `<span class="keep-together">重要内容</span>` 尽量让一句话完整留在同一页。

## 本地启动

### 安装依赖

推荐使用 npmmirror 镜像安装依赖。

```bash
npm i --registry=https://registry.npmmirror.com
```

### 运行项目

启动支持热更新的开发服务器：

```bash
npm run dev
```

开发服务器默认使用 `http://localhost:8081`，并自动打开浏览器。自动化场景可以禁用该行为：

```bash
npm run dev -- --no-open
```

构建生产文件：

```bash
npm run build
```

产物输出到 `dist/`，使用 `npm run preview` 预览。

## License

This software is released under the terms of the [MIT license](https://github.com/chengchuu/json-to-resume/blob/main/LICENSE).
