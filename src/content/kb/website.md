---
title: 网站
category: 个人
summary: 建站与运维记录：Astro 7 静态站的技术选型、目录结构、三栏布局、部署链路与地图嵌入方案。
order: 16
tags: [网站, 部署, Astro, 运维]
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
