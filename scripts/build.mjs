import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import design from '../content/design.mjs';
import cg from '../content/cg.mjs';
import tools from '../content/tools.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const portfolio = 'https://aj-nb.github.io/AJ-nb/';
const github = 'https://github.com/AJ-nb';
const designSite = 'https://aj-nb.github.io/sun-yingjie-portfolio/';
const portfolioLinks = [
  { label: '完整设计作品集', en: 'Full design portfolio', url: designSite },
  { label: '英文版', en: 'English edition', url: new URL('en/', designSite).href },
  { label: '简历与下载', en: 'Résumé & downloads', url: new URL('resume/', designSite).href },
  { label: '3D 制作档案', en: '3D archive', url: `${github}/3d-asset-archive` },
];
const title = '孙英杰的作品集';
const intro = '我是孙英杰，一名工业与产品设计师。我做产品与空间设计，也用 3D 把方案变成可观看的画面，并开发工具，把能重复的制作步骤做成工作流。';
const categories = {
  design: { name: '产品与空间设计', en: 'Product & space', description: '工业产品、空间体验与品牌视觉。' },
  digital: { name: '数字产品', en: 'Digital products', description: '把设计规则落到可操作的网页和界面里。' },
  cg: { name: '3D 与影像', en: '3D & motion', description: '从结构建模、材质与布光，到可播放的产品影像。' },
  tools: { name: '创意工具', en: 'Creative tools', description: '把灵感分析、素材整理和视觉生产串成工作流。' },
};

const projects = [...design, ...cg, ...tools];
const hero = projects.find(project => project.id === 'x7-max-axis-protocol') ?? cg[0];
const featured = ['go-glow', 'mavic-4-pro-cg', 'lensflow', 'ever-pretty-study'];
const grid = [...new Set([...featured.map(id => projects.find(project => project.id === id)).filter(Boolean), ...projects])];

const escape = value => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const md = value => value.replace(/[\[\]<>]/g, char => `\\${char}`);
const projectPath = project => `projects/${project.id}/`;
const projectDoc = project => `projects/${project.category}/${project.id}.md`;
const remote = url => url.startsWith('https://');
const imagePath = (figure, base = '') => remote(figure.src) ? figure.src : `${base}${figure.src}`;
const markdownImage = (figure, base = '') => remote(figure.src) ? figure.src : `${base}docs/${figure.src}`;

async function write(path, content) {
  const directory = path.slice(0, path.lastIndexOf('/') + 1);
  if (directory) await mkdir(`${root}${directory}`, { recursive: true });
  await writeFile(`${root}${path}`, content.trimStart(), 'utf8');
}

async function validate() {
  const ids = new Set();
  for (const project of projects) {
    const { id, category, title, en, status, summary, sections, figures, links } = project;
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || ids.has(id) || !Object.hasOwn(categories, category) || !title || !en || !status || !summary || sections.length < 3 || figures.length < 2 || !links.length) {
      throw new Error(`Invalid project: ${id}`);
    }
    for (const figure of figures) {
      if (!figure.alt || !figure.caption) throw new Error(`Missing image description: ${id}`);
      if (remote(figure.src)) continue;
      if (!/^media\/[a-z0-9][a-z0-9.-]+$/.test(figure.src)) throw new Error(`Invalid local image: ${figure.src}`);
      await readFile(`${root}docs/${figure.src}`);
    }
    for (const link of links) {
      if (!link.label || !remote(link.url)) throw new Error(`Invalid public link: ${id}`);
    }
    ids.add(id);
  }
}

function header(base) {
  return `<a href="#main" class="skip">跳到主要内容</a>
  <header class="site-header"><div class="shell header-inner">
    <a class="wordmark" href="${base || './'}"><span class="monogram" aria-hidden="true">AJ.</span><span>孙英杰 <small>YINGJIE SUN</small></span></a>
    <nav aria-label="主要导航"><a href="${base}#works">作品</a><a href="${base}#about">关于</a><a href="${github}">GitHub <span aria-hidden="true">↗</span></a></nav>
  </div></header>`;
}

function footer(base) {
  return `<footer class="site-footer"><div class="shell footer-inner"><div><strong>孙英杰</strong><span>YINGJIE SUN</span></div><div><a href="${base}#works">作品目录 ↑</a><a href="${github}/AJ-nb">站点仓库 ↗</a></div></div></footer>`;
}

function layout({ name, description, base = '', path = '', preview, body }) {
  const cover = preview && (remote(preview.src) ? preview.src : `${portfolio}${preview.src}`);
  return `<!doctype html>
<html lang="zh-Hans">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="${escape(description)}">
  <meta name="theme-color" content="#f6f5ef">
  <meta property="og:title" content="${escape(name)}">
  <meta property="og:description" content="${escape(description)}">
  ${cover ? `<meta property="og:image" content="${escape(cover)}">` : ''}
  <link rel="canonical" href="${portfolio}${path}">
  <link rel="stylesheet" href="${base}site.css">
  <title>${escape(name)}</title>
</head>
<body>${header(base)}${body}${footer(base)}</body>
</html>
`;
}

function image(figure, { base = '', eager = false } = {}) {
  return `<img src="${escape(imagePath(figure, base))}" alt="${escape(figure.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

function card(project) {
  const category = categories[project.category];
  return `<article class="work-card" data-category="${project.category}">
    <a class="work-link" href="${projectPath(project)}">
      <div class="work-image">${image(project.figures[0])}</div>
      <div class="work-body">
        <div class="work-meta"><span>${category.name}</span><span>${escape(project.status)}</span></div>
        <h3>${escape(project.title)}<span class="card-arrow" aria-hidden="true">↗</span></h3>
        <p>${escape(project.summary)}</p>
      </div>
    </a>
  </article>`;
}

function home() {
  return layout({ name: `${title} · YINGJIE SUN`, description: intro, preview: hero.figures[0], body: `
  <main id="main" class="shell">
    <section class="hero" aria-labelledby="hero-title">
      <div class="hero-copy">
        <p class="eyebrow"><span class="dot" aria-hidden="true"></span>工业与产品设计师</p>
        <h1 id="hero-title">孙英杰<br>作品集<span class="period">。</span></h1>
        <p class="hero-intro">${intro}</p>
        <div class="hero-actions"><a class="button primary" href="#works">浏览作品 <span aria-hidden="true">↓</span></a><a class="text-link" href="#about">关于我</a></div>
        <nav aria-label="更多作品入口">
          <ul class="hero-links">${portfolioLinks.map(({ label, en, url }) => `<li><a href="${escape(url)}">${escape(label)} · <span lang="en">${escape(en)}</span> <span aria-hidden="true">↗</span></a></li>`).join('')}</ul>
        </nav>
      </div>
      <figure class="hero-media">
        <a href="${projectPath(hero)}" class="hero-image" aria-label="查看${escape(hero.title)}案例">${image(hero.figures[0], { eager: true })}</a>
        <figcaption><span>${escape(hero.en)}</span><a href="${projectPath(hero)}">查看案例 <span aria-hidden="true">↗</span></a></figcaption>
      </figure>
    </section>
    <section id="works" class="work-section" aria-labelledby="works-title">
      <div class="section-title"><div><p class="eyebrow">SELECTED WORK</p><h2 id="works-title">作品目录</h2></div><span class="work-count" aria-live="polite">${projects.length} 个案例</span></div>
      <div class="filters" role="group" aria-label="筛选作品" hidden><button type="button" data-filter="all" aria-pressed="true">全部</button>${Object.entries(categories).map(([key, c]) => `<button type="button" data-filter="${key}" aria-pressed="false">${c.name}</button>`).join('')}</div>
      <div class="work-grid">${grid.map(card).join('\n')}</div>
    </section>
    <section class="about" id="about" aria-labelledby="about-title">
      <div><p class="eyebrow">ABOUT</p><h2 id="about-title">关于我</h2></div>
      <div><p>我在设计、影像和工具开发之间工作。设计项目里，我关心物件怎么被使用、空间怎么被经过。3D 项目里，我用镜头检查产品结构和视觉叙事。工具项目里，我把这些制作步骤变成可以重做、修改和交接的流程。</p></div>
    </section>
  </main><script src="filters.js" defer></script>` });
}

function projectPage(project) {
  const category = categories[project.category];
  const [cover, ...details] = project.figures;
  const base = '../../';
  const related = grid.filter(item => item.category === project.category && item.id !== project.id).slice(0, 2);
  return layout({ name: `${project.title} · ${title}`, description: project.summary, base, path: projectPath(project), preview: cover, body: `
  <main id="main" class="shell case">
    <nav class="breadcrumb" aria-label="当前位置"><a href="${base}#works">作品目录</a><span aria-hidden="true">/</span><a href="${base}?category=${project.category}#works">${category.name}</a></nav>
    <article>
      <header class="case-title"><div><p class="eyebrow">${escape(project.en)}</p><h1>${escape(project.title)}</h1></div><div><span class="status">${escape(project.status)}</span><p>${escape(project.summary)}</p></div></header>
      <figure class="case-cover">${image(cover, { base, eager: true })}<figcaption>${escape(cover.caption)}</figcaption></figure>
      <div class="case-story">
        <div class="case-sections">${project.sections.map(([heading, paragraph]) => `<section><h2>${escape(heading)}</h2><p>${escape(paragraph)}</p></section>`).join('')}</div>
        <aside aria-labelledby="case-links"><h2 id="case-links">项目链接</h2>${project.links.map(link => `<a href="${escape(link.url)}">${escape(link.label)} <span aria-hidden="true">↗</span></a>`).join('')}</aside>
      </div>
      <div class="case-gallery">${details.map(figure => `<figure>${image(figure, { base })}<figcaption>${escape(figure.caption)}</figcaption></figure>`).join('')}</div>
    </article>
    ${related.length ? `<section class="related" aria-labelledby="related-title"><h2 id="related-title">同类作品</h2><ul>${related.map(item => `<li><a href="${base}${projectPath(item)}">${escape(item.title)} <span aria-hidden="true">↗</span></a></li>`).join('')}</ul></section>` : ''}
  </main>` });
}

function projectMarkdown(project) {
  const [cover, ...details] = project.figures;
  return `# ${project.title}

${project.en} · ${categories[project.category].name} · ${project.status}

[作品集总览](../../README.md) · [查看网页案例](${portfolio}${projectPath(project)})

${project.summary}

![${md(cover.alt)}](${markdownImage(cover, '../../')})

*${cover.caption}*

${project.sections.map(([heading, paragraph]) => `## ${heading}\n\n${paragraph}`).join('\n\n')}

## 项目图集

${details.map(figure => `![${md(figure.alt)}](${markdownImage(figure, '../../')})\n\n*${figure.caption}*`).join('\n\n')}

## 项目链接

${project.links.map(link => `- [${link.label}](${link.url})`).join('\n')}
`;
}

function readme() {
  return `# 孙英杰 · Yingjie Sun

${intro}

**[精选图文案例 · Selected work](${portfolio})**

${portfolioLinks.map(({ label, en, url }) => `- [${label} · ${en}](${url})`).join('\n')}

<a href="${portfolio}${projectPath(hero)}"><img src="${escape(markdownImage(hero.figures[0]))}" alt="${escape(hero.figures[0].alt)}" width="820"></a>

*${hero.title} · ${hero.status}*

## 作品目录

${Object.entries(categories).map(([key, category]) => `### ${category.name} · ${category.en}\n\n${category.description}\n\n${grid.filter(project => project.category === key).map(project => `- [${project.title}](${github}/AJ-nb/blob/main/${projectDoc(project)}) · ${project.status}`).join('\n')}`).join('\n\n')}

各案例页包含项目背景、制作过程、结果和图像来源。独立研究、概念方案和开源工具在各自的案例中标明。
`;
}

await validate();
await Promise.all([
  write('README.md', readme()),
  write('docs/index.html', home()),
  ...projects.flatMap(project => [
    write(`docs/${projectPath(project)}index.html`, projectPage(project)),
    write(projectDoc(project), projectMarkdown(project)),
  ]),
]);
console.log(`Built ${projects.length} illustrated projects in ${Object.keys(categories).length} categories.`);
