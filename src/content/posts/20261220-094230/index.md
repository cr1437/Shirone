---
title: "网站上线评论系统"
published: 2026-12-20
description: "评论系统之前一直想搞来着"
image: ""
tags:
  - 分享
  - 博客
  - 教程
category: "教程"
draft: false
lang: ""
aiSummary: 网站上线评论系统，作者因服务器已部署其他东西，改用Giscus接入GitHub Discussions，免费免服务器；原生输入框风格违和已统一。文中给出部署步骤
---
# 网站上线了评论系统
之前一直想添加评论系统来着，当时网上一直都说要服务器，但是我的服务器已经部署了其他东西，空悲切，之后发现有个叫Giscus的东西，可以把GitHub Discussions接入我的评论系统，那太好了呀，免费谁不要！
他原生的输入框放在我的网站太违和了，黑麻麻一片，之后就改成了统一风格
后续网站应该会有一个大重构！敬请期待
## 如果你也要部署，look me
你要先开启你的GitHub Discussions，然后使用默认的 Announcements 分类，之后在github上面安装giscus app，怎么安装?  ~~这都不会，你还是别部署了！~~ 打开(https://github.com/apps/giscus)，正常安装就行了，记得勾选`Only select repositories`，之后就是博客评论配置了，我以我这个网站为例(Astro),修改src/config/commentConfig.ts文件```
```ts
enable: true,
provider: "giscus",
lazy: true,
giscus: {
  repo: "OWNER/REPO",
  repoId: "<REPO_ID>",
  category: "Announcements",
  categoryId: "<CATEGORY_ID>",
  mapping: "pathname",
  strict: false,
  reactionsEnabled: true,
  inputPosition: "bottom",
  theme: { light: "light", dark: "dark" },
  lang: "auto",
  scriptUrl: "https://giscus.app/client.js",
}
```
最好自托管 Giscus 前端脚本，先在https://giscus.app/client.js 下载到 public/giscus/client.js，之后把脚本里面的
```js
https://giscus.app
```
改成
```ts
scriptUrl: "/giscus/client.js"
```
核心思路就是这样
```ts
function load(wrapper, attempt = 0) {
  if (wrapper.querySelector(".giscus")) return;

  const script = document.createElement("script");
  // 设置 repo、repoId、category、categoryId、theme 等 data 属性
  script.src = "/giscus/client.js";

  let finished = false;

  const retry = () => {
    if (finished) return;
    finished = true;
    script.remove();

    const delay = Math.min(1000 * 2 ** attempt, 8000);
    setTimeout(() => {
      if (wrapper.isConnected && !wrapper.querySelector(".giscus")) {
        load(wrapper, attempt + 1);
      }
    }, delay);
  };

  script.addEventListener("error", retry);
  script.addEventListener("load", () => {
    if (wrapper.querySelector(".giscus")) {
      finished = true;
      wrapper.dataset.giscusLoaded = "true";
    } else {
      retry();
    }
  });

  const timeout = setTimeout(retry, 12000);
  wrapper.appendChild(script);
}
```
如果是其他的博客主题，你可用官方的嵌入脚本
```html
<script src="https://giscus.app/client.js"
  data-repo="OWNER/REPO"
  data-repo-id="<REPO_ID>"
  data-category="Announcements"
  data-category-id="<CATEGORY_ID>"
  data-mapping="pathname"
  data-strict="0"
  data-reactions-enabled="1"
  data-input-position="bottom"
  data-theme="preferred_color_scheme"
  data-lang="zh-CN"
  crossorigin="anonymous"
  async>
</script>
```
## 结尾
之后就好了，大胆搞起来
这篇文章是我用ai写的小工具发布的

![屏幕截图](./screenshot-20261220-112740.webp)

这篇就这样吧，现在大早上的，闲的没事做就写了这个，现在广东好冷，我要去看番了，晚点就要去学校了，再见