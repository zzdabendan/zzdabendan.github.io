---
title: 网站
category: 个人
summary: 建站与运维记录：Astro 7 静态站的技术选型、目录结构、三栏布局、部署链路与地图嵌入方案；另附权威官网、常用工具、精英主页与优质博客收藏。精英主页来源不明，谨慎点击。
order: 13
tags: [网站, 部署, Astro, 运维, 收藏, 工具, 博客, 人物]
---

## 1-技术选型

- **框架**：Astro 7（`astro ^7.3.8`），静态站点生成，构建产物是纯 HTML/CSS，没有前端运行时
- **MDX**：`@astrojs/mdx ^8.1.0`，文章正文可直接嵌入 `VideoBili`、`LiveBili` 组件
- **搜索**：pagefind 1.5，`npm run build` 的第二步执行 `npx pagefind --site dist` 生成索引，零后端
- **内容集合**：`src/content.config.ts` 用 glob loader 定义 `kb` 与 `posts` 两个集合
- **样式**：原生 CSS，不引入 Tailwind / UnoCSS
- **字体**：Google Fonts 引入 Noto Sans SC（400/500/700）与 Noto Serif SC（400/600）
- **运行环境**：Node ≥ 22.12
- **站点地址**：`site: https://zzdabendan.github.io`

## 2-文件结构

```
src/
├── layouts/
│   └── BaseLayout.astro      # 唯一页面骨架（html/head/body + 全局样式）
├── components/
│   ├── Nav.astro             # 顶部导航（一级链接 + 移动端折叠 + 能量进度条）
│   ├── ArticleBody.astro     # 文章正文容器（Markdown 渲染样式）
│   ├── ArticleList.astro     # 知识库左栏：文章列表（按分组）
│   ├── Toc.astro             # 知识库中栏：目录（从 headings 生成）
│   ├── SearchBox.astro       # pagefind 搜索框
│   ├── AudioPlayer.astro     # 文章音频播放器
│   ├── VideoBili.astro       # B 站视频 Facade 组件（点击才加载）
│   └── LiveBili.astro        # B 站直播嵌窗
├── pages/
│   ├── index.astro           # 首页（整屏欢迎 + 提问框）
│   ├── about.astro           # 关于（经历/活动范围/资产/感悟/谋划/技能）
│   ├── reflections.astro     # 感悟（日记式记录）
│   ├── plan.astro            # 谋划（一年/三年/十年）
│   ├── sleep.astro           # 睡觉
│   ├── eat.astro             # 吃饭
│   ├── do.astro              # 行动
│   ├── kb/
│   │   ├── index.astro       # 知识库首页（三栏：列表/目录/正文）
│   │   └── [...slug].astro   # 知识库文章详情（同上三栏）
│   └── posts/
│       ├── index.astro       # 文章列表（按日期倒序）
│       └── [...slug].astro   # 文章详情
├── content/
│   ├── kb/                   # 知识库 Markdown / MDX
│   └── posts/                # 长文章 Markdown
└── data/
    ├── skills.ts             # 技能构成（关于页与知识库首页共用）
    ├── foresight.ts          # 谋划三阶段数据
    └── reflections.ts        # 感悟记录数据
```

## 3-布局系统

全站只有一个 `BaseLayout.astro`，负责 `<html><head><body>` 骨架、全局 CSS 变量、字体与 h1 基线、导航和页脚。

全局变量在 `:root` 声明一次：

- 颜色：`--accent`（墨黑）、`--text`、`--muted`、`--line`、`--bg-page`、`--surface`、`--surface-header`、`--surface-muted`、`--surface-soft`
- 宽度：`--content-width: 720px`

单栏与三栏不拆布局文件，只靠内容区的 CSS 覆盖：

- **单栏页面**：`.container` 默认 `max-width: 720px`，正文包在 `.paper` 白纸卡里（6px 圆角、44×48 内边距）
- **首页**：`bare` 模式，白底整屏，不加纸卡
- **知识库**：页面内覆盖 `--content-width: 1600px`，`.kb-layout` 用 `grid-template-columns: 180px 200px 1fr`，依次是文章列表、目录、正文，间距 16px
- **旧地址**：`/items` 在 `astro.config.mjs` 里 301 重定向到 `/about`

## 4-组件设计

| 组件 | 职责 | 样式特点 |
|------|------|----------|
| Nav | 8 个一级链接、当前页高亮、移动端折叠、12 段能量进度条 | 深灰 `#2b2b2b` 页头，sticky 顶部 |
| ArticleBody | Markdown 正文样式（标题层级、段落、列表、表格、代码块） | `:global()` 作用域，命中动态渲染的 DOM |
| ArticleList | 按分组列出全部知识库文章，当前篇高亮 | 浅灰 `#f5f6f7`，细滚动条 |
| Toc | 从 Markdown headings 生成目录，支持二三四级缩进 | 淡灰 `#fafbfc` |
| SearchBox | pagefind 搜索入口 | 与正文同宽，无第三方依赖 |
| AudioPlayer | 文章音频播放（`audio` 字段存在时显示） | 原生 `<audio>` 包一层卡片 |
| VideoBili | B 站视频 Facade：先显示封面，点击才插入 iframe | 避免首屏加载第三方资源 |
| LiveBili | B 站直播嵌窗 | 同上，点击加载 |

## 5-内容管理

**知识库**（`src/content/kb/`）：

- 一篇文章一个 `.md` 或 `.mdx`
- frontmatter 必填：`title`、`category`（`个人` / `社会`）、`summary`、`order`（组内升序）
- 可选：`video`（B 站 BV 号）、`cover`（自定义封面）、`audio`、`audioTitle`、`tags`（标签筛选）

**文章**（`src/content/posts/`）：

- 博客模式，按 `date` 倒序
- frontmatter 必填：`title`、`summary`、`date`

## 6-部署流程

线上有两条链路：GitHub Pages 是主站，阿里云 ECS 是备用/历史链路。

### 1-GitHub Pages 自动部署

1. 本地 `git push` 到 `main`
2. GitHub Actions 读取 `.github/workflows/deploy.yml` 触发
3. `npm ci` 安装依赖，`npm run build` 构建并生成 pagefind 索引
4. `actions/upload-pages-artifact` 上传 `dist` 作为构建产物
5. `actions/deploy-pages` 发布到 Pages

工作流带 npm 缓存，并配置了 `concurrency: pages`，新推送会取消上一轮未完成的任务。注意：这里不是把 `dist` 提交进分支，而是用 artifact 上传。

### 2-阿里云 ECS 手动同步

没有接入自动部署，站点文件靠手动四步同步，顺序不要打乱。

**第一步：确认源码完整**

确认本次要展示的内容都已写进源码：`src/pages/`、`src/components/`、`src/content/`、`public/`、`astro.config.mjs`、`src/content.config.ts`。改完先本地构建预览，确认页面和链接正常。

**第二步：构建 dist**

```bat
cd /d C:\Users\WORK2\Desktop\astro-homepage
npm run build
```

成功后项目根目录生成 `dist`。构建报错时不要继续后面的步骤。

**第三步：登录服务器并清空旧文件**

```bash
ssh root@服务器IP
cd /var/www/html
ls
rm -rf ./*
```

删除前一定先 `ls` 确认当前目录确实是 `/var/www/html`。只清空内容、保留目录本身，不要在根目录执行 `rm -rf`。

**第四步：上传并修正权限**

```bat
scp -r C:\Users\WORK2\Desktop\astro-homepage\dist\* root@服务器IP:/var/www/html/
```

上传后访问站点验证。出现 403、白屏或样式缺失，多半是权限或属主不对：

```bash
chown -R www-data:www-data /var/www/html
find /var/www/html -type d -exec chmod 755 {} \;
find /var/www/html -type f -exec chmod 644 {} \;
```

- `chown` 的用户按实际 Web 服务决定：Debian/Ubuntu 常见 `www-data`，CentOS 常见 `nginx` 或 `apache`
- 目录要可进入（755），文件只需可读（644）
- 若系统启用 SELinux，还需执行 `restorecon -Rv /var/www/html`

## 7-设计规范

- **配色**：正文纯白 `#ffffff`，页面底 `#f4f4f4`，页头深灰 `#2b2b2b`，分割线 `#e6e6e6`，正文 `#333333`，次要文字 `#888888`
- **宽度**：子页面 720px，知识库三栏 1600px，首页整屏
- **标题层级**：h1 28px / h2 20px / h3 15px / h4 14px
- **间距**：h1 下间距 32px；纸卡内边距 44×48，窄屏 24×18
- **风格**：黑白灰为主，只用少量蓝色标记链接与当前项

### 页面布局

页面布局决定文章在浏览器窗口中的位置和宽度，常见有三种。

#### 基本结构

一个网页最基础的骨架是四个语义标签：`<header>` 放标题和导航，`<nav>` 放菜单链接，`<main>` 放正文内容，`<footer>` 放版权和备案信息。所有页面都遵循这个骨架，只是 main 内部布局不同。

<div class="demo"><div class="demo-layout">
	<div class="dl-row dl-dark">header 标题导航</div>
	<div class="dl-row dl-dark">nav 菜单链接</div>
	<div class="dl-row" style="height:30px">main 正文内容</div>
	<div class="dl-row dl-dark">footer 版权备案</div>
</div></div>

#### 空白布局

不设宽度限制，内容紧贴浏览器左上角依次向下排列。适合极简笔记、草稿，对读者视线引导弱，阅读长文时行宽会随屏幕拉伸，不太舒服。

<div class="demo"><div class="demo-layout">
	<div class="dl-row" style="width:100%">正文内容占满整行</div>
	<div class="dl-row" style="width:100%">继续向下排列</div>
</div></div>

#### 单栏布局

给内容区设置最大宽度（例如 720px），然后水平居中。文章始终在屏幕中间，两边留白。大多数博客、文档都用的这个，阅读体验稳定，不随屏幕宽度变化。

<div class="demo"><div class="demo-layout">
	<div class="dl-row" style="width:50%;margin:0 auto">内容居中，两边留白</div>
	<div class="dl-row" style="width:50%;margin:0 auto">宽度固定不随屏幕变</div>
</div></div>

#### 多栏布局

页面分成两栏或三栏，通常是左侧导航、中间正文、右侧目录。适合知识库、文档站。三栏需要更宽（例如 1100px），在小屏幕上改为单列堆叠。

<div class="demo"><div class="demo-layout dl-flex">
	<div class="dl-col" style="width:20%">导航</div>
	<div class="dl-col" style="width:55%">正文内容区</div>
	<div class="dl-col" style="width:20%">目录</div>
</div></div>

#### 博客布局

博客是单栏布局的典型应用：header 放博客名和菜单，main 中间是一条一条的文章卡片或文章列表，宽度 600-800px，footer 放版权。侧边栏可选，常见放标签云或最近文章。

<div class="demo"><div class="demo-layout">
	<div class="dl-row dl-dark">header</div>
	<div class="dl-row" style="width:65%;margin:0 auto">文章卡片 1</div>
	<div class="dl-row" style="width:65%;margin:0 auto">文章卡片 2</div>
	<div class="dl-row dl-dark">footer</div>
</div></div>

#### 知识库布局

知识库是多栏布局的典型应用：header 放站点名，main 内部分三栏——左栏文章列表、中栏正文、右栏目录。宽度 1000-1200px，让三栏都能放得下。小屏幕时自动改为单列，导航在上、目录在下。

<div class="demo"><div class="demo-layout">
	<div class="dl-row dl-dark">header</div>
	<div class="dl-flex">
		<div class="dl-col" style="width:18%">文章列表</div>
		<div class="dl-col" style="width:58%">正文内容</div>
		<div class="dl-col" style="width:18%">目录</div>
	</div>
</div></div>

#### 全屏英雄布局

首屏被一张大图或色块占满，中间只有一句大标题和少量文字，滚动后才出现正文。视觉冲击力强，适合作品集、产品页。缺点是首屏信息量低，读者要滚动才能看到内容。

<div class="demo"><div class="demo-layout">
	<div class="dl-row" style="height:44px;background:#d1d5db;display:flex;align-items:center;justify-content:center">大图 + 标题</div>
	<div class="dl-row">滚动后的正文</div>
</div></div>

#### 卡片网格布局

内容切成一个个等宽卡片，按网格排列，每行 2-4 个。适合作品集、导航页、功能入口。卡片之间留空隙，鼠标悬停可以有轻微变化。小屏幕时自动减少每行数量。

<div class="demo"><div class="demo-layout">
	<div class="dl-flex" style="gap:4px">
		<div class="dl-col" style="flex:1">卡片</div>
		<div class="dl-col" style="flex:1">卡片</div>
		<div class="dl-col" style="flex:1">卡片</div>
	</div>
	<div class="dl-flex" style="gap:4px;margin-top:4px">
		<div class="dl-col" style="flex:1">卡片</div>
		<div class="dl-col" style="flex:1">卡片</div>
		<div class="dl-col" style="flex:1">卡片</div>
	</div>
</div></div>

#### 时间轴布局

内容按时间顺序纵向排列，中间或一侧有一条竖线，每个节点是一个事件。适合经历、日志、项目里程碑。读者一眼看出先后顺序。

<div class="demo"><div class="demo-layout" style="position:relative;padding-left:20px">
	<div style="position:absolute;left:6px;top:0;bottom:0;width:2px;background:#111"></div>
	<div class="dl-row">● 事件一</div>
	<div class="dl-row">● 事件二</div>
	<div class="dl-row">● 事件三</div>
</div></div>

#### 仪表盘布局

页面分成多个数据面板，每个面板独立显示一组信息（数字、图表、列表）。面板大小可以不同，重要的大、次要的小。适合数据展示、个人统计。

<div class="demo"><div class="demo-layout">
	<div class="dl-flex" style="gap:4px">
		<div class="dl-col" style="flex:2;height:24px">大面板</div>
		<div class="dl-col" style="flex:1;height:24px">小面板</div>
	</div>
	<div class="dl-flex" style="gap:4px;margin-top:4px">
		<div class="dl-col" style="flex:1;height:24px">小面板</div>
		<div class="dl-col" style="flex:2;height:24px">大面板</div>
	</div>
</div></div>

### 标题层级

#### 一级标题

每篇文章只有一个一级标题，即文章标题本身，由页面自动渲染，正文里不再手写。

<div class="demo"><div class="demo-h1">文章标题示例</div></div>

#### 二级标题

用 `##` 划分大章节，下方带一条细灰线。一篇文章 3-6 个为宜，标题用短语，不用句号结尾。

<div class="demo"><div class="demo-h2">章节标题示例</div></div>

#### 三级标题

用 `###` 划分章节内的小节，带浅灰圆角背景。连续两个三级标题之间至少要有一段正文。

<div class="demo"><div class="demo-h3">小节标题示例</div></div>

#### 四级标题

用 `####` 划分小节内的子项，下方带一条细灰线，字号小于三级标题。

<div class="demo"><div class="demo-h4">子项标题示例</div></div>

### 字体

本站全局使用思源黑体作为默认字体，标题、正文、列表、代码均统一。提供三种字体供选用。

#### 思源黑体（默认）

无衬线黑体，笔画均匀，屏幕显示清晰，适合正文和标题。全站默认。

<div class="demo"><p class="demo-p" style="font-family:'Noto Sans SC','PingFang SC','Microsoft YaHei',sans-serif">思源黑体：这是正文示例，Ag 123。字体清晰易读，适合屏幕显示。</p></div>

#### 思源宋体

衬线宋体，笔画有粗细变化，适合大段文字阅读、印刷风格页面。

<div class="demo"><p class="demo-p" style="font-family:'Noto Serif SC','SimSun',serif">思源宋体：这是正文示例，Ag 123。衬线字体更有书卷气。</p></div>

#### 微软雅黑

Windows 系统自带字体，无需加载网络字体，兼容性最好。

<div class="demo"><p class="demo-p" style="font-family:'Microsoft YaHei',sans-serif">微软雅黑：这是正文示例，Ag 123。系统自带，无需额外加载。</p></div>

### 文字大小

全站字号统一，各级元素有固定值，不需要自己调整。下表是实际渲染的数值，按从大到小排列。

#### 一级标题 28px

文章最顶部的标题，由页面自动渲染，正文里不会出现。

<div class="demo"><div class="demo-h1">文章标题 28px</div></div>

#### 二级标题 20px

用 `##` 写的大章节标题，下方带 2px 深灰线。

<div class="demo"><div class="demo-h2">二级标题 20px</div></div>

#### 三级标题 15px

用 `###` 写的小节标题，浅灰圆角背景。字号和正文一样大，靠背景色区分层级。

<div class="demo"><div class="demo-h3">三级标题 15px</div></div>

#### 四级标题 14px

用 `####` 写的子项标题，下方带 1px 浅灰线。

<div class="demo"><div class="demo-h4">四级标题 14px</div></div>

#### 正文 15px

段落正文，行高 1.9，保证长段落阅读舒适。

<div class="demo"><p class="demo-p">正文 15px，行高 1.9。这是一段示例文字，展示正文字号和行距的实际效果。</p></div>

#### 列表 15px

有序列表和无序列表的字号与正文一致，行高略紧（1.8）。

<div class="demo"><ul class="demo-ul"><li>列表项 15px</li><li>列表第二项</li></ul></div>

#### 行内代码 13px

反引号包裹的代码片段，比正文小 2px，浅灰底衬托。

<div class="demo"><p class="demo-p">正文里的 <code>行内代码 13px</code> 和正文形成对比。</p></div>

#### 小字说明 12px

用于布局示意图、占位框内的标注文字，最小字号，仅做辅助。

<div class="demo"><div class="demo-layout"><div class="dl-row">小字说明 12px</div></div></div>

#### 字号差距逻辑

相邻层级的字号差控制在 1-5px 之间，避免跳级太大造成视觉断层：标题之间 4-8px 递进，正文与三级标题同号（靠背景区分），行内代码比正文小 2px。阅读时视线从上到下自然过渡。

### 正文与段落

正文直接写文字段落，一段只讲一个意思。段落之间空行分隔，段内不换行。句末用句号，列举停顿用顿号，分句用逗号。

行内的命令、文件名、代码片段用反引号包裹，例如 `npm run build`、`src/pages/`。

<div class="demo">
	<p class="demo-p">这是一段正文示例。每段只讲一个意思，段落之间空行分隔，句末用句号，读起来清楚明白。</p>
	<p class="demo-p">这是第二段。行内可以插入代码，例如 <code>git add .</code>、<code>npm run dev</code>。</p>
</div>

### 列表

#### 无序列表

并列的要点用 `-` 列表，每条一个完整短句：

- 要点一：格式统一，标点齐全
- 要点二：每条长度尽量接近
- 要点三：不超过七条，多了就分组

<div class="demo">
	<ul class="demo-ul">
		<li>列表项一</li>
		<li>列表项二</li>
		<li>列表项三</li>
	</ul>
</div>

#### 有序列表

有先后顺序的步骤用 `1.` 有序列表：

1. 先确定结构，再填内容
2. 写完通读一遍，删多余的词
3. 检查标题层级和图片链接

<div class="demo">
	<ol class="demo-ol">
		<li>第一步</li>
		<li>第二步</li>
		<li>第三步</li>
	</ol>
</div>

### 链接

#### 基本写法

用 Markdown 语法 `[链接文字](URL)` 插入链接。链接文字直接描述指向的内容，不写「点击这里」，也不贴裸网址，读者看文字就知道要去哪。

<div class="demo">
	<p class="demo-p">正文中的<a href="https://example.com" target="_blank" rel="noopener">站外链接示例</a>，链接文字说明指向的内容。</p>
	<p class="demo-p">跳转到站内页面，例如<a href="/about">关于页</a>或<a href="/kb">知识库</a>。</p>
</div>

#### 站内链接

地址用相对路径，以 `/` 开头，例如 `[关于页](/about)`、`[Astro 笔记](/kb/astro-basics)`。站内链接保持在当前窗口打开，不额外设置属性。

#### 站外链接

地址写完整 URL。站外跳转会离开文章，统一用 HTML 写法并新窗口打开：

`<a href="https://example.com" target="_blank" rel="noopener">链接文字</a>`

`target="_blank"` 负责新窗口打开，`rel="noopener"` 必须带上，防止新页面拿到原页面控制权，是安全要求。

#### 链接样式

全站链接不做蓝色高亮：文字颜色与正文一致，下方一条 1px 浅灰下划线（#9ca3af），偏移 2px，悬停不变色。白纸黑字风格下，链接靠下划线识别，不靠颜色跳脱。

<div class="demo"><p class="demo-p">链接<a href="https://example.com" target="_blank" rel="noopener">样式示例</a>：颜色同正文，浅灰细下划线。</p></div>

### 代码

正文里的代码分两种：句子中间的短片段用行内代码，独立成段的多行内容用代码块。两种都是 13px 等宽字体、浅灰底，靠底色和字体与正文区分。

#### 行内代码

命令、文件名、路径、参数、变量名用一对反引号包裹，不跨行：

- 命令：`npm run build`、`git push`
- 路径：`src/pages/items.astro`、`C:\Windows\PolicyDefinitions\`
- 参数：`--content-width`、`scp -r`

行内代码只放片段，不放整句，也不放需要多行才能表达的内容。

#### 代码块

多行命令、配置片段、完整示例用三个反引号围起来，开头必须写语言标记：

```bash
scp -r dist/* root@服务器IP:/var/www/html/
```

语言标记决定语法着色，常用有 `bash`、`css`、`js`、`markdown`、`json`。不写标记就按纯文本渲染，没有高亮。

#### 写法约定

- 只有一行就能表达完的内容用行内代码，不用代码块
- 代码块内保留原始缩进，不为排版改写
- 命令行过长时用 `\` 折行，避免读者横向滚动
- 代码块上方配一句话说明它做什么，下方可接要点列表解释关键参数

<div class="demo">
	<p class="demo-p">正文中的 <code>行内代码</code> 直接嵌在句子里。</p>
</div>

### 表格

表格用于多个对象、同一组维度上的横向对比。只有两列且能用一句话讲清的内容，写成列表即可，不必上表。

#### 结构

第一行是表头，第二行用短横线声明对齐方式，第三行起是数据：

```markdown
| 方法 | 是否需要 Key | 首屏成本 |
|------|:---:|---------:|
| 静态图片 | 需要 | 120 |
| iframe | 不需要 | 800 |
| Leaflet | 不需要 | 420 |
```

对齐标记的三种写法：

- `------` 默认左对齐，文字列都用这个
- `-----:` 右对齐，数字列用它，个位对个位便于比较
- `:---:` 居中，只用于很短的状态值或符号

实际渲染效果：

| 方法 | 是否需要 Key | 首屏成本 |
|------|:---:|---------:|
| 静态图片 | 需要 | 120 |
| iframe | 不需要 | 800 |
| Leaflet | 不需要 | 420 |

#### 样式约定

- 表头 14px 加粗纯黑，暖灰底 `#e8e4dc`，下边压一条 1px 深灰线
- 数据行 14px，行与行之间 1px 浅灰细线，表格最后一行不画线
- 全表不画竖线、不加外框，与站内纯文档流风格一致
- 单元格内边距 8px × 10px，多行内容顶部对齐
- 表格占满正文栏宽度，列宽按内容自动分配

#### 写法约定

- 单元格内容控制在一行以内，超过 20 字说明该列信息太杂，改用列表或拆表
- 不合并单元格，Markdown 原生不支持，硬写会破版
- 数字不加千分位，单位统一写进表头（如「首屏成本（KB）」），不在每格重复
- 表格上方补一句说明，讲清这张表在比什么、结论倾向哪一边

### 图片

图片文件统一放在 `public/images/kb/` 目录，命名为 `文章id-序号.jpg`。

正文中这样插入：`![图片说明](/images/kb/文章id-1.jpg)`

`图片说明` 必须写，用一句话说明图片内容。图片下方可紧跟一段小字说明。

<div class="demo"><div class="demo-img">图片示例区域</div></div>

### 视频

B 站视频不用手写 iframe，在文章 frontmatter 里加一行 `video: 'BV号'` 即可，视频板块自动出现在文章最顶部，默认只显示封面，点击后才加载播放器。

不需要视频的文章不写这个字段。封面可选：加 `cover: '/images/kb/xxx.jpg'` 用自定义封面，不加则用默认占位图。

<div class="demo"><div class="demo-video">▶ 视频封面示例（点击后加载播放器）</div></div>

## 8-地图嵌入

### 1-静态地图图片

向地图服务商请求一张带标记的图片，前端只用一个 `<img>` 展示，零 JavaScript。

**请求规则**

高德静态地图接口的参数拼在 URL 上：

| 参数 | 含义 | 示例 |
|------|------|------|
| location | 中心点经纬度 | 115.858200,28.682800 |
| zoom | 缩放级别 3~17 | 14 |
| size | 图片尺寸，宽\*高 | 600\*400 |
| markers | 标记点，格式 样式,,编号:经纬度 | mid,,A:115.858200,28.682800 |
| key | 控制台申请的 Web 服务 Key | 你的Key |

**代码样例**

```html
<img
  src="https://restapi.amap.com/v3/staticmap?location=115.858200,28.682800&zoom=14&size=600*400&markers=mid,,A:115.858200,28.682800&key=你的Key"
  alt="南昌位置"
  width="600"
  height="400"
  loading="lazy"
/>
```

图片外包一层链接，点击可跳到高德网页版看详情：

```markdown
[![南昌位置](地图URL)](https://uri.amap.com/marker?position=115.858200,28.682800&name=南昌)
```

**适用场景**

- 只要「看一眼位置」，不需要拖拽缩放
- 追求首屏速度，不想加载任何第三方脚本
- 缺点：每次换位置要改 URL，缩放也只能改参数

### 2-iframe 嵌入

把地图服务商的网页整页嵌进来，不需要申请 Key。

```html
<iframe
  src="https://uri.amap.com/marker?position=115.858200,28.682800&name=南昌&src=mypage&coordinate=gaode&callnative=0"
  width="600"
  height="400"
  style="border:0"
  loading="lazy"
  referrerpolicy="no-referrer-when-downgrade"
></iframe>
```

**懒加载改造**

iframe 会加载对方完整页面资源，直接用会拖慢首屏。先渲染占位块，点击后再插入 iframe：

```html
<div class="map-facade" data-src="https://uri.amap.com/marker?position=115.858200,28.682800&name=南昌">
  <button type="button">点击加载地图</button>
</div>

<script is:inline>
  document.querySelectorAll('.map-facade').forEach((box) => {
    box.querySelector('button').addEventListener('click', () => {
      const frame = document.createElement('iframe');
      frame.src = box.dataset.src;
      frame.width = '600';
      frame.height = '400';
      frame.style.border = '0';
      frame.loading = 'lazy';
      box.replaceChildren(frame);
    });
  });
</script>
```

Astro 里内联脚本必须加 `is:inline`，否则会被打包成模块导致作用域隔离、点击无响应。

### 3-Leaflet 交互地图

开源库 + 开放地图数据，可拖拽缩放、加多个标记、画路线，不需要商业 Key。

本站关于页的「活动范围」用的就是这种方案：Leaflet 1.9.4 已放到 `public/vendor/leaflet/`，不依赖 CDN；页面初始只显示占位按钮，点击后才动态插入 `leaflet.css` 与 `leaflet.js`，再按 `data-points` 里的坐标打点。

```html
<link rel="stylesheet" href="/vendor/leaflet/leaflet.css" />

<div id="map" style="height:400px;border:1px solid #e5e7eb;border-radius:3px"></div>

<script src="/vendor/leaflet/leaflet.js"></script>
<script is:inline>
  const map = L.map('map').setView([28.6828, 115.8582], 14);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '© OpenStreetMap contributors',
  }).addTo(map);
  L.marker([28.6828, 115.8582]).addTo(map).bindPopup('南昌');
</script>
```

多个标记依次 `L.marker([纬度, 经度]).addTo(map).bindPopup('名称')` 追加；连线用 `L.polyline([...])`。

**适用场景**

- 需要标记若干地点、显示路线、点击交互
- 体积约 40KB，比高德 JS SDK 轻
- 缺点：OSM 瓦片服务器在国外，国内首屏偏慢；换天地图瓦片需另申请 Key

### 4-三种方法对比

| 方法 | 是否需要 Key | 交互能力 | 首屏成本 | 样式可控 |
|------|-------------|---------|---------|---------|
| 静态图片 | 需要（Web 服务 Key） | 无，只能看 | 最低，一张图 | 只能选图片尺寸 |
| iframe 嵌入 | 不需要 | 有，但受对方页面限制 | 较高，加载整页 | 低 |
| Leaflet | 不需要（OSM）/ 需要（天地图） | 完整 | 中等，40KB 脚本 | 完全可控 |

### 5-注意事项

- **坐标系**：高德、腾讯用 GCJ-02，OSM、Leaflet 默认 WGS-84。把手机 GPS 拿到的坐标直接喂给高德会偏移几百米，反之亦然。混用前先做坐标转换。
- **Key 保管**：前端暴露的 Key 请在高德控制台限制域名白名单，否则容易被盗刷配额。
- **懒加载**：除静态图片外，其余两种都建议加 `loading="lazy"` 或 Facade 点击加载。
- **备案**：iframe 引入境内地图服务本身不需要额外备案，但自建瓦片服务需要。

## 9-待办

- RSS：用 `@astrojs/rss` 生成订阅源
- 阅读时间：正文字数 ÷ 400 估算

搜索（pagefind）、标签筛选、文章音频、B 站视频嵌窗都已上线，不再列在待办里。

## 10-权威官网

### 核验身份与信用

<ul class="site-list">
<li>
<span class="site-name">学信网</span>
<span class="site-note">查国内大专以上学历，2001 年后学历可查</span>
<a class="site-link" href="https://www.chsi.com.cn" target="_blank" rel="noopener">chsi.com.cn</a>
</li>
<li>
<span class="site-name">国家企业信用信息公示系统</span>
<span class="site-note">入职或合作前查经营异常、严重违法失信</span>
<a class="site-link" href="https://www.gsxt.gov.cn" target="_blank" rel="noopener">gsxt.gov.cn</a>
</li>
<li>
<span class="site-name">中国裁判文书网</span>
<span class="site-note">查已公开判决书，了解涉诉情况，不公开案件查不到</span>
<a class="site-link" href="https://wenshu.court.gov.cn" target="_blank" rel="noopener">wenshu.court.gov.cn</a>
</li>
</ul>

### 维护权益

<ul class="site-list">
<li>
<span class="site-name">全国 12315 平台</span>
<span class="site-note">消费投诉举报统一入口，覆盖商品与服务纠纷</span>
<a class="site-link" href="https://www.12315.cn" target="_blank" rel="noopener">12315.cn</a>
</li>
<li>
<span class="site-name">国家邮政局申诉网站</span>
<span class="site-note">快递丢失、损毁且企业处理不满意时申诉</span>
<a class="site-link" href="https://sswz.spb.gov.cn" target="_blank" rel="noopener">sswz.spb.gov.cn</a>
</li>
<li>
<span class="site-name">国家法律法规数据库</span>
<span class="site-note">查法律条文原文，避免被二手解读带偏</span>
<a class="site-link" href="https://flk.npc.gov.cn" target="_blank" rel="noopener">flk.npc.gov.cn</a>
</li>
</ul>

### 生活办事与安全

<ul class="site-list">
<li>
<span class="site-name">国家社会保险公共服务平台</span>
<span class="site-note">查社保缴费记录、办转移接续</span>
<a class="site-link" href="https://si.12333.gov.cn" target="_blank" rel="noopener">si.12333.gov.cn</a>
</li>
<li>
<span class="site-name">国家药品监督管理局</span>
<span class="site-note">查药品、医疗器械、化妆品注册信息，买药前可核实</span>
<a class="site-link" href="https://www.nmpa.gov.cn" target="_blank" rel="noopener">nmpa.gov.cn</a>
</li>
<li>
<span class="site-name">合同示范文本库</span>
<span class="site-note">市场监管总局官方合同范本，下载修改后使用，减少霸王条款风险</span>
<a class="site-link" href="https://htsfwb.samr.gov.cn" target="_blank" rel="noopener">htsfwb.samr.gov.cn</a>
</li>
</ul>

### 官方媒体与政策

<ul class="site-list">
<li>
<span class="site-name">中国政府网</span>
<span class="site-note">国务院政策文件、新闻发布、政务服务</span>
<a class="site-link" href="https://www.gov.cn" target="_blank" rel="noopener">gov.cn</a>
</li>
<li>
<span class="site-name">人民日报</span>
<span class="site-note">官方媒体，政策解读、时事评论</span>
<a class="site-link" href="https://www.people.com.cn" target="_blank" rel="noopener">people.com.cn</a>
</li>
<li>
<span class="site-name">央视网</span>
<span class="site-note">央视新闻、视频内容、纪录片</span>
<a class="site-link" href="https://www.cctv.com" target="_blank" rel="noopener">cctv.com</a>
</li>
<li>
<span class="site-name">中国军网</span>
<span class="site-note">军事新闻、国防信息、征兵政策</span>
<a class="site-link" href="https://www.81.cn" target="_blank" rel="noopener">81.cn</a>
</li>
<li>
<span class="site-name">教育部官网</span>
<span class="site-note">教育政策、考试信息、学历认证</span>
<a class="site-link" href="https://www.moe.gov.cn" target="_blank" rel="noopener">moe.gov.cn</a>
</li>
</ul>

### 一个安全习惯

认准域名后缀 .gov.cn（中国政府网站专用）。任何让你输入身份证、银行卡的「官网」，先核对域名——仿冒网站往往在字母上做手脚。

## 11-常用工具

### 地图导航

<ul class="site-list">
<li>
<span class="site-name">百度地图</span>
<span class="site-note">道路导航、路线规划、实时路况、公交查询</span>
<a class="site-link" href="https://map.baidu.com" target="_blank" rel="noopener">map.baidu.com</a>
</li>
<li>
<span class="site-name">高德地图</span>
<span class="site-note">道路导航、路线规划、实时路况、打车入口</span>
<a class="site-link" href="https://amap.com" target="_blank" rel="noopener">amap.com</a>
</li>
<li>
<span class="site-name">腾讯地图</span>
<span class="site-note">道路导航、路线规划、实时路况、街景</span>
<a class="site-link" href="https://map.qq.com" target="_blank" rel="noopener">map.qq.com</a>
</li>
</ul>

### 天气查询

<ul class="site-list">
<li>
<span class="site-name">中国天气网</span>
<span class="site-note">官方气象数据，精准到县区，7 天预报、空气质量、生活指数</span>
<a class="site-link" href="https://www.weather.com.cn" target="_blank" rel="noopener">weather.com.cn</a>
</li>
<li>
<span class="site-name">墨迹天气</span>
<span class="site-note">15 天预报、逐小时温度、降水概率、穿衣建议</span>
<a class="site-link" href="https://www.moji.com" target="_blank" rel="noopener">moji.com</a>
</li>
<li>
<span class="site-name">和风天气</span>
<span class="site-note">国内气象数据服务，专业级预报与 API 接口</span>
<a class="site-link" href="https://dev.qweather.com" target="_blank" rel="noopener">qweather.com</a>
</li>
</ul>

## 12-全球行业精英主页

### 科技 · 商业

<ul class="elite-list">
<li><b>字节跳动 张一鸣</b>（极简文字）<a href="https://yiming.dev" target="_blank" rel="noopener">yiming.dev</a></li>
<li><b>创新工场 李开复</b>（深色大气）<a href="https://kaifulee.com" target="_blank" rel="noopener">kaifulee.com</a></li>
<li><b>微软 比尔·盖茨</b>（盖茨笔记）<a href="https://gatesnotes.com" target="_blank" rel="noopener">gatesnotes.com</a></li>
<li><b>YC Paul Graham</b>（编程思想随笔）<a href="https://paulgraham.com" target="_blank" rel="noopener">paulgraham.com</a></li>
<li><b>OpenAI Sam Altman</b>（AI 思考博客）<a href="https://blog.samaltman.com" target="_blank" rel="noopener">blog.samaltman.com</a></li>
<li><b>Basecamp DHH</b>（效率哲学）<a href="https://world.hey.com/dhh" target="_blank" rel="noopener">world.hey.com/dhh</a></li>
<li><b>美团 王兴</b>（饭否动态）<a href="https://fanfou.com/wangxing" target="_blank" rel="noopener">fanfou.com/wangxing</a></li>
<li><b>小米 雷军</b>（新浪博客）<a href="https://blog.sina.com.cn/leijun" target="_blank" rel="noopener">blog.sina.com.cn/leijun</a></li>
</ul>

### AI · 硅谷

<ul class="elite-list">
<li><b>DeepLearning.AI 吴恩达</b>（课程+观点）<a href="https://andrewng.org" target="_blank" rel="noopener">andrewng.org</a></li>
<li><b>NYU 杨立昆</b>（深度学习主页）<a href="https://yann.lecun.com" target="_blank" rel="noopener">yann.lecun.com</a></li>
<li><b>Wired 凯文·凯利</b>（技术论博客）<a href="https://kk.org" target="_blank" rel="noopener">kk.org</a></li>
<li><b>AngelList 纳瓦尔</b>（创业哲学）<a href="https://nav.al" target="_blank" rel="noopener">nav.al</a></li>
<li><b>以太坊 维塔利克</b>（加密长文）<a href="https://vitalik.ca" target="_blank" rel="noopener">vitalik.ca</a></li>
<li><b>Balaji 巴拉吉</b>（网络国家）<a href="https://balajis.com" target="_blank" rel="noopener">balajis.com</a></li>
<li><b>苹果 沃兹尼亚克</b>（极客主页）<a href="https://woz.org" target="_blank" rel="noopener">woz.org</a></li>
</ul>

### 金融 · 投资

<ul class="elite-list">
<li><b>桥水 瑞·达利欧</b>（《原则》全书）<a href="https://principles.com" target="_blank" rel="noopener">principles.com</a></li>
<li><b>伯克希尔 巴菲特</b>（致股东信）<a href="https://berkshirehathaway.com" target="_blank" rel="noopener">berkshirehathaway.com</a></li>
<li><b>橡树 霍华德·马克斯</b>（投资备忘录）<a href="https://oaktreecapital.com/insights/memo" target="_blank" rel="noopener">oaktreecapital.com/insights/memo</a></li>
<li><b>Coatue</b>（对冲基金合伙人洞察）<a href="https://coatue.com" target="_blank" rel="noopener">coatue.com</a></li>
<li><b>伊坎资本 卡尔·伊坎</b>（观点+公开信）<a href="https://carlcahn.com" target="_blank" rel="noopener">carlcahn.com</a></li>
<li><b>潘兴广场 比尔·阿克曼</b>（致股东信）<a href="https://pershingsquareholdings.com" target="_blank" rel="noopener">pershingsquareholdings.com</a></li>
<li><b>达拉斯小牛 马克·库班</b>（博客观点）<a href="https://markcuban.com" target="_blank" rel="noopener">markcuban.com</a></li>
<li><b>罗杰斯控股 吉姆·罗杰斯</b>（投资博客）<a href="https://jrogers.com" target="_blank" rel="noopener">jrogers.com</a></li>
<li><b>方舟投资 凯西·伍德</b>（研究+社交）<a href="https://ark-invest.com" target="_blank" rel="noopener">ark-invest.com</a></li>
<li><b>塔勒布 Nassim Taleb</b>（反脆弱思想）<a href="https://nassimtaleb.org" target="_blank" rel="noopener">nassimtaleb.org</a></li>
<li><b>莫尔丁 John Mauldin</b>（宏观周报）<a href="https://mauldineconomics.com" target="_blank" rel="noopener">mauldineconomics.com</a></li>
<li><b>托尼·罗宾斯</b>（财富成长）<a href="https://tonyrobbins.com" target="_blank" rel="noopener">tonyrobbins.com</a></li>
</ul>

### 财经 · 思想博客

<ul class="elite-list">
<li><b>Bill Gurley</b>（风投深度）<a href="https://abovethecrowd.com" target="_blank" rel="noopener">abovethecrowd.com</a></li>
<li><b>Ben Thompson</b>（战略科技）<a href="https://stratechery.com" target="_blank" rel="noopener">stratechery.com</a></li>
<li><b>Benedict Evans</b>（产业分析）<a href="https://ben-evans.com" target="_blank" rel="noopener">ben-evans.com</a></li>
<li><b>Fred Wilson</b>（风投评论）<a href="https://avc.com" target="_blank" rel="noopener">avc.com</a></li>
<li><b>Seth Godin</b>（营销日更）<a href="https://sethgodin.com" target="_blank" rel="noopener">sethgodin.com</a></li>
<li><b>Jason Calacanis</b>（创投评论）<a href="https://calacanis.com" target="_blank" rel="noopener">calacanis.com</a></li>
<li><b>Shane Parrish</b>（思维模型）<a href="https://farnamstreetblog.com" target="_blank" rel="noopener">farnamstreetblog.com</a></li>
<li><b>Jim Collins</b>（管理思想）<a href="https://jimcollins.com" target="_blank" rel="noopener">jimcollins.com</a></li>
<li><b>Tim Ferriss</b>（效率实验）<a href="https://tim.blog" target="_blank" rel="noopener">tim.blog</a></li>
</ul>

### 建筑 · 设计大师

<ul class="elite-list">
<li><b>吉冈德仁 Tokujin</b>（光线艺术）<a href="https://tokujin.com" target="_blank" rel="noopener">tokujin.com</a></li>
<li><b>深泽直人 Naoto</b>（无意识设计）<a href="https://naotofukasawa.com" target="_blank" rel="noopener">naotofukasawa.com</a></li>
<li><b>安藤忠雄 Tadao</b>（清水混凝土）<a href="https://tadao-ando.com" target="_blank" rel="noopener">tadao-ando.com</a></li>
<li><b>隈研吾 Kengo</b>（负建筑）<a href="https://kkaa.co.jp" target="_blank" rel="noopener">kkaa.co.jp</a></li>
<li><b>坂茂 Shigeru Ban</b>（纸建筑）<a href="https://shigerubanarchitects.com" target="_blank" rel="noopener">shigerubanarchitects.com</a></li>
<li><b>藤本壮介 Sou</b>（未来建筑）<a href="https://sou-fujimoto.com" target="_blank" rel="noopener">sou-fujimoto.com</a></li>
<li><b>扎哈·哈迪德 Zaha</b>（曲线建筑）<a href="https://zaha-hadid.com" target="_blank" rel="noopener">zaha-hadid.com</a></li>
<li><b>库哈斯 OMA</b>（理论建筑）<a href="https://oma.com" target="_blank" rel="noopener">oma.com</a></li>
<li><b>比雅克 BIG</b>（大胆建筑）<a href="https://big.dk" target="_blank" rel="noopener">big.dk</a></li>
<li><b>诺曼·福斯特</b>（高技派）<a href="https://fosterandpartners.com" target="_blank" rel="noopener">fosterandpartners.com</a></li>
<li><b>赫斯维克 Heatherwick</b>（艺术建筑）<a href="https://heatherwick.com" target="_blank" rel="noopener">heatherwick.com</a></li>
<li><b>李伯斯金 Libeskind</b>（解构）<a href="https://libeskind.com" target="_blank" rel="noopener">libeskind.com</a></li>
<li><b>奇普菲尔德</b>（极简建筑）<a href="https://davidchipperfield.com" target="_blank" rel="noopener">davidchipperfield.com</a></li>
</ul>

### 工业 · 产品设计

<ul class="elite-list">
<li><b>Karim Rashid</b>（色彩工业）<a href="https://karimrashid.com" target="_blank" rel="noopener">karimrashid.com</a></li>
<li><b>Ross Lovegrove</b>（有机设计）<a href="https://rosslovegrove.com" target="_blank" rel="noopener">rosslovegrove.com</a></li>
<li><b>Marc Newson</b>（跨界工业）<a href="https://marc-newson.com" target="_blank" rel="noopener">marc-newson.com</a></li>
<li><b>Philippe Starck</b>（民主设计）<a href="https://starck.com" target="_blank" rel="noopener">starck.com</a></li>
<li><b>Patricia Urquiola</b>（家居设计）<a href="https://patriciaurquiola.com" target="_blank" rel="noopener">patriciaurquiola.com</a></li>
<li><b>Jasper Morrison</b>（朴素设计）<a href="https://jaspermorrison.com" target="_blank" rel="noopener">jaspermorrison.com</a></li>
<li><b>Konstantin Grcic</b>（严谨工业）<a href="https://konstantin-grcic.com" target="_blank" rel="noopener">konstantin-grcic.com</a></li>
<li><b>Ron Arad</b>（结构设计）<a href="https://ronarad.com" target="_blank" rel="noopener">ronarad.com</a></li>
<li><b>Isay Weinfeld</b>（巴西空间）<a href="https://isayweinfeld.com" target="_blank" rel="noopener">isayweinfeld.com</a></li>
<li><b>佐藤大 Nendo</b>（设计工作室）<a href="https://nendo.jp" target="_blank" rel="noopener">nendo.jp</a></li>
</ul>

### 时尚

<ul class="elite-list">
<li><b>Tom Ford</b>（设计师帝国）<a href="https://tomford.com" target="_blank" rel="noopener">tomford.com</a></li>
<li><b>Victoria Beckham</b>（时装屋）<a href="https://victoriabeckham.com" target="_blank" rel="noopener">victoriabeckham.com</a></li>
<li><b>山本耀司 Yohji</b>（日式剪裁）<a href="https://yohjiyamamoto.co.jp" target="_blank" rel="noopener">yohjiyamamoto.co.jp</a></li>
<li><b>Stella McCartney</b>（可持续时尚）<a href="https://stellamccartney.com" target="_blank" rel="noopener">stellamccartney.com</a></li>
<li><b>Marc Jacobs</b>（同名品牌）<a href="https://marcjacobs.com" target="_blank" rel="noopener">marcjacobs.com</a></li>
<li><b>川久保玲 CdG</b>（先锋品牌）<a href="https://commedesgarcons.com" target="_blank" rel="noopener">commedesgarcons.com</a></li>
<li><b>DVF 冯芙丝汀宝</b>（同名品牌）<a href="https://dvf.com" target="_blank" rel="noopener">dvf.com</a></li>
<li><b>Virgil Abloh</b>（设计事务所）<a href="https://virgilabloh.com" target="_blank" rel="noopener">virgilabloh.com</a></li>
<li><b>Iris van Herpen</b>（3D 高定）<a href="https://irisvanherpen.com" target="_blank" rel="noopener">irisvanherpen.com</a></li>
<li><b>Rick Owens</b>（暗黑美学）<a href="https://rickowens.eu" target="_blank" rel="noopener">rickowens.eu</a></li>
</ul>

### 当代美术

<ul class="elite-list">
<li><b>村上隆 Murakami</b>（超扁平艺术）<a href="https://takashi-murakami.com" target="_blank" rel="noopener">takashi-murakami.com</a></li>
<li><b>Jeff Koons</b>（波普雕塑）<a href="https://jeffkoons.com" target="_blank" rel="noopener">jeffkoons.com</a></li>
<li><b>Damien Hirst</b>（概念装置）<a href="https://damienhirst.com" target="_blank" rel="noopener">damienhirst.com</a></li>
<li><b>KAWS</b>（潮流艺术）<a href="https://kawsone.com" target="_blank" rel="noopener">kawsone.com</a></li>
<li><b>Anish Kapoor</b>（空间雕塑）<a href="https://anishkapoor.com" target="_blank" rel="noopener">anishkapoor.com</a></li>
</ul>

### 作家 · 文化

<ul class="elite-list">
<li><b>Stephen King</b>（作家官网）<a href="https://stephenking.com" target="_blank" rel="noopener">stephenking.com</a></li>
<li><b>J.K. Rowling</b>（作家官网）<a href="https://jkrowling.com" target="_blank" rel="noopener">jkrowling.com</a></li>
<li><b>村上春树</b>（作家官网）<a href="https://harukimurakami.com" target="_blank" rel="noopener">harukimurakami.com</a></li>
</ul>

### 体育

<ul class="elite-list">
<li><b>LeBron James</b>（个人官网）<a href="https://lebronjames.com" target="_blank" rel="noopener">lebronjames.com</a></li>
<li><b>C 罗</b>（个人官网）<a href="https://cristianoronaldo.com" target="_blank" rel="noopener">cristianoronaldo.com</a></li>
<li><b>小威廉姆斯</b>（个人官网）<a href="https://serenawilliams.com" target="_blank" rel="noopener">serenawilliams.com</a></li>
<li><b>泰格·伍兹</b>（个人官网）<a href="https://tigerwoods.com" target="_blank" rel="noopener">tigerwoods.com</a></li>
</ul>

### 音乐 · 娱乐

<ul class="elite-list">
<li><b>Taylor Swift</b>（音乐官网）<a href="https://taylorswift.com" target="_blank" rel="noopener">taylorswift.com</a></li>
<li><b>Beyoncé</b>（音乐官网）<a href="https://beyonce.com" target="_blank" rel="noopener">beyonce.com</a></li>
<li><b>周杰伦</b>（音乐官网）<a href="https://jvrmusic.com" target="_blank" rel="noopener">jvrmusic.com</a></li>
<li><b>Rihanna</b>（音乐+商业）<a href="https://rihanna.com" target="_blank" rel="noopener">rihanna.com</a></li>
<li><b>帕丽斯·希尔顿</b>（名人门户）<a href="https://parishilton.com" target="_blank" rel="noopener">parishilton.com</a></li>
</ul>

## 13-优质博客

### 技术 · 折腾

<ul class="elite-list">
<li><b>huanhao 赖佳豪</b>（Hexo 建站、Linux 美化、效率方法）<a href="https://www.cnblogs.com/huanhao" target="_blank" rel="noopener">cnblogs.com/huanhao</a></li>
</ul>
