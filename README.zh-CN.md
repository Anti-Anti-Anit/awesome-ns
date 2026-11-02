# Awesome NS [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

[English](README.md) · **简体中文**

![Projects](https://img.shields.io/badge/projects-305-brightgreen)
![Stars](https://img.shields.io/badge/stars-186167-yellow)
![Updated](https://img.shields.io/badge/updated-2026-11-02-blue)

> 收录 GitHub 上所有 **star 数 > 30** 的 Nintendo Switch / Switch 2 相关项目，覆盖自制固件、漏洞破解、模拟器、homebrew、转储打包工具、金手指、Amiibo、手柄与串流生态。

- 共 **305** 个项目，合计 **186,167** star
- 数据同步于 2026-11-02，其中 15 个仓库已归档（🪦），132 条由脚本自动收录（🆕）
- 表格按 star 数排序；GitHub Actions 每 24 小时自动采集新仓库、分类并刷新 star 数

## 目录

- [🧬 自制固件与引导链](#-自制固件与引导链)
- [🔓 漏洞与破解](#-漏洞与破解)
- [🆕 Switch 2 专区](#-switch-2-专区)
- [🎮 PC / 移动端模拟器](#-pc--移动端模拟器)
- [🕹️ Switch 上的移植与重编译](#-switch-上的移植与重编译)
- [🧩 sysmodule、覆盖层与存档](#-sysmodule覆盖层与存档)
- [📦 转储、打包与文件系统](#-转储打包与文件系统)
- [🧪 金手指、60FPS 与补丁](#-金手指60fps-与补丁)
- [🎨 MOD 与反编译](#-mod-与反编译)
- [🧿 Amiibo 与 NFC](#-amiibo-与-nfc)
- [🎛️ 手柄与输入](#-手柄与输入)
- [📡 串流与远程](#-串流与远程)
- [🌐 联机与账号](#-联机与账号)
- [📺 原生应用与商店](#-原生应用与商店)
- [🛠️ 开发库与文档](#-开发库与文档)
- [📚 教程与资料](#-教程与资料)

### 🧬 自制固件与引导链

Atmosphere、hekate、Homebrew Launcher 以及整合包与固件工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Atmosphere-NX/Atmosphere](https://github.com/Atmosphere-NX/Atmosphere) | 20,275 | 主流 Switch 自制固件 |
| [CTCaer/hekate](https://github.com/CTCaer/hekate) | 8,948 | 带图形界面的引导器，可启动载荷与双系统 |
| [THZoria/NX_Firmware](https://github.com/THZoria/NX_Firmware) | 4,874 | 各版本系统固件镜像存档 |
| [XorTroll/Goldleaf](https://github.com/XorTroll/Goldleaf) | 3,051 | 安装 NSP、管理标题的多功能工具 |
| [AtlasNX/Kosmos](https://github.com/AtlasNX/Kosmos) 🪦 | 2,093 | 一体化 CFW 整合包（已归档） |
| [Team-Neptune/DeepSea](https://github.com/Team-Neptune/DeepSea) 🪦 | 2,021 | 一体化 CFW 整合包（已归档） |
| [HamletDuFromage/aio-switch-updater](https://github.com/HamletDuFromage/aio-switch-updater) | 1,615 | 在主机上一键更新 CFW、金手指与固件 |
| [switchbrew/nx-hbmenu](https://github.com/switchbrew/nx-hbmenu) | 1,407 | 官方 Homebrew 启动菜单 |
| [NaGaa95/sphaira](https://github.com/NaGaa95/sphaira) | 919 | 界面更现代的第三方 homebrew 启动器 |
| [rashevskyv/4IFIR](https://github.com/rashevskyv/4IFIR) 🆕 | 498 | Guide for using 4IFIR - ultimate CFW for overlocking Nintendo Switch |
| [CatcherITGF/NX-Venom](https://github.com/CatcherITGF/NX-Venom) 🆕 | 427 | The ultimate all-in-one bundle for overclocking Nintendo Switch devices running Atmosphere CFW |
| [switchbrew/nx-hbloader](https://github.com/switchbrew/nx-hbloader) | 416 | 负责加载 NRO 程序的宿主进程 |
| [hanai3Bi/Switch-OC-Suite](https://github.com/hanai3Bi/Switch-OC-Suite) 🆕 | 359 | Overclocking suite for Nintendo Switch devices running Atmosphere CFW |
| [Switch-Bros/Switch-Firmware](https://github.com/Switch-Bros/Switch-Firmware) | 234 | 另一份系统固件镜像存档 |
| [mologie/nxboot](https://github.com/mologie/nxboot) 🆕 | 197 | NXBoot is a Tegra (Nintendo Switch) payload injector for iOS and macOS devices. |
| [vncsmnl/GNX](https://github.com/vncsmnl/GNX) 🆕 | 176 | 🎮 Brazilian All-in-One CFW package for the Nintendo Switch. |
| [Atmosphere-NX/Atmosphere-libs](https://github.com/Atmosphere-NX/Atmosphere-libs) 🆕 | 173 | A collection of C++ libraries for development of system modules for the Nintendo Switch. |
| [shadowninja108/exlaunch](https://github.com/shadowninja108/exlaunch) | 168 | 向游戏进程注入 C/C++ 代码的框架 |
| [AfterHrs/prodkeys](https://github.com/AfterHrs/prodkeys) | 153 | 各固件版本的 prod.keys 收集 |
| [prayerie/CrystalRCM](https://github.com/prayerie/CrystalRCM) 🆕 | 130 | Native macOS Nintendo Switch payload launcher GUI which requires no dependencies |
| [rajkosto/ChoiDujour](https://github.com/rajkosto/ChoiDujour) | 125 | 把官方固件更新包转成可安装镜像 |
| [blawar/goldbricks](https://github.com/blawar/goldbricks) | 114 | Goldleaf 的社区延续分支 |
| [CaramelDunes/prodinfo_gen](https://github.com/CaramelDunes/prodinfo_gen) 🆕 | 94 | A Nintendo Switch payload that can generate minimal, console-unique, PRODINFO files. |
| [fraxalotl/SwitchScript](https://github.com/fraxalotl/SwitchScript) 🆕 | 66 | A script to download the latest Hekate/Nyx, Atmosphere, and SigPatches, and set the correct .ini's and payloads etc. |
| [Atmosphere-NX/hac2l](https://github.com/Atmosphere-NX/hac2l) | 58 | hactool 的新一代重写版本 |
| [mlemiam/Vanillatmosphere](https://github.com/mlemiam/Vanillatmosphere) 🆕 | 42 | A truly atmosphere cfw vanilla pack for the Nintendo switch  |
| [kingkundo/super-payload-launcher](https://github.com/kingkundo/super-payload-launcher) 🆕 | 34 | A new, pretty, simple, cross-platform GUI-based tool for injecting payloads onto your Switch to boot into Atmosphere, Hekate, Android etc! Available for Windows, MacOS and Linux. |

### 🔓 漏洞与破解

Fusée Gelée、载荷注入器、WebKit 工具包与 Switch 2 的 ns2jb 类漏洞。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [eliboa/TegraRcmGUI](https://github.com/eliboa/TegraRcmGUI) | 2,329 | Fusée Gelée 载荷注入的 Windows 图形界面 |
| [MenosGrante/Rekado](https://github.com/MenosGrante/Rekado) | 1,345 | 载荷启动器与序列号查询，判断能否软破 |
| [reswitched/pegaswitch](https://github.com/reswitched/pegaswitch) 🪦 | 938 | 早期 WebKit 漏洞利用工具包（已归档） |
| [DavidBuchanan314/NXLoader](https://github.com/DavidBuchanan314/NXLoader) | 561 | 从原生 Android 触发 Fusée 的漏洞利用 App |
| [Ginurx/fusee_gelee_explained_in_chinese](https://github.com/Ginurx/fusee_gelee_explained_in_chinese) | 222 | Fusée Gelée 漏洞原理中文详解 |
| [LiveOverflow/lo_nintendoswitch](https://github.com/LiveOverflow/lo_nintendoswitch) 🆕 | 212 | Some of my PoC stuff for the Nintendo Switch |
| [atlas44/web-fusee-launcher](https://github.com/atlas44/web-fusee-launcher) | 179 | 浏览器里直接发送 Fusée 载荷 |
| [rajkosto/TegraRcmSmash](https://github.com/rajkosto/TegraRcmSmash) | 163 | fusee-launcher 的 C++ 重实现 |
| [nh-server/fusee-interfacee-tk](https://github.com/nh-server/fusee-interfacee-tk) 🪦 | 148 | macOS 上的载荷注入工具（已归档） |
| [DialingSpoon527/seedsow-lua-editor](https://github.com/DialingSpoon527/seedsow-lua-editor) | 143 | seedsow 演示漏洞的 Lua 导出与编辑器 |
| [rajkosto/memloader](https://github.com/rajkosto/memloader) 🆕 | 123 | fusee payload that loads payloads from microsd/USB and boots them on the AArch64 CPU of the Nintendo Switch |
| [DavidBuchanan314/fusee-nano](https://github.com/DavidBuchanan314/fusee-nano) | 98 | 极简 Fusée 重实现，可跑在便宜路由器上 |
| [mhzsajan/ns2jb](https://github.com/mhzsajan/ns2jb) | 83 | Switch 2 文件系统越狱 ns2jb 的重制版 |
| [DavidBuchanan314/fusee-lede](https://github.com/DavidBuchanan314/fusee-lede) | 55 | 把廉价路由器改造成 Fusée 载荷注入器 |
| [atlas44/sam-fusee-launcher](https://github.com/atlas44/sam-fusee-launcher) 🆕 | 54 | Fusee Launcher for the SparkFun SAMD21 breakout boards |
| [rajkosto/briccmii](https://github.com/rajkosto/briccmii) 🆕 | 50 | fusee payload that corrupts (or fixes) the first byte of every BCT's pubkey in BOOT0 of a Nintendo Switch. |
| [cpypwn/elf2jb](https://github.com/cpypwn/elf2jb) | 38 | 在已越狱 PS5 上运行 ns2jb 宿主 |
| [NX2-Homebrew-Research/nx2-jailbreak-bootstrapper](https://github.com/NX2-Homebrew-Research/nx2-jailbreak-bootstrapper) | 35 | Switch 2 23.0.1 的 USB-C 越狱引导工具 |

### 🆕 Switch 2 专区

第二代主机的模拟器、破解、手柄驱动与硬件配件。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Djihads80/Eglantine](https://github.com/Djihads80/Eglantine) | 2,146 | 极早期的 Switch 2 模拟器 |
| [0xNikilite/oboromi](https://github.com/0xNikilite/oboromi) | 1,403 | Switch 2 模拟器概念验证 |
| [pound-emu/pound](https://github.com/pound-emu/pound) | 1,235 | 同时面向 Switch 1 与 2 的开源模拟器 |
| [misshexa66/OunceCake](https://github.com/misshexa66/OunceCake) 🆕 | 564 | Tool to dump unencrypted romFS and exeFS for Switch 2 games |
| [NVNTLabs/switch2-SDEX2M2](https://github.com/NVNTLabs/switch2-SDEX2M2) | 537 | Micro SD Express 转 M.2 NVMe 的扩展板 |
| [8borane8/s2pipe](https://github.com/8borane8/s2pipe) | 120 | 家里自托管的 Switch 2 云游戏方案 |
| [shuffle2/nx2elf](https://github.com/shuffle2/nx2elf) | 115 | 把 Switch 2 可执行文件转换成 ELF |
| [a55uka/nup](https://github.com/a55uka/nup) | 114 | 未加密 NX 二进制容器的 clean-room 格式 |
| [heydemoura/EglantinePS5](https://github.com/heydemoura/EglantinePS5) 🆕 | 103 | VERY experimental Nintendo Switch 2 emulator port for PS5 |
| [OZORDI/JoyCon2Mac](https://github.com/OZORDI/JoyCon2Mac) | 88 | 在 macOS 上驱动 Joy-Con 2 |
| [JoeGeC/joycon2android](https://github.com/JoeGeC/joycon2android) | 66 | 在 Android 上全局使用 Joy-Con 2 |
| [dougchansan/ns2-savekit](https://github.com/dougchansan/ns2-savekit) | 59 | 通过 ns2jb 会话读写 Switch 2 存档并注入 Lua |
| [Nohzockt/Switch2-Controllers](https://github.com/Nohzockt/Switch2-Controllers) | 53 | Switch 2 手柄小工具与图形界面合集 |
| [alula/beetool](https://github.com/alula/beetool) | 47 | 支持 Switch 2（Ounce）格式的 hactool |
| [PHENGOX/Instaurix](https://github.com/PHENGOX/Instaurix) 🆕 | 47 | Experimental C++20 emulator targeting the Nintendo Switch 2. ARM64 interpreter, ELF/NRO loading, and HLE system services are under development. No games are currently compatible. |
| [murphyjt/wavebird](https://github.com/murphyjt/wavebird) | 42 | macOS 的 Switch 2 手柄桥接工具 |
| [Jmesmykil/switch2-captive-portal-research](https://github.com/Jmesmykil/switch2-captive-portal-research) 🆕 | 38 | Local captive portal and browser research bench for reproducible Switch 2 observations |
| [mlstr0m/switch2bridge-macos](https://github.com/mlstr0m/switch2bridge-macos) 🆕 | 36 | Bluetooth bridge for the Nintendo Switch 2 Pro Controller on macOS. |
| [Stewared/MiiJS](https://github.com/Stewared/MiiJS) 🆕 | 33 | MiiJS is a comprehensive JavaScript library for reading, writing, converting, and rendering Nintendo Mii data. Supports Wii, DS, 3DS, Wii U, Switch, Switch 2, Amiibo, Tomodachi Life, Miitomo, QR Codes, Studio Codes, Special Miis, and virtually every known Mii format. Powering https://infinimii.com |

### 🎮 PC / 移动端模拟器

在 PC、Android、iOS 上运行 Switch 游戏的模拟器及其分支与安装器。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [LNPANDY/NX2Apple](https://github.com/LNPANDY/NX2Apple) | 2,838 | 一键把自有 Switch 游戏跑在 iPhone / iPad 上 |
| [strato-emu/strato](https://github.com/strato-emu/strato) | 2,352 | 在 Android 设备上运行 Switch 游戏 |
| [V380-Ori/Astris.Binaries](https://github.com/V380-Ori/Astris.Binaries) | 1,509 | 基于 Ryujinx 的 Astris 模拟器发行版 |
| [xerpi/vita2hos](https://github.com/xerpi/vita2hos) | 1,254 | PS Vita 到 Horizon OS 的转译层 |
| [shirai91/nx2android](https://github.com/shirai91/nx2android) 🆕 | 607 | A compatibility layer for porting Switch games to Android, one game at a time |
| [SamoZ256/hydra](https://github.com/SamoZ256/hydra) 🆕 | 474 | A Nintendo Switch emulator for macOS |
| [mamcjr/BOTWRecompAndroid](https://github.com/mamcjr/BOTWRecompAndroid) 🆕 | 467 | Static recompilation of The Legend of Zelda: Breath of the Wild (Switch 1.0.0 / 1.6.0 / 1.8.2) for Android - no game files included |
| [new-coke/strikers](https://github.com/new-coke/strikers) 🆕 | 376 | Super Mario Strikers for PC, Mac, Linux & Nintendo Switch. Ported from decompiled code. Not a recompilation. |
| [amakvana/EzYuzu](https://github.com/amakvana/EzYuzu) | 305 | yuzu 独立版的便携更新器 |
| [Ghael-V/Lemon-Project](https://github.com/Ghael-V/Lemon-Project) | 285 | 面向 Adreno GPU 的 Android 专用模拟器 |
| [kentjhall/mizu](https://github.com/kentjhall/mizu) | 234 | 在 Horizon Linux 上跑应用的 GPU 与加载服务 |
| [sinscove/Yuzu-Updater](https://github.com/sinscove/Yuzu-Updater) 🪦 | 206 | yuzu 早期访问版更新器（已归档） |
| [vricosti/ruzu-emu](https://github.com/vricosti/ruzu-emu) | 198 | 用 Rust 从 yuzu / eden 移植的模拟器 |
| [RKX1209/nsemu](https://github.com/RKX1209/nsemu) 🆕 | 197 | Experimental Nintendo Switch emulator |
| [nullstalgia/UARTSwitchCon](https://github.com/nullstalgia/UARTSwitchCon) 🆕 | 179 | ESP32 and Arduino (AVR) compatible, UART controlled Nintendo Switch controller emulators. |
| [bgyss/SwitchRecomp](https://github.com/bgyss/SwitchRecomp) 🆕 | 129 | Preservation-focused static recompilation research for Nintendo Switch. |
| [MostlyWhat/128Bit-Yuzu-Installer](https://github.com/MostlyWhat/128Bit-Yuzu-Installer) 🪦 | 112 | yuzu 早期访问版安装器（已归档） |
| [Glumboi/GlumSak](https://github.com/Glumboi/GlumSak) 🪦 | 109 | 为 yuzu / Ryujinx 配置着色器的工具（已归档） |
| [chiyuki0325/RyujinxCN](https://github.com/chiyuki0325/RyujinxCN) | 103 | Ryujinx GTK 版简体中文汉化补丁 |
| [noumidev/Nozomi](https://github.com/noumidev/Nozomi) 🆕 | 98 | Experimental HLE Switch emulator |
| [HimDek/yuzu-Early-Access-Launcher](https://github.com/HimDek/yuzu-Early-Access-Launcher) | 90 | 下载 yuzu 早期访问版与 prod.keys 的启动器 |
| [Cor3Duo/kirikae](https://github.com/Cor3Duo/kirikae) 🆕 | 83 | Static recompiler that turns Nintendo Switch executables into native PC programs, written in Rust. |
| [edisionnano/Pine-jinx](https://github.com/edisionnano/Pine-jinx) | 60 | Linux 上的本地 Ryujinx 安装器 |
| [JDHatten/Switch-Save-Game-Transfer](https://github.com/JDHatten/Switch-Save-Game-Transfer) 🆕 | 59 | This script will allow you to easily transfer your game save files between Ryujinx and Yuzu Switch emulators. |
| [IamSanjid/RMB](https://github.com/IamSanjid/RMB) | 47 | Ryujinx 的鼠标平移插件 |
| [zhuowei/ryujinx-ios](https://github.com/zhuowei/ryujinx-ios) | 46 | Ryujinx 移植到 Apple Silicon / iOS 的实验 |
| [K4rian/docker-yuzu-room](https://github.com/K4rian/docker-yuzu-room) 🆕 | 46 | A Docker image for the yuzu dedicated multiplayer server based on Alpine Linux. |
| [alechurri/nx-on-orbis](https://github.com/alechurri/nx-on-orbis) | 45 | 把 Eden 移植到已越狱 PS4 Pro |

### 🕹️ Switch 上的移植与重编译

以 homebrew 形式在 Switch 上运行的其他平台游戏与模拟前端。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [ticohq/tico](https://github.com/ticohq/tico) | 1,428 | Switch 上首个手柄优先的模拟前端 |
| [EasyRPG/Player](https://github.com/EasyRPG/Player) | 1,252 | RPG Maker 2000/2003 解释器，含 Switch 版 |
| [lantus/devilution-nx](https://github.com/lantus/devilution-nx) | 890 | 《暗黑破坏神》Switch 原生移植 |
| [StevensND/nfsmw-nx](https://github.com/StevensND/nfsmw-nx) 🆕 | 259 | A native Nintendo Switch port of Need For Speed Most Wanted 2005 (Xbox 360 Version) |
| [antoxa2584x/nfsu2-sw](https://github.com/antoxa2584x/nfsu2-sw) | 188 | 《极品飞车：地下狂飙 2》Xbox 原版移植 |
| [dougchansan/mk8-recomp](https://github.com/dougchansan/mk8-recomp) | 141 | 《马车 8》AArch64 代码静态重编译为 x86-64 |
| [SirSamael/ppsspp-switch-community-build](https://github.com/SirSamael/ppsspp-switch-community-build) | 112 | 基于官方代码的现代 PPSSPP Switch 构建 |
| [HDErick/BO2-Requiem-NX](https://github.com/HDErick/BO2-Requiem-NX) | 107 | 《使命召唤：黑色行动 2》Requiem 移植 |
| [centollOS/SwitchWaker](https://github.com/centollOS/SwitchWaker) | 96 | GameCube 版《风之杖》在 Switch 上原生运行 |
| [cutarev/sh2-nx](https://github.com/cutarev/sh2-nx) | 53 | 《寂静岭 2》PC 版静态重编译到 Switch |

### 🧩 sysmodule、覆盖层与存档

超频、FTP、金手指引擎、Tesla 覆盖层与存档管理工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [BernardoGiordano/Checkpoint](https://github.com/BernardoGiordano/Checkpoint) | 3,118 | 3DS 与 Switch 的存档备份管理工具 |
| [J-D-K/JKSV](https://github.com/J-D-K/JKSV) | 1,934 | 存档备份、导入与导出 |
| [WerWolv/EdiZon](https://github.com/WerWolv/EdiZon) | 1,303 | 存档编辑与金手指前端 |
| [exelix11/SwitchThemeInjector](https://github.com/exelix11/SwitchThemeInjector) | 1,263 | 制作并注入自定义系统主题 |
| [retronx-team/sys-clk](https://github.com/retronx-team/sys-clk) | 1,179 | 超频 / 降频系统模块与前端 |
| [WerWolv/Tesla-Menu](https://github.com/WerWolv/Tesla-Menu) | 1,126 | 主机内通用的覆盖层菜单 |
| [cathery/sys-con](https://github.com/cathery/sys-con) | 1,114 | 支持第三方手柄的 sysmodule |
| [joel16/NX-Shell](https://github.com/joel16/NX-Shell) | 1,076 | 多功能文件管理器 |
| [Horizon-OC/Horizon-OC](https://github.com/Horizon-OC/Horizon-OC) | 265 | Atmosphere 下的开源超频工具 |
| [WerWolv/libtesla](https://github.com/WerWolv/libtesla) 🆕 | 253 | The support library for Tesla overlays |
| [n00mkrad/tesla-overlays-list](https://github.com/n00mkrad/tesla-overlays-list) | 231 | 所有 Tesla 覆盖层的集中索引 |
| [jakibaki/sys-netcheat](https://github.com/jakibaki/sys-netcheat) | 227 | 开源金手指 / 内存修改引擎 |
| [jakibaki/sys-ftpd](https://github.com/jakibaki/sys-ftpd) | 130 | 以 sysmodule 形式运行的 FTP 服务 |
| [misson20000/exefs_patches](https://github.com/misson20000/exefs_patches) | 130 | 供 Atmosphere 加载的 ExeFS 补丁集 |
| [SunResearchInstitute/SwitchPresence-Rewritten](https://github.com/SunResearchInstitute/SwitchPresence-Rewritten) 🪦 | 130 | Discord 富在状态服务的重写版（已归档） |
| [jakibaki/hid-mitm](https://github.com/jakibaki/hid-mitm) | 105 | 劫持 hid 服务以支持第三方手柄 |
| [Random06457/SwitchPresence](https://github.com/Random06457/SwitchPresence) | 85 | Discord 富在状态 sysmodule |
| [J-D-K/PNGShot](https://github.com/J-D-K/PNGShot) | 80 | 把截图导出为 PNG 的 sysmodule |
| [WerWolv/Tesla-Template](https://github.com/WerWolv/Tesla-Template) 🆕 | 51 | A template repository for Tesla Overlay Homebrews |
| [yellows8/switch_sysmodule](https://github.com/yellows8/switch_sysmodule) 🆕 | 47 | Custom sysmodule for Nintendo Switch for native RPC. |
| [nookingtons/network_mitm](https://github.com/nookingtons/network_mitm) 🆕 | 40 | Nintendo Switch Network mitm sysmodule |

### 📦 转储、打包与文件系统

NSP / NSZ / XCI 的解析、压缩、安装与 NAND 管理。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [nicoboss/nsz](https://github.com/nicoboss/nsz) | 2,456 | homebrew 兼容的 NSP / XCI 压缩与解压 |
| [julesontheroad/NSC_BUILDER](https://github.com/julesontheroad/NSC_BUILDER) | 2,075 | 批量清洗、压缩与打包游戏镜像 |
| [Huntereb/Awoo-Installer](https://github.com/Huntereb/Awoo-Installer) | 1,935 | NSP / NSZ / XCI / XCZ 安装器 |
| [DarkMatterCore/nxdumptool](https://github.com/DarkMatterCore/nxdumptool) 🪦 | 1,359 | 从主机转储 XCI / NSP / ExeFS 等（已归档） |
| [SciresM/hactool](https://github.com/SciresM/hactool) | 1,266 | 解析、解密并提取各类 Switch 文件格式 |
| [eliboa/NxNandManager](https://github.com/eliboa/NxNandManager) | 987 | NAND 浏览、备份、挂载与扩容 |
| [a1ex4/ownfoil](https://github.com/a1ex4/ownfoil) | 952 | 带自动化任务的游戏库管理器 |
| [GerbilSoft/rom-properties](https://github.com/GerbilSoft/rom-properties) | 673 | 支持 NX 镜像格式的 ROM 属性页扩展 |
| [StudentBlake/XCI-Explorer](https://github.com/StudentBlake/XCI-Explorer) | 447 | 浏览 XCI 文件内容 |
| [luketanti/CyberFoil](https://github.com/luketanti/CyberFoil) | 384 | 另一款 NSP / NSZ / XCI / XCZ 安装器 |
| [blawar/tinleaf](https://github.com/blawar/tinleaf) | 304 | Awoo 安装器的分支版本 |
| [Root-MtX/Nro2Nsp](https://github.com/Root-MtX/Nro2Nsp) | 290 | 把 homebrew NRO 打包成 NSP |
| [nozwock/yanu](https://github.com/nozwock/yanu) 🆕 | 268 | Yet Another NSP Updater for Skyline |
| [wetor/ONScripter-jh-Switch](https://github.com/wetor/ONScripter-jh-Switch) 🆕 | 221 | ONScripter-jh for Nintendo Switch |
| [smarkyie/NSP-Box](https://github.com/smarkyie/NSP-Box) | 173 | 实验性的 Switch 2 游戏包制作工具 |
| [sthetix/NANDFixPro](https://github.com/sthetix/NANDFixPro) 🆕 | 130 | A comprehensive GUI tool for Nintendo Switch NAND repair, designed to simplify complex recovery processes into a user-friendly, step-by-step interface. |
| [rajkosto/biskeydump](https://github.com/rajkosto/biskeydump) 🆕 | 130 | fusee payload that dumps your BIS keys |
| [Destiny1984/XCI-Cutter](https://github.com/Destiny1984/XCI-Cutter) 🪦 | 129 | 裁掉 XCI 转储里的未用空间（已归档） |
| [ignasurba/mmcblkNX](https://github.com/ignasurba/mmcblkNX) 🆕 | 119 | Hardware eMMC reader capable of reading Nintendo Switch boot0, boot1 and rawnand |
| [ivaano/NsxLibraryManager](https://github.com/ivaano/NsxLibraryManager) | 109 | NSP / NSZ 游戏库管理工具 |
| [vinicioslc/tinfoil-hat](https://github.com/vinicioslc/tinfoil-hat) | 100 | 用自建服务器分发 XCI / NSP / NSZ |
| [nicoboss/nsZip](https://github.com/nicoboss/nsZip) 🆕 | 94 | nsZip is a tool to compress/decompress Nintendo Switch games using the here specified NSZ file format |
| [duck-psycho/nsz-converter](https://github.com/duck-psycho/nsz-converter) 🆕 | 71 | Android application for converting(decompressing) NSZ files to NSP |
| [FerasArabiat/SplitNSP-Swift-GUI](https://github.com/FerasArabiat/SplitNSP-Swift-GUI) 🆕 | 49 | MacOS Split Nintendo Switch NSP to FAT32 friendly sizes. |
| [CNX17/NSP-Auto-Installer-Maker](https://github.com/CNX17/NSP-Auto-Installer-Maker) 🆕 | 38 | App to create a  Installer NSP with content like retroroms or Homebrews for Nintendo Switch |
| [choss/java-xci-splitter](https://github.com/choss/java-xci-splitter) 🆕 | 34 | split, trim xci & nsp files for nintendo switch, written in java |
| [micherwa/nsz-to-nsp](https://github.com/micherwa/nsz-to-nsp) 🆕 | 33 | 高效、可靠的 NSZ文件批量转换工具 |
| [davFaithid/NSP-to-XCI-Converter](https://github.com/davFaithid/NSP-to-XCI-Converter) 🆕 | 31 | Converts NSP (Nintendo Switch Package) a.k.a. eShop games or DLC to XCI (NX Cartridge Image) Format |

### 🧪 金手指、60FPS 与补丁

金手指数据库、画质补丁与自动更新工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [ChanseyIsTheBest/NX-60FPS-RES-GFX-Cheats](https://github.com/ChanseyIsTheBest/NX-60FPS-RES-GFX-Cheats) | 895 | 60FPS、分辨率与画质金手指数据库 |
| [ibnux/switch-cheat](https://github.com/ibnux/switch-cheat) | 700 | 中文向的 Switch 金手指数据库 |
| [bad1dea/NXCheats](https://github.com/bad1dea/NXCheats) | 679 | 社区金手指合集仓库 |
| [WerWolv/EdiZon_CheatsConfigsAndScripts](https://github.com/WerWolv/EdiZon_CheatsConfigsAndScripts) | 545 | EdiZon 官方配置与脚本仓库 |
| [HamletDuFromage/switch-cheats-db](https://github.com/HamletDuFromage/switch-cheats-db) | 424 | 金手指数据库与自动更新源 |
| [skylar2k/SXOS-CheatDB](https://github.com/skylar2k/SXOS-CheatDB) | 358 | SXOS 使用的金手指库 |
| [zzpong/Interactive-ASM-Cheats-Updater](https://github.com/zzpong/Interactive-ASM-Cheats-Updater) | 257 | 一键更新 ASM 金手指 |
| [tomvita/MyNXCheats](https://github.com/tomvita/MyNXCheats) | 239 | 个人整理的金手指合集 |
| [StevensND/ue4-emuswitch-60fps](https://github.com/StevensND/ue4-emuswitch-60fps) | 155 | 虚幻引擎 30FPS 游戏的 60FPS 补丁 |
| [Arch9SK7/MyNXCheats](https://github.com/Arch9SK7/MyNXCheats) | 151 | Atmosphere 用金手指合集 |
| [HamletDuFromage/switch-cheats-updater](https://github.com/HamletDuFromage/switch-cheats-updater) 🪦 | 147 | 主机端自动更新金手指文件（已归档） |
| [tomvita/NXCheatCode](https://github.com/tomvita/NXCheatCode) | 107 | Switch 游戏金手指合集 |
| [solleo1989/SwitchCheatCodeManager](https://github.com/solleo1989/SwitchCheatCodeManager) 🆕 | 40 | A Nintendo Switch Cheat Code Management Tool |

### 🎨 MOD 与反编译

MOD 框架、MOD 管理器与游戏反编译工程。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [zeldaret/botw](https://github.com/zeldaret/botw) | 2,427 | 《旷野之息》1.5.0 反编译工程 |
| [amakvana/SwitchEmuModDownloader](https://github.com/amakvana/SwitchEmuModDownloader) | 728 | 跨平台一键下载模拟器游戏 MOD |
| [StevensND/switch-port-mods](https://github.com/StevensND/switch-port-mods) 🆕 | 632 | Nintendo Switch Mods for some games. Mainly made + focus on Switch Emulators. This is my main mods repository. However don't forget to check the UE repository too. |
| [yuzu-mirror/yuzu-mod-archive](https://github.com/yuzu-mirror/yuzu-mod-archive) | 597 | yuzu 时代 MOD 的归档合集 |
| [Raytwo/ARCropolis](https://github.com/Raytwo/ARCropolis) | 393 | 《大乱斗 终极版》MOD 框架 |
| [TOM-BadEN/NX-Mod-Manager](https://github.com/TOM-BadEN/NX-Mod-Manager) 🆕 | 245 | Nintendo Switch Mod Manager |
| [zaksabeast/CaptureSight](https://github.com/zaksabeast/CaptureSight) | 166 | 显示宝可梦游戏数据的 Tesla 覆盖层 |
| [vasilvestre/totk-mod-manager-for-switch-emulators](https://github.com/vasilvestre/totk-mod-manager-for-switch-emulators) | 151 | 《王国之泪》MOD 管理器 |
| [StevensND/ghidra-port-mods-guide](https://github.com/StevensND/ghidra-port-mods-guide) | 47 | 用 Ghidra / IDA 更新游戏 MOD 的指南 |
| [pixelomer/Celeste-FMOD2](https://github.com/pixelomer/Celeste-FMOD2) 🆕 | 47 | Utilities for getting FMOD2 to work with Celeste's Linux build on the Nintendo Switch (and other devices as well) |

### 🧿 Amiibo 与 NFC

Amiibo 数据、写入工具、模拟器与 Flipper Zero 集成。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Gioman101/FlipperAmiibo](https://github.com/Gioman101/FlipperAmiibo) | 3,648 | 可直接导入 Flipper Zero 的 Amiibo 数据 |
| [HiddenRamblings/TagMo](https://github.com/HiddenRamblings/TagMo) | 3,222 | PC 端写入 Amiibo 标签的工具 |
| [AmiiboDB/Amiibo](https://github.com/AmiiboDB/Amiibo) | 2,386 | Amiibo 的 .bin 与 .nfc 数据仓库 |
| [solosky/pixl.js](https://github.com/solosky/pixl.js) | 1,443 | 用软件模拟 Amiibo 标签 |
| [miffycs/Animal-Crossing-Amiibo](https://github.com/miffycs/Animal-Crossing-Amiibo) | 988 | 自制动物森友会 Amiibo 卡片教程 |
| [N3evin/AmiiboAPI](https://github.com/N3evin/AmiiboAPI) 🪦 | 567 | Amiibo 数据的 RESTful API（已归档） |
| [hax0kartik/wumiibo](https://github.com/hax0kartik/wumiibo) | 497 | 3DS 上的 Amiibo 模拟 |
| [socram8888/amiitool](https://github.com/socram8888/amiitool) | 309 | 逆向得到的 Amiibo 加解密实现 |
| [Grewdon/AmiiboGhost](https://github.com/Grewdon/AmiiboGhost) | 241 | 收集各类 Amiibo .bin 数据 |
| [CompSciOrBust/Amiigo](https://github.com/CompSciOrBust/Amiigo) | 233 | 主机内的 NFC / Amiibo 模拟界面 |
| [AcK77/AmiiBomb-uino](https://github.com/AcK77/AmiiBomb-uino) 🪦 | 222 | 用 Arduino 克隆 Amiibo（已归档） |
| [Lucaslhm/AmiiboFlipperConverter](https://github.com/Lucaslhm/AmiiboFlipperConverter) | 202 | 把 .bin 转成 Flipper 可用格式 |
| [Gustavas007/flipper_zero_amiibo](https://github.com/Gustavas007/flipper_zero_amiibo) | 190 | Flipper Zero 用的全套 Amiibo 数据 |
| [FuryBaguette/AmiiSwap](https://github.com/FuryBaguette/AmiiSwap) 🪦 | 173 | 配合 Emuiibo 的主机端 Amiibo 管理器（已归档） |
| [SkyoKen/RasCon_NS](https://github.com/SkyoKen/RasCon_NS) | 171 | 用树莓派连接主机并模拟 Amiibo |
| [Lanjelin/AmiiboConverter](https://github.com/Lanjelin/AmiiboConverter) | 165 | 转换、复制与随机化 Amiibo 数据 |
| [HiddenRamblings/Thenaya](https://github.com/HiddenRamblings/Thenaya) | 137 | TagMo 的 3DS 移植（概念验证） |
| [cmdwtf/Odiin](https://github.com/cmdwtf/Odiin) | 135 | nRF52840 上的 ISO 14443-A 魔卡实现 |
| [garrett-davidson/pimiibo](https://github.com/garrett-davidson/pimiibo) | 128 | 制作自己的 Amiibo 标签 |
| [konstantin-kelemen/arduino-amiibo-tools](https://github.com/konstantin-kelemen/arduino-amiibo-tools) | 117 | Arduino 上的 Amiibo 读写实验 |
| [Slluxx/AmiiboGenerator](https://github.com/Slluxx/AmiiboGenerator) 🪦 | 91 | 在主机上直接生成全部 Amiibo（已归档） |
| [neverfa11ing/FlipperAmiibosNFC](https://github.com/neverfa11ing/FlipperAmiibosNFC) | 90 | 可直接用于模拟器的 .nfc 备份 |
| [hax0kartik/amiibo-generator](https://github.com/hax0kartik/amiibo-generator) | 86 | 为 Wumiibo 生成 Amiibo 数据 |
| [Xerxes3rd/Wifiibo](https://github.com/Xerxes3rd/Wifiibo) 🆕 | 74 | Application and supporting library to manage amiibos using an ESP8266 |
| [arslan2012/CattleGrid](https://github.com/arslan2012/CattleGrid) 🆕 | 69 | CattleGrid, an app that makes amiibos using ntag215 on iPhones |
| [nccgroup/proxmark3-amiimicyou](https://github.com/nccgroup/proxmark3-amiimicyou) 🆕 | 60 | Proxmark3 Amiibo simulator as shown at Recon Montreal 2018 |
| [odwdinc/SSBU_Amiibo](https://github.com/odwdinc/SSBU_Amiibo) 🆕 | 55 | Just a start for the Amiibo editor  |
| [DarkIrata/AmiiboSN-Changer](https://github.com/DarkIrata/AmiiboSN-Changer) 🆕 | 48 | Application to bulk change one or more (only gui) serial numbers of amiibos |
| [codlab/amiibo](https://github.com/codlab/amiibo) 🆕 | 47 | AmiiManage, manage your amiibos |
| [jozz024/smash-amiibo-editor](https://github.com/jozz024/smash-amiibo-editor) 🆕 | 44 | amiibo editor for Super Smash Bros. Ultimate |
| [Gutierre0x80/FlipperAmiiboCollection](https://github.com/Gutierre0x80/FlipperAmiiboCollection) 🆕 | 44 | 900+ ready-to-use Amiibo NFC files for Flipper Zero, covering nearly the entire Nintendo Switch Amiibo catalog — cleaned, deduplicated, organized and NTAG215-fixed. |
| [tobywf/pyamiibo](https://github.com/tobywf/pyamiibo) 🆕 | 42 | PyAmiibo is a library for manipulating Amiibo dumps. |
| [EdwynZN/amiibo_network](https://github.com/EdwynZN/amiibo_network) 🆕 | 38 | Amiibo Network App  |
| [Firefox2100/ami-tool](https://github.com/Firefox2100/ami-tool) 🆕 | 32 | An Amiibo toolkit app for Flipper Zero |
| [kevinbrewster/TagWallet](https://github.com/kevinbrewster/TagWallet) 🆕 | 32 | TagWallet is an simple iOS app to manage MiFare NTAG215 NFC (e.g. Amiibo) tags. You can read tags, save the data dumps, and optionally write those data dumps to a new blank tag. |

### 🎛️ 手柄与输入

Joy-Con / Pro 手柄在 PC、手机上的驱动，以及手柄模拟与桥接。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Davidobot/BetterJoy](https://github.com/Davidobot/BetterJoy) | 4,810 | 在 PC 上使用 Pro 手柄、Joy-Con 与 SNES 手柄 |
| [dekuNukem/Nintendo_Switch_Reverse_Engineering](https://github.com/dekuNukem/Nintendo_Switch_Reverse_Engineering) | 3,802 | Joy-Con 与主机内部机制的逆向笔记 |
| [ndeadly/MissionControl](https://github.com/ndeadly/MissionControl) | 3,601 | 在主机上原生使用其他主机的蓝牙手柄 |
| [mart1nro/joycontrol](https://github.com/mart1nro/joycontrol) | 1,368 | 通过蓝牙把 PC 模拟成 Switch 手柄 |
| [fossephate/JoyCon-Driver](https://github.com/fossephate/JoyCon-Driver) | 1,121 | 把 Joy-Con 与 Pro 手柄喂给 vJoy |
| [Brikwerk/nxbt](https://github.com/Brikwerk/nxbt) | 1,043 | 通过网页、终端或宏控制主机 |
| [JibbSmart/JoyShockMapper](https://github.com/JibbSmart/JoyShockMapper) 🆕 | 876 | A tool for PC gamers to play games with DualShock 4, DualSense, JoyCon, and Switch Pro Controllers. Gyro aiming, flick stick. |
| [DanielOgorchock/joycond](https://github.com/DanielOgorchock/joycond) 🆕 | 543 | userspace daemon to combine joy-cons from the hid-nintendo kernel driver |
| [TeamJCD/JoyConDroid](https://github.com/TeamJCD/JoyConDroid) 🆕 | 352 | **ROOT REQUIRED** Turn your Android device into a Controller for your Nintendo Switch |
| [wchill/SwitchInputEmulator](https://github.com/wchill/SwitchInputEmulator) 🆕 | 318 | Nintendo Switch controller emulator that allows for serial input to control the Switch. Emulates a HORIPAD Wired Controller. |
| [JibbSmart/JoyShockLibrary](https://github.com/JibbSmart/JoyShockLibrary) 🆕 | 317 | Read DualSense, DualShock 4, JoyCon, and Pro Controller input on PC -- compiled for Windows, but code should work on other platforms. |
| [riking/joycon](https://github.com/riking/joycon) 🆕 | 297 | Joy-Con input driver for Linux |
| [box2ai-robotics/joycon-robotics](https://github.com/box2ai-robotics/joycon-robotics) 🆕 | 256 | Joycon-Robotics: Low-Cost, Convenient Teleoperation for One- and Two-Arm Robots |
| [DavidPagels/retro-pico-switch](https://github.com/DavidPagels/retro-pico-switch) 🆕 | 227 | Play Nintendo Switch Online N64 games using an Original N64 controller via a Raspberry Pi Pico! |
| [xiyanxy/BetterJoy_CHS](https://github.com/xiyanxy/BetterJoy_CHS) 🆕 | 207 | 提供任天堂系列手柄与Cemu(搭配Cemuhook)、Citra、Dolphin、Yuzu等模拟器以及系统范围通用的XInput(DS4)支持，汉化定制版本 |
| [suchipi/switch-joy-con](https://github.com/suchipi/switch-joy-con) 🆕 | 198 | Use Nintendo Switch Joy-Cons as input devices (Bluetooth) |
| [tomayac/joy-con-webhid](https://github.com/tomayac/joy-con-webhid) 🆕 | 191 | Use the Nintendo Switch Joy-Cons via the WebHID API |
| [tocoteron/joycon-python](https://github.com/tocoteron/joycon-python) 🆕 | 188 | driver for Joy-Con (Nintendo Switch) |
| [magicien/JoyKeyMapper](https://github.com/magicien/JoyKeyMapper) 🆕 | 182 | Nintendo Joy-Con/ProController Key mapper for macOS |
| [joaorb64/joycond-cemuhook](https://github.com/joaorb64/joycond-cemuhook) 🆕 | 177 | Support for cemuhook's UDP protocol for joycond devices |
| [LuiCat/ArduinoTaikoController](https://github.com/LuiCat/ArduinoTaikoController) 🆕 | 161 | Sketch for Arduino based taiko game controller circuit for PC and Nintendo Switch |
| [NathanReeves/BlueCubeMod](https://github.com/NathanReeves/BlueCubeMod) 🆕 | 159 | ESP32 GameCube Controller Bluetooth conversion for Nintendo Switch |
| [TheFrano/joycon2cpp](https://github.com/TheFrano/joycon2cpp) 🆕 | 145 | repo for the joycon2cpp syncer script |
| [redphx/joydance](https://github.com/redphx/joydance) 🆕 | 134 | Use Joy-Cons to play Ubisoft's Just Dance on all platforms |
| [TheWaveWarden/SwitchProConLinuxUSB](https://github.com/TheWaveWarden/SwitchProConLinuxUSB) 🆕 | 131 | This repository aims to provide a linux driver for the Nintendo Switch Pro Controller when connected via USB. |
| [KaiseiYokoyama/joycon-rs](https://github.com/KaiseiYokoyama/joycon-rs) 🆕 | 130 | Joy-Con library for Rust 🦀 🎮 |
| [lefmarna/NintendoSwitchControlLibrary](https://github.com/lefmarna/NintendoSwitchControlLibrary) 🆕 | 126 | A library for microcontrollers that uses Arduino to automate Nintendo Switch games. |
| [squirelo/Arduino-JoyCon-Library-for-Nintendo-Switch](https://github.com/squirelo/Arduino-JoyCon-Library-for-Nintendo-Switch) 🆕 | 123 | Transform your ATmega32u4 based Arduino boards into Nintendo Switch-compatible gamepads! This library enables the Arduino Leonardo, Micro, or compatible clones to be recognized as HID game controllers with customizable inputs. Featuring support for up to 16 buttons, a hat switch, and dual analog sticks with 8-bit precision |
| [LeonChrome/XinHeLianSheng-Pro2-Bridge](https://github.com/LeonChrome/XinHeLianSheng-Pro2-Bridge) | 90 | 让 Switch 2 Pro 手柄无线连接 Windows |
| [barhatsor/joycon.js](https://github.com/barhatsor/joycon.js) 🆕 | 90 | Add controller functionality to your JavaScript game. |
| [Inokinoki/libjoycon](https://github.com/Inokinoki/libjoycon) 🆕 | 89 | A lib to encode/decode Joycon Bluetooth packet. |
| [yuk27/BetterJoyForDolphin](https://github.com/yuk27/BetterJoyForDolphin) 🆕 | 71 |  Allows the Nintendo Switch Pro Controller and Joycons to be used with the Dolphin Emulator |
| [mzyy94/nscon](https://github.com/mzyy94/nscon) 🆕 | 70 | Nintendo Switch Controller simulator written in go |
| [Sopsy/joycon-turnoff](https://github.com/Sopsy/joycon-turnoff) 🆕 | 63 | A simple program to shut down Nintendo Switch controllers to preserve their battery. |
| [nobonobo/joycon](https://github.com/nobonobo/joycon) 🆕 | 62 | Device access library for Joycon(Nintendo Switch) |
| [magicien/JoyConSwift](https://github.com/magicien/JoyConSwift) 🆕 | 59 | IOKit wrapper for Nintendo Joy-Con and ProController (macOS, Swift) |
| [gdsports/NSGadget_Pi](https://github.com/gdsports/NSGadget_Pi) 🆕 | 59 | Raspberry Pi impersonates Nintendo Switch controller |
| [dekuNukem/joyAnalog](https://github.com/dekuNukem/joyAnalog) 🆕 | 59 | Custom board for Joycon input automation |
| [erikmwerner/QJoyControl](https://github.com/erikmwerner/QJoyControl) 🆕 | 55 | Use Nintendo Switch JoyCons to control your Mac |
| [mzyy94/joycon-toolweb](https://github.com/mzyy94/joycon-toolweb) 🆕 | 49 | Joy-Con and Pro Controller color modification tool |
| [jpdante/UE4-JoyConDriver](https://github.com/jpdante/UE4-JoyConDriver) 🆕 | 49 | Unreal Engine 4/5 Nintendo Switch Joy Con Driver |
| [wwwwwwzx/NXController](https://github.com/wwwwwwzx/NXController) 🆕 | 48 | Use keyboard to play Switch games |
| [knflrpn/SwiCC_RP2040](https://github.com/knflrpn/SwiCC_RP2040) 🆕 | 46 | Switch Controller Controller for RP2040 boards |
| [mumumusuc/joycon-toolkit](https://github.com/mumumusuc/joycon-toolkit) 🆕 | 43 | Joy-Con toolkit for Linux & Android |
| [mumumusuc/Bluetooth-Joycon](https://github.com/mumumusuc/Bluetooth-Joycon) 🆕 | 43 | 用蓝牙Android9/LinuxBluez模拟NintendoSwitch的Pro手柄(Using Bluetooth to simulate a NintendoSwitch Pro-Controller) |
| [ToadKing/switch-pro-x](https://github.com/ToadKing/switch-pro-x) 🆕 | 42 | A userland driver for the Nintendo Switch Pro controller in wired mode |
| [esp32beans/switch_ESP32](https://github.com/esp32beans/switch_ESP32) 🆕 | 41 | Nintendo Switch Gamepad Arduino Library For ESP32S3 and ESP32S2 |
| [Yamakaky/joy](https://github.com/Yamakaky/joy) 🆕 | 40 | Library and tools for working with Nintendo Switch JoyCon/Pro Controller |
| [wazho/ns-joycon](https://github.com/wazho/ns-joycon) 🆕 | 36 | Extract data from connected Jon-Con of Nintendo Switch. |

### 📡 串流与远程

把 Switch 画面送到 PC，或反过来在主机上跑云端游戏。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [exelix11/SysDVR](https://github.com/exelix11/SysDVR) | 2,045 | 通过 USB 或网络把游戏画面串到 PC |
| [XITRIX/Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch) | 1,681 | Moonlight 的 Switch 移植，串流 PC 游戏 |
| [DevL0rd/SkyNX](https://github.com/DevL0rd/SkyNX) 🆕 | 645 | Stream your PC games to your Nintendo Switch without Android! |
| [jakibaki/In-Home-Switching](https://github.com/jakibaki/In-Home-Switching) 🆕 | 440 | Allows you to stream your PC display to your Nintendo Switch! |
| [TomasUribe/switch-frame-tap](https://github.com/TomasUribe/switch-frame-tap) | 309 | 把主机画面采集串流到 PC |
| [rmrf404/green-nx](https://github.com/rmrf404/green-nx) | 157 | Xbox Cloud Gaming 的 Switch 客户端 |
| [ursusworks/libnxbox](https://github.com/ursusworks/libnxbox) | 132 | 在主机上串流 Xbox 云游戏 |
| [javmarina/Nintendo-Switch-Remote-Control](https://github.com/javmarina/Nintendo-Switch-Remote-Control) 🆕 | 102 | Remote play system for the Nintendo Switch |
| [kxn/nsteamlink](https://github.com/kxn/nsteamlink) 🆕 | 35 | Nintendo Switch Steam Remote Play client (homebrew, IHSlib + NVDEC + SDL2) |

### 🌐 联机与账号

本地无线联机联网化、逆向账号 API 与私服客户端。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Pugmatt/BedrockConnect](https://github.com/Pugmatt/BedrockConnect) | 2,189 | 让 Switch 加入任意 Minecraft 基岩版服务器 |
| [spacemeowx2/ldn_mitm](https://github.com/spacemeowx2/ldn_mitm) | 947 | 把本地无线联机搬到互联网上 |
| [ZekeSnider/NintendoSwitchRESTAPI](https://github.com/ZekeSnider/NintendoSwitchRESTAPI) | 658 | 逆向得到的官方 App REST 接口 |
| [samuelthomas2774/nxapi](https://github.com/samuelthomas2774/nxapi) | 634 | 任天堂手机 App 的逆向 API 与看板 |
| [NextendoNetwork/Ryujinx-Nextendo](https://github.com/NextendoNetwork/Ryujinx-Nextendo) | 330 | 接入 Nextendo 账号系统的 Ryujinx 构建 |
| [tornadus/frlg-ldn-trade](https://github.com/tornadus/frlg-ldn-trade) 🆕 | 169 | Proof-of-concept: a computer trading in FRLG with a real Switch/Switch 2 over local wireless (LDN) |
| [retronx-team/mtp-server-nx](https://github.com/retronx-team/mtp-server-nx) 🆕 | 160 | A MTP Server implementation for Nintendo Switch |
| [ramdock/nut-server](https://github.com/ramdock/nut-server) 🆕 | 38 | nut server docker image for serving switch nsp and xci to tinfoil on local network |
| [Ryubing/LdnServer](https://github.com/Ryubing/LdnServer) 🆕 | 32 | A server that manages game sessions over LDN. Used by the Nintendo Switch 1 emulator, Ryujinx, for pseudo-online multiplayer gameplay. |
| [TristanIsrael/NSParentalControl](https://github.com/TristanIsrael/NSParentalControl) 🆕 | 31 | A parental control system for the Nintendo Switch |

### 📺 原生应用与商店

运行在主机上的媒体客户端与 homebrew 分发工具。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [xfangfang/wiliwili](https://github.com/xfangfang/wiliwili) | 5,642 | 第三方 B 站客户端，含 Switch 版 |
| [fortheusers/hb-appstore](https://github.com/fortheusers/hb-appstore) | 1,471 | 下载与管理 homebrew 的图形商店 |
| [dragonflylee/switchfin](https://github.com/dragonflylee/switchfin) | 896 | Jellyfin 的 Switch 原生客户端 |
| [proconsule/nxmp](https://github.com/proconsule/nxmp) 🆕 | 325 | NXMP is a video player for Nintendo Switch based on MPV |
| [Xc1Ym/LumaNX](https://github.com/Xc1Ym/LumaNX) 🆕 | 245 | 璃游 LumaNX：nxnative 第三方 GUI，图形化构建 Switch 游戏，支持 macOS 运行与 iOS / iPadOS IPA 导出。A macOS GUI for nxnative: build Switch games for Mac, iPhone and iPad. |
| [realdevon/SwitchRPC](https://github.com/realdevon/SwitchRPC) 🆕 | 216 | Discord Rich Presence integration for Nintendo Switch. |
| [HookedBehemoth/sys-tune](https://github.com/HookedBehemoth/sys-tune) 🆕 | 186 | Background audio player for the Nintendo switch |
| [averne/SwitchWave](https://github.com/averne/SwitchWave) 🆕 | 136 | Hardware-accelerated media player for the Nintendo Switch |
| [pineappleEA/pineappleEA.github.io](https://github.com/pineappleEA/pineappleEA.github.io) 🆕 | 87 | Website made to store EA links for Yuzu |
| [varyform/nx-native-wrapper](https://github.com/varyform/nx-native-wrapper) 🆕 | 81 | NX Play: a Mac app to build, play, install and manage Switch games with nxnative, on the Mac and on iPhone/iPad |
| [NiftyNova/GPUBrewLauncher](https://github.com/NiftyNova/GPUBrewLauncher) 🆕 | 48 | Switch 2 program that can run custom apps using RAM and GPU Shaders through the SmileBASIC4 exploit. |
| [Grarak/NXCord](https://github.com/Grarak/NXCord) 🆕 | 37 | Unofficial discord client for the Nintendo Switch |

### 🛠️ 开发库与文档

libnx、devkitA64 示例、UI 框架与引擎。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [switchbrew/libnx](https://github.com/switchbrew/libnx) | 1,477 | Switch homebrew 官方 C 库 |
| [switchbrew/switch-examples](https://github.com/switchbrew/switch-examples) | 659 | devkitA64 与 libnx 的官方示例 |
| [kwsch/SysBot.NET](https://github.com/kwsch/SysBot.NET) 🆕 | 579 | sys-botbase client for remote control automation of Nintendo Switch consoles. |
| [progmem/Switch-Fightstick](https://github.com/progmem/Switch-Fightstick) 🆕 | 460 | Proof-of-Concept LUFA Project for the Nintendo Switch. Uses reverse-engineering of the Pokken Tournament Pro Pad for the Wii U and Switch System v3.0.0 |
| [Adubbz/Ghidra-Switch-Loader](https://github.com/Adubbz/Ghidra-Switch-Loader) 🆕 | 381 | Nintendo Switch loader for Ghidra |
| [natinusala/borealis](https://github.com/natinusala/borealis) | 309 | 面向电视与手柄的硬件加速 UI 库 |
| [XorTroll/Plutonium](https://github.com/XorTroll/Plutonium) | 306 | 基于 SDL2 的 homebrew UI 框架 |
| [Is-Daouda/is-Engine](https://github.com/Is-Daouda/is-Engine) | 235 | C++ / SDL / SFML 的跨平台游戏引擎 |
| [melogabriel/tinfoil-shops-status](https://github.com/melogabriel/tinfoil-shops-status) 🆕 | 226 | Tinfoil shops status. Check which tinfoil shops hosts are active and working for Nintendo Switch. |
| [OpenNX/opennx.github.io](https://github.com/OpenNX/opennx.github.io) 🆕 | 182 | Tinfoil Switch Shop forwarder with .json file link to active and working tinfoil shops hosts for Nintendo Switch. |

### 📚 教程与资料

上手指南、密钥提取教程与逆向工程笔记。

| 项目 | Star | 说明 |
| :--- | ---: | :--- |
| [Abd-007/Switch-Emulators-Guide](https://github.com/Abd-007/Switch-Emulators-Guide) | 2,557 | yuzu 与 Ryujinx 的上手指南 |
| [HerXayah/road-to-yuzu-without-switch](https://github.com/HerXayah/road-to-yuzu-without-switch) | 1,535 | 没有实机也能提取密钥跑 yuzu 的教程 |
| [HerXayah/road-to-ryujinx-without-switch](https://github.com/HerXayah/road-to-ryujinx-without-switch) | 268 | Ryujinx 版的无实机密钥提取教程 |
| [borntohonk/Switch-Ghidra-Guides](https://github.com/borntohonk/Switch-Ghidra-Guides) 🆕 | 172 | Various patches for the Nintendo Switch, and how to make them. |
| [HChenZ/Ryujinx-Guide](https://github.com/HChenZ/Ryujinx-Guide) | 60 | Windows 上安装与使用 Ryujinx 的中文指南 |
| [sudofox/switch-browser](https://github.com/sudofox/switch-browser) 🆕 | 47 | Documentation for the Nintendo Switch's inbuilt browser applet, and tools for remote testing and debugging. |

## 收录标准

- 项目主题必须与 Switch 一代或二代直接相关：主机本体（固件、漏洞、homebrew、硬件）、软件格式（NSP / NSZ / XCI）或周边生态（手柄、Amiibo、串流、联机）。
- star 数 > 30，仓库在 GitHub 上公开可访问。
- 仅顺带提到 switch 的项目不收：通用「切换版本」命令行工具、同名日语分词器（Sudachi / suyu）、通用购物机器人等。
- 同一项目的普通 fork 与换皮版不收，除非维护状况明显更好。
- yuzu、Ryujinx、suyu 已被任天堂 DMCA 下架，Eden 主仓库在 GitLab；本表只收 GitHub 上仍然存在的仓库，包括它们的分支、安装器与相关教程。
- 标注 🆕 的条目由脚本自动采集并分类，欢迎提 PR 修正其分类与描述。

## 免责声明

本项目仅做索引，不托管任何游戏内容。破解主机、安装自制固件或下载未拥有的游戏可能违反任天堂的服务条款、导致保修失效或主机被封禁线上服务，风险自负。请仅在你自己拥有的设备上操作，并遵守当地法律。

## 贡献

发现遗漏或 star 数已跌破门槛的项目，欢迎提 Issue / PR：

1. 在 [data/projects.json](data/projects.json) 中按分类追加条目（仓库名 + 一句话中英说明）。
2. 运行 `node scripts/update.mjs` 重新生成两个 README。
3. 提交 PR。

## 更新

[GitHub Action](.github/workflows/update.yml) 每 24 小时执行一次下面两个脚本并自动提交，让列表自行保持更新。本地手动执行：

```bash
node scripts/collect.mjs  # 采集新仓库并自动分类
node scripts/update.mjs   # 刷新 star 数与两个 README
```

## 许可证

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)
