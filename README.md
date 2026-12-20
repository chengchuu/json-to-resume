# json-to-resume

这是一个便捷的 JSON 转简历工具。

[预览](#预览) | [下载](#下载) | [使用指南](#使用指南) | [本地启动](#本地启动)

## 预览

![Resume Demo](./images/json-to-resume-print-v1-w800.jpg)

演示地址：<https://chengchuu.github.io/json-to-resume/>

## 下载

进入 [Releases](https://github.com/chengchuu/json-to-resume/releases) 页面下载最新版本：

![Releases](./images/json-to-resume-releases-145811-w800.png)

## 使用指南

将 `src/conf/resume.example.js` 复制为 `src/conf/resume.js`，再编辑个人简历。新增或删除个人文件后，请重启开发服务器。文件不存在时，项目使用示例数据。

Git 会忽略个人文件，但本地构建的 `dist/` 仍会包含个人数据。发布前请确认构建内容。

| 字段 | 说明 | 示例 |
|:-----------------|:-------------------|:----------------------------------|
| title            | 简历标题           | 初级喂猫师                        |
| pageAndFileName  | 页面/文件标题      | 猫宁-初级喂猫师-2年               |
| personInfo       | 个人信息           | -                                 |
| personInfo.left  | 个人信息 - 左边栏  | 姓名、性别                        |
| personInfo.right | 个人信息 - 右边栏  | 院校、专业                        |
| companies        | 工作经历           | -                                 |
| projects         | 项目经验           | -                                 |
| skills           | 技能               | 喂猫、遛狗、拍照、旅游、铲猫砂    |
| others           | 其他               | ⾃我总结、个人优势、职业资格       |

## 本地启动

### 安装依赖

```bash
npm install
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
