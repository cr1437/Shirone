---
title: Website online comment system
published: 2026-12-20
lang: en
permalink: posts/20261220-094230
description: I have always wanted to build a comment system.
tags:
  - share
  - blog
  - Tutorial
category: Tutorial
draft: false
aiSummary: The website has launched a comment system. Since other things have been deployed on the server, the author switched to using Giscus to access GitHub Discussions, which is free and server-free; the inconsistent styles of the native input boxes have been unified. Deployment steps are given in the article
image: ""
---

# The website has launched a comment system
I have always wanted to add a comment system. At that time, people on the Internet kept saying that I needed a server, but my server had already deployed other things. I was so disappointed. Then I found a thing called Giscus, which can connect GitHub Discussions to my comment system. That would be great. Who doesn’t want it for free?
His native input box was too incongruous when placed on my website. It was dark and messy. Later, it was changed to a unified style.
There should be a major reconstruction of the website in the future! Stay tuned
## If you also want to deploy, look me
You need to open your GitHub Discussions first, then use the default Announcements category, and then install the giscus app on GitHub. How to install it? ~~You don’t know how to do this, so you better not deploy it! approximately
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
It is best to self-host the Giscus front-end script. First download it to public/giscus/client.js at https://giscus.app/client.js, and then add the
```js
https://giscus.app
```
Change to
```ts
scriptUrl: "/giscus/client.js"
```
The core idea is this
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
For other blog themes, you can use the official embed script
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
##End
It'll be fine after that, just do it boldly
This article was published using a gadget I wrote using AI

![Screenshot](./screenshot-20261220-112740.webp)

That’s it for this article. It’s early in the morning and I have nothing to do so I wrote this. It’s so cold in Guangdong now. I have to go watch some movies. I’ll go to school later. Goodbye.