# json-to-resume

这是一个便捷的 JSON 转简历工具。

[预览](#预览) | [下载](#下载) | [使用指南](#使用指南) | [本地启动](#本地启动)

## 预览

![Resume Demo](./images/json-to-resume-print-v1-w800.jpg)

演示地址：<https://chengchuu.github.io/json-to-resume/>

## 下载

```bash
git clone --filter=blob:none "https://github.com/chengchuu/json-to-resume.git"
```

## 使用指南

### 选择简历

直接启动项目会显示示例简历。要创建自己的简历，先把 `src/conf/resume.example.js` 复制为 `src/conf/resume.cheng.js`，再在项目根目录的 `.env.local` 中写入以下内容。

```dotenv
RESUME_PROFILE=cheng
```

`cheng` 是自选的文件后缀，可以使用英文字母、数字、下划线和连字符。开发和构建时，项目只会选择后缀匹配的简历和译文。修改后缀或增删文件后，请重启开发服务器。指定的简历不存在时，启动和构建都会报错。

| RESUME_PROFILE | 简历原文 | 英文译文（可选） |
| --- | --- | --- |
| `example`（默认） | `src/conf/resume.example.js` | `src/i18n/en-US.example.js` |
| `cheng` | `src/conf/resume.cheng.js` | `src/i18n/en-US.cheng.js` |
| `another` | `src/conf/resume.another.js` | `src/i18n/en-US.another.js` |

在 macOS 或 Linux 上，可以临时指定后缀，例如 `RESUME_PROFILE=another npm run dev` 或 `RESUME_PROFILE=example npm run build`。Git 默认忽略本地环境配置和非示例简历及其译文。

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
| individualProjects | 个人项目         | -                                 |
| skills           | 技能               | 喂猫、遛狗、拍照、旅游、铲猫砂    |
| others           | 其他               | ⾃我总结、个人优势、职业资格       |

### 翻译简历

支持简体中文（`zh-CN`）和美式英语（`en-US`）。`defaultLocale` 指定原文语言，`locale` 指定显示语言，默认均为 `zh-CN`。两者相同时直接显示原文。如果原文是英语，中文译文应保存为 `src/i18n/zh-CN.<后缀>.js`。

例如，在 `src/conf/resume.cheng.js` 中保留中文原文，将显示语言改为英语。以下为配置片段。

```js
locale: "en-US",
defaultLocale: "zh-CN",
title: "初级喂猫师",
companies: [
  {
    id: "rabbit-tech",
    name: "上海兔飞猛进网络科技有限公司",
    startDate: "2022-06",
    endDate: null,
    highlights: [{ id: "health", text: "监测猫咪健康状况。" }],
  },
],
```

在 `src/i18n/en-US.cheng.js` 中只填写需要翻译的文字。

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
  left: [
    { id: "name", labelKey: "name", value: "猫宁" },
    { id: "website", label: "个人主页", value: "example.com" },
  ],
  right: [
    { id: "school", labelKey: "school", value: "江南猫科大学", startDate: "2017-09", endDate: "2021-06" },
  ],
},
```

个人信息、工作经历和项目的日期统一使用 `YYYY-MM`。例如，`startDate: "2022-06", endDate: null` 表示从 2022 年 6 月至今。只写 `startDate` 时仅显示该年月，无需显示日期时省略两个字段。

将 `companies`、`projects`、`individualProjects`、`skills` 或 `others` 设为 `[]` 即可隐藏对应章节。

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
