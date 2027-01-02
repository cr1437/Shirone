---
title: "Android 17 上无线调试找不到端口：Shizako 的三层兜底"
published: 2027-01-02
description: "Android 17 禁止 App 域读取 /proc 后，无线调试端口更难找了。记录 Shizako 用三路竞速、bind 占用扫描和强制刷新做的三层兜底。"
image: "./cover.webp"
tags: [Shizako, Android, 无线调试, 开源]
category: 开源项目
draft: false
lang: ""
aiSummary: "这篇笔记记录 Shizako 在 Android 17（API 37）上解决无线调试端口找不到的思路：App 域读 /proc 被 SELinux 拦截后，改用 mDNS、经典端口与本机扫描三路并发竞速，并加入 bind 占用扫描和强制刷新 adbd 作为兜底，整体扫描预算控制在约 11 秒内。"
---

# Android 17 上无线调试找不到端口：Shizako 的三层兜底

在 Shizako 里，无线调试一直有个挺烦人的问题：mDNS 发现不稳定，经常超时，或者返回一个已经失效的旧端口。

以前还可以读 `/proc/net/tcp{,6}` 兜个底，筛出 `shell`、`root`、`system` 的监听端口再逐个验证。但到了 Android 17（API 37），App 域读 `/proc` 直接被 SELinux 拒了，这条路也用不了。

所以后来在 `manager/.../starter/ServiceStartHelper.kt` 和 `adb/LocalAdbPortScanner.kt` 里做了一套多层兜底，尽量把端口找回来。

## 怎么找的

无线调试显示已开启时，会跑 `raceForWirelessPort` 做三路并发竞速。首先是 mDNS，解析 `_adb-tls-connect._tcp`，最多等 6 秒，它一旦成功就立刻取消后面的扫描。其次是经典端口，通过 `getLiveAdbTcpPort()` 拿候选端口，再用 `AdbHandshakeProbe` 校验一遍，避免 `5555` 被其它本地服务占着的时候误判。最后是本机端口扫描，由 `LocalAdbPortScanner.findAdbPort()` 执行，先尝试读 `/proc/net/tcp{,6}`，从里面筛出 `shell`、`root`、`system` 的监听端口逐个做 ADB 握手；如果 `/proc` 被 SELinux 拒绝，或者按 `/proc` 没找到可用端口，就退到 ephemeral 端口的 bind 占用扫描，开 32 个线程，预算约 10.5 秒，最多对 16 个开放端口做握手探测，整个扫描控制在约 11 秒内，外层总超时 11.5 秒。

如果无线调试明明开着，但三路竞速全没找到端口，就会尝试强制刷新。只要持有 `WRITE_SECURE_SETTINGS` 权限，就把 `adb_wifi_enabled` 置 `0`，等一下再置回 `1`，让 adbd 重建 TLS 监听、重新注册 mDNS，然后再跑一遍上面的三路竞速。

如果系统显示无线调试没开，就走 `resolveFallbackPort`，先按顺序试经典 ADB 端口，找不到再走一遍本机端口扫描，里面同样带着 bind 扫描兜底。

## 一些说明

这些兜底都是有预算的尽力而为。设备极端慢、或者端口超出扫描预算的话，扫不到还是会失败，不会无限扫描，也不会连外网。强制刷新依赖 `WRITE_SECURE_SETTINGS`，没有这个权限的时候，只能靠三路发现和本机扫描。

安全这边也没有妥协，找到端口之后仍然由 `AdbStarter` 做 TLS 和配对密钥校验，兜底不会放宽任何授权检查。

另外说一下验证情况：目前代码注释里记的验证是在 API 37 模拟器上跑的，确认了 `/proc` 受限时的表现和 bind 扫描速度。真机重启、切 Wi-Fi 后的强制刷新场景，还没在真机上专门复现验证过。

相关代码在 [cr1437/Shizako](https://github.com/cr1437/Shizako) 的 `ServiceStartHelper.kt` 和 `LocalAdbPortScanner.kt`。
