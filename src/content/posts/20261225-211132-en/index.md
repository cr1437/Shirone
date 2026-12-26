---
title: Website ui update
published: 2026-12-25
lang: en
permalink: posts/20261225-211132
description: It's been a long time since I changed it, I've always been a fan
tags:
  - blog
  - blog
category: blog
draft: false
aiSummary: "The website has updated the mobile and computer interfaces: the mobile version has removed the original glass controls and changed to a flat layout, using the page background color and textured canvas to reduce the burden; the computer version uses full-screen wallpaper, scrolling zoom animation and mouse parallax, and does not introduce GSAP. The layout ideas at both ends were inspired by the Tomato manager’s blog. The author said that the modified website is much smoother."
image: ""
---

# Website ui updated
The interface of the mobile version and the computer version of this update are different. After all, the mobile phone is too small. In order to ensure readability and beauty, it must not be the same as the computer. The blog beautification was inspired by reading the blog of *Tomato manager*. To be honest, his computer version is really good and the animation is very good. However, in view of the readability, I did not use the "mmz" style animation like him.
## Mobile version
On the mobile phone, I removed the previous mysterious glass control and replaced it with a unified flatness. In order to reduce the burden, the background is composed of *page background color + textured canvas*.
At the beginning, I wanted to add some animations, but I later found that this was too fancy and the readability was very low. Then I followed the layout of *Tomato Manager* and wrote the current version.

Configured in 
``` ts
texture: {
  enable: true,
  defaultPreset: "starlight",
  defaultOpacity: 0.12,
  allowMotion: true,
},
```
Then render the canvas in 
``` astro
{textureEnabled && (
  <div
    id="m3e-texture-canvas"
    class="fixed inset-0 pointer-events-none -z-20 transition-opacity duration-500"
    aria-hidden="true"
  ></div>
)}
```
The core css is placed in 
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
The homepage should hide Banner in 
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
I also reduced the width of the sidebar, otherwise it would hinder the interface, and added a sidebar rollback animation.
## Computer version
The computer version is very different from the mobile version. Because the screen is large enough, full-screen wallpapers and zoom animations are used. The first was the **mmz** style animation written by *Tomato manager*. Later, I found that it was difficult to read an article, so I changed it to the current UI layout and ordinary UI zoom.

![Screenshot 2026-12-26 105231](./2026-12-26-105231.webp)

There is no GSAP animation library introduced in it.
The relevant configuration is still in 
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
**Zoom animation in**
The script of  only takes effect on the computer homepage:  is calculated when scrolling, ranging from  to , and the scrolling interval is 
```js
const heroP = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.85)));
root.style.setProperty("--hero-p", heroP.toFixed(3));
```
CSS uses this variable to control the frame, rounded corners and blur at the same time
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
**Mouse Parallax**
This is very important, otherwise you will find that the operation is very stiff.
```css
.banner-stage__media {
  translate: calc(var(--hero-px) * -6px) calc(var(--hero-py) * -6px);
}

.banner-stage__copy--home {
  translate: calc(var(--hero-px) * 3px) calc(var(--hero-py) * 3px);
}
```
There is a selected picture frame below. This one is also modeled after the layout of *Tomato Manager*. To be honest, it’s really nice~~ compared to my previous draft beer UI layout~~
##End
I am very satisfied with this change, which makes my website smoother. The weather is really cold now, mainly because it is very humid.

![Screenshot](./screenshot-20261226-110440.webp)

It's killing me. My fingers are very awkward and my typing is very stiff (like now)
## Special thanks
Thanks to [Tomato Manager](https://blog.fqzlr.top/) for providing ideas and layout

Thanks to DeepSeek and Gemini for their technical support