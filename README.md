# Awesome NS [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

**English** · [简体中文](README.zh-CN.md)

![Projects](https://img.shields.io/badge/projects-573-brightgreen)
![Stars](https://img.shields.io/badge/stars-265492-yellow)
![Updated](https://img.shields.io/badge/updated-2026-11-03-blue)

> Every GitHub project related to the Nintendo Switch and Switch 2 with **more than 30 stars** — custom firmware, exploits, emulators, homebrew, dumping and packing tools, cheats, Amiibo, controllers, hardware mods and streaming.

- **573** projects · **265,492** stars in total
- Data synced on 2026-11-03 · 15 archived repositories (🪦) · 314 auto-collected entries (🆕)
- Sorted by stars; new repositories are harvested and classified, and star counts are refreshed, every 24 hours by GitHub Actions

## Contents

- [🧬 Custom Firmware & Boot Chain](#-custom-firmware--boot-chain)
- [🔓 Exploits & Jailbreak](#-exploits--jailbreak)
- [🆕 Nintendo Switch 2](#-nintendo-switch-2)
- [🎮 Emulators on PC & Mobile](#-emulators-on-pc--mobile)
- [🕹️ Ports & Recompilations on Switch](#-ports--recompilations-on-switch)
- [🧩 Sysmodules, Overlays & Saves](#-sysmodules-overlays--saves)
- [📦 Dumping, Packing & Filesystem](#-dumping-packing--filesystem)
- [🧪 Cheats, 60FPS & Patches](#-cheats-60fps--patches)
- [🎨 Mods & Decompilation](#-mods--decompilation)
- [🧿 Amiibo & NFC](#-amiibo--nfc)
- [🎛️ Controllers & Input](#-controllers--input)
- [🔩 Hardware, MCUs & Repair](#-hardware-mcus--repair)
- [📡 Streaming & Remote Play](#-streaming--remote-play)
- [🌐 Online & Accounts](#-online--accounts)
- [📺 Native Apps & Stores](#-native-apps--stores)
- [🛠️ Libraries & Development](#-libraries--development)
- [📚 Guides & Documentation](#-guides--documentation)

### 🧬 Custom Firmware & Boot Chain

Atmosphere, hekate, the Homebrew Launcher and firmware tooling.

| Project | Star | Description |
| :--- | ---: | :--- |
| [Atmosphere-NX/Atmosphere](https://github.com/Atmosphere-NX/Atmosphere) | 20,282 | The main custom firmware for the Nintendo Switch |
| [CTCaer/hekate](https://github.com/CTCaer/hekate) | 8,951 | GUI-based bootloader for payloads and dual-boot |
| [THZoria/NX_Firmware](https://github.com/THZoria/NX_Firmware) | 4,888 | Archive of system firmware images |
| [XorTroll/Goldleaf](https://github.com/XorTroll/Goldleaf) | 3,053 | Multipurpose installer and title manager |
| [AtlasNX/Kosmos](https://github.com/AtlasNX/Kosmos) 🪦 | 2,093 | All-in-one CFW package (archived) |
| [Team-Neptune/DeepSea](https://github.com/Team-Neptune/DeepSea) 🪦 | 2,021 | All-in-one CFW package (archived) |
| [HamletDuFromage/aio-switch-updater](https://github.com/HamletDuFromage/aio-switch-updater) | 1,616 | Update CFW, cheats and firmware straight from the console |
| [switchbrew/nx-hbmenu](https://github.com/switchbrew/nx-hbmenu) | 1,407 | The official Nintendo Switch homebrew menu |
| [NaGaa95/sphaira](https://github.com/NaGaa95/sphaira) | 920 | Modern third-party homebrew launcher |
| [rashevskyv/4IFIR](https://github.com/rashevskyv/4IFIR) 🆕 | 498 | Guide for using 4IFIR - ultimate CFW for overlocking Nintendo Switch |
| [CatcherITGF/NX-Venom](https://github.com/CatcherITGF/NX-Venom) 🆕 | 427 | The ultimate all-in-one bundle for overclocking Nintendo Switch devices running Atmosphere CFW |
| [switchbrew/nx-hbloader](https://github.com/switchbrew/nx-hbloader) | 416 | Host process that loads homebrew NROs |
| [hanai3Bi/Switch-OC-Suite](https://github.com/hanai3Bi/Switch-OC-Suite) 🆕 | 359 | Overclocking suite for Nintendo Switch devices running Atmosphere CFW |
| [imbushuo/NintendoSwitchPkg](https://github.com/imbushuo/NintendoSwitchPkg) 🆕 | 285 | WIP UEFI EDK2 Implementation for Nintendo Switch or generic Tegra210 platforms |
| [WerWolv/Hekate-Toolbox](https://github.com/WerWolv/Hekate-Toolbox) 🆕 | 261 | A toolbox for Hekate |
| [Switch-Bros/Switch-Firmware](https://github.com/Switch-Bros/Switch-Firmware) | 234 | Another system firmware mirror |
| [mologie/nxboot](https://github.com/mologie/nxboot) 🆕 | 198 | NXBoot is a Tegra (Nintendo Switch) payload injector for iOS and macOS devices. |
| [vncsmnl/GNX](https://github.com/vncsmnl/GNX) 🆕 | 176 | 🎮 Brazilian All-in-One CFW package for the Nintendo Switch. |
| [Atmosphere-NX/Atmosphere-libs](https://github.com/Atmosphere-NX/Atmosphere-libs) 🆕 | 173 | A collection of C++ libraries for development of system modules for the Nintendo Switch. |
| [shadowninja108/exlaunch](https://github.com/shadowninja108/exlaunch) | 168 | Framework for injecting C/C++ into game processes |
| [Hartie95/fastCFWswitch](https://github.com/Hartie95/fastCFWswitch) | 161 | Overlay that reboots straight into any installed payload or firmware without reaching for RCM. |
| [AfterHrs/prodkeys](https://github.com/AfterHrs/prodkeys) | 153 | prod.keys collection per firmware version |
| [rajkosto/ChoiDujour](https://github.com/rajkosto/ChoiDujour) | 125 | Convert firmware update packages into installable images |
| [lordfriky/web-cfw-loader](https://github.com/lordfriky/web-cfw-loader) 🆕 | 115 | A payload launcher made in javascript for the Nintendo Switch |
| [blawar/goldbricks](https://github.com/blawar/goldbricks) | 114 | Community successor fork of Goldleaf |
| [Chrscool8/Homebrew-Details](https://github.com/Chrscool8/Homebrew-Details) | 108 | Homebrew app manager and hbmenu alternative with grouping and metadata views. |
| [shinyquagsire23/u-boot](https://github.com/shinyquagsire23/u-boot) 🆕 | 69 | u-boot on the Nintendo Switch and other devices I mess with |
| [PoloNX/AtmoPackUpdater](https://github.com/PoloNX/AtmoPackUpdater) | 67 | One-stop updater for your CFW, firmware, sigpatches and homebrew stack. |
| [fraxalotl/SwitchScript](https://github.com/fraxalotl/SwitchScript) 🆕 | 66 | A script to download the latest Hekate/Nyx, Atmosphere, and SigPatches, and set the correct .ini's and payloads etc. |
| [Atmosphere-NX/hac2l](https://github.com/Atmosphere-NX/hac2l) | 58 | Next-generation rewrite of hactool |
| [mentalblank/PYXIS](https://github.com/mentalblank/PYXIS) | 55 | Automated all-in-one custom firmware and homebrew bundle builder for modded Switches. |
| [sthetix/Warmboot-Extractor](https://github.com/sthetix/Warmboot-Extractor) 🆕 | 49 | A Nintendo Switch payload tool to extract warmboot firmware from Package1 and save it to SD card. |
| [sthetix/Hekatos](https://github.com/sthetix/Hekatos) 🆕 | 44 | Unofficial hekate fork with extra launch options and 4GB / 8GB release packaging |
| [sthetix/DowngradeFixer](https://github.com/sthetix/DowngradeFixer) 🆕 | 43 | A  payload designed to fix issues encountered when downgrading Nintendo Switch firmware |
| [mlemiam/Vanillatmosphere](https://github.com/mlemiam/Vanillatmosphere) 🆕 | 42 | A truly atmosphere cfw vanilla pack for the Nintendo switch  |
| [kingkundo/super-payload-launcher](https://github.com/kingkundo/super-payload-launcher) 🆕 | 34 | A new, pretty, simple, cross-platform GUI-based tool for injecting payloads onto your Switch to boot into Atmosphere, Hekate, Android etc! Available for Windows, MacOS and Linux. |

### 🔓 Exploits & Jailbreak

Fusée Gelée, payload injectors, exploit toolkits and the Switch 2 ns2jb chain.

| Project | Star | Description |
| :--- | ---: | :--- |
| [eliboa/TegraRcmGUI](https://github.com/eliboa/TegraRcmGUI) | 2,330 | Windows GUI for sending Fusée Gelée payloads |
| [MenosGrante/Rekado](https://github.com/MenosGrante/Rekado) | 1,345 | Payload launcher and serial-number checker |
| [reswitched/pegaswitch](https://github.com/reswitched/pegaswitch) 🪦 | 938 | Early WebKit exploit toolkit (archived) |
| [fail0verflow/shofel2](https://github.com/fail0verflow/shofel2) | 766 | Abuses the Tegra X1 boot ROM a second time to permanently fuse Erista units, closing Fusée Gelée. |
| [DavidBuchanan314/NXLoader](https://github.com/DavidBuchanan314/NXLoader) | 561 | Trigger Fusée payloads from stock Android |
| [Ginurx/fusee_gelee_explained_in_chinese](https://github.com/Ginurx/fusee_gelee_explained_in_chinese) | 222 | Chinese deep-dive into the Fusée Gelée exploit |
| [LiveOverflow/lo_nintendoswitch](https://github.com/LiveOverflow/lo_nintendoswitch) 🆕 | 212 | Some of my PoC stuff for the Nintendo Switch |
| [atlas44/web-fusee-launcher](https://github.com/atlas44/web-fusee-launcher) | 179 | Send Fusée payloads straight from a browser |
| [rajkosto/TegraRcmSmash](https://github.com/rajkosto/TegraRcmSmash) | 163 | C++ reimplementation of fusee-launcher |
| [DialingSpoon527/seedsow-lua-editor](https://github.com/DialingSpoon527/seedsow-lua-editor) | 149 | Lua export and editor for the seedsow demo exploit |
| [nh-server/fusee-interfacee-tk](https://github.com/nh-server/fusee-interfacee-tk) 🪦 | 148 | macOS payload injector (archived) |
| [prayerie/CrystalRCM](https://github.com/prayerie/CrystalRCM) 🆕 | 131 | Native macOS Nintendo Switch payload launcher GUI which requires no dependencies |
| [rajkosto/memloader](https://github.com/rajkosto/memloader) 🆕 | 123 | fusee payload that loads payloads from microsd/USB and boots them on the AArch64 CPU of the Nintendo Switch |
| [DavidBuchanan314/fusee-nano](https://github.com/DavidBuchanan314/fusee-nano) | 98 | Minimal Fusée reimplementation for cheap routers |
| [suchmememanyskill/Payload_Launcher](https://github.com/suchmememanyskill/Payload_Launcher) | 92 | Boots payloads from inside the system through Atmosphere's reboot-to-payload service. |
| [mhzsajan/ns2jb](https://github.com/mhzsajan/ns2jb) | 86 | Reworked Switch 2 filesystem jailbreak (ns2jb) |
| [chadhyatt/kartlanpwn](https://github.com/chadhyatt/kartlanpwn) 🆕 | 65 | Information & PoC for CVE-2024-45200, Mario Kart 8 Deluxe's "KartLANPwn" buffer overflow vulnerability |
| [DavidBuchanan314/fusee-lede](https://github.com/DavidBuchanan314/fusee-lede) | 55 | Turn cheap routers into Fusée payload injectors |
| [atlas44/sam-fusee-launcher](https://github.com/atlas44/sam-fusee-launcher) 🆕 | 54 | Fusee Launcher for the SparkFun SAMD21 breakout boards |
| [rajkosto/briccmii](https://github.com/rajkosto/briccmii) 🆕 | 50 | fusee payload that corrupts (or fixes) the first byte of every BCT's pubkey in BOOT0 of a Nintendo Switch. |
| [cpypwn/elf2jb](https://github.com/cpypwn/elf2jb) | 39 | Standalone ns2jb host for jailbroken PS5 consoles |
| [webrcm/webrcm.github.io](https://github.com/webrcm/webrcm.github.io) | 39 | WebUSB RCM payload injector that boots Erista units straight from the browser. |
| [pixel-stuck/reboot_to_rcm](https://github.com/pixel-stuck/reboot_to_rcm) 🆕 | 38 | A small app to reboot 1.0 Switches into RCM mode |
| [NX2-Homebrew-Research/nx2-jailbreak-bootstrapper](https://github.com/NX2-Homebrew-Research/nx2-jailbreak-bootstrapper) | 36 | USB-C jailbreak bootstrapper for Switch 2 up to 23.0.1 |
| [reubenjds/webrcm](https://github.com/reubenjds/webrcm) | 32 | Source of the WebUSB RCM exploit for the pre-mariko Switch. |

### 🆕 Nintendo Switch 2

Emulators, jailbreaks, controller drivers and hardware for the second-gen console.

| Project | Star | Description |
| :--- | ---: | :--- |
| [Djihads80/Eglantine](https://github.com/Djihads80/Eglantine) | 2,726 | VERY experimental Nintendo Switch 2 emulator |
| [0xNikilite/oboromi](https://github.com/0xNikilite/oboromi) | 1,405 | Proof-of-concept Switch 2 emulator |
| [pound-emu/pound](https://github.com/pound-emu/pound) | 1,237 | Open-source emulator targeting Switch 1 and 2 |
| [misshexa66/OunceCake](https://github.com/misshexa66/OunceCake) 🆕 | 577 | Tool to dump unencrypted romFS and exeFS for Switch 2 games |
| [NVNTLabs/switch2-SDEX2M2](https://github.com/NVNTLabs/switch2-SDEX2M2) | 542 | Micro SD Express to M.2 NVMe adapter for Switch 2 |
| [a55uka/nup](https://github.com/a55uka/nup) | 199 | Clean-room container format for unencrypted NX binaries |
| [heydemoura/EglantinePS5](https://github.com/heydemoura/EglantinePS5) 🆕 | 141 | VERY experimental Nintendo Switch 2 emulator port for PS5 |
| [xFractals/pokopia-native](https://github.com/xFractals/pokopia-native) 🆕 | 123 | Build Pokémon Pokopia (Switch 2) into a native Mac app and iPhone app from your own dump. Tools only; no game content. |
| [8borane8/s2pipe](https://github.com/8borane8/s2pipe) | 120 | Self-hosted cloud gaming for a Nintendo Switch 2 |
| [shuffle2/nx2elf](https://github.com/shuffle2/nx2elf) | 115 | Convert Switch 2 executables into ELF files |
| [Logan-Gaillard/Joy2Win](https://github.com/Logan-Gaillard/Joy2Win) 🆕 | 104 | An experimental project to use the Joy-Con 2 controllers on Windows |
| [OZORDI/JoyCon2Mac](https://github.com/OZORDI/JoyCon2Mac) | 89 | DriverKit app for Joy-Con 2 on macOS |
| [JoeGeC/joycon2android](https://github.com/JoeGeC/joycon2android) | 66 | Use Joy-Con 2 as a system-wide gamepad on Android |
| [dougchansan/ns2-savekit](https://github.com/dougchansan/ns2-savekit) | 62 | Read and write Switch 2 saves over an ns2jb session |
| [Nohzockt/Switch2-Controllers](https://github.com/Nohzockt/Switch2-Controllers) | 53 | Collection of Switch 2 controller tools with a GUI |
| [alula/beetool](https://github.com/alula/beetool) | 48 | hactool with Nintendo Switch 2 (Ounce) support |
| [PHENGOX/Instaurix](https://github.com/PHENGOX/Instaurix) 🆕 | 47 | Experimental C++20 emulator targeting the Nintendo Switch 2. ARM64 interpreter, ELF/NRO loading, and HLE system services are under development. No games are currently compatible. |
| [murphyjt/wavebird](https://github.com/murphyjt/wavebird) | 43 | Switch 2 controller bridge for macOS |
| [Jmesmykil/switch2-captive-portal-research](https://github.com/Jmesmykil/switch2-captive-portal-research) 🆕 | 41 | Local captive portal and browser research bench for reproducible Switch 2 observations |
| [mlstr0m/switch2bridge-macos](https://github.com/mlstr0m/switch2bridge-macos) 🆕 | 36 | Bluetooth bridge for the Nintendo Switch 2 Pro Controller on macOS. |
| [Stewared/MiiJS](https://github.com/Stewared/MiiJS) 🆕 | 33 | MiiJS is a comprehensive JavaScript library for reading, writing, converting, and rendering Nintendo Mii data. Supports Wii, DS, 3DS, Wii U, Switch, Switch 2, Amiibo, Tomodachi Life, Miitomo, QR Codes, Studio Codes, Special Miis, and virtually every known Mii format. Powering https://infinimii.com |
| [coffincolors/jc2mouse](https://github.com/coffincolors/jc2mouse) 🆕 | 31 | Joy-Con 2 optical Bluetooth mouse driver (bondless) with session-mode BlueZ takeover |

### 🎮 Emulators on PC & Mobile

Running Switch games on PC, Android and iOS, including forks and installers.

| Project | Star | Description |
| :--- | ---: | :--- |
| [K11MCH1/AdrenoToolsDrivers](https://github.com/K11MCH1/AdrenoToolsDrivers) 🆕 | 5,166 | A repository for Skyline, Strato, Vita3K and Yuzu Android compatible Adreno drivers. |
| [valentderah/totk-pc-recomp](https://github.com/valentderah/totk-pc-recomp) | 4,246 | Static recompilation of The Legend of Zelda: Tears of the Kingdom to native Windows and Linux x86-64. |
| [LNPANDY/NX2Apple](https://github.com/LNPANDY/NX2Apple) | 3,130 | Play your own Switch games on iPhone and iPad |
| [Revivedx/SavageWindRecomp](https://github.com/Revivedx/SavageWindRecomp) | 2,928 | Work-in-progress static recompilation of The Legend of Zelda: Breath of the Wild (Switch, v1.9.0) for Windows. |
| [strato-emu/strato](https://github.com/strato-emu/strato) | 2,352 | Run Switch homebrew and games on Android |
| [peiikai/LASRecomp](https://github.com/peiikai/LASRecomp) | 2,106 | Static recompilation of Link's Awakening (Switch) to native macOS, Windows and Linux. |
| [V380-Ori/Astris.Binaries](https://github.com/V380-Ori/Astris.Binaries) | 1,514 | Ryujinx-based Astris emulator binaries |
| [xerpi/vita2hos](https://github.com/xerpi/vita2hos) | 1,254 | PlayStation Vita to Horizon OS translation layer |
| [shirai91/nx2android](https://github.com/shirai91/nx2android) 🆕 | 705 | A compatibility layer for porting Switch games to Android, one game at a time |
| [kuraeow/ultratears](https://github.com/kuraeow/ultratears) | 664 | Unofficial native Windows port of Tears of the Kingdom 1.4.3 built locally from your own dump. No game files. |
| [OpenSmash-Ultimate/ssbu-recomp](https://github.com/OpenSmash-Ultimate/ssbu-recomp) | 583 | Static recompilation of Super Smash Bros. Ultimate 13.0.4 to a native Windows program: tools and runtime. |
| [K0NL/B2recomp](https://github.com/K0NL/B2recomp) | 541 | Unofficial static recompilation of Bayonetta 2 (Switch) for Windows, built from your own copy. |
| [mamcjr/BOTWRecompAndroid](https://github.com/mamcjr/BOTWRecompAndroid) 🆕 | 500 | Static recompilation of The Legend of Zelda: Breath of the Wild (Switch 1.0.0 / 1.6.0 / 1.8.2) for Android - no game files included |
| [SamoZ256/hydra](https://github.com/SamoZ256/hydra) 🆕 | 473 | A Nintendo Switch emulator for macOS |
| [OpenSmash-Ultimate/WindowSmash](https://github.com/OpenSmash-Ultimate/WindowSmash) | 449 | Experimental Windows x64 native porting toolkit for Super Smash Bros. Ultimate: static AArch64 recompilation. |
| [new-coke/strikers](https://github.com/new-coke/strikers) 🆕 | 379 | Super Mario Strikers for PC, Mac, Linux & Nintendo Switch. Ported from decompiled code. Not a recompilation. |
| [amakvana/EzYuzu](https://github.com/amakvana/EzYuzu) | 305 | Portable updater for standalone yuzu builds |
| [Ghael-V/Lemon-Project](https://github.com/Ghael-V/Lemon-Project) | 287 | Android-only Switch emulator for Adreno GPUs |
| [raulzrrs/letsgo-recomp](https://github.com/raulzrrs/letsgo-recomp) 🆕 | 257 | Native Windows port of Pokémon: Let's Go, Eevee! (Switch v1.0.0) by static recompilation, built on LAS Recomp. No game files included. |
| [MZhao-ouo/Touchable](https://github.com/MZhao-ouo/Touchable) 🆕 | 252 | Touchable: A better gaming experience for Switch games ported to iOS. |
| [kentjhall/mizu](https://github.com/kentjhall/mizu) | 234 | GPU emulation and loader to run apps under Horizon Linux |
| [daniel-madrid-07/weeping-of-the-empire](https://github.com/daniel-madrid-07/weeping-of-the-empire) 🆕 | 213 | Zelda: Tears of the Kingdom (TotK) 1.0.0 recompiled to native Windows and Vulkan. Frame cap up to 240, DLSS option, mouse and keyboard. Open source, mostly written by AI agents. You build it from your own dump; no game files included. Measured on one PC so far. |
| [sinscove/Yuzu-Updater](https://github.com/sinscove/Yuzu-Updater) 🪦 | 206 | Updater for yuzu Early Access (archived) |
| [vricosti/ruzu-emu](https://github.com/vricosti/ruzu-emu) | 198 | Switch emulator written in Rust, ported from yuzu and eden |
| [RKX1209/nsemu](https://github.com/RKX1209/nsemu) 🆕 | 197 | Experimental Nintendo Switch emulator |
| [Zexyen/Witch-Time](https://github.com/Zexyen/Witch-Time) | 163 | Unofficial static recompilation of Bayonetta 3, built on your PC from your own legally dumped copy. |
| [jmars125/xcx-recomp](https://github.com/jmars125/xcx-recomp) | 159 | Static recompilation of Xenoblade Chronicles X: Definitive Edition to native Windows x86-64 with a Vulkan renderer. |
| [dougchansan/mk8-recomp](https://github.com/dougchansan/mk8-recomp) | 143 | Mario Kart 8 AArch64 code statically recompiled to x86-64 |
| [drakolordx7/pokopia-recomp](https://github.com/drakolordx7/pokopia-recomp) 🆕 | 138 | Pokémon Pokopia (Switch 2) recompiled to run natively on Windows. |
| [bgyss/SwitchRecomp](https://github.com/bgyss/SwitchRecomp) 🆕 | 131 | Preservation-focused static recompilation research for Nintendo Switch. |
| [MostlyWhat/128Bit-Yuzu-Installer](https://github.com/MostlyWhat/128Bit-Yuzu-Installer) 🪦 | 112 | Installer for yuzu Early Access (archived) |
| [Glumboi/GlumSak](https://github.com/Glumboi/GlumSak) 🪦 | 109 | Shader setup helper for yuzu and Ryujinx (archived) |
| [Muhammad1259-sigma/totk-recomp](https://github.com/Muhammad1259-sigma/totk-recomp) | 107 | Static recompilation of Zelda: Tears of the Kingdom 1.0.0 to Linux / Steam Deck. Bring your own dump. |
| [chiyuki0325/RyujinxCN](https://github.com/chiyuki0325/RyujinxCN) | 103 | Simplified Chinese localization of the Ryujinx GTK UI |
| [Lucas-blip-png/dkb-pc-recomp](https://github.com/Lucas-blip-png/dkb-pc-recomp) 🆕 | 99 | Static recompilation of Donkey Kong Bananza (Switch 2) to native Windows, built on TotK Recomp. No game files included. Not playable yet. |
| [noumidev/Nozomi](https://github.com/noumidev/Nozomi) 🆕 | 98 | Experimental HLE Switch emulator |
| [HimDek/yuzu-Early-Access-Launcher](https://github.com/HimDek/yuzu-Early-Access-Launcher) | 90 | Launcher that fetches yuzu Early Access builds and keys |
| [Cor3Duo/kirikae](https://github.com/Cor3Duo/kirikae) 🆕 | 86 | Static recompiler that turns Nintendo Switch executables into native PC programs, written in Rust. |
| [skyline-emu/skyline](https://github.com/skyline-emu/skyline) | 70 | Native Switch emulator that ran games on Android; development stopped after the Nintendo takedown but the source survives. |
| [yuzu-mirror/yuzu-mirror.github.io](https://github.com/yuzu-mirror/yuzu-mirror.github.io) 🆕 | 70 | (unofficial mirror fork of yuzu-emu.github.io) |
| [daeken/PsychopompNX](https://github.com/daeken/PsychopompNX) 🆕 | 61 | Nintendo Switch emulator for Apple Silicon |
| [DrHacknik/skyline](https://github.com/DrHacknik/skyline) 🆕 | 61 | Run Nintendo Switch homebrew & games on your Android device! |
| [edisionnano/Pine-jinx](https://github.com/edisionnano/Pine-jinx) | 60 | A local Ryujinx installer for Linux |
| [JDHatten/Switch-Save-Game-Transfer](https://github.com/JDHatten/Switch-Save-Game-Transfer) 🆕 | 59 | This script will allow you to easily transfer your game save files between Ryujinx and Yuzu Switch emulators. |
| [RussoPhone/tomodachi-ltd-recomp](https://github.com/RussoPhone/tomodachi-ltd-recomp) 🆕 | 51 | Unofficial native PC port (alpha) of Tomodachi Life: Living the Dream, built on your computer from your own copy. Linux first. NO game files, firmware or keys included. |
| [Coz-0/smo-recomp](https://github.com/Coz-0/smo-recomp) 🆕 | 48 | Static recompilation of Super Mario Odyssey (Switch, 1.4.1) to native Windows x64. No game data included; bring your own dump. |
| [alechurri/nx-on-orbis](https://github.com/alechurri/nx-on-orbis) | 47 | Eden Switch emulator ported to a jailbroken PS4 Pro |
| [IamSanjid/RMB](https://github.com/IamSanjid/RMB) | 47 | Mouse panning helper for Ryujinx |
| [zhuowei/ryujinx-ios](https://github.com/zhuowei/ryujinx-ios) | 46 | Experiment porting Ryujinx to Apple Silicon and iOS |
| [K4rian/docker-yuzu-room](https://github.com/K4rian/docker-yuzu-room) 🆕 | 46 | A Docker image for the yuzu dedicated multiplayer server based on Alpine Linux. |
| [yuzu-emu-mirror/yuzu-mainline](https://github.com/yuzu-emu-mirror/yuzu-mainline) 🆕 | 35 | Mirror of the yuzu mainline source tree, kept after the upstream repository was taken down |
| [voland-emu/Voland](https://github.com/voland-emu/Voland) 🆕 | 34 | Nintendo Switch emulator for the web, and everywhere else. |

### 🕹️ Ports & Recompilations on Switch

Other platforms' games and emulation frontends running as Switch homebrew.

| Project | Star | Description |
| :--- | ---: | :--- |
| [XProger/OpenLara](https://github.com/XProger/OpenLara) | 5,145 | Open-source reimplementation of the classic Tomb Raider engine, with an in-tree Nintendo Switch homebrew build. |
| [bryanthaboi/gen1recomp](https://github.com/bryanthaboi/gen1recomp) 🆕 | 4,102 | Gen1Recomp - A native Lua / LÖVE2D recreation of Gen 1, 2, and 3 Poke |
| [ihhub/fheroes2](https://github.com/ihhub/fheroes2) | 3,708 | Free recreation of the Heroes of Might & Magic II engine, shipping official Nintendo Switch homebrew builds. |
| [FWGS/xash3d-fwgs](https://github.com/FWGS/xash3d-fwgs) | 2,914 | Open-source GoldSrc (Half-Life) engine reimplementation that builds as Nintendo Switch homebrew. |
| [HarbourMasters/SpaghettiKart](https://github.com/HarbourMasters/SpaghettiKart) 🆕 | 2,481 | I have spaghetti, now i just need a kart |
| [ticohq/tico](https://github.com/ticohq/tico) | 1,428 | Controller-first custom emulation frontend for Switch |
| [EasyRPG/Player](https://github.com/EasyRPG/Player) | 1,252 | RPG Maker 2000/2003 interpreter with a Switch build |
| [lantus/devilution-nx](https://github.com/lantus/devilution-nx) | 890 | Diablo ported to run natively on Switch |
| [nzp-team/nzportable](https://github.com/nzp-team/nzportable) 🆕 | 866 | Call of Duty: Zombies demake, powered by various Quake sourceports. https://docs.nzp.gay/ |
| [autorunhq/autorun](https://github.com/autorunhq/autorun) 🆕 | 537 | Play Windows PC games on your Nintendo Switch. |
| [Cpasjuste/pemu](https://github.com/Cpasjuste/pemu) | 528 | Cpasjuste's Switch port of PPSSPP for playing PSP games on-console. |
| [fail0verflow/switch-linux](https://github.com/fail0verflow/switch-linux) 🆕 | 359 | Linux for the Switch |
| [NaGaa95/NetherSX2_nx](https://github.com/NaGaa95/NetherSX2_nx) 🆕 | 317 | Port of NetherSX2 for Switch. |
| [carafe-nx/carafe](https://github.com/carafe-nx/carafe) 🆕 | 268 | Desktop app that turns Windows games into Switch apps |
| [StevensND/nfsmw-nx](https://github.com/StevensND/nfsmw-nx) 🆕 | 259 | A native Nintendo Switch port of Need For Speed Most Wanted 2005 (Xbox 360 Version) |
| [centollOS/SwitchWakerHD](https://github.com/centollOS/SwitchWakerHD) | 224 | Wind Waker HD (Wii U) statically recompiled for Nintendo Switch with a deko3d renderer. Requires your own game dump. |
| [antoxa2584x/nfsu2-sw](https://github.com/antoxa2584x/nfsu2-sw) | 190 | Need for Speed Underground 2 port from the original Xbox |
| [RedTopper/Super-Haxagon](https://github.com/RedTopper/Super-Haxagon) 🆕 | 167 | A Super Hexagon Clone |
| [NaGaa95/DrasticDS_nx](https://github.com/NaGaa95/DrasticDS_nx) 🆕 | 166 | Port of Drastic DS for Switch. |
| [PalindromicBreadLoaf/dekopon](https://github.com/PalindromicBreadLoaf/dekopon) | 149 | 3DS emulator that runs on the Nintendo Switch, forked from Azahar. |
| [kandowontu2/starfox-enhanced](https://github.com/kandowontu2/starfox-enhanced) 🆕 | 131 | Star Fox Enhanced source and portable platform builds (Assisted by Codex AI) |
| [SirSamael/ppsspp-switch-community-build](https://github.com/SirSamael/ppsspp-switch-community-build) | 113 | Modern community PPSSPP build for Switch |
| [HDErick/BO2-Requiem-NX](https://github.com/HDErick/BO2-Requiem-NX) | 113 | Black Ops 2 Requiem port for the Nintendo Switch |
| [lantus/mame-nx](https://github.com/lantus/mame-nx) 🆕 | 102 | MAME 0.72 for the Nintendo Switch |
| [centollOS/SwitchWaker](https://github.com/centollOS/SwitchWaker) | 97 | The Wind Waker GameCube build running natively on Switch |
| [NaGaa95/hl2_nx](https://github.com/NaGaa95/hl2_nx) 🆕 | 93 | Port of Half Life 2 for Switch. |
| [laureladastra/mcdub3-nx](https://github.com/laureladastra/mcdub3-nx) 🆕 | 89 | Midnight Club 3: DUB Edition (Remix), recompiled to run natively on the Nintendo Switch, Linux, Mac & Windows |
| [retronx-team/love-nx](https://github.com/retronx-team/love-nx) 🆕 | 83 | Switch port of the 2D game engine |
| [xerpi/play-switch](https://github.com/xerpi/play-switch) 🆕 | 80 | Play! - PlayStation2 Emulator (Nintendo Switch port) |
| [Petit-Prince-dev/PokeMMO-NX](https://github.com/Petit-Prince-dev/PokeMMO-NX) 🆕 | 77 | PokeMMO on the Nintendo Switch. |
| [McKay42/McOsu-NX](https://github.com/McKay42/McOsu-NX) 🆕 | 72 | Custom unofficial osu! practice client (Nintendo Switch port) |
| [antoxa2584x/nfsc-sw](https://github.com/antoxa2584x/nfsc-sw) | 67 | Need for Speed Carbon (Xbox Original) ported to run natively on Nintendo Switch. |
| [antoxa2584x/nfsu1-sw](https://github.com/antoxa2584x/nfsu1-sw) | 66 | Need for Speed Underground (Xbox Original) ported to run natively on Nintendo Switch. |
| [Raibatsu/raikopon](https://github.com/Raibatsu/raikopon) 🆕 | 64 | An open-source 3DS emulator for the Nintendo Switch based on Dekopon fork of Azahar |
| [lantus/chocolate-doom-nx](https://github.com/lantus/chocolate-doom-nx) 🆕 | 61 | Chocolate Doom for the Nintendo Switch |
| [fgsfdsfgs/max_nx](https://github.com/fgsfdsfgs/max_nx) 🆕 | 59 | Nintendo Switch port of https://github.com/fgsfdsfgs/max_vita |
| [Alexgg1014/The-Legend-of-Zelda-The-Minish-Cap-Alek-s-Ultimate-NX-Edition](https://github.com/Alexgg1014/The-Legend-of-Zelda-The-Minish-Cap-Alek-s-Ultimate-NX-Edition) | 57 | Switch-focused Minish Cap port with dual/flip layouts, touchscreen second screen and RetroAchievements. |
| [MaximLopez/HeartOfDarkness-SDL](https://github.com/MaximLopez/HeartOfDarkness-SDL) | 57 | SDL2 game port of the Amiga classic Heart of Darkness, with a Switch build. |
| [cutarev/sh2-nx](https://github.com/cutarev/sh2-nx) | 53 | Silent Hill 2 statically recompiled to run on Switch |
| [NaGaa95/gtasa_nx](https://github.com/NaGaa95/gtasa_nx) 🆕 | 53 | Port of GTA San Andreas for Switch. |
| [NaGaa95/ct_nx](https://github.com/NaGaa95/ct_nx) 🆕 | 49 | Port of Chrono Trigger for Switch. |
| [Alexgg1014/The-Legend-of-Zelda-Twilight-Princess-Alek-s-Ultimate-NX-Edition](https://github.com/Alexgg1014/The-Legend-of-Zelda-Twilight-Princess-Alek-s-Ultimate-NX-Edition) | 49 | Unofficial Nintendo Switch homebrew port of Dusklight (Twilight Princess). |
| [devrim-yildiz/wine-nx](https://github.com/devrim-yildiz/wine-nx) 🆕 | 47 | Experimental Wine runtime for Nintendo Switch: AArch64 Windows PE loading, Horizon/libnx integration, win32u USER/GDI bring-up, software framebuffer display, touch input, and early Notepad GUI support. |
| [retronx-team/stepmania-nx](https://github.com/retronx-team/stepmania-nx) 🆕 | 47 | Stepmania 5.x Switch Port |
| [lantus/cannonball-nx](https://github.com/lantus/cannonball-nx) 🆕 | 46 | Nintendo Switch Port of Cannonball  |
| [cutarev/sh3-nx](https://github.com/cutarev/sh3-nx) 🆕 | 41 | Silent Hill 3 PC statically recompiled for the Nintendo Switch (native NRO, no emulator) |
| [VasilkovND/ds2-nx](https://github.com/VasilkovND/ds2-nx) 🆕 | 39 | Dead Space 2 (Xbox 360) running natively on the Nintendo Switch: build from source with your own copy of the game |
| [lain3d/HeavenClientNX](https://github.com/lain3d/HeavenClientNX) 🆕 | 38 | Switch Port for HeavenClient, a from-scratch client for MapleStory servers |
| [fungalspores/prototype-switch](https://github.com/fungalspores/prototype-switch) | 37 | Prototype and Prototype 2 (Xbox 360) for Nintendo Switch: static recompilation with ReXGlue. |
| [clamintus/ONScripter-NX](https://github.com/clamintus/ONScripter-NX) | 37 | Nintendo Switch port of ONScripter (the older, more compatible engine revision), now in HD. |
| [Sblerky/GameArcade](https://github.com/Sblerky/GameArcade) 🆕 | 37 | A homebrew game for Nintendo Switch |
| [NaGaa95/gdash_nx](https://github.com/NaGaa95/gdash_nx) 🆕 | 33 | Port of Geometry Dash for Switch. |
| [lantus/postal-nx](https://github.com/lantus/postal-nx) 🆕 | 33 | Nintendo Switch port of Postal |
| [retronx-team/supermariowar-nx](https://github.com/retronx-team/supermariowar-nx) 🆕 | 33 | Switch port of Super Mario War, a fun Super Mario multiplayer game |
| [NaGaa95/gtactw_nx](https://github.com/NaGaa95/gtactw_nx) 🆕 | 33 | GTA: CTW for Switch |
| [BernardoGiordano/2048](https://github.com/BernardoGiordano/2048) | 31 | Switch homebrew port of the puzzle game 2048. |
| [jenergy/jzIntvImGui](https://github.com/jenergy/jzIntvImGui) 🆕 | 31 | A cross-platform GUI for jzIntv |

### 🧩 Sysmodules, Overlays & Saves

Overclocking, FTP, cheat engines, Tesla overlays and save managers.

| Project | Star | Description |
| :--- | ---: | :--- |
| [BernardoGiordano/Checkpoint](https://github.com/BernardoGiordano/Checkpoint) | 3,118 | Fast homebrew save manager for 3DS and Switch |
| [J-D-K/JKSV](https://github.com/J-D-K/JKSV) | 1,933 | Save manager for dumping and restoring saves |
| [mtheall/ftpd](https://github.com/mtheall/ftpd) | 1,740 | Long-standing FTP server for both 3DS and Switch; runs as a background sysmodule on Switch. |
| [WerWolv/EdiZon](https://github.com/WerWolv/EdiZon) | 1,304 | Save editor and memory trainer frontend |
| [exelix11/SwitchThemeInjector](https://github.com/exelix11/SwitchThemeInjector) | 1,263 | Create and inject custom system themes |
| [kwsch/NHSE](https://github.com/kwsch/NHSE) | 1,259 | Animal Crossing: New Horizons save editor — the de facto standard for editing Switch saves. |
| [retronx-team/sys-clk](https://github.com/retronx-team/sys-clk) | 1,179 | Overclocking and underclocking sysmodule with a frontend |
| [WerWolv/Tesla-Menu](https://github.com/WerWolv/Tesla-Menu) | 1,126 | The Nintendo Switch overlay menu |
| [cathery/sys-con](https://github.com/cathery/sys-con) | 1,114 | Sysmodule adding third-party controller support |
| [joel16/NX-Shell](https://github.com/joel16/NX-Shell) | 1,076 | A multi-purpose file manager |
| [ppkantorski/Ultrahand-Overlay](https://github.com/ppkantorski/Ultrahand-Overlay) | 701 | Fully craft-able overlay executor for the Nintendo Switch; the current workhorse of the Tesla ecosystem. |
| [WerWolv/nx-ovlloader](https://github.com/WerWolv/nx-ovlloader) | 583 | The host process that loads Tesla OVL overlays. |
| [averne/Fizeau](https://github.com/averne/Fizeau) 🆕 | 513 | Color management on the Nintendo Switch |
| [tallbl0nde/NX-Activity-Log](https://github.com/tallbl0nde/NX-Activity-Log) 🆕 | 504 | Homebrew application for the Nintendo Switch which displays play activity with more accuracy |
| [cathery/sys-ftpd](https://github.com/cathery/sys-ftpd) | 299 | Nintendo Switch FTP server running as a background sysmodule; the actively maintained fork of mtheall/ftpd. |
| [WerWolv/ovl-sysmodules](https://github.com/WerWolv/ovl-sysmodules) 🆕 | 296 | A sysmodule selector for Tesla |
| [Horizon-OC/Horizon-OC](https://github.com/Horizon-OC/Horizon-OC) | 265 | Open-source overclocking tool for Atmosphere |
| [WerWolv/libtesla](https://github.com/WerWolv/libtesla) 🆕 | 254 | The support library for Tesla overlays |
| [plutooo/nx-btred](https://github.com/plutooo/nx-btred) | 251 | Re-enables the Bluetooth audio output Nintendo disabled on-console. |
| [n00mkrad/tesla-overlays-list](https://github.com/n00mkrad/tesla-overlays-list) | 231 | Central list of all Tesla overlays |
| [jakibaki/sys-netcheat](https://github.com/jakibaki/sys-netcheat) | 227 | Open-source cheat engine running on the console |
| [ThemezerNX/Themezer-NX](https://github.com/ThemezerNX/Themezer-NX) | 151 | Theme manager that pulls and applies custom themes, including from themezer.net. |
| [jakibaki/sys-ftpd](https://github.com/jakibaki/sys-ftpd) | 130 | FTP daemon as a Switch sysmodule |
| [misson20000/exefs_patches](https://github.com/misson20000/exefs_patches) | 130 | ExeFS patches loaded by Atmosphere |
| [SunResearchInstitute/SwitchPresence-Rewritten](https://github.com/SunResearchInstitute/SwitchPresence-Rewritten) 🪦 | 130 | Rewritten Discord presence server (archived) |
| [lud99/botw-unexplored](https://github.com/lud99/botw-unexplored) 🆕 | 115 | Easily view the unexplored korok seeds and locations in your BotW savefile on your Switch |
| [jakibaki/hid-mitm](https://github.com/jakibaki/hid-mitm) | 105 | Mitm the Horizon HID service for third-party controllers |
| [Random06457/SwitchPresence](https://github.com/Random06457/SwitchPresence) | 85 | Custom sysmodule for Discord Rich Presence |
| [Cesura/nxsh](https://github.com/Cesura/nxsh) 🆕 | 81 | BusyBox-like remote shell for the Nintendo Switch over telnet [UNMAINTAINED] |
| [J-D-K/PNGShot](https://github.com/J-D-K/PNGShot) | 80 | Sysmodule that exports screenshots as PNG |
| [shinyquagsire23/SaltyNX](https://github.com/shinyquagsire23/SaltyNX) 🆕 | 80 | Background process for the Nintendo Switch for file/code modification |
| [TOM-BadEN/KeyX](https://github.com/TOM-BadEN/KeyX) 🆕 | 68 | Nintendo Switch - Supports Turbo, Remapping and Macro. |
| [HamletDuFromage/nx-locale-switcher](https://github.com/HamletDuFromage/nx-locale-switcher) 🆕 | 62 | Changes the locale for specific titles on your Nintendo Switch |
| [ITotalJustice/ftpsrv](https://github.com/ITotalJustice/ftpsrv) | 61 | Small and fast FTP server sysmodule by ITotalJustice. |
| [lud99/totk-unexplored](https://github.com/lud99/totk-unexplored) 🆕 | 52 | Easily view all the unexplored collectibles in your TotK savefile on your Switch! |
| [WerWolv/Tesla-Template](https://github.com/WerWolv/Tesla-Template) 🆕 | 51 | A template repository for Tesla Overlay Homebrews |
| [kiasta/PKSE](https://github.com/kiasta/PKSE) 🆕 | 51 | PKSE is a homebrew application for conveniently editing Pokemon save files on the Nintendo Switch, without having to transfer save files to your PC. |
| [yellows8/switch_sysmodule](https://github.com/yellows8/switch_sysmodule) 🆕 | 47 | Custom sysmodule for Nintendo Switch for native RPC. |
| [masagrator/Status-Monitor-Deux](https://github.com/masagrator/Status-Monitor-Deux) 🆕 | 47 | Next iteration of Status Monitor overlay for Nintendo Switch that gives much more freedom in how people want it to look by utilizing custom scripting language |
| [alexislours/ltd-save-editor](https://github.com/alexislours/ltd-save-editor) | 44 | Browser-based save editor for Tomodachi Life: Living the Dream. |
| [nookingtons/network_mitm](https://github.com/nookingtons/network_mitm) 🆕 | 40 | Nintendo Switch Network mitm sysmodule |
| [Hartie95/sysdvr-overlay](https://github.com/Hartie95/sysdvr-overlay) | 35 | Overlay for checking and switching the current SysDVR capture mode. |
| [NX-Family/NX-Translation](https://github.com/NX-Family/NX-Translation) 🆕 | 34 | A Homebrew translation of Nintendo Switch Firmware |

### 📦 Dumping, Packing & Filesystem

Parse, compress, install and back up NSP, NSZ and XCI files.

| Project | Star | Description |
| :--- | ---: | :--- |
| [nicoboss/nsz](https://github.com/nicoboss/nsz) | 2,458 | Homebrew-compatible NSP and XCI compressor |
| [developersu/ns-usbloader](https://github.com/developersu/ns-usbloader) | 2,353 | Desktop uploader for Awoo Installer, GoldLeaf and Tinfoil that also injects RCM payloads. |
| [julesontheroad/NSC_BUILDER](https://github.com/julesontheroad/NSC_BUILDER) | 2,078 | Batch clean, compress and rebuild game dumps |
| [Huntereb/Awoo-Installer](https://github.com/Huntereb/Awoo-Installer) | 1,935 | No-nonsense NSP, NSZ, XCI and XCZ installer |
| [DarkMatterCore/nxdumptool](https://github.com/DarkMatterCore/nxdumptool) 🪦 | 1,359 | Dump XCI, NSP and HFS0 data from the console (archived) |
| [SciresM/hactool](https://github.com/SciresM/hactool) | 1,268 | Parse, decrypt and extract common Switch file formats |
| [eliboa/NxNandManager](https://github.com/eliboa/NxNandManager) | 987 | Explore, back up, mount and resize the NAND |
| [a1ex4/ownfoil](https://github.com/a1ex4/ownfoil) | 953 | Library manager with automated maintenance tasks |
| [suchmememanyskill/TegraExplorer](https://github.com/suchmememanyskill/TegraExplorer) | 847 | Payload-based hex editor and file manager for the NAND and SD partitions. |
| [GerbilSoft/rom-properties](https://github.com/GerbilSoft/rom-properties) | 674 | ROM properties shell extension with NX image support |
| [jakcron/nstool](https://github.com/jakcron/nstool) 🆕 | 565 | General purpose read/extract tool for Nintendo Switch file formats. |
| [ihaveamac/ninfs](https://github.com/ihaveamac/ninfs) 🆕 | 545 | FUSE filesystem Python scripts for Nintendo console files |
| [StudentBlake/XCI-Explorer](https://github.com/StudentBlake/XCI-Explorer) | 448 | Browse the contents of XCI dumps |
| [luketanti/CyberFoil](https://github.com/luketanti/CyberFoil) | 386 | Another NSP, NSZ, XCI and XCZ installer |
| [smarkyie/NSP-Box](https://github.com/smarkyie/NSP-Box) | 362 | Experimental Switch 2 game packager |
| [Myster-Tee/NxFileViewer](https://github.com/Myster-Tee/NxFileViewer) 🆕 | 350 | Tool to view Nintendo Switch file |
| [developersu/ns-usbloader-mobile](https://github.com/developersu/ns-usbloader-mobile) 🆕 | 306 | Android Tinfoil/Awoo/GoldLeaf files uploader |
| [blawar/tinleaf](https://github.com/blawar/tinleaf) | 304 | Awoo-derived installer |
| [Root-MtX/Nro2Nsp](https://github.com/Root-MtX/Nro2Nsp) | 290 | Wrap homebrew NROs into installable NSPs |
| [fourminute/Fluffy](https://github.com/fourminute/Fluffy) | 269 | A feature-rich tool for installing and managing NSP files on the Switch. |
| [nozwock/yanu](https://github.com/nozwock/yanu) 🆕 | 268 | Yet Another NSP Updater for Skyline |
| [sansy02/SwitchPorter](https://github.com/sansy02/SwitchPorter) | 257 | USB screenshot and video exporter for the Switch, with cover art, search, batch export and duplicate detection. |
| [rlaphoenix/NTON](https://github.com/rlaphoenix/NTON) | 245 | Packs any .nro into an NSP forwarder so homebrew shows up on the HOME menu with online access. |
| [wetor/ONScripter-jh-Switch](https://github.com/wetor/ONScripter-jh-Switch) 🆕 | 221 | ONScripter-jh for Nintendo Switch |
| [garoxas/NX_Game_Info](https://github.com/garoxas/NX_Game_Info) 🆕 | 214 | Tool to read information from Nintendo Switch game files |
| [TooTallNate/switch-nsp-forwarder](https://github.com/TooTallNate/switch-nsp-forwarder) | 141 | Homebrew app that generates and installs NSP-to-NRO forwarders so titles appear in the Homebrew Launcher. |
| [rajkosto/biskeydump](https://github.com/rajkosto/biskeydump) 🆕 | 130 | fusee payload that dumps your BIS keys |
| [Destiny1984/XCI-Cutter](https://github.com/Destiny1984/XCI-Cutter) 🪦 | 129 | Trim unused space from XCI dumps (archived) |
| [Aionmagan/NSPsplitty](https://github.com/Aionmagan/NSPsplitty) 🆕 | 110 | Tool to split files targeted at the nintendo switch, also useful for general file splitting |
| [ivaano/NsxLibraryManager](https://github.com/ivaano/NsxLibraryManager) | 109 | Another library manager for NSP and NSZ files |
| [vinicioslc/tinfoil-hat](https://github.com/vinicioslc/tinfoil-hat) | 100 | Serve your dumps from a personal server |
| [CaiMiao/Tencent-switcher-GUI](https://github.com/CaiMiao/Tencent-switcher-GUI) 🆕 | 98 | a Nintendo Switch GUI homebrew for switching Tencent HOS features from/to global version |
| [CaramelDunes/prodinfo_gen](https://github.com/CaramelDunes/prodinfo_gen) 🆕 | 94 | A Nintendo Switch payload that can generate minimal, console-unique, PRODINFO files. |
| [nicoboss/nsZip](https://github.com/nicoboss/nsZip) 🆕 | 94 | nsZip is a tool to compress/decompress Nintendo Switch games using the here specified NSZ file format |
| [blawar/lithium](https://github.com/blawar/lithium) 🆕 | 87 | Lightweight Nintendo Switch Title Installer |
| [TooTallNate/switch-tools](https://github.com/TooTallNate/switch-tools) 🆕 | 82 | Web app to create "NSP forwarders" for your modded Nintendo Switch  |
| [MegatonHammer/linkle](https://github.com/MegatonHammer/linkle) 🆕 | 80 | The legendary hero that can create various Nintendo Switch formats from her rusty crossbows |
| [cucholix/NX-IPS-romfs-compilation](https://github.com/cucholix/NX-IPS-romfs-compilation) 🆕 | 79 | Nintendo Switch graphics mods |
| [yuyinws/switch-card](https://github.com/yuyinws/switch-card) 🆕 | 79 | Generate shareable cards from your Nintendo Switch play records |
| [emiyl/nxDumpMerger](https://github.com/emiyl/nxDumpMerger) 🆕 | 78 | Simple merger for Nintendo Switch dumped content |
| [lunixoid/dbibackend](https://github.com/lunixoid/dbibackend) 🆕 | 77 | Install local titles into Nintendo switch via USB |
| [RenanGreca/Switch-Screenshots](https://github.com/RenanGreca/Switch-Screenshots) 🆕 | 73 | Script to organize Nintendo Switch screenshots by game title instead of date. |
| [duck-psycho/nsz-converter](https://github.com/duck-psycho/nsz-converter) 🆕 | 72 | Android application for converting(decompressing) NSZ files to NSP |
| [shadowninja108/HACGUI](https://github.com/shadowninja108/HACGUI) 🆕 | 72 | A simple interface for extracting Nintendo Switch contents. |
| [pxdl/nxshot](https://github.com/pxdl/nxshot) 🆕 | 61 | Automatically organize and timestamp your Nintendo Switch captures |
| [dslatt/nso-icon-tool](https://github.com/dslatt/nso-icon-tool) 🆕 | 61 | A switch homebrew which allows you to create user icons like NSO |
| [sthetix/NX-Migrator-Pro](https://github.com/sthetix/NX-Migrator-Pro) 🆕 | 60 | A professional partition management tool for Nintendo Switch SD cards with dual-mode operation: Migration and Cleanup. |
| [TheGreatRambler/SwiTAS](https://github.com/TheGreatRambler/SwiTAS) | 58 | Toolkit for producing Nintendo Switch TAS runs by injecting inputs through homebrew. |
| [FerasArabiat/SplitNSP-Swift-GUI](https://github.com/FerasArabiat/SplitNSP-Swift-GUI) 🆕 | 49 | MacOS Split Nintendo Switch NSP to FAT32 friendly sizes. |
| [vgmoose/nro-asset-editor](https://github.com/vgmoose/nro-asset-editor) 🆕 | 48 | Edit asset data in Switch homebrew .nro files |
| [Langegen/TorrentShopNX](https://github.com/Langegen/TorrentShopNX) | 46 | BitTorrent client for Switch that streams and installs titles as they download. |
| [bodyXY/Ultimate-Material-Hactool-GUI](https://github.com/bodyXY/Ultimate-Material-Hactool-GUI) 🆕 | 40 | Another Hactool GUI |
| [JeremKOYTB/TriCoreDownloader](https://github.com/JeremKOYTB/TriCoreDownloader) 🆕 | 40 | A GUI tool to download official Nintendo firmwares (Switch 1, Wii U, 3DS) directly from their servers. |
| [masagrator/PortalNXSideLoader](https://github.com/masagrator/PortalNXSideLoader) 🆕 | 39 | Portal Collection File Sideloader for Nintendo Switch |
| [CNX17/NSP-Auto-Installer-Maker](https://github.com/CNX17/NSP-Auto-Installer-Maker) 🆕 | 38 | App to create a  Installer NSP with content like retroroms or Homebrews for Nintendo Switch |
| [choss/java-xci-splitter](https://github.com/choss/java-xci-splitter) 🆕 | 34 | split, trim xci & nsp files for nintendo switch, written in java |
| [diegotl/Empusa](https://github.com/diegotl/Empusa) | 34 | macOS tool that downloads and lays out the latest payloads, NSPs and homebrew straight onto the SD card. |
| [micherwa/nsz-to-nsp](https://github.com/micherwa/nsz-to-nsp) 🆕 | 33 | Batch-convert NSZ files back to NSP |
| [nintendo-switch-homebrew/XCI_Converter](https://github.com/nintendo-switch-homebrew/XCI_Converter) 🆕 | 33 | Convert your .xci backup to playable Nintendo Switch games 💰 (For linux and mac) |
| [0CBH0/nsnsotool](https://github.com/0CBH0/nsnsotool) 🆕 | 33 | Compress and decompress NSO files, for both Switch generations |
| [davFaithid/NSP-to-XCI-Converter](https://github.com/davFaithid/NSP-to-XCI-Converter) 🆕 | 31 | Converts NSP (Nintendo Switch Package) a.k.a. eShop games or DLC to XCI (NX Cartridge Image) Format |

### 🧪 Cheats, 60FPS & Patches

Cheat databases, graphics patches and automatic updaters.

| Project | Star | Description |
| :--- | ---: | :--- |
| [ChanseyIsTheBest/NX-60FPS-RES-GFX-Cheats](https://github.com/ChanseyIsTheBest/NX-60FPS-RES-GFX-Cheats) | 896 | Database of 60FPS, resolution and graphics cheats |
| [ibnux/switch-cheat](https://github.com/ibnux/switch-cheat) | 701 | Nintendo Switch cheat database |
| [bad1dea/NXCheats](https://github.com/bad1dea/NXCheats) | 680 | Community collection of cheats |
| [WerWolv/EdiZon_CheatsConfigsAndScripts](https://github.com/WerWolv/EdiZon_CheatsConfigsAndScripts) | 545 | Official EdiZon configs and editor scripts |
| [masagrator/FPSLocker](https://github.com/masagrator/FPSLocker) 🆕 | 536 | Set custom FPS in Nintendo Switch games |
| [HamletDuFromage/switch-cheats-db](https://github.com/HamletDuFromage/switch-cheats-db) | 425 | A database of cheats for the Nintendo Switch |
| [skylar2k/SXOS-CheatDB](https://github.com/skylar2k/SXOS-CheatDB) | 358 | Cheat database for Team Xecuter's SXOS |
| [zzpong/Interactive-ASM-Cheats-Updater](https://github.com/zzpong/Interactive-ASM-Cheats-Updater) | 257 | One-click updater for interactive ASM cheats |
| [tomvita/MyNXCheats](https://github.com/tomvita/MyNXCheats) | 240 | Cheats collected and written by tomvita |
| [EasyConNS/EasyCon](https://github.com/EasyConNS/EasyCon) 🆕 | 236 | 🎮 EasyCon: The Ultimate Nintendo Switch Automation Powerhouse |
| [StevensND/ue4-emuswitch-60fps](https://github.com/StevensND/ue4-emuswitch-60fps) | 155 | 60FPS mods for Unreal Engine titles locked to 30FPS |
| [Arch9SK7/MyNXCheats](https://github.com/Arch9SK7/MyNXCheats) | 154 | Atmosphere cheat codes for various games |
| [HamletDuFromage/switch-cheats-updater](https://github.com/HamletDuFromage/switch-cheats-updater) 🪦 | 147 | On-console cheat updater (archived) |
| [Dinones/Nintendo-Switch-Pokemon-Shiny-Hunter](https://github.com/Dinones/Nintendo-Switch-Pokemon-Shiny-Hunter) 🆕 | 124 | Search for shiny pokémon on your Nintendo Switch while sleeping! |
| [berichan/SysBot.ACNHOrders](https://github.com/berichan/SysBot.ACNHOrders) 🆕 | 112 | Queue-based and/or pure automation-styled ACNH SysBot |
| [tomvita/NXCheatCode](https://github.com/tomvita/NXCheatCode) | 107 | Cheat code collection for Switch titles |
| [Manu098vm/Switch-Gift-Data-Manager](https://github.com/Manu098vm/Switch-Gift-Data-Manager) 🆕 | 104 | The Switch Gift Data Manager tool creates custom BCAT packets to inject Wondercards into Pokémon games on Nintendo Switch. |
| [masagrator/NXGameScripts](https://github.com/masagrator/NXGameScripts) 🆕 | 72 | Various scripts dedicated to Nintendo Switch games |
| [chpoit/utsushis-charm](https://github.com/chpoit/utsushis-charm) 🆕 | 48 | Easily import all of your Monster Hunter Rise charms to your armor set searcher of choice   |
| [solleo1989/SwitchCheatCodeManager](https://github.com/solleo1989/SwitchCheatCodeManager) 🆕 | 40 | A Nintendo Switch Cheat Code Management Tool |

### 🎨 Mods & Decompilation

Modding frameworks, mod managers and game decompilation projects.

| Project | Star | Description |
| :--- | ---: | :--- |
| [zeldaret/botw](https://github.com/zeldaret/botw) | 2,431 | Decompilation of Breath of the Wild 1.5.0 |
| [amakvana/SwitchEmuModDownloader](https://github.com/amakvana/SwitchEmuModDownloader) | 728 | Cross-platform one-click mod downloader |
| [StevensND/switch-port-mods](https://github.com/StevensND/switch-port-mods) 🆕 | 633 | Nintendo Switch Mods for some games. Mainly made + focus on Switch Emulators. This is my main mods repository. However don't forget to check the UE repository too. |
| [yuzu-mirror/yuzu-mod-archive](https://github.com/yuzu-mirror/yuzu-mod-archive) | 599 | Archive of mods from the yuzu era |
| [nadrino/SimpleModManager](https://github.com/nadrino/SimpleModManager) | 475 | Homebrew mod manager that toggles zipped mods straight from the SD card. |
| [kwsch/pkNX](https://github.com/kwsch/pkNX) 🆕 | 458 | Pokémon (Nintendo Switch) ROM Editor & Randomizer |
| [Raytwo/ARCropolis](https://github.com/Raytwo/ARCropolis) | 393 | Modding framework for Super Smash Bros. Ultimate |
| [open-ead/sead](https://github.com/open-ead/sead) 🆕 | 256 | Decompilation of sead: the standard C++ library for first-party Nintendo games |
| [TOM-BadEN/NX-Mod-Manager](https://github.com/TOM-BadEN/NX-Mod-Manager) 🆕 | 245 | Nintendo Switch Mod Manager |
| [FuryBaguette/SwitchLayoutEditor](https://github.com/FuryBaguette/SwitchLayoutEditor) 🆕 | 215 | A layout editor for the Nintendo Switch |
| [PoloNX/SimpleModDownloader](https://github.com/PoloNX/SimpleModDownloader) | 168 | Switch homebrew that downloads mods straight from GameBanana on console. |
| [zaksabeast/CaptureSight](https://github.com/zaksabeast/CaptureSight) | 166 | Tesla overlay showing Pokémon game info |
| [vasilvestre/totk-mod-manager-for-switch-emulators](https://github.com/vasilvestre/totk-mod-manager-for-switch-emulators) | 151 | Mod manager for Tears of the Kingdom |
| [leoetlino/botw-re-notes](https://github.com/leoetlino/botw-re-notes) 🆕 | 110 | Reverse engineering notes and tools for The Legend of Zelda: Breath of the Wild |
| [NX-Editor/NxEditor](https://github.com/NX-Editor/NxEditor) 🆕 | 99 | A general editor for editing first-party Nintendo formats. Primary aimed at support for Tears of the Kingdom files and more modern Nintendo Switch files. |
| [leoetlino/botw](https://github.com/leoetlino/botw) 🆕 | 98 | Parameter files in a human readable format. Models, sound files, etc. and any other copyrighted content ARE NOT INCLUDED. This CANNOT be used to play the game. |
| [alucardiio-yt/AIO-MOD-Updater](https://github.com/alucardiio-yt/AIO-MOD-Updater) 🆕 | 90 | AIO MOD Updater for Nintendo Switch |
| [zeldamods/objmap](https://github.com/zeldamods/objmap) 🆕 | 89 | Breath of the Wild object map |
| [YoshiCrystal9/FortPatcher-NX](https://github.com/YoshiCrystal9/FortPatcher-NX) | 86 | Patcher that lets modded or banned Switch consoles keep loading older and current Fortnite builds. |
| [ultimate-research/UltimateModManager](https://github.com/ultimate-research/UltimateModManager) | 83 | Switch homebrew mod manager built specifically for Smash Ultimate. |
| [masagrator/HigurashiENX](https://github.com/masagrator/HigurashiENX) 🆕 | 81 | Higurashi no Naku Koro ni English Translation Mod for Nintendo Switch |
| [shadowninja108/Starlight](https://github.com/shadowninja108/Starlight) 🆕 | 78 | Linking and hooking environment for the Splatoon 2 executable (dormant since 2020) |
| [SuperLouis64/RingfitAdventure-BotW-Mod](https://github.com/SuperLouis64/RingfitAdventure-BotW-Mod) 🆕 | 76 | Using a Ring Fit Adventure mod for The Legend of Zelda: Breath of the Wild. This allows the user to control the game with exercises.  |
| [zeldamods/objmap-totk](https://github.com/zeldamods/objmap-totk) 🆕 | 74 | Tears of the Kingdom Object Map |
| [SomeOrdinarySanya/jackbox-online-patch](https://github.com/SomeOrdinarySanya/jackbox-online-patch) | 72 | A LayeredFS mod that removes the Nintendo server requirement when playing Jackbox packs. |
| [ultimate-research/skyline-rs](https://github.com/ultimate-research/skyline-rs) 🆕 | 67 | A Rust library for modding Nintendo Switch games using Skyline |
| [zeldamods/oead](https://github.com/zeldamods/oead) 🆕 | 53 | Library for recent Nintendo EAD formats in first-party games |
| [zeldamods/byml-v2](https://github.com/zeldamods/byml-v2) 🆕 | 51 | Nintendo BYML or BYAML parser, writer and converter. Fully supports Breath of the Wild and Super Mario Odyssey files. |
| [StevensND/ghidra-port-mods-guide](https://github.com/StevensND/ghidra-port-mods-guide) | 47 | Ghidra and IDA guide for updating game mods |
| [pixelomer/Celeste-FMOD2](https://github.com/pixelomer/Celeste-FMOD2) 🆕 | 47 | Utilities for getting FMOD2 to work with Celeste's Linux build on the Nintendo Switch (and other devices as well) |
| [open-ead/agl](https://github.com/open-ead/agl) 🆕 | 47 | Decompilation of agl, a C++ library for first-party Nintendo games that is used for graphics, lighting and parameter utils (AAMP) |
| [ppkantorski/Alchemist](https://github.com/ppkantorski/Alchemist) | 46 | Ultrahand package for downloading, converting and managing mods on console. |
| [jonbarrow/partrick](https://github.com/jonbarrow/partrick) 🆕 | 40 | SMM2 course editor. Core module for Mario Remaker |
| [zeldamods/event-editor](https://github.com/zeldamods/event-editor) 🆕 | 37 | Event flow editor for Breath of the Wild |
| [Scrimas/MH4U-port-to-MHGU](https://github.com/Scrimas/MH4U-port-to-MHGU) 🆕 | 34 | MH4U monsters ported to Monster Hunter Generations Ultimate (Switch) |

### 🧿 Amiibo & NFC

Amiibo data, writers, emulation and Flipper Zero integrations.

| Project | Star | Description |
| :--- | ---: | :--- |
| [Gioman101/FlipperAmiibo](https://github.com/Gioman101/FlipperAmiibo) | 3,647 | Amiibo data prepared for the Flipper Zero |
| [HiddenRamblings/TagMo](https://github.com/HiddenRamblings/TagMo) | 3,222 | PC-side tool for writing Amiibo tags |
| [AmiiboDB/Amiibo](https://github.com/AmiiboDB/Amiibo) | 2,392 | Database of Amiibo .bin and .nfc files |
| [solosky/pixl.js](https://github.com/solosky/pixl.js) | 1,444 | An Amiibo emulator in software |
| [XorTroll/emuiibo](https://github.com/XorTroll/emuiibo) | 1,422 | System-level sysmodule that emulates any Amiibo as a virtual NFC tag. |
| [miffycs/Animal-Crossing-Amiibo](https://github.com/miffycs/Animal-Crossing-Amiibo) | 988 | Step-by-step guide to Animal Crossing Amiibo cards |
| [N3evin/AmiiboAPI](https://github.com/N3evin/AmiiboAPI) 🪦 | 567 | A RESTful API for Amiibo data (archived) |
| [hax0kartik/wumiibo](https://github.com/hax0kartik/wumiibo) | 497 | Amiibo emulation for the Nintendo 3DS |
| [socram8888/amiitool](https://github.com/socram8888/amiitool) | 309 | Reverse-engineered Amiibo cryptography |
| [Grewdon/AmiiboGhost](https://github.com/Grewdon/AmiiboGhost) | 241 | A repository gathering Amiibo .bin dumps |
| [CompSciOrBust/Amiigo](https://github.com/CompSciOrBust/Amiigo) | 233 | On-console NFC emulation UI |
| [AcK77/AmiiBomb-uino](https://github.com/AcK77/AmiiBomb-uino) 🪦 | 222 | Amiibo cloning with an Arduino (archived) |
| [Lucaslhm/AmiiboFlipperConverter](https://github.com/Lucaslhm/AmiiboFlipperConverter) | 202 | Convert Amiibo .bin files for the Flipper Zero |
| [Gustavas007/flipper_zero_amiibo](https://github.com/Gustavas007/flipper_zero_amiibo) | 190 | All Amiibo figures for Flipper Zero emulation |
| [FuryBaguette/AmiiSwap](https://github.com/FuryBaguette/AmiiSwap) 🪦 | 173 | On-console Amiibo manager for Emuiibo (archived) |
| [SkyoKen/RasCon_NS](https://github.com/SkyoKen/RasCon_NS) | 171 | Raspberry Pi controller with Amiibo emulation |
| [Lanjelin/AmiiboConverter](https://github.com/Lanjelin/AmiiboConverter) | 165 | Convert, duplicate and randomize Amiibo data |
| [HiddenRamblings/Thenaya](https://github.com/HiddenRamblings/Thenaya) | 137 | TagMo for the 3DS, proof of concept |
| [cmdwtf/Odiin](https://github.com/cmdwtf/Odiin) | 135 | ISO 14443-A magic-card implementation on nRF52840 |
| [garrett-davidson/pimiibo](https://github.com/garrett-davidson/pimiibo) | 128 | A tool to create your own Amiibo |
| [konstantin-kelemen/arduino-amiibo-tools](https://github.com/konstantin-kelemen/arduino-amiibo-tools) | 117 | Arduino sketches to play with Amiibo |
| [Slluxx/AmiiboGenerator](https://github.com/Slluxx/AmiiboGenerator) 🪦 | 91 | Generate every Amiibo directly on the console (archived) |
| [neverfa11ing/FlipperAmiibosNFC](https://github.com/neverfa11ing/FlipperAmiibosNFC) | 90 | .nfc dumps usable by emulators and Flipper |
| [hax0kartik/amiibo-generator](https://github.com/hax0kartik/amiibo-generator) | 86 | Amiibo generator for Wumiibo |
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

### 🎛️ Controllers & Input

Joy-Con and Pro Controller drivers, emulation and bridges.

| Project | Star | Description |
| :--- | ---: | :--- |
| [Davidobot/BetterJoy](https://github.com/Davidobot/BetterJoy) | 4,812 | Use Switch Pro, Joy-Con and SNES pads on Windows |
| [dekuNukem/Nintendo_Switch_Reverse_Engineering](https://github.com/dekuNukem/Nintendo_Switch_Reverse_Engineering) | 3,802 | A look at the inner workings of Joy-Con and the console |
| [ndeadly/MissionControl](https://github.com/ndeadly/MissionControl) | 3,603 | Use other consoles' controllers natively on Switch |
| [mart1nro/joycontrol](https://github.com/mart1nro/joycontrol) | 1,368 | Emulate Switch controllers over Bluetooth |
| [fossephate/JoyCon-Driver](https://github.com/fossephate/JoyCon-Driver) | 1,122 | vJoy feeder for Joy-Cons and the Pro Controller |
| [CTCaer/jc_toolkit](https://github.com/CTCaer/jc_toolkit) 🆕 | 1,116 | Joy-Con Toolkit |
| [Brikwerk/nxbt](https://github.com/Brikwerk/nxbt) | 1,043 | Control the console from a website, terminal or macro |
| [JibbSmart/JoyShockMapper](https://github.com/JibbSmart/JoyShockMapper) 🆕 | 876 | A tool for PC gamers to play games with DualShock 4, DualSense, JoyCon, and Switch Pro Controllers. Gyro aiming, flick stick. |
| [DanielOgorchock/joycond](https://github.com/DanielOgorchock/joycond) 🆕 | 544 | userspace daemon to combine joy-cons from the hid-nintendo kernel driver |
| [TeamJCD/JoyConDroid](https://github.com/TeamJCD/JoyConDroid) 🆕 | 352 | **ROOT REQUIRED** Turn your Android device into a Controller for your Nintendo Switch |
| [wchill/SwitchInputEmulator](https://github.com/wchill/SwitchInputEmulator) 🆕 | 318 | Nintendo Switch controller emulator that allows for serial input to control the Switch. Emulates a HORIPAD Wired Controller. |
| [JibbSmart/JoyShockLibrary](https://github.com/JibbSmart/JoyShockLibrary) 🆕 | 317 | Read DualSense, DualShock 4, JoyCon, and Pro Controller input on PC -- compiled for Windows, but code should work on other platforms. |
| [riking/joycon](https://github.com/riking/joycon) 🆕 | 297 | Joy-Con input driver for Linux |
| [box2ai-robotics/joycon-robotics](https://github.com/box2ai-robotics/joycon-robotics) 🆕 | 256 | Joycon-Robotics: Low-Cost, Convenient Teleoperation for One- and Two-Arm Robots |
| [MTCKC/ProconXInput](https://github.com/MTCKC/ProconXInput) 🆕 | 212 | A Windows user-mode XInput driver for the Switch Pro Controller. |
| [xiyanxy/BetterJoy_CHS](https://github.com/xiyanxy/BetterJoy_CHS) 🆕 | 207 | Simplified-Chinese BetterJoy build: Nintendo controllers with Cemu (CemHook), Citra, Dolphin and Yuzu, plus system-wide XInput |
| [suchipi/switch-joy-con](https://github.com/suchipi/switch-joy-con) 🆕 | 199 | Use Nintendo Switch Joy-Cons as input devices (Bluetooth) |
| [shinyquagsire23/HID-Joy-Con-Whispering](https://github.com/shinyquagsire23/HID-Joy-Con-Whispering) 🆕 | 198 | Talk to Joy-Con from a PC because it's cool |
| [tomayac/joy-con-webhid](https://github.com/tomayac/joy-con-webhid) 🆕 | 191 | Use the Nintendo Switch Joy-Cons via the WebHID API |
| [tocoteron/joycon-python](https://github.com/tocoteron/joycon-python) 🆕 | 188 | driver for Joy-Con (Nintendo Switch) |
| [magicien/JoyKeyMapper](https://github.com/magicien/JoyKeyMapper) 🆕 | 182 | Nintendo Joy-Con/ProController Key mapper for macOS |
| [joaorb64/joycond-cemuhook](https://github.com/joaorb64/joycond-cemuhook) 🆕 | 177 | Support for cemuhook's UDP protocol for joycond devices |
| [TheFrano/joycon2cpp](https://github.com/TheFrano/joycon2cpp) 🆕 | 145 | repo for the joycon2cpp syncer script |
| [redphx/joydance](https://github.com/redphx/joydance) 🆕 | 134 | Use Joy-Cons to play Ubisoft's Just Dance on all platforms |
| [TheWaveWarden/SwitchProConLinuxUSB](https://github.com/TheWaveWarden/SwitchProConLinuxUSB) 🆕 | 131 | This repository aims to provide a linux driver for the Nintendo Switch Pro Controller when connected via USB. |
| [KaiseiYokoyama/joycon-rs](https://github.com/KaiseiYokoyama/joycon-rs) 🆕 | 130 | Joy-Con library for Rust 🦀 🎮 |
| [typedbyte/switch](https://github.com/typedbyte/switch) 🆕 | 113 | A library for interacting with Nintendo Switch controllers, written in Haskell. |
| [LeonChrome/XinHeLianSheng-Pro2-Bridge](https://github.com/LeonChrome/XinHeLianSheng-Pro2-Bridge) | 90 | Bridge the Switch 2 Pro Controller to Windows wirelessly |
| [barhatsor/joycon.js](https://github.com/barhatsor/joycon.js) 🆕 | 90 | Add controller functionality to your JavaScript game. |
| [Inokinoki/libjoycon](https://github.com/Inokinoki/libjoycon) 🆕 | 89 | A lib to encode/decode Joycon Bluetooth packet. |
| [brianuuu/AutoController_swsh](https://github.com/brianuuu/AutoController_swsh) 🆕 | 88 | Automation for various tasks in Pokemon Sword & Shield and other Pokemon games on Nintendo Switch |
| [juan518munoz/PicoSwitch-WirelessGamepadAdapter](https://github.com/juan518munoz/PicoSwitch-WirelessGamepadAdapter) 🆕 | 80 | Use any bluetooth gamepad on your Nintendo Switch with a Raspberry Pi Pico W. |
| [yuk27/BetterJoyForDolphin](https://github.com/yuk27/BetterJoyForDolphin) 🆕 | 71 |  Allows the Nintendo Switch Pro Controller and Joycons to be used with the Dolphin Emulator |
| [KawaSwitch/Poke-Controller](https://github.com/KawaSwitch/Poke-Controller) 🆕 | 71 | Automation support software for the Nintendo Switch using LUFA Project (AVR), serial communication and video capture |
| [mzyy94/nscon](https://github.com/mzyy94/nscon) 🆕 | 70 | Nintendo Switch Controller simulator written in go |
| [nobonobo/joycon](https://github.com/nobonobo/joycon) 🆕 | 62 | Device access library for Joycon(Nintendo Switch) |
| [Sopsy/joycon-turnoff](https://github.com/Sopsy/joycon-turnoff) 🆕 | 62 | A simple program to shut down Nintendo Switch controllers to preserve their battery. |
| [hannahbee91/nuxbt](https://github.com/hannahbee91/nuxbt) 🆕 | 60 | Control your Nintendo Switch through a website, terminal, or macro. |
| [magicien/JoyConSwift](https://github.com/magicien/JoyConSwift) 🆕 | 59 | IOKit wrapper for Nintendo Joy-Con and ProController (macOS, Swift) |
| [erikmwerner/QJoyControl](https://github.com/erikmwerner/QJoyControl) 🆕 | 55 | Use Nintendo Switch JoyCons to control your Mac |
| [VaderCheng/JoyHarness](https://github.com/VaderCheng/JoyHarness) 🆕 | 52 | Map Nintendo Switch Joy-Cons to Windows 11 keyboard shortcuts over Bluetooth, with left / right / dual auto-detection and hot-swappable profiles |
| [mzyy94/joycon-toolweb](https://github.com/mzyy94/joycon-toolweb) 🆕 | 49 | Joy-Con and Pro Controller color modification tool |
| [jpdante/UE4-JoyConDriver](https://github.com/jpdante/UE4-JoyConDriver) 🆕 | 49 | Unreal Engine 4/5 Nintendo Switch Joy Con Driver |
| [wwwwwwzx/NXController](https://github.com/wwwwwwzx/NXController) 🆕 | 48 | Use keyboard to play Switch games |
| [mumumusuc/bluez-ns-controller](https://github.com/mumumusuc/bluez-ns-controller) 🆕 | 47 | Emulate a Nintendo Switch Pro Controller with BlueZ |
| [0xDarcyJ/JoyType](https://github.com/0xDarcyJ/JoyType) 🆕 | 45 | Nintendo Joy-Con → The ultimate controller for coding. |
| [mumumusuc/joycon-toolkit](https://github.com/mumumusuc/joycon-toolkit) 🆕 | 43 | Joy-Con toolkit for Linux & Android |
| [mumumusuc/Bluetooth-Joycon](https://github.com/mumumusuc/Bluetooth-Joycon) 🆕 | 43 | Emulate a Switch Pro Controller over Bluetooth from Android 9 or Linux BlueZ |
| [ToadKing/switch-pro-x](https://github.com/ToadKing/switch-pro-x) 🆕 | 42 | A userland driver for the Nintendo Switch Pro controller in wired mode |
| [Yamakaky/joy](https://github.com/Yamakaky/joy) 🆕 | 40 | Library and tools for working with Nintendo Switch JoyCon/Pro Controller |
| [SymenYang/Magic-Joy-Con](https://github.com/SymenYang/Magic-Joy-Con) 🆕 | 40 | Use Nintendo Switch's Joy-Con to control your Mac |
| [wazho/ns-joycon](https://github.com/wazho/ns-joycon) 🆕 | 36 | Extract data from connected Jon-Con of Nintendo Switch. |
| [unvirus/proconcon](https://github.com/unvirus/proconcon) 🆕 | 36 | スプラトゥーン3 マウスコンバータ Splatoon3 mouse and keyboard |

| [Keymorph](https://keymorph.app) | - | Windows app that enables native keyboard and mouse on Nintendo Switch without console modifications. Supports per-game sensitivity, button mapping, and dead zones. |
### 🔩 Hardware, MCUs & Repair

eMMC and NAND readers, UART and board-level repair, plus controller and payload gadgets built on microcontrollers.

| Project | Star | Description |
| :--- | ---: | :--- |
| [progmem/Switch-Fightstick](https://github.com/progmem/Switch-Fightstick) 🆕 | 460 | Proof-of-Concept LUFA Project for the Nintendo Switch. Uses reverse-engineering of the Pokken Tournament Pro Pad for the Wii U and Switch System v3.0.0 |
| [DavidPagels/retro-pico-switch](https://github.com/DavidPagels/retro-pico-switch) 🆕 | 227 | Play Nintendo Switch Online N64 games using an Original N64 controller via a Raspberry Pi Pico! |
| [r57zone/DSAdvance](https://github.com/r57zone/DSAdvance) 🆕 | 196 | Advanced Xbox controller emulation for DualSense, DualShock 4, Pro Controller, Joy-Cons / Продвинутая эмуляция Xbox геймпада для DualSense, DualShock 4, Pro контроллера, Джойконов |
| [nullstalgia/UARTSwitchCon](https://github.com/nullstalgia/UARTSwitchCon) 🆕 | 179 | ESP32 and Arduino (AVR) compatible, UART controlled Nintendo Switch controller emulators. |
| [FreeJoy-Team/FreeJoyConfiguratorQt](https://github.com/FreeJoy-Team/FreeJoyConfiguratorQt) 🆕 | 174 | GUI utility for configuration and setting up FreeJoy embedded controller |
| [CTCaer/battery_desync_fix_nx](https://github.com/CTCaer/battery_desync_fix_nx) | 168 | Homebrew that re-syncs the battery gauge with the real charge level, by the hekate author. |
| [LuiCat/ArduinoTaikoController](https://github.com/LuiCat/ArduinoTaikoController) 🆕 | 161 | Sketch for Arduino based taiko game controller circuit for PC and Nintendo Switch |
| [NathanReeves/BlueCubeMod](https://github.com/NathanReeves/BlueCubeMod) 🆕 | 159 | ESP32 GameCube Controller Bluetooth conversion for Nintendo Switch |
| [sthetix/NANDFixPro](https://github.com/sthetix/NANDFixPro) 🆕 | 130 | A comprehensive GUI tool for Nintendo Switch NAND repair, designed to simplify complex recovery processes into a user-friendly, step-by-step interface. |
| [lefmarna/NintendoSwitchControlLibrary](https://github.com/lefmarna/NintendoSwitchControlLibrary) 🆕 | 126 | A library for microcontrollers that uses Arduino to automate Nintendo Switch games. |
| [squirelo/Arduino-JoyCon-Library-for-Nintendo-Switch](https://github.com/squirelo/Arduino-JoyCon-Library-for-Nintendo-Switch) 🆕 | 123 | Transform your ATmega32u4 based Arduino boards into Nintendo Switch-compatible gamepads! This library enables the Arduino Leonardo, Micro, or compatible clones to be recognized as HID game controllers with customizable inputs. Featuring support for up to 16 buttons, a hat switch, and dual analog sticks with 8-bit precision |
| [suchmememanyskill/EmmcHaccGen](https://github.com/suchmememanyskill/EmmcHaccGen) | 123 | General-purpose eMMC unlocking scripts meant to replace ChoiDuJour. |
| [ignasurba/mmcblkNX](https://github.com/ignasurba/mmcblkNX) 🆕 | 119 | Hardware eMMC reader capable of reading Nintendo Switch boot0, boot1 and rawnand |
| [scottbez1/SwitchOrnamentReference](https://github.com/scottbez1/SwitchOrnamentReference) 🆕 | 100 | Reference code for my homemade Nintendo Switch ornament |
| [joel16/SwitchIdent](https://github.com/joel16/SwitchIdent) 🆕 | 82 | An identity tool for the Nintendo Switch |
| [VinDuv/switch-arduino-controller](https://github.com/VinDuv/switch-arduino-controller) 🆕 | 76 | Nintendo Switch controller emulator using an Arduino, with Pokémon Sword/Shield automation scripts. |
| [FreeJoy-Team/FreeJoyConfigurator](https://github.com/FreeJoy-Team/FreeJoyConfigurator) 🆕 | 70 | GUI utility for configuration and setting up FreeJoy embedded controller |
| [dornbirndevelops/nintendo-switch-controller-mcu](https://github.com/dornbirndevelops/nintendo-switch-controller-mcu) 🆕 | 64 | control your Nintendo Switch using an Arduino UNO R3 |
| [CrazyRedMachine/LUFAHybridFightstick](https://github.com/CrazyRedMachine/LUFAHybridFightstick) 🆕 | 62 | Nintendo switch AND XInput controller for Arduino Leonardo and Pro Micro |
| [gdsports/NSGadget_Pi](https://github.com/gdsports/NSGadget_Pi) 🆕 | 59 | Raspberry Pi impersonates Nintendo Switch controller |
| [dekuNukem/joyAnalog](https://github.com/dekuNukem/joyAnalog) 🆕 | 59 | Custom board for Joycon input automation |
| [judjdigj/LeonardoTaiko](https://github.com/judjdigj/LeonardoTaiko) 🆕 | 56 | An easy to build taiko controller e-box. Compatible with Arduino Leonardo and Pro Micro. Support Nintendo Switch and PC. |
| [mumumusuc/pi-joystick](https://github.com/mumumusuc/pi-joystick) 🆕 | 55 | Emulate a Nintendo Switch controller and sound card with a Raspberry Pi Zero |
| [knflrpn/SwiCC_RP2040](https://github.com/knflrpn/SwiCC_RP2040) 🆕 | 46 | Switch Controller Controller for RP2040 boards |
| [esp32beans/switch_ESP32](https://github.com/esp32beans/switch_ESP32) 🆕 | 41 | Nintendo Switch Gamepad Arduino Library For ESP32S3 and ESP32S2 |
| [puhitaku/nintendo-switch-i2s-to-spdif](https://github.com/puhitaku/nintendo-switch-i2s-to-spdif) 🆕 | 41 | I2S to S/PDIF conversion on SiPeed Tang Nano (GOWIN GW1N-LV1) which aims to convert Nintendo Switch's internal I2S signal. |
| [gdsports/NSGadget_Teensy](https://github.com/gdsports/NSGadget_Teensy) 🆕 | 35 | Nintendo Switch Gamepad using Teensy LC/3/4 |
| [soonuse/stm32_joystick_for_nintendo_switch](https://github.com/soonuse/stm32_joystick_for_nintendo_switch) 🆕 | 35 | STM32 Joystick for Nintendo Switch. With serial (UART) controller. |
| [noov-smash/PhantomHand](https://github.com/noov-smash/PhantomHand) 🆕 | 31 | Control and automate Nintendo Switch from a browser. A tool developed with React and Arduino. |
| [sthetix/FuseCheck](https://github.com/sthetix/FuseCheck) 🆕 | 31 | Boot payload that counts the console's burnt fuses and reports whether it can be software-unlocked |

### 📡 Streaming & Remote Play

Send console video to a PC, or play cloud games on the console.

| Project | Star | Description |
| :--- | ---: | :--- |
| [exelix11/SysDVR](https://github.com/exelix11/SysDVR) | 2,045 | Stream games to a PC over USB or the network |
| [XITRIX/Moonlight-Switch](https://github.com/XITRIX/Moonlight-Switch) | 1,682 | Moonlight client ported to the Nintendo Switch |
| [DevL0rd/SkyNX](https://github.com/DevL0rd/SkyNX) 🆕 | 645 | Stream your PC games to your Nintendo Switch without Android! |
| [jakibaki/In-Home-Switching](https://github.com/jakibaki/In-Home-Switching) 🆕 | 440 | Allows you to stream your PC display to your Nintendo Switch! |
| [rock88/moonlight-nx](https://github.com/rock88/moonlight-nx) 🆕 | 409 | Moonlight port for Horizon OS |
| [TomasUribe/switch-frame-tap](https://github.com/TomasUribe/switch-frame-tap) | 313 | Stream console video to a PC at up to 60FPS |
| [chiaki-ng/akira](https://github.com/chiaki-ng/akira) | 245 | Homebrew GUI wrapping chiaki-ng for PS Remote Play on a modded Switch. |
| [exelix11/dvr-patches](https://github.com/exelix11/dvr-patches) 🆕 | 235 | System patches to stream most switch games with sysdvr |
| [rmrf404/green-nx](https://github.com/rmrf404/green-nx) | 159 | Xbox Cloud Gaming client for the Nintendo Switch |
| [ursusworks/libnxbox](https://github.com/ursusworks/libnxbox) | 132 | Xbox Cloud Streaming client for the Nintendo Switch |
| [javmarina/Nintendo-Switch-Remote-Control](https://github.com/javmarina/Nintendo-Switch-Remote-Control) 🆕 | 102 | Remote play system for the Nintendo Switch |
| [OpenCloudGaming/OpenNOW-Switch](https://github.com/OpenCloudGaming/OpenNOW-Switch) | 51 | Native GeForce NOW client for Switch homebrew with a controller-first UI and low-latency streaming. |
| [scamNscoot/StreamFin](https://github.com/scamNscoot/StreamFin) | 41 | Streaming-only Stremio client for homebrewed Switch, forked from Switchfin. |
| [kxn/nsteamlink](https://github.com/kxn/nsteamlink) 🆕 | 35 | Nintendo Switch Steam Remote Play client (homebrew, IHSlib + NVDEC + SDL2) |

### 🌐 Online & Accounts

Local-wireless over the internet, reverse-engineered account APIs and private servers.

| Project | Star | Description |
| :--- | ---: | :--- |
| [Pugmatt/BedrockConnect](https://github.com/Pugmatt/BedrockConnect) | 2,190 | Join any Minecraft Bedrock server from a Switch |
| [spacemeowx2/ldn_mitm](https://github.com/spacemeowx2/ldn_mitm) | 947 | Play local-wireless supported games online |
| [ZekeSnider/NintendoSwitchRESTAPI](https://github.com/ZekeSnider/NintendoSwitchRESTAPI) | 658 | Reverse engineered REST API used by the official app |
| [samuelthomas2774/nxapi](https://github.com/samuelthomas2774/nxapi) | 634 | Reverse-engineered Nintendo Switch app APIs |
| [MCMi460/NSO-RPC](https://github.com/MCMi460/NSO-RPC) 🆕 | 386 | Connect your Nintendo Switch playing status to Discord! |
| [NextendoNetwork/Ryujinx-Nextendo](https://github.com/NextendoNetwork/Ryujinx-Nextendo) | 333 | Ryujinx build wired to the Nextendo network |
| [NextendoNetwork/Prelude-Nextendo](https://github.com/NextendoNetwork/Prelude-Nextendo) | 200 | Nextendo homebrew client that bridges Switch local wireless play over the internet. |
| [Calyhre/eshop-prices](https://github.com/Calyhre/eshop-prices) 🆕 | 185 | DEPRECATED – Nintendo Switch - Full game list with prices |
| [tornadus/frlg-ldn-trade](https://github.com/tornadus/frlg-ldn-trade) 🆕 | 169 | Proof-of-concept: a computer trading in FRLG with a real Switch/Switch 2 over local wireless (LDN) |
| [retronx-team/mtp-server-nx](https://github.com/retronx-team/mtp-server-nx) 🆕 | 160 | A MTP Server implementation for Nintendo Switch |
| [StonedModder/DNSwitch](https://github.com/StonedModder/DNSwitch) 🆕 | 90 | A utitily for the Nintendo Switch to hijack the web browser |
| [kinnay/LDN](https://github.com/kinnay/LDN) 🆕 | 81 | Python package for local wireless communication with a Nintendo Switch |
| [Da532/NS-RPC](https://github.com/Da532/NS-RPC) 🆕 | 72 | The definitive way to display your Nintendo Switch games in Discord. |
| [kwsch/SysBot.AnimalCrossing](https://github.com/kwsch/SysBot.AnimalCrossing) 🆕 | 64 | Animal Crossing: New Horizons bot using SysBot.NET |
| [suchmememanyskill/switch-90dns-setter](https://github.com/suchmememanyskill/switch-90dns-setter) | 50 | Configures the 90DNS blocklist so the console stays offline and un-updated. |
| [ramdock/nut-server](https://github.com/ramdock/nut-server) 🆕 | 38 | nut server docker image for serving switch nsp and xci to tinfoil on local network |
| [Ryubing/LdnServer](https://github.com/Ryubing/LdnServer) 🆕 | 32 | A server that manages game sessions over LDN. Used by the Nintendo Switch 1 emulator, Ryujinx, for pseudo-online multiplayer gameplay. |
| [Azure-Agst/switchcord](https://github.com/Azure-Agst/switchcord) 🆕 | 32 | Discord RPC to show your friends you're playing switch games! |
| [TristanIsrael/NSParentalControl](https://github.com/TristanIsrael/NSParentalControl) 🆕 | 31 | A parental control system for the Nintendo Switch |

### 📺 Native Apps & Stores

Media clients and homebrew distribution running on the console.

| Project | Star | Description |
| :--- | ---: | :--- |
| [xfangfang/wiliwili](https://github.com/xfangfang/wiliwili) | 5,646 | Third-party bilibili client that also runs on Switch |
| [fortheusers/hb-appstore](https://github.com/fortheusers/hb-appstore) | 1,471 | GUI for downloading and managing homebrew apps |
| [dragonflylee/switchfin](https://github.com/dragonflylee/switchfin) | 896 | Third-party native Jellyfin client for Switch |
| [XorTroll/uLaunch](https://github.com/XorTroll/uLaunch) | 812 | The themeable Nintendo Switch HOME Menu replacement. |
| [SildurFX/Switchdeck](https://github.com/SildurFX/Switchdeck) 🆕 | 372 | Steam ARM64 for the Nintendo Switch 1 (L4T) |
| [Cpasjuste/pplay](https://github.com/Cpasjuste/pplay) | 346 | Video player for the Switch with subtitles plus HTTP and FTP streaming. |
| [blawar/incognito](https://github.com/blawar/incognito) 🆕 | 339 | Wipes personal information from your Nintendo Switch |
| [proconsule/nxmp](https://github.com/proconsule/nxmp) 🆕 | 325 | NXMP is a video player for Nintendo Switch based on MPV |
| [PoloNX/SwitchU](https://github.com/PoloNX/SwitchU) 🆕 | 283 | A Wii U-style custom home menu replacement for Nintendo Switch |
| [Xc1Ym/LumaNX](https://github.com/Xc1Ym/LumaNX) 🆕 | 249 | Third-party GUI for nxnative: build Switch games graphically and export macOS / iOS / iPadOS IPAs |
| [realdevon/SwitchRPC](https://github.com/realdevon/SwitchRPC) 🆕 | 216 | Discord Rich Presence integration for Nintendo Switch. |
| [tallbl0nde/TriPlayer](https://github.com/tallbl0nde/TriPlayer) | 209 | Feature-rich background audio player that keeps music running under games (Atmosphere required). |
| [HookedBehemoth/sys-tune](https://github.com/HookedBehemoth/sys-tune) 🆕 | 186 | Background audio player for the Nintendo switch |
| [averne/SwitchWave](https://github.com/averne/SwitchWave) 🆕 | 136 | Hardware-accelerated media player for the Nintendo Switch |
| [iUltimateLP/NXGallery](https://github.com/iUltimateLP/NXGallery) 🆕 | 96 | 🎮 A Nintendo Switch Homebrew Application to transfer your screenshots to your phone or PC in no-time 📱⚡ |
| [varyform/nx-native-wrapper](https://github.com/varyform/nx-native-wrapper) 🆕 | 90 | NX Play: a Mac app to build, play, install and manage Switch games with nxnative, on the Mac and on iPhone/iPad |
| [ninstar/Ninty-Launcher](https://github.com/ninstar/Ninty-Launcher) 🆕 | 89 | Nintendo Switch-styled launcher. |
| [pineappleEA/pineappleEA.github.io](https://github.com/pineappleEA/pineappleEA.github.io) 🆕 | 87 | Website made to store EA links for Yuzu |
| [Ixaruz/Luna-App](https://github.com/Ixaruz/Luna-App) | 77 | Homebrew app that dumps the Animal Crossing: New Horizons islands you visit, decrypting on-device. |
| [ajusa/VNDS-LOVE](https://github.com/ajusa/VNDS-LOVE) 🆕 | 67 | A visual novel player for Windows, Mac, Linux, and the Nintendo Switch |
| [CompSciOrBust/N-Xplorer](https://github.com/CompSciOrBust/N-Xplorer) | 57 | Multi-functional file manager for browsing, extracting, editing and transferring SD-card content. |
| [Jonathan8520/FlashNX](https://github.com/Jonathan8520/FlashNX) | 53 | Flash player for Switch (.nro) powered by Ruffle — plays your .swf games off the SD card. |
| [NiftyNova/GPUBrewLauncher](https://github.com/NiftyNova/GPUBrewLauncher) 🆕 | 48 | Switch 2 program that can run custom apps using RAM and GPU Shaders through the SmileBASIC4 exploit. |
| [Genwald/MiiPort](https://github.com/Genwald/MiiPort) | 39 | Nintendo Switch homebrew for importing and exporting Miis. |
| [Grarak/NXCord](https://github.com/Grarak/NXCord) 🆕 | 38 | Unofficial discord client for the Nintendo Switch |
| [musebrot1/NXShare](https://github.com/musebrot1/NXShare) 🆕 | 38 | A Nintendo Switch Homebrew Application to access the Album via a web browser on a PC/Mac or phone |

### 🛠️ Libraries & Development

libnx, devkitA64 examples, UI frameworks and engines.

| Project | Star | Description |
| :--- | ---: | :--- |
| [switchbrew/libnx](https://github.com/switchbrew/libnx) | 1,477 | The official library for Switch homebrew |
| [switchbrew/switch-examples](https://github.com/switchbrew/switch-examples) | 659 | Official examples for devkitA64 and libnx |
| [kwsch/SysBot.NET](https://github.com/kwsch/SysBot.NET) 🆕 | 579 | sys-botbase client for remote control automation of Nintendo Switch consoles. |
| [devkitPro/deko3d](https://github.com/devkitPro/deko3d) | 426 | Low-level graphics API for Switch homebrew, driving the Tegra X1 GPU directly. |
| [Adubbz/Ghidra-Switch-Loader](https://github.com/Adubbz/Ghidra-Switch-Loader) 🆕 | 382 | Nintendo Switch loader for Ghidra |
| [natinusala/borealis](https://github.com/natinusala/borealis) | 309 | Hardware-accelerated, controller-oriented UI library |
| [XorTroll/Plutonium](https://github.com/XorTroll/Plutonium) | 306 | Easy-to-use SDL2-based UI framework for homebrew |
| [TooTallNate/nx.js](https://github.com/TooTallNate/nx.js) 🆕 | 271 | JavaScript runtime for Nintendo Switch homebrew applications |
| [sunriseos/SunriseOS](https://github.com/sunriseos/SunriseOS) 🆕 | 247 | Horizon/NX kernel reimplementation |
| [Is-Daouda/is-Engine](https://github.com/Is-Daouda/is-Engine) | 235 | C++, SDL and SFML engine targeting Switch and PC |
| [pgarba/SwitchIDAProLoader](https://github.com/pgarba/SwitchIDAProLoader) 🆕 | 229 | Loader for IDA Pro to support the Nintendo Switch NRO binaries |
| [melogabriel/tinfoil-shops-status](https://github.com/melogabriel/tinfoil-shops-status) 🆕 | 226 | Tinfoil shops status. Check which tinfoil shops hosts are active and working for Nintendo Switch. |
| [OpenNX/opennx.github.io](https://github.com/OpenNX/opennx.github.io) 🆕 | 182 | Tinfoil Switch Shop forwarder with .json file link to active and working tinfoil shops hosts for Nintendo Switch. |
| [switchbrew/switch-tools](https://github.com/switchbrew/switch-tools) 🆕 | 180 | Helper tools for Switch homebrew development |
| [aarch64-switch-rs/nx](https://github.com/aarch64-switch-rs/nx) | 157 | Pure-Rust userland library for 64-bit Nintendo Switch homebrew. |
| [rust-console/rusted-switch](https://github.com/rust-console/rusted-switch) 🆕 | 142 | Nintendo Switch Homebrew with Rust 🦀 |
| [switchbrew/nxdbg](https://github.com/switchbrew/nxdbg) 🆕 | 119 | Switch usermode debugger [requires kernelhax] |
| [DarkMatterCore/libusbhsfs](https://github.com/DarkMatterCore/libusbhsfs) | 115 | Static library adding USB Mass Storage host mode and filesystem mounting to homebrew apps. |
| [SwitchGDX/switch-gdx](https://github.com/SwitchGDX/switch-gdx) 🆕 | 114 | A LibGDX Nintendo Switch Homebrew and Xbox/UWP backend |
| [aarch64-switch-rs/cargo-nx](https://github.com/aarch64-switch-rs/cargo-nx) 🆕 | 96 | Cargo subcommand to simplify building Nintendo Switch projects |
| [exelix11/mono-nx](https://github.com/exelix11/mono-nx) | 79 | Unofficial .NET/C# runtime port that lets you write Switch homebrew with Mono. |
| [ppkantorski/libultrahand](https://github.com/ppkantorski/libultrahand) | 69 | Overlay development library, merging and extending WerWolv's libtesla with the libultra helpers. |
| [Cpasjuste/libcross2d](https://github.com/Cpasjuste/libcross2d) | 66 | Cross-platform 2D renderer behind Cpasjuste's Switch, 3DS and PS Vita emulation frontends. |
| [mirage-rs/Mirage](https://github.com/mirage-rs/Mirage) 🆕 | 61 | Reimplementation of the Nintendo Switch firmware |
| [vbe0201/switch-cmake](https://github.com/vbe0201/switch-cmake) | 60 | CMake toolchain for building Nintendo Switch homebrew (.nro) projects. |
| [mitchtreece/SwiftNX](https://github.com/mitchtreece/SwiftNX) | 45 | Swift framework for writing Nintendo Switch homebrew. |
| [suchmememanyskill/TegraScript](https://github.com/suchmememanyskill/TegraScript) | 44 | The scripting language that runs inside TegraExplorer. |
| [Atmosphere-NX/Starlink](https://github.com/Atmosphere-NX/Starlink) | 43 | Official PC tool for connecting to and managing Atmosphere targets. |
| [roedesh/nxstart](https://github.com/roedesh/nxstart) 🆕 | 35 | Command-line utility for setting up a Nintendo Switch homebrew project. |

### 📚 Guides & Documentation

Getting-started guides, key extraction walkthroughs and RE notes.

| Project | Star | Description |
| :--- | ---: | :--- |
| [Abd-007/Switch-Emulators-Guide](https://github.com/Abd-007/Switch-Emulators-Guide) | 2,558 | Guide to getting yuzu or Ryujinx running on PC |
| [HerXayah/road-to-yuzu-without-switch](https://github.com/HerXayah/road-to-yuzu-without-switch) | 1,535 | How to get yuzu keys and games without owning a Switch |
| [robzilla10001/SwitchPorts](https://github.com/robzilla10001/SwitchPorts) | 585 | A curated list of software ported to the Nintendo Switch. |
| [strato-emu/compat-list](https://github.com/strato-emu/compat-list) 🆕 | 377 | A repository for collection of compatibility data for Nintendo Switch titles with Strato |
| [HerXayah/road-to-ryujinx-without-switch](https://github.com/HerXayah/road-to-ryujinx-without-switch) | 268 | The same key-extraction walkthrough for Ryujinx |
| [FeralAI/awesome-switch-homebrew](https://github.com/FeralAI/awesome-switch-homebrew) 🆕 | 180 | A curated collection of awesome things related to Nintendo Switch hacking and homebrew. |
| [borntohonk/Switch-Ghidra-Guides](https://github.com/borntohonk/Switch-Ghidra-Guides) 🆕 | 172 | Various patches for the Nintendo Switch, and how to make them. |
| [reswitched/switch-oss](https://github.com/reswitched/switch-oss) | 129 | Archives the open source Nintendo is legally required to publish for the Switch. |
| [kinnay/Nintendo-File-Formats](https://github.com/kinnay/Nintendo-File-Formats) 🆕 | 110 | File format documentation for Wii U and Switch games |
| [dsync89/Ultimate-Guide-to-Migrate-SXOS-SX-Core-to-Atmosphere](https://github.com/dsync89/Ultimate-Guide-to-Migrate-SXOS-SX-Core-to-Atmosphere) 🆕 | 74 | An extensive summary for what I learnt when migrating SXOS to Atmosphere, in baby steps style. |
| [HChenZ/Ryujinx-Guide](https://github.com/HChenZ/Ryujinx-Guide) | 60 | Chinese guide to installing and using Ryujinx on Windows |
| [ppkantorski/Ultrahand-Packages](https://github.com/ppkantorski/Ultrahand-Packages) | 52 | Community-maintained index of known Ultrahand Overlay packages. |
| [sudofox/switch-browser](https://github.com/sudofox/switch-browser) 🆕 | 47 | Documentation for the Nintendo Switch's inbuilt browser applet, and tools for remote testing and debugging. |
| [liamadvance/smm2-documentation](https://github.com/liamadvance/smm2-documentation) 🆕 | 46 | Documentation for the game Super Mario Maker 2. |
| [RAMDRAGONS/Splatoon-FesData](https://github.com/RAMDRAGONS/Splatoon-FesData) 🆕 | 36 | Archive of Splatoon FesData |

## Inclusion criteria

- The project must be directly about the Nintendo Switch or Switch 2: the consoles themselves (firmware, exploits, homebrew, hardware), their software formats (NSP / NSZ / XCI), or the surrounding ecosystem (controllers, Amiibo, streaming, online).
- More than 30 stars and publicly accessible on GitHub.
- Projects that merely mention a Switch in their README (generic "switch between versions" CLIs, Japanese tokenizers named Sudachi, generic shopping bots) are excluded.
- Plain forks and rebrands of an already listed project are excluded unless they are clearly better maintained.
- yuzu, Ryujinx and suyu were taken down by Nintendo DMCA and Eden develops on GitLab, so this list indexes the GitHub projects that still exist — including forks, installers and guides around them.
- Besides keyword search, the collector scans the repositories of known authors and community-maintained Switch curated lists; repositories younger than 30 days are held back until they look real.
- A repository that only names a Switch-exclusive title (Tears of the Kingdom, Smash Ultimate, Animal Crossing…) still counts as a port or recompile when no other console appears in its description, and no single author takes more than eight slots.
- Entries marked 🆕 were harvested and classified automatically; a pull request correcting their section or wording is always welcome. A repository that clears every check but matches no classifier keyword is filed under a default section rather than dropped — better to triage it by hand than lose it.

## Disclaimer

This list is an index only and hosts no game content. Modifying a console, installing custom firmware or downloading games you do not own may violate Nintendo's terms of service, void your warranty and get your console banned from online services. Proceed at your own risk, only on hardware you own, and follow local law.

## Contributing

Missing a project, or one has dropped below the star threshold? Open an issue or PR:

1. Add an entry to [data/projects.json](data/projects.json) with its category and a one-line description (`zh` + `en`).
2. Run `node scripts/update.mjs` to regenerate both READMEs.
3. Open the PR.

## Updating

A [GitHub Action](.github/workflows/update.yml) runs both scripts every 24 hours and commits the result, so the list stays current on its own. To do it locally:

```bash
node scripts/collect.mjs  # collect new projects and auto-classify them
node scripts/update.mjs   # refresh stars and both READMEs
```

## License

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)
