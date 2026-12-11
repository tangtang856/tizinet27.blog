# TiziNet27 百科知识库 (`tizinet27.blog`)

基于 **纯 HTML + 原生 CSS + 极简原生 JS** 构建的轻量级百科全书与知识库站点，围绕「首选梯子推荐」整理概念科普、传输协议解析、分流路由配置、场景推荐、阶段性排行、实测档案与跨平台使用教程。

## 核心特点

- **零构建器、零外部依赖**：无需 Node.js、npm、打包器或前端组件库，打开即渲染，确保秒开加载速度。
- **100% 标准相对路径**：所有 CSS（`css/style.css` / `../css/style.css`）、JS（`js/main.js`）、图片（`images/...`）及站内跳转链接均使用相对路径并显式指向 `.html` 文件，**本地双击 `index.html`（`file://` 协议）与线上部署均可完美加载跳转**。
- **离线可用站内检索**：`search.html` 通过相对路径加载 `js/search-data.js` 与 `js/search.js`，在 `file://` 本地打开和线上环境均支持毫秒级筛选。
- **SEO & GEO 优化**：
  - 全站配置正式域名的 `<link rel="canonical" href="https://tizinet27.blog/...">`、Open Graph 与 Twitter Card
  - 内置 `WebSite`、`Organization`、`BreadcrumbList`、`TechArticle`、`Article`、`HowTo`、`Review`、`ItemList` 与 `FAQPage` JSON-LD 结构化数据
  - 提供根目录 `sitemap.xml`、`robots.txt` 与面向生成式搜索引擎的 `llms.txt`

## 站点目录结构

```text
├── index.html                      # 首页（定位、核心栏目、分类入口、精选与近期更新）
├── about.html / contact.html / privacy.html / search.html / 404.html
├── robots.txt / sitemap.xml / llms.txt / favicon.svg
├── css/style.css                   # 全站原生响应式 CSS
├── js/
│   ├── main.js                     # 移动端导航抽屉开关（~10 行原生 JS）
│   ├── search-data.js              # 站内搜索结构化索引
│   └── search.js                   # 站内实时筛选逻辑
├── images/                         # 语义化命名的 SVG 图解与 OG 封面
├── kb/                             # 百科知识库（含 index.html, page-2.html, category/*.html 与词条）
├── recommendations/                # 推荐栏目（场景化首选梯子推荐专题）
├── rankings/                       # 排行栏目（阶段性综合对比榜单）
├── reviews/                        # 测评栏目（实测数据报告）
├── guides/                         # 使用教程（80 篇教程 + 7 页分页归档）
├── blog/                           # 博客文章（160 篇文章 + 14 页分页归档）
├── tags/                           # 标签索引与聚合页
└── _templates/                     # 纯 HTML 词条与文章模板
```

## 本地预览与上线部署

1. **本地直接双击预览（`file://` 协议）**：
   - 直接双击打开根目录 `index.html`，所有样式、图片、目录跳转与站内搜索均可正常运行。
2. **可选本地 HTTP 服务预览**：
   - 任意静态服务器（如 `npx serve .` 或 `python -m http.server`）均可直接托管。
3. **部署到 `https://tizinet27.blog`**：
   - **Cloudflare Pages / Vercel / Netlify**：无需设置构建命令（Build command 留空），输出目录设为根目录 `.`，绑定自定义域名 `tizinet27.blog` 并启用强制 HTTPS。
   - **Nginx / Caddy / 对象存储静态托管**：直接上传全部文件至站点根目录，配置 404 页面指向 `404.html`。

## 持续维护方法

新增百科词条或博客文章时，直接复制 `_templates/kb-entry.template.html` 或 `_templates/article.template.html` 至对应目录（如 `kb/` 或 `blog/`），替换标题、摘要、正文、核验日期与相对路径，并同步补充到 `js/search-data.js`、`sitemap.xml` 与 `llms.txt` 即可。
