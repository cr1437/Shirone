---
title: "zako4 update: faster, lighter on battery, with backup, install automation, and more"
published: 2026-11-22
lang: en
permalink: posts/zako4
tags:
  - Open source projects
  - Project updates
  - Shizako
category: Open source projects
draft: false
pinned: true
aiSummary: "zako4 is a two-track release: startup, list rendering and background wake-ups were reworked for speed and battery life, while app-data backup/restore, a privileged storage proxy, trusted installers with a queue, permission templates, and EXEC_SHELL automation were added. The F-Droid build still excludes self-updates, the recommended-APK downloader and proprietary AI-service presets."
---

`zako4` is not a release that only adds a few buttons.

It combines two lines of work: **performance and battery use in everyday operation**, and the tooling that had been missing for a long time — **app-data backup/restore, a privileged storage proxy, an install queue, permission templates, and an automation entry point**.

The version jumps from `zako3.x` to `zako4` because the scope is too large to describe as an ordinary point release.

## 0. What changed

| Category | Change |
| --- | --- |
| Performance | Baseline Profile now actually ships in the release APK; app-list icon cache; fixed-size list rows |
| Battery | Update checks moved to `JobScheduler`; adaptive accessibility heartbeat; less keep-alive polling; fewer redundant status probes |
| New | App data, OBB and APK backup with replace-style restore |
| New | `IStorageProxy`, including SAF streaming backups and restricted file operations |
| New | Trusted installers, APK / APK1 / XAPK / APKS queue and install history |
| New | EXEC_SHELL automation with tokens, signatures, allowlists and audit logs |
| New | Batch permission grants, revokes and importable/exportable templates |
| Fixed | Permission confirmation not taking effect, an empty app list on API 24, a reconnect NPE, shared-UID binder delivery, and more |
| Version | `versionCode 400` / `zako4`; F-Droid build is `zako4-f`; same signing certificate |

---

## 1. Startup, list rendering and background work

The performance work is not a collection of animation tweaks. It fixes three pieces of infrastructure that affect the app all the time.

### 1.1 Baseline Profile really reaches the APK

The project generated `baseline-prof.txt`, but the build disabled `CompileArtProfileTask` globally. The file was produced and then **never included**.

That is fixed. A release APK now contains:

```text
assets/dexopt/baseline.prof
```

Compose, Material3, RecyclerView and the app's own hot paths can therefore be AOT-compiled earlier, instead of spending the first launch feeding so much code through the JIT interpreter.

### 1.2 App-list icons come from a real cache

List rows used to call `loadIcon` on the main thread every time a row was bound. Filtering, refreshing or recycling rows could fetch the same icon repeatedly.

The cache key now includes at least:

```text
uid + target size
```

When a row binds, a cache hit goes straight to the UI. A miss loads asynchronously and replaces the placeholder. `RecyclerView` also uses `setHasFixedSize(true)` with fixed row height, avoiding another measure/layout pass when the content changes.

The app list should now remain steadier on slower devices and long package lists.

### 1.3 Background work runs when it needs to

Periodic background work easily becomes a battery drain. zako4 reshapes it:

- update checks moved from `AlarmManager.RTC_WAKEUP` to a persistent `JobScheduler` job, roughly every six hours and under network constraints;
- accessibility keep-alive uses an adaptive heartbeat: 60 seconds in the foreground, 5 minutes with the screen off, and 10 minutes in battery saver;
- shell keep-alive polling changed from 45 seconds to 90 seconds;
- a single failed binder probe no longer marks the whole home page as “service not running”; `onResume` recalibrates it.

The principle is simple: **wake when there is work, not merely to prove that the process still exists**.

---

## 2. App-data backup and restore

Application management now has an “app data backup and restore” entry.

It can preserve external data, OBB files and the app APK together:

```text
/sdcard/Android/data/<package>
/sdcard/Android/obb/<package>
optional base APK
```

External data is packed as `external.tar.gz` through the privileged storage proxy and streamed directly into a SAF directory selected by the user. **The app does not first create an equally large temporary archive on the device**, which matters for large applications.

Restore is not a best-effort copy over the live directory. The sequence is:

1. extract into staging;
2. validate the result;
3. stop on extraction failure without touching the original data;
4. replace top-level entries only after a successful extraction;
5. require a second confirmation before restoring;
6. report OBB or APK failures separately.

Batch backups run in order. A failed item does not stop the queue, and the job can be cancelled.

### 2.1 Why `IStorageProxy` exists

An ordinary Android app cannot read another app's `/sdcard/Android/data` directory. Building shell commands by hand is also a path-traversal and argument-injection trap.

This release exposes privileged file operations through a restricted Binder interface:

```text
listDirectory
openFile
tarDirectory
restoreTarDirectory
copy
delete
mkdir
exists
```

The server canonicalizes paths, checks an allowlist, and rejects `..`, absolute paths and out-of-root entries while extracting tar archives.

The client has four access fallbacks:

```text
privileged Binder → shell pipe → run-as (debuggable only) → content://
```

Having Shizuku permission does not automatically grant storage-proxy access. A third-party app must also be enabled on the “third-party calls” page. Every call is recorded in the audit log.

Just because an app can do something does not mean it should have that access by default.

---

## 3. Installer: complex formats without silent installs

zako4 adds trusted install sources and a batch install queue.

Supported inputs include:

```text
apk
apk1
apk.1
XAPK
APKS
```

The archive is planned as base + splits + OBB data, then written through the Shizuku service into a `PackageInstaller` session. Split selection and ordering are no longer based on guessing file names.

The policy boundary matters more than raw capability:

- external requests verify UID, package name and signing certificate;
- an untrusted source requires explicit user confirmation;
- adding a source to the trust list applies only to that package and certificate;
- every request and result is recorded in install history and the API audit log;
- batch queues can only be started from the app UI, never by an external broadcast;
- after process death the queue does not resume silently; it remains visible for the user to continue.

The usual entry point stays simple: choose “Install with Shizako” from a file manager or chat app. The difference is that source, signature and result are now traceable.

---

## 4. EXEC_SHELL: automation with a gate

EXEC_SHELL lets automation tools such as Tasker or MacroDroid run controlled shell commands.

A request must target the receiver explicitly and include:

```text
request_id
command
token
optional timeout_ms
```

The receiver checks, in order:

1. whether the sending package matches the token binding;
2. whether the bound package still has the recorded signing certificate;
3. whether the first command token is enabled in the user's allowlist;
4. whether the command contains shell metacharacters the user has not enabled;
5. and sends results only to the token-bound package.

Long-running commands execute in a foreground service instead of stretching a broadcast receiver toward an ANR. If the service cannot start, there is a fallback path with a shorter timeout and an explicit failure reason.

The default policy is deny-first. The more powerful the operation, the narrower its default access should be.

---

## 5. Batch permissions and templates

Permission management no longer requires opening one package at a time. zako4 adds multi-select operations and templates:

- grants take the union with existing permissions and never clear first;
- revokes show their impact before execution;
- each operation stores a pre-operation snapshot;
- “undo this batch” only removes what this batch added;
- three built-in templates plus custom templates;
- SAF export/import with a versioned JSON format and rename, skip or overwrite conflict handling.

This looks like an efficiency feature, but it also reduces risk. Seeing the complete impact before a batch operation is safer than repeating a dozen manual taps.

---

## 6. Older bugs fixed along the way

zako4 also fixes a set of issues across permissions, process lifecycle and older Android versions:

- the permission dialog's “Allow” not taking effect;
- the home page occasionally reporting the service as stopped;
- an empty application list on API 24;
- an application that never receives the binder after a second connection in the same process;
- shared-UID clients where only the first package received the binder;
- Android 7.x crashes and compatibility issues in modules, WebUI and onboarding;
- non-root module and WebUI working-directory fallback.

Those fixes are less visible than a new page, but they determine whether the service remains reliable across older Android releases, multiple users, shared UIDs and repeated reconnects.

---

## 7. F-Droid build: capability with boundaries

The GitHub build remains the full `zako4`. The F-Droid build is `zako4-f`: it shares the core functionality but disables entries that do not fit that distribution channel:

- no in-app self-update;
- no handoff to a third-party recommended-APK downloader;
- no built-in proprietary AI-service presets;
- no third-party update proxy;
- no `REQUEST_INSTALL_PACKAGES` declaration.

The new zako4 installer is still available for **explicit user-selected local files**. External callers are checked by UID and signature, and untrusted callers require confirmation. It is not a background downloader and it is not a self-update path.

Backup, storage proxy, install queue, automation and batch permissions remain available in both builds.

---

## 8. Verification and version

zako4 was validated with:

- release / R8 builds;
- manager debug compilation and the complete JVM unit-test suite;
- tests for install policy, queue state, XAPK/APKS planning, automation policy, storage paths and tar round trips;
- a F-Droid-variant release build and checks against the final APK manifest;
- checks that `baseline.prof` and `rish_shizuku.dex` are present and that the old placeholder APK is absent;
- build checks that self-update, recommended-APK downloads and proprietary AI-service entries are disabled in the F-Droid build.

Version information:

| Item | Value |
| --- | --- |
| versionCode | `400` |
| GitHub build | `zako4` |
| F-Droid build | `zako4-f` |
| Minimum Android | API 24 |
| Signing | Same certificate as zako3.19; can be installed as an update |

If you are upgrading from zako3.19 and the service is running, you can install over it without activating again. On first launch, the new backup, installer and automation sections are worth a look.

The goal of zako4 is not simply to contain more features. It is to make those features part of one system with explicit boundaries, audit logs and honest failure results.

See you in zako4.
