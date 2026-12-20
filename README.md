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

将 `src/conf/resume.example.js` 复制为 `src/conf/resume.js`，再编辑个人简历。新增或删除个人文件后，请重启开发服务器。文件不存在时，项目使用示例数据。

| 字段 | 说明 | 示例 |
|:-----------------|:-------------------|:----------------------------------|
| locale           | 模板语言           | `zh-CN`                           |
| title            | 简历标题           | 初级喂猫师                        |
| pageAndFileName  | 页面/文件标题      | 猫宁-初级喂猫师-2年               |
| personInfo       | 个人信息           | -                                 |
| personInfo.left  | 个人信息 - 左边栏  | 姓名、性别                        |
| personInfo.right | 个人信息 - 右边栏  | 院校、专业                        |
| companies        | 工作经历           | -                                 |
| projects         | 项目经验           | -                                 |
| individualProjects | 个人项目         | -                                 |
| skills           | 技能               | 喂猫、遛狗、拍照、旅游、铲猫砂    |
| others           | 其他               | ⾃我总结、个人优势、职业资格       |

### 设置语言

在 `src/conf/resume.js` 中设置 `locale`。例如，将 `locale: "zh-CN"` 改为 `locale: "en-US"`，即可使用英文章节标题和英文冒号。

| 模板语言 | 词典 | 其他可用的语言标记示例 |
| --- | --- | --- |
| 简体中文 | `zh-CN` | `zh`、`zh-Hans` |
| 繁体中文 | `zh-TW` | `zh-Hant`、`zh-HK` |
| 英语 | `en-US` | `en`、`en-GB` |

请使用 BCP 47 语言标记。未设置、格式无效或暂不支持时，默认使用简体中文。

切换语言后，章节标题、常用字段名、冒号、年月格式和“至今”会随词典更新，页面的 `lang` 属性也会同步更新。简历标题、页面标题、字段值和正文由你填写。

### 填写个人信息和日期

`personInfo.left` 和 `personInfo.right` 中的每一项都包含字段名和字段值。常用字段用 `labelKey` 指定，可选 `name`、`gender`、`email`、`school`、`major`、`degree`。自定义字段直接填写 `label`，无需添加冒号。

```js
personInfo: {
  left: [
    { labelKey: "name", value: "猫宁" },
    { label: "个人主页", value: "example.com" },
  ],
  right: [
    { labelKey: "school", value: "江南猫科大学", startDate: "2017-09", endDate: "2021-06" },
  ],
},
```

个人信息、工作经历和项目的日期统一使用 `YYYY-MM`。例如，`startDate: "2022-06", endDate: null` 表示从 2022 年 6 月至今。只写 `startDate` 时仅显示该年月，无需显示日期时省略两个字段。

将 `companies`、`projects`、`individualProjects`、`skills` 或 `others` 设为 `[]` 即可隐藏对应章节。

### 打印分页

打印时，浏览器会尽量将每条经历或每个项目保留在同一页。如果页尾留白过多，可在较长的条目中设置 `allowPrintBreak: true`，允许内容跨页。建议用 `<p>` 或 `<li>` 划分段落，方便浏览器选择分页位置。

如果希望某句话尽量保持完整，可在描述中使用 `<span class="keep-together">重要内容</span>`。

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
