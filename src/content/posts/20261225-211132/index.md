---
title: "网站ui更新"
published: 2026-12-25
description: "早就要改了，一直鸽"
image: ""
tags:
  - 博客
  - blog
category: "博客"
draft: false
lang: ""
aiSummary: 网站更新了手机端与电脑端界面：手机端去掉原有玻璃控件，改为平面化布局，用页面底色加纹理画布以减少负担；电脑端采用全屏壁纸、滚动缩放动画与鼠标视差，并未引入GSAP。两端排版思路均受番茄主理人博客启发，作者称改后网站流畅不少。
---
# 网站ui更新了
这次更新手机端和电脑端的界面都不一样，毕竟手机太小了，为了保证可读性以及美观性，肯定不能和电脑一样，博客美化是看了*番茄主理人*的博客从而获得启发，说实话，他的电脑端是真的好，动画非常的不错，但是鉴于可读性，我没有像他一样用“mmz”风格动画
## 手机端
手机端我去掉了之前的神秘玻璃控件，换成了统一的平面化，为了减少负担，背景由*页面底色+纹理画布*构成，
最早的时候我还想加一些动画，但是我后来发现这样太花里胡哨了，可读性很低，之后就参照了*番茄主理人*的排版，写下了现在这一个版本

配置在`siteConfig.ts`
``` ts
texture: {
  enable: true,
  defaultPreset: "starlight",
  defaultOpacity: 0.12,
  allowMotion: true,
},
```
然后在`Layout.astro`里渲染画布
``` astro
{textureEnabled && (
  <div
    id="m3e-texture-canvas"
    class="fixed inset-0 pointer-events-none -z-20 transition-opacity duration-500"
    aria-hidden="true"
  ></div>
)}
```
核心css放在`textures.css`
```css
#m3e-texture-canvas {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: -20;
  opacity: var(--texture-opacity, 0.12);
}

html[data-texture-preset="starlight"] #m3e-texture-canvas {
  background: linear-gradient(135deg, var(--primary), var(--secondary), var(--tertiary));
  mask-image: url("data:image/svg+xml,..."); /* 完整 SVG 见源码，文中不要截断照抄 */
  mask-size: 140px 140px;
  mask-repeat: repeat;
  animation: m3e-texture-starlight-float 16s ease-in-out infinite;
}
```
首页要在`MobileHomeProfile.astro`里面隐藏Banner
```css
@media (max-width: 1023.98px) {
  html[data-wallpaper-mode][data-fullscreen-layout]
  body[data-current-page="home"][data-banner-top-app-bar]
  #banner-wrapper {
    display: none;
  }

  html[data-wallpaper-mode][data-fullscreen-layout]
  body[data-current-page="home"][data-banner-top-app-bar]
  #main-layout {
    top: 5rem;
  }
}
```
我还把侧栏的宽度改小了，不然碍着界面了，以及补上了侧栏回退动画
## 电脑端
电脑端就和手机端很不一样，因为屏幕足够大，所以用了全屏壁纸以及缩放动画，最早是用*番茄主理人*写的**mmz**风格动画，后来发现要读个文章好费劲，就改成现在的ui排版以及普通的ui缩放

![屏幕截图 2026-12-26 105231](./2026-12-26-105231.webp)

里面没有引入任何的GSAP动画库
相关配置依旧在`siteConfig.ts`
```ts
wallpaperMode: {
  defaultMode: "fullscreen",
  fullscreen: {
    layout: "hero",
  },
},

banner: {
  src: "assets/images/wallpaper/shirone-hero.jpg",
  position: "center",
},
```
**缩放动画在**
`DesktopHomeMagazine.astro`的脚本只在电脑端首页生效：滚动时计算 `--hero-p`，范围从`0`到`1`，滚动区间是 `0–85vh`
```js
const heroP = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)));
root.style.setProperty("--hero-p", heroP.toFixed(3));
```
CSS 用这个变量同时控制画框、圆角和虚化
```css
html[data-home-motion="active"] #banner-wrapper.banner-stage {
  clip-path: inset(
    calc(var(--hero-p) * 8vh)
    calc(var(--hero-p) * 10vw)
    round calc(var(--hero-p) * 1.75rem)
  );
}

html[data-home-motion="active"] .banner-stage__image {
  filter: blur(calc(var(--hero-p) * 8px));
}

html[data-home-motion="active"] body[data-current-page="home"] #main-layout {
  top: calc(100vh + 85vh);
}
```
**鼠标视差**
这个很重要，不然你会发现操作起来很僵硬
```css
.banner-stage__media {
  translate: calc(var(--hero-px) * -6px) calc(var(--hero-py) * -6px);
}

.banner-stage__copy--home {
  translate: calc(var(--hero-px) * 3px) calc(var(--hero-py) * 3px);
}
```
下面有精选图片框，这个也是仿照*番茄主理人*的排版，说实话，真的好看~~比起我之前的扎啤ui排版来看~~
## 结尾
我对这次改动非常的满意，让我的网站流畅了不少，现在天气真的很冷，主要是很潮湿

![屏幕截图](./screenshot-20261226-110440.webp)

简直要了我的老命，我手指现在非常不利索，打字都很僵硬(比如现在)
## 特别鸣谢
感谢[番茄主理人](https://blog.fqzlr.top/)提供的思路以及排版

感谢DeepSeek和Gemini的技术支持