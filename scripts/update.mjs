#!/usr/bin/env node
// 拉取 GitHub 元数据并重新生成 README。用法：node scripts/update.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dataDir = join(root, 'data');
const catalog = JSON.parse(readFileSync(join(dataDir, 'projects.json'), 'utf8'));
const cachePath = join(dataDir, 'stars.json');
const cache = existsSync(cachePath) ? JSON.parse(readFileSync(cachePath, 'utf8')) : {};

const token = process.env.GITHUB_TOKEN || execFileSync('gh', ['auth', 'token'], { encoding: 'utf8' }).trim();
const headers = { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-ns' };

const MIN_STARS = 30;

async function getRepo(fullName) {
  // 本机到 api.github.com 偶发 TLS reset，重试几次再判定仓库不存在
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const res = await fetch(`https://api.github.com/repos/${fullName}`, { headers });
      if (res.ok) return res.json();
      if (res.status !== 403 && res.status !== 429) return null;
    } catch {
      if (attempt === 4) return null;
    }
    await new Promise((r) => setTimeout(r, 4000 * attempt));
  }
  return null;
}

async function mapLimit(items, limit, fn) {
  const out = [];
  let i = 0;
  const workers = Array.from({ length: limit }, async () => {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await fn(items[idx]);
    }
  });
  await Promise.all(workers);
  return out;
}

const missing = [];
const fetched = await mapLimit(catalog.projects, 6, async (p) => {
  const repo = await getRepo(p.repo);
  if (!repo) {
    missing.push(p.repo);
    return { ...p, stars: 0, archived: false, pushed: null, desc: '' };
  }
  return {
    ...p,
    stars: repo.stargazers_count,
    archived: repo.archived,
    pushed: repo.pushed_at?.slice(0, 10) ?? null,
    desc: repo.description ?? ''
  };
});

if (missing.length) {
  console.error(`⚠️  找不到以下仓库（检查 owner/repo 拼写或是否已删除）：\n  ${missing.join('\n  ')}`);
}

const noZh = fetched.filter((p) => !p.zh).map((p) => p.repo);
if (noZh.length) console.error(`⚠️  ${noZh.length} 条条目缺少中文简介：\n  ${noZh.join('\n  ')}`);
const autoNoZh = fetched.filter((p) => p.auto && (!p.zh || p.zh === p.en)).map((p) => p.repo);
if (autoNoZh.length) {
  console.error(`⚠️  ${autoNoZh.length} 条自动收录条目还没有中文简介：\n  ${autoNoZh.join('\n  ')}`);
}
for (const p of fetched) p.en = p.en || cache[p.repo]?.desc || p.desc || '';
// 中文开发者的 GitHub 原始描述本身就是中文，直接抄进 en 会让英文 README 里冒出中文
const cnInEn = fetched.filter((p) => /[\u4e00-\u9fff]/.test(p.en ?? '')).map((p) => p.repo);
if (cnInEn.length) console.error(`⚠️  ${cnInEn.length} 条条目的英文简介夹着中文：\n  ${cnInEn.join('\n  ')}`);

const lowStars = fetched.filter((p) => p.stars <= MIN_STARS && !missing.includes(p.repo)).sort((a, b) => a.stars - b.stars);
if (lowStars.length) {
  console.error(`⚠️  低于 ${MIN_STARS} star 的项目：\n${lowStars.map((p) => `  ${p.repo} (${p.stars})`).join('\n')}`);
}

const now = new Date();
const stars = Object.fromEntries(
  fetched.map((p) => [p.repo, { stars: p.stars, archived: p.archived, pushed: p.pushed, desc: p.desc, synced: now.toISOString().slice(0, 10) }])
);
writeFileSync(cachePath, JSON.stringify(stars, null, 2) + '\n');

const fmt = (n) => n.toLocaleString('en-US');
const totalStars = fetched.reduce((s, p) => s + p.stars, 0);
const sorted = [...fetched].sort((a, b) => b.stars - a.stars);

// 与 GitHub 的 github-slugger 保持一致：去掉符号与标点，空格转连字符
const slug = (text) =>
  text
    .replace(/[️︎‍]/g, '')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '')
    .replace(/\s/g, '-');

const toc = (lang) =>
  catalog.categories
    .filter((c) => sorted.some((p) => p.cat === c.key))
    .map((c) => {
      const title = lang === 'zh' ? c.title : c.titleEn;
      return `- [${c.icon} ${title}](#${slug(`${c.icon} ${title}`)})`;
    })
    .join('\n');

const bar = (n, max, width = 18) => '█'.repeat(Math.max(1, Math.round((n / max) * width)));
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : Math.round((s[m - 1] + s[m]) / 2);
};
const daysSince = (d) => (now - new Date(`${d}T00:00:00Z`)) / 86400000;

// 中文 README 专用的统计图表：Unicode 条形，任何 Markdown 渲染器都能显示
const statsZh = () => {
  const table = (head, rows) => `${head}\n| :--- | ---: | :--- |\n${rows.join('\n')}`;

  const counts = catalog.categories
    .map((c) => ({ label: `${c.icon} ${c.title}`, n: fetched.filter((p) => p.cat === c.key).length }))
    .filter((c) => c.n)
    .sort((a, b) => b.n - a.n);
  const catRows = table('| 分区 | 项目数 | 占比 |', counts.map((c) => `| ${c.label} | ${c.n} | ${bar(c.n, counts[0].n)} ${Math.round((c.n / fetched.length) * 100)}% |`));

  const TIERS = [['≥ 5,000', 5000, Infinity], ['1,000 – 4,999', 1000, 5000], ['300 – 999', 300, 1000], ['100 – 299', 100, 300], [`31 – 99`, MIN_STARS + 1, 100]];
  const tierCounts = TIERS.map(([label, lo, hi]) => [label, fetched.filter((p) => p.stars >= lo && p.stars < hi).length]);
  const tierMax = Math.max(...tierCounts.map(([, n]) => n));
  const tierRows = table('| Star 区间 | 项目数 | 分布 |', tierCounts.map(([label, n]) => `| ${label} | ${n} | ${bar(n, tierMax)} ${Math.round((n / fetched.length) * 100)}% |`));

  const top = sorted.slice(0, 10);
  const topRows = table('| 热门项目 | Star | 相对热度 |', top.map((p) => `| [${p.repo}](https://github.com/${p.repo}) | ${fmt(p.stars)} | ${bar(p.stars, top[0].stars)} |`));

  const BUCKETS = [['30 天内', 0, 30], ['31 – 90 天', 30, 90], ['91 – 365 天', 90, 365], ['一年以上', 365, Infinity]];
  const age = (p) => daysSince(p.pushed);
  const bucketCounts = BUCKETS.map(([label, lo, hi]) => [label, fetched.filter((p) => p.pushed && age(p) >= lo && age(p) < hi).length]);
  const stale = fetched.filter((p) => !p.pushed).length;
  if (stale) bucketCounts.push(['读不到推送记录', stale]);
  const bucketMax = Math.max(...bucketCounts.map(([, n]) => n));
  const bucketRows = table('| 最近推送 | 项目数 | 分布 |', bucketCounts.map(([label, n]) => `| ${label} | ${n} | ${bar(n, bucketMax)} ${Math.round((n / fetched.length) * 100)}% |`));

  const fresh = fetched.filter((p) => p.pushed && daysSince(p.pushed) <= 90).length;

  return `## 📈 数据统计

- **${fetched.length}** 个项目 · 合计 **${fmt(totalStars)}** star · 中位数 **${fmt(median(fetched.map((p) => p.stars)))}** star
- **${Math.round((fresh / fetched.length) * 100)}%** 的项目在 90 天内有过提交，${archivedCount} 个已归档（🪦），${autoCount} 条由脚本自动收录（🆕）

### 分区分布

${catRows}

### Star 阶梯分布

${tierRows}

### 十大热门

${topRows}

### 更新活跃度

${bucketRows}
`;
};

const sections = (lang) =>
  catalog.categories
    .filter((c) => sorted.some((p) => p.cat === c.key))
    .map((c) => {
      const title = lang === 'zh' ? c.title : c.titleEn;
      const desc = lang === 'zh' ? c.desc : c.descEn;
      const head = lang === 'zh' ? '| 项目 | Star | 说明 |' : '| Project | Star | Description |';
      const rows = sorted
        .filter((p) => p.cat === c.key)
        .map((p) => {
          const name = `[${p.repo}](https://github.com/${p.repo})${p.archived ? ' 🪦' : ''}${p.auto ? ' 🆕' : ''}`;
          return `| ${name} | ${fmt(p.stars)} | ${lang === 'zh' ? p.zh : p.en} |`;
        })
        .join('\n');
      return `### ${c.icon} ${title}\n\n${desc}\n\n${head}\n| :--- | ---: | :--- |\n${rows}`;
    })
    .join('\n\n');

const archivedCount = fetched.filter((p) => p.archived).length;
const autoCount = fetched.filter((p) => p.auto).length;
const date = now.toISOString().slice(0, 10);
const LANG_LINE = {
  en: '**English** · [简体中文](README.zh-CN.md)',
  zh: '[English](README.md) · **简体中文**'
};

const text = {
  en: {
    lang: LANG_LINE.en,
    intro: `> Every GitHub project related to the Nintendo Switch and Switch 2 with **more than ${MIN_STARS} stars** — custom firmware, exploits, emulators, homebrew, dumping and packing tools, cheats, Amiibo, controllers, hardware mods and streaming.`,
    stats: [
      `**${fetched.length}** projects · **${fmt(totalStars)}** stars in total`,
      `Data synced on ${date}${archivedCount ? ` · ${archivedCount} archived repositories (🪦)` : ''}${autoCount ? ` · ${autoCount} auto-collected entries (🆕)` : ''}`,
      `Sorted by stars; new repositories are harvested and classified, and star counts are refreshed, every 24 hours by GitHub Actions`
    ],
    tocTitle: 'Contents',
    criteriaTitle: 'Inclusion criteria',
    criteria: [
      'The project must be directly about the Nintendo Switch or Switch 2: the consoles themselves (firmware, exploits, homebrew, hardware), their software formats (NSP / NSZ / XCI), or the surrounding ecosystem (controllers, Amiibo, streaming, online).',
      `More than ${MIN_STARS} stars and publicly accessible on GitHub.`,
      'Projects that merely mention a Switch in their README (generic "switch between versions" CLIs, Japanese tokenizers named Sudachi, generic shopping bots) are excluded.',
      'Plain forks and rebrands of an already listed project are excluded unless they are clearly better maintained.',
      'yuzu, Ryujinx and suyu were taken down by Nintendo DMCA and Eden develops on GitLab, so this list indexes the GitHub projects that still exist — including forks, installers and guides around them.',
      'Besides keyword search, the collector scans the repositories of known authors and community-maintained Switch curated lists; repositories younger than 30 days are held back until they look real.',
      'A repository that only names a Switch-exclusive title (Tears of the Kingdom, Smash Ultimate, Animal Crossing…) still counts as a port or recompile when no other console appears in its description, and no single author takes more than eight slots.',
      'Entries marked 🆕 were harvested and classified automatically; a pull request correcting their section or wording is always welcome. A repository that clears every check but matches no classifier keyword is filed under a default section rather than dropped — better to triage it by hand than lose it.'
    ],
    disclaimerTitle: 'Disclaimer',
    disclaimer:
      "This list is an index only and hosts no game content. Modifying a console, installing custom firmware or downloading games you do not own may violate Nintendo's terms of service, void your warranty and get your console banned from online services. Proceed at your own risk, only on hardware you own, and follow local law.",
    contributeTitle: 'Contributing',
    contributeIntro: 'Missing a project, or one has dropped below the star threshold? Open an issue or PR:',
    contributeSteps: [
      'Add an entry to [data/projects.json](data/projects.json) with its category and a one-line description (`zh` + `en`).',
      'Run `node scripts/update.mjs` to regenerate both READMEs.',
      'Open the PR.'
    ],
    updateTitle: 'Updating',
    updateIntro:
      'A [GitHub Action](.github/workflows/update.yml) runs both scripts every 24 hours and commits the result, so the list stays current on its own. To do it locally:',
    updateComments: ['# collect new projects and auto-classify them', '# refresh stars and both READMEs'],
    licenseTitle: 'License'
  },
  zh: {
    lang: LANG_LINE.zh,
    intro: `> 收录 GitHub 上所有 **star 数 > ${MIN_STARS}** 的 Nintendo Switch / Switch 2 相关项目，覆盖自制固件、漏洞破解、模拟器、homebrew、转储打包工具、金手指、Amiibo、手柄、硬件改造与串流生态。`,
    stats: [
      `共 **${fetched.length}** 个项目，合计 **${fmt(totalStars)}** star`,
      `数据同步于 ${date}${archivedCount ? `，其中 ${archivedCount} 个仓库已归档（🪦）` : ''}${autoCount ? `，${autoCount} 条由脚本自动收录（🆕）` : ''}`,
      `表格按 star 数排序；GitHub Actions 每 24 小时自动采集新仓库、分类并刷新 star 数`
    ],
    tocTitle: '目录',
    criteriaTitle: '收录标准',
    criteria: [
      '项目主题必须与 Switch 一代或二代直接相关：主机本体（固件、漏洞、homebrew、硬件）、软件格式（NSP / NSZ / XCI）或周边生态（手柄、Amiibo、串流、联机）。',
      `star 数 > ${MIN_STARS}，仓库在 GitHub 上公开可访问。`,
      '仅顺带提到 switch 的项目不收：通用「切换版本」命令行工具、同名日语分词器（Sudachi / suyu）、通用购物机器人等。',
      '同一项目的普通 fork 与换皮版不收，除非维护状况明显更好。',
      'yuzu、Ryujinx、suyu 已被任天堂 DMCA 下架，Eden 主仓库在 GitLab；本表只收 GitHub 上仍然存在的仓库，包括它们的分支、安装器与相关教程。',
      '除关键词检索外，脚本还会扫已知作者的仓库和别人维护的 Switch 策展列表；成立不满 30 天的新仓库先观察一段，用来挡掉刷星号与来路不明的编译分发。',
      '只写 Switch 独占游戏名（《王国之泪》《大乱斗 特别版》《动物森友会》……）、描述里不提任何别的主机的仓库，也会被当作移植或重编译项目收录；同一位作者在列表里最多占 8 条。',
      '标注 🆕 的条目由脚本自动采集并分类，欢迎提 PR 修正其分类与描述。过了全部校验、只是分类词表没命中的仓库不会被丢掉，而是先进默认分区等人来挪——证据成立的项目没理由在采集阶段悄悄扔掉。'
    ],
    disclaimerTitle: '免责声明',
    disclaimer:
      '本项目仅做索引，不托管任何游戏内容。破解主机、安装自制固件或下载未拥有的游戏可能违反任天堂的服务条款、导致保修失效或主机被封禁线上服务，风险自负。请仅在你自己拥有的设备上操作，并遵守当地法律。',
    contributeTitle: '贡献',
    contributeIntro: '发现遗漏或 star 数已跌破门槛的项目，欢迎提 Issue / PR：',
    contributeSteps: [
      '在 [data/projects.json](data/projects.json) 中按分类追加条目（仓库名 + 一句话中英说明）。',
      '运行 `node scripts/update.mjs` 重新生成两个 README。',
      '提交 PR。'
    ],
    updateTitle: '更新',
    updateIntro:
      '[GitHub Action](.github/workflows/update.yml) 每 24 小时执行一次下面两个脚本并自动提交，让列表自行保持更新。本地手动执行：',
    updateComments: ['# 采集新仓库并自动分类', '# 刷新 star 数与两个 README'],
    licenseTitle: '许可证'
  }
};

const render = (lang) => {
  const t = text[lang];
  return `# Awesome NS [![Awesome](https://awesome.re/badge.svg)](https://awesome.re)

${t.lang}

![Projects](https://img.shields.io/badge/projects-${fetched.length}-brightgreen)
![Stars](https://img.shields.io/badge/stars-${totalStars}-yellow)
![Updated](https://img.shields.io/badge/updated-${date}-blue)

${t.intro}

${t.stats.map((s) => `- ${s}`).join('\n')}

## ${t.tocTitle}

${lang === 'zh' ? `- [📈 数据统计](#${slug('📈 数据统计')})\n` : ''}${toc(lang)}

${lang === 'zh' ? `${statsZh()}\n` : ''}${sections(lang)}

## ${t.criteriaTitle}

${t.criteria.map((s) => `- ${s}`).join('\n')}

## ${t.disclaimerTitle}

${t.disclaimer}

## ${t.contributeTitle}

${t.contributeIntro}

${t.contributeSteps.map((s, i) => `${i + 1}. ${s}`).join('\n')}

## ${t.updateTitle}

${t.updateIntro}

\`\`\`bash
node scripts/collect.mjs  ${t.updateComments[0]}
node scripts/update.mjs   ${t.updateComments[1]}
\`\`\`

## ${t.licenseTitle}

[![CC0](https://licensebuttons.net/p/zero/1.0/88x31.png)](https://creativecommons.org/publicdomain/zero/1.0/)
`;
};

writeFileSync(join(root, 'README.md'), render('en'));
writeFileSync(join(root, 'README.zh-CN.md'), render('zh'));
console.log(`✅ README 已更新：${fetched.length} 个项目，${fmt(totalStars)} star（README.md / README.zh-CN.md）`);
