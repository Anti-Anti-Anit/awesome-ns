#!/usr/bin/env node
// 采集 GitHub 上 star > 30 的 Nintendo Switch（一代 / 二代）相关项目，自动分类后合并进 data/projects.json。
// 用法：node scripts/collect.mjs [--dry-run] [--lists-only]
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = join(root, 'data');
const catalogPath = join(dataDir, 'projects.json');
const catalog = JSON.parse(readFileSync(catalogPath, 'utf8'));
const dryRun = process.argv.includes('--dry-run');
// --lists-only：只跑策展列表渠道，调第四条矿脉时用，省掉前面二十多分钟的关键词与作者扫描
const listsOnly = process.argv.includes('--lists-only');

const MIN_STARS = 30;
const token = process.env.GITHUB_TOKEN || execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-ns' };

const QUERIES = [
  'nintendo switch stars:>30',
  'switch homebrew stars:>30',
  'topic:nintendo-switch stars:>30',
  'topic:switch-homebrew stars:>30',
  'topic:nintendo-switch-2 stars:>30',
  'switch 2 stars:>30',
  'atmosphere cfw stars:>30',
  'hekate payload stars:>30',
  'fusee stars:>30',
  'ns2jb stars:>20',
  'nsp installer stars:>30',
  'nsz stars:>30',
  'xci stars:>30',
  'libnx stars:>30',
  'tesla overlay stars:>30',
  'sysmodule switch stars:>30',
  'joycon stars:>30',
  'amiibo stars:>30',
  'switch cheats stars:>30',
  'ryujinx stars:>30',
  'yuzu stars:>30',
  'eden switch emulator stars:>30',
  'switch 2 emulator stars:>30',
  'sigpatches stars:>30',
  'hactool stars:>30',
  'nro switch stars:>30',
  'hbmenu stars:>30',
  'nx-hbloader stars:>30',
  'tinfoil stars:>30',
  'nintendo switch emulation stars:>30',
  'switch emulator android stars:>30',
  'switch emulation frontend stars:>30',
  'switch port stars:>30',
  'retroarch switch stars:>30',
  'switch pro controller stars:>30',
  'joy-con stars:>30',
  'topic:joycon stars:>30',
  'switch overclock stars:>30',
  'switch theme stars:>30',
  'switch save editor stars:>30',
  'switch reverse engineering stars:>30',
  'nintendo switch firmware stars:>30',
  'switch hardware stars:>30',
  'switch uart stars:>30',
  'emmc switch stars:>30',
  'mariko stars:>30',
  'switch 2 homebrew stars:>30',
  'ounce switch stars:>30',
  'topic:amiibo stars:>30',
  'flipper zero switch stars:>30',
  'nintendo switch online stars:>30',
  'switch discord stars:>30',
  'devkitA64 stars:>30',
  'breath of the wild switch stars:>30',
  'tears of the kingdom decompilation stars:>30',
  'super smash bros ultimate mod stars:>30',
  'mario kart 8 switch stars:>30',
  'zelda switch decompilation stars:>30',
  'animal crossing switch mod stars:>30',
  'skyline switch emulator stars:>30',
  'nintendo switch sdk stars:>30',
  'nro homebrew stars:>30',
  'ovl overlay switch stars:>30',
  'tinfoil forwarder stars:>30',
  'hactool gui stars:>30',
  'emummc stars:>30',
  'sigpatch stars:>30',
  'rcm launcher stars:>30',
  'switch 2 firmware stars:>30',
  'switch 2 exploit stars:>30',
  'ns2 homebrew stars:>30',
  'joy-con 2 stars:>30',
  'switch 2 pkg stars:>30',
  'mission control switch stars:>30',
  'nsp to xci stars:>30',
  'switch ftp server stars:>30',
  'switch file manager stars:>30',
  'nintendo switch dock stars:>30',
  'switch repair schematic stars:>30',
  'gamepad adapter switch stars:>30',
  'nintendo switch client stars:>30',
  'topic:sysmodule stars:>30',
  'topic:nro stars:>30',
  'topic:libnx stars:>30',
  'topic:ovl stars:>30',
  'topic:switch2 stars:>30',
  'topic:ns2 stars:>30',
  'topic:tesla-overlay stars:>30',
  'sysmodule stars:>30',
  'horizon os stars:>30',
  // 静态重编译 / Switch 移植这一整片场景此前完全没扫到
  'static recompilation stars:>30',
  'nintendo switch port stars:>30',
  'layeredfs stars:>30',
  'erista stars:>30',
  'webrcm stars:>30'
];

// 只把「switch」当关键词的通用工具、日语分词器（Sudachi/Suyu 同名）、导购与 SEO 垃圾仓库
const NOISE = [
  /vpn|proxy|翻墙|fanqiang|socks|shadowsocks|加速|中转/i,
  /shopping|amazon|walmart|best ?buy|ebay|scalping/i,
  /cryptocurrenc|crypto ?(mining|farm|market)|blockchain|\bweb3\b|bitcoin|bioinformatics|homework|course material|openwrt|\.config|dotfiles/i,
  /tokeniz|morphological|japanese (nlp|language|text)|word embedding|elasticsearch|discord bot|natural language/i,
  /terraform|\bphp\b|\bbrew (install|cask|tap|formula)\b|homebrew (formula|cask|tap)|version manager|node\.?js version|python version|switch versions/i,
  /hexo theme|wordpress|chrome extension|browser for android|font detection|manga translation/i,
  /cisco|cheatsheet|interview|roadmap|crm|saas|landing page|\bportfolio\b|resume/i,
  /meta ?quest|oculus|spatial sdk|\b(xr|vr) (development|game|app)|virtual reality/i,
  /\bmod menu\b|pokemon trainer|trainer database|\besp\b|cheat database.*netflix|free download|premium|keygen|\bcrack(ed)?\b ?(download|free|full|20\d\d)|\bcrack\b.{0,20}(netflix|spotify|premium|apk)/i,
  /rom download|roms? (for|site)|游戏下载|资源下载|全网最全|download mirrors|\btorrent\b|emulator.*\b20\d\d\b|\b20\d\d\b.*(best|top|alternative)/i,
  /gamepad viewer|remote desktop|screen ?cast|virtual display/i,
  /awesome list|\bnews\b|leaks?|release date|wallpaper|statue/i,
  /ssl.?kill.?switch|ssl ?pinning|certificate (validation|pinning)|\bcydia\b/i,
  /tegra ?3\b|nexus ?7|\bouya\b|debric(k|ing) (of |a )?(nexus|tegra|android)/i,
  /source code is cloned from|clone[d]? (from|of) .{0,30}\b(upstream|original)\b|sync(ed)? every .{0,20}commit|\bre-?upload(ed)?\b/i
];

// 账号名批量注册的特征：长数字串、-alt 后缀；仓库名里的年份是 SEO 垃圾的常见信号
const SPAM_NAME = /\d{5,}|-alt$|-20\d\d|\b20\d\d\b|download(er)?-?bot|premium|cracked/i;

// 必须直接命中 Switch 本体或生态；只写「switch」一词的通用项目不算
const NS =
  /\bnintendo switch\b|nintendo switch 2|\bswitch (1|2|homebrew|fw|cfw|nsp|xci|nsz|emulator|emulation|games?|titles?|pads?|controllers?)\b|\bns ?2\b|\bswitch ?2\b|\bhos\b|atmosphere-?nx|\bhekate\b|fusee|tegrarcm|\bsxos\b|joy-?con|pro controller|\bnsz\b|\bnsp\b|\bxcz?\b|\bhbl\b|hbmenu|libnx|[\-_]nx\b|devkit ?a64|switchbrew|ldn_mitm|tesla (overlay|menu)|\bnro\b|\bexefs\b|\bromfs\b|prod\.keys|hactool|\bounc(e|ing)\b|ryujinx|\byuzu\b|\bsuyu\b|\beden\b|amiibo|\bnxdump|\bsysmod|\berista\b|\bmariko\b|webrcm|\(switch\b|\[switch\b/i;

// Switch 独占作品：重编译与移植仓库往往只写游戏名，不提主机。
// 只有描述里一个别的主机关键词都没有（rivals === 0）时才敢拿它当证据。
const EXCLUSIVE =
  /\b(tears of the kingdom|super smash bros ultimate|smash (bros )?ultimate|animal crossing|new horizons|bayonetta 3|xenoblade (chronicles )?(2|3|x|definitive)|mario kart 8 deluxe|splatoon (2|3)|metroid dread|donkey kong (bananza|tropical)|pokopia|tomodachi life|pikmin 4|super mario (odyssey|maker 2)|kirby (and the forgotten star|star allies)|fire emblem (three houses|engage)|luigi'?s mansion 3|mario \+ rabbids|pokemon (sword|shield|scarlet|violet|legends arceus))\b/i;

// 已知作者与组织：按账号搜 star > 30 的仓库，捞关键词搜不到的移植与 sysmodule
// 名单按目录自身统计扩过一轮：已经收录两条以上、却没进 AUTHORS 的账号，
// 他们的其余仓库同样值得由作者来作证（zeldamods、sthetix、StevensND 这些）。
const AUTHORS = [
  'switchbrew', 'Atmosphere-NX', 'retronx-team', 'CTCaer', 'eliboa', 'rajkosto', 'WerWolv',
  'ndeadly', 'DarkMatterCore', 'masagrator', 'Hanai3Bi', 'shinyquagsire23', 'J-D-K', 'blawar',
  'exelix11', 'fincs', 'Ryubing', 'NaGaa95', 'lantus', 'kwsch', 'proconsule', 'HookedBehemoth',
  'XorTroll', 'Project-Lighthouse', 'Cpasjuste', 'suchmememanyskill', 'jakibaki', 'BernardoGiordano',
  'zeldamods', 'HamletDuFromage', 'StevensND', 'sthetix', 'ppkantorski', 'DavidBuchanan314',
  'antoxa2584x', 'mumumusuc', 'TooTallNate', 'PoloNX', 'shadowninja108', 'reswitched', 'dougchansan',
  'strato-emu', 'xerpi', 'cutarev', 'centollOS', 'joel16', 'nicoboss', 'tomvita', 'hax0kartik',
  'FuryBaguette', 'CompSciOrBust', 'cathery', 'atlas44', 'HiddenRamblings'
];

// 别人手工维护的 Switch 策展列表：里面的仓库已经过一轮人工筛选，
// 能捞到关键词搜不到、作者也不在名单上的老项目（列表本身是证据）。
// SwitchPorts 是 Switch 移植索引，整片重编译场景几乎只有它收录得全。
// fallback：列表主题决定了条目大概属于哪个分区，词表没命中时按来源兜底，不用一条条挪。
const LIST_SOURCES = [
  { repo: 'FeralAI/awesome-switch-homebrew', fallback: 'tools' },
  { repo: 'perillamint/awesome-switch', fallback: 'tools' },
  { repo: 'orion78fr/awesome-switch-softmod', fallback: 'tools' },
  { repo: 'robzilla10001/SwitchPorts', fallback: 'onconsole' }
];

// 一份正常的 Switch 策展列表 README 至少几十 KB，低于这个阈值就当作没读到正文
const MIN_README = 3000;

// 中间设备有时会吞掉 Accept，回的是 /readme 的 JSON（content 是 base64）。
// 那份 JSON 里正好有两条 github.com/x/y，过去被当成「列表只有 2 个链接」，整条渠道静默空转。
const readmeText = (body) => {
  if (/^\s*\{/.test(body) && /"content"\s*:/.test(body)) {
    try { return Buffer.from(JSON.parse(body).content ?? '', 'base64').toString('utf8'); } catch { return ''; }
  }
  return body;
};

// 已知作者仓库的话题兜底：描述里不写 Switch 也算
const TOPIC_NS = /nintendo.?switch|switch.?homebrew|atmosphere-?nx|sysmodule|joy.?con|amiibo|libnx|hac2l|nx-|switch2|ns2/i;

// 其他主机/平台：名称里没有 Switch、描述里又并列出现两个以上，说明是通用多平台项目。
// 一条正则只算一个平台，混在同一组里的「3DS + Wii」会被低估成一路。
const RIVAL = [
  /\bps[12345]\b|playstation/i, /\bxbox\b/i, /\bvita\b|psvita|ps vita|\bpsp\b/i,
  /\bwii\b/i, /gamecube|\bgc\b/i, /\bn64\b/i, /\bnds\b/i, /\b3ds\b|luma3ds|citro3d/i,
  /steam|gamepass/i, /sega/i, /\bmame\b|arcade/i, /\bios\b|iphone/i, /\bandroid\b/i,
  /\b(dreamcast|snes|genesis|turbografx|\bpce\b|atari|amiga|dosbox)\b/i
];

// LayeredFS、GodMode9 这些词本来就是 3DS 生态的说法。名字和描述里一次都没出现 Switch
// 却说隔壁掌机的，主体不是 Switch；ftpd 这种「3DS/Switch 双平台」工具照常放行。
const NEIGHBOR = /\b3ds\b|luma3ds|godmode9|\bcitra\b|\bciaca\b|nintendontdog|\bwii ?u\b|dsieware|\bnds\b|\brebug\b|\bps3\b|playstation ?3/i;

// 越具体的规则越靠前，避免「Switch 2 emulator」被通用的 emulator / tools 规则抢先命中。
// 词表按漏收清单补齐：分类不了的仓库过去被整条丢弃，损失的全是 nstool、linkle、pkNX
// 这类老牌工具——它们只说 "tool / editor / viewer"，不碰任何已有词条。
const RULES = [
  ['exploit', /exploit|jailbrok|jailbre?ak|fusee|\brcm\b|webrcm|\bpoc\b|webkit|ns2jb|bootstrapper|vulnerabilit|\bcve-|kernelhax/i],
  ['switch2', /\bswitch ?2\b|\bns2\b|\bounc(e|ing)\b|joy-?con 2|lullaby/i],
  ['amiibo', /amiibo|\bnfc\b|\bnfp\b|flipper/i],
  ['cfw', /atmosphere-?nx|custom firmware|\bcfw\b|bootloader|hekate|payload|homebrew (menu|launcher)|\bhbl\b|hbmenu|\bhac2l\b|firmware (image|archive|dump|translation)|u-?boot|\buefi\b|edk2|\bincognito\b/i],
  ['onconsole', /retroarch|ppsspp|pcsx|duckstation|dolphin|devilution|easyrpg|emulation frontend|runs? on (the )?nintendo switch|\(nintendo switch port|switch port\)|native nro|recompiled? for the (nintendo )?switch|[\-_]nx\b|linux for the switch|source ?ports?|demake|homebrew game/i],
  ['hardware', /uart|\besp32\b|\batmega\b|\bmcu\b|teensy|arduino|raspberry|\bpico\b|digispark|leonardo|stm32|lufa|freejoy|schematic|teardown|repar(e|ing)|\bnor\b|\bemmc\b|rawnand|boot0|modchip|dock(ing)? station|\bfan\b|digitizer|\bgadget\b|ornament|i2s|spdif|tang nano|\bfpga\b|homemade/i],
  ['emulator', /\bemulat|translation layer|compatibility layer|\brecomp|\bport(ed|ing)? .*(vita|xbox|pc|android|ios)|\bryujinx\b|\byuzu\b|\bskyline\b|\bsuyu\b|\bstrato\b|windows? games?|(pc|steam) games? on/i],
  ['controller', /joy-?con|pro controller|gamepad|controller|bluetooth (pad|hid)|xinput|\bvjoy\b|\bhid\b|turbo|remapping|macros?\b/i],
  ['cheat', /cheat|60 ?fps|fps (unlock|lock|boost|booster|limiter)|(custom|target|set) ?fps|frame ?rate|resolution (cheat|patch)|memory (edit|hack|trainer)|automation|shiny/i],
  ['mod', /\bmods?\b|modding|decompil|texture|overlay.*info|\barc\b|layeredfs|randomizer|layout|decomp\b|\bbyml\b|byaml|charm|object map|event editor|parameter file|human readable format/i],
  ['tools', /\bnsp\b|\bnsz\b|\bxcz?\b|dump|packager|installer|sideload|compress|decrypt|hactool|nand|title key|exefs|romfs|library manager|\bnro\b|linkle|nstool|extract|view(er|ing)?|\bshell\b|busybox|split|user icon|prodkeys|partition|organiz/i],
  ['module', /sysmodule|overlay|\btesla\b|save (manager|editor|block)|overclock|\bmitm\b|\bftpd?\b|theme|locale|colou?r management|background process|activity log|playtime/i],
  ['streaming', /stream|capture card|moonlight|remote play|\bdvr\b|cloud gaming|frame ?tap/i],
  ['online', /online|multiplayer|local wireless|server|account|rest api|parental|discord|\brpc\b|presence|\bdns\b|hijack|eshop|\bprices?\b|\bgift\b/i],
  ['dev', /\blibrary\b|\bsdk\b|engine|framework|examples|header|toolchain|devkit|runtime|ida pro|debugger|\brust\b|libgdx|driver|command-?line|homebrew development/i],
  ['apps', /\bapplications?\b|\bapp\b|client|player|media|jellyfin|bilibili|store|launcher|file manager|home menu|gallery|\bl4t\b|arm64/i],
  ['guide', /guide|documentation|reverse engineering|tutorial|handbook|wiki|explained|compat(?:ibility)? (data|list|table)|awesome|curated|game list|archiv/i]
];

// 兜底分类：过了全部过滤却因为词条没覆盖而被丢弃，等于白捡的证据不要。
// 策展列表按来源给默认分区（移植索引 → onconsole），其余进 tools 等人来挪。
const classify = (name, hay, fallback = 'tools') => {
  for (const probe of [name, hay]) {
    for (const [cat, re] of RULES) if (re.test(probe)) return cat;
  }
  return fallback;
};

// 单个作者在列表里最多占 8 条：一个移植农场就能刷出几十个仓库，会把整个分类淹掉
const MAX_PER_AUTHOR = 8;
const authorShare = new Map();
for (const p of catalog.projects) {
  const a = p.repo.split('/')[0].toLowerCase();
  authorShare.set(a, (authorShare.get(a) ?? 0) + 1);
}

const known = new Set(catalog.projects.map((p) => p.repo.toLowerCase()));
// 人工判定不收的仓库（含原因）写在这里，脚本永远不会再把它们捡回来
const blockedPath = join(dataDir, 'blocked.json');
const blocked = existsSync(blockedPath) ? JSON.parse(readFileSync(blockedPath, 'utf8')).blocked : [];
for (const b of blocked) known.add(b.repo.toLowerCase());
const added = [];
const skipped = new Set();
const starDropped = new Set();

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Search API 限额约 30 次/分钟，403 基本都是限流而不是权限问题；
// 本机到 api.github.com 还会偶发 TLS reset，两类故障都退避重试。
async function search(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    let res;
    try {
      res = await fetch(url, { headers });
    } catch {
      await sleep(5000 * attempt);
      continue;
    }
    if (res.ok) return res.json();
    if (res.status !== 403 && res.status !== 429) return null;
    await sleep(15000 * attempt);
  }
  return null;
}

// curated：来自别人维护的策展列表，已经过人工筛选，可以放宽 fork 与「描述必须写 Switch」两条
// fallback：词表没命中时的兜底分区。过了全部过滤说明证据成立，丢掉等于白捡的不收；
// 先进兜底分区再由人来挪，比在采集阶段静默丢弃好。
const consider = (item, { attested = false, curated = false, fallback = 'tools' } = {}) => {
  const name = item.full_name;
  if (known.has(name.toLowerCase()) || skipped.has(name)) return;
  // star 门槛是静默淘汰：策展列表一次能掏进来几百条链接，绝大多数死在这一行。
  // 不单独计数的话，日志里只剩「373 个链接、50 个收录」，看不出差距是从哪来的。
  if (item.stargazers_count <= MIN_STARS) {
    starDropped.add(name);
    return;
  }
  const title = `${name} ${item.description ?? ''}`;
  const topics = (item.topics ?? []).join(' ');
  const hay = `${title} ${topics}`;
  const keep = (why) => {
    skipped.add(name);
    if (process.env.COLLECT_DEBUG) console.log(`  – ${name} → ${why}`);
  };
  const rivals = RIVAL.filter((re) => re.test(hay)).length;
  const noise = NOISE.find((re) => re.test(hay));
  const movedFork = item.fork || /^fork of\b/i.test(item.description ?? '');
  // 已知作者的仓库常常不写「Switch」，靠话题兜底；陌生账号仍要求名称或描述直白命中
  if (item.archived) keep('已归档');
  // 成立不满 30 天的仓库来不及判断真假：刷星号、AI 生成的假项目、非官方编译分发都长这样
  else if (item.created_at && Date.now() - Date.parse(item.created_at) < 30 * 86400000) keep('仓库成立不满 30 天');
  else if (movedFork && !(curated && NS.test(title) && item.stargazers_count >= 100)) keep('fork 或搬运');
  else if (!item.description && !NS.test(name) && !TOPIC_NS.test(topics)) keep('既没描述也没 Switch 话题');
  else if (SPAM_NAME.test(name)) keep('疑似垃圾仓库');
  else if (noise) keep(`噪音 ${noise.source.slice(0, 44)}`);
  else if (!NS.test(title) && !curated && !(attested && TOPIC_NS.test(topics)) && !(rivals === 0 && EXCLUSIVE.test(hay))) keep('名称与描述未提及 Switch');
  else if (!/\bswitch\b/i.test(title) && NEIGHBOR.test(title)) keep('主体是 3DS / Wii U 而非 Switch');
  else if (rivals >= 2 && !NS.test(name)) keep('并列多平台，Switch 只是其一');
  else {
    const cat = classify(name, hay, fallback);
    const author = name.split('/')[0].toLowerCase();
    if ((authorShare.get(author) ?? 0) >= MAX_PER_AUTHOR) keep(`作者已占满 ${MAX_PER_AUTHOR} 条`);
    else {
      known.add(name.toLowerCase());
      authorShare.set(author, (authorShare.get(author) ?? 0) + 1);
      // 有些仓库靠名字里的 Switch 过闸，但根本没有 description；写成 null 会让后面的
      // 摘要与 README 生成一起炸掉，兜底成空串，由人工评审补一句话说明。
      added.push({ repo: name, cat, zh: item.description ?? '', en: item.description ?? '', auto: true });
    }
  }
};

for (const q of listsOnly ? [] : QUERIES) {
  await sleep(2500);
  for (let page = 1; page <= 3; page++) {
    const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&per_page=100&page=${page}&sort=stars&order=desc`;
    const json = await search(url);
    if (!json) {
      console.error(`⚠️  搜索失败：${q} p${page}`);
      break;
    }
    const items = json.items ?? [];
    // topic: 检索的结果本身就是 Switch 话题，可以让话题来作证
    for (const item of items) consider(item, { attested: q.startsWith('topic:') });
    if (items.length < 100) break;
    await sleep(2500);
  }
}

// 关键词搜不到的角落（移植、sysmodule、逆向笔记）靠扫已知作者的仓库补齐
for (const author of listsOnly ? [] : AUTHORS) {
  await sleep(2500);
  const url = `https://api.github.com/search/repositories?q=${encodeURIComponent(`user:${author} stars:>30`)}&per_page=100&sort=stars&order=desc`;
  const json = await search(url);
  if (!json) {
    console.error(`⚠️  列举失败：${author}`);
    continue;
  }
  for (const item of json.items ?? []) consider(item, { attested: true });
}

// 策展列表里的链接：先取列表正文，再逐个补元数据，走同一套过滤
for (const { repo: src, fallback } of LIST_SOURCES) {
  await sleep(2500);
  let raw = '';
  let seen = 0;
  // 网关偶尔回一个几百字节的拦截页或错误 JSON，当成 README 会让整条渠道空转一圈
  for (let attempt = 1; attempt <= 4 && raw.length < MIN_README; attempt++) {
    try {
      const res = await fetch(`https://api.github.com/repos/${src}/readme`, { ...headers, Accept: 'application/vnd.github.raw' });
      if (res.ok) {
        const text = readmeText(await res.text());
        if (text.length >= MIN_README) raw = text;
        else seen = text.length;
      } else if (res.status !== 403 && res.status !== 429) break;
    } catch { /* TLS 抖动，退避后重来 */ }
    if (raw.length < MIN_README) await sleep(8000 * attempt);
  }
  if (!raw) {
    console.error(`⚠️  列表读取失败：${src}（最后一次只有 ${seen} 字节）`);
    continue;
  }
  const links = new Set();
  for (const m of raw.matchAll(/github\.com\/([\w.-]+)\/([\w.-]+)/g)) {
    if (/^(github|apps|orgs|topics|features|collections|login|settings|discussions|sponsors)$/i.test(m[1])) continue;
    if (/\.(md|png|jpe?g|svg|yml|yaml|json|gif|txt)$/i.test(m[2])) continue;
    links.add(`${m[1]}/${m[2]}`);
  }
  let hit = 0;
  for (const full of links) {
    if (known.has(full.toLowerCase()) || skipped.has(full)) continue;
    hit++;
    await sleep(900);
    let item = null;
    for (let attempt = 1; attempt <= 3 && !item; attempt++) {
      try {
        const res = await fetch(`https://api.github.com/repos/${full}`, { headers });
        if (res.ok) item = await res.json();
        else if (res.status !== 403 && res.status !== 429) break;
      } catch { /* 同上 */ }
      if (!item) await sleep(8000 * attempt);
    }
    if (item?.full_name) consider(item, { curated: true, fallback });
  }
  console.log(`列表 ${src}：${links.size} 个链接，其中 ${hit} 个是新的`);
}

if (skipped.size) console.log(`跳过 ${skipped.size} 个候选（设 COLLECT_DEBUG=1 查看原因）`);
if (starDropped.size) console.log(`另有 ${starDropped.size} 个候选未过 star 门槛（> ${MIN_STARS}）`);

if (!added.length) {
  console.log('✅ 没有新项目');
  process.exit(0);
}

const byCat = {};
for (const a of added) byCat[a.cat] = (byCat[a.cat] ?? 0) + 1;
console.log(`发现 ${added.length} 个新项目：`);
for (const [cat, n] of Object.entries(byCat)) console.log(`  ${cat}: ${n}`);
for (const a of added) console.log(`  + [${a.cat}] ${a.repo} (${(a.zh || '（无描述）').slice(0, 60)})`);

if (dryRun) {
  console.log('（dry-run，未写入 data/projects.json）');
  process.exit(0);
}

catalog.projects.push(...added);
const dump = (obj) =>
  `{\n "categories": [\n${obj.categories.map((c) => '  ' + JSON.stringify(c)).join(',\n')}\n ],\n "projects": [\n${obj.projects
    .map((p) => '  ' + JSON.stringify(p))
    .join(',\n')}\n ]\n}\n`;
writeFileSync(catalogPath, dump(catalog));
console.log(`✅ 已写入 data/projects.json（共 ${catalog.projects.length} 个项目），记得运行 node scripts/update.mjs`);
