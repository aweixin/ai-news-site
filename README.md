# AI News Hub

一个用 **Astro** 搭建的 SEO 友好型 AI 资讯站点。完全静态，免费托管在 Netlify，无需服务器。

> 站点语言：英文 | 核心领域：AI / 人工智能 | 托管：Netlify

---

## 快速上手

```bash
npm install        # 安装依赖
npm run dev        # 本地预览（localhost:4321）
npm run build      # 构建静态文件到 dist/
```

---

## 站点结构

```
src/
├── content/blog/           ← 写文章的地方（.md 文件）
├── pages/
│   ├── index.astro         ← 首页（分类导航 + 最新文章 + 邮件订阅 CTA）
│   ├── blog/index.astro    ← 文章列表（可按分类筛选）
│   ├── blog/[...slug].astro ← 文章详情页（JSON-LD 结构化数据）
│   ├── about.astro         ← 关于我们
│   ├── contact.astro       ← 联系我们
│   ├── privacy.astro       ← 隐私政策
│   └── terms.astro         ← 使用条款
├── layouts/BlogPost.astro  ← 文章页面布局
├── components/
│   ├── BaseHead.astro      ← 全局 SEO 头部（JSON-LD + OG + Twitter Card）
│   ├── Header.astro        ← 顶部导航（含分类链接）
│   └── Footer.astro        ← 页脚（含隐私/条款链接）
├── consts.ts               ← 改这里：站点名、分类、标语
└── styles/global.css       ← 全局样式
```

---

## 如何写一篇新文章

在 `src/content/blog/` 下新建 `.md` 文件：

```markdown
---
title: 'Your Article Title (under 60 chars for SEO)'
description: 'A compelling 150-160 character description for Google search results.'
pubDate: 2026-08-01
category: 'ai-tools'
tags: ['keyword-1', 'keyword-2', 'keyword-3']
author: 'AI News Hub'
---

文章内容用 Markdown 写...
```

**分类可选值**（`src/consts.ts` 可自定义）：
`ai-tools` | `chatgpt` | `ai-for-business` | `ai-news` | `ai-learn`

---

## SEO 配置

- ✅ **Sitemap** 自动生成（`sitemap-index.xml`）
- ✅ **JSON-LD Article schema** — 每篇文章自动注入，Google 富摘要
- ✅ **Open Graph / Twitter Card** — 社交分享带封面
- ✅ **Canonical URL** — 每页自动设置
- ✅ **RSS Feed** — `rss.xml` 自动更新

### ⚠️ 上线前必须改

| 文件 | 内容 |
|------|------|
| `astro.config.mjs` | `site: 'https://ainewshub.com'` → 你的真实域名 |
| `src/consts.ts` | 站点名、分类、标语 |
| `src/pages/privacy.astro` | 邮箱改成你的 |
| `src/pages/terms.astro` | 按需要修改 |

---

## 部署到 Netlify（免费）

### 方式一：GitHub 连接（推荐）

1. 把项目推送到 GitHub 仓库
2. 登录 [Netlify](https://app.netlify.com) → **Add new site** → **Import from Git**
3. 选仓库，Netlify 自动识别 Astro
4. 部署完成 → 获得 `xxx.netlify.app`
5. 后台绑定自己的域名（$10/年）

### 方式二：拖拽部署

```bash
npm run build
```

把 `dist/` 拖到 [Netlify Drop](https://app.netlify.com/drop) 即可。

> **推荐方式一**，每次 push 自动部署。

---

## 接入 Google AdSense

1. 站点上线 + 有 15-30 篇文章后申请
2. 申请通过，Google 给一段代码
3. 粘贴到 `src/components/BaseHead.astro`
4. 重新 build → 部署

---

## 提交到 Google Search Console

1. 去 [Google Search Console](https://search.google.com/search-console)
2. 添加站点
3. 提交 sitemap：`https://你的域名/sitemap-index.xml`
4. 每次发新文章手动提交 URL 加速收录

---

## 下一步

1. 写 5-10 篇长尾关键词文章
2. 买个 .com 域名（$10/年）
3. Netlify 绑定域名
4. 提交到 Google Search Console
5. 30+ 文章后申请 AdSense
