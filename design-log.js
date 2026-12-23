// Builds the construction log on design.html from design-content.js.
// Each card previews its photos (Prev / Next); the title and the photos open the project page.
(() => {
  const list = document.querySelector('.log-groups');
  if (!list) return;
  const escape = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  list.innerHTML = window.DESIGN_LOG.map((slug, i) => {
    const project = window.DESIGN_PROJECTS[slug];
    const href = `design-${slug}.html`;
    // Portfolio projects carry a bilingual story; the others keep their short texts. site-header.js switches the language.
    const story = project.story;
    const title = story ? story.name : { en: project.listTitle, zh: project.zh.title };
    const text = story ? story.summary : { en: project.listText || project.en.intro, zh: project.zh.intro };
    const images = story ? [story.hero, ...story.rows.flatMap(row => row.items)].slice(0, 6) : project.images;
    const both = (value, suffix = '') => `data-return-en="${escape(value.en + suffix)}" data-return-zh="${escape(value.zh + suffix)}"`;
    const photos = images.map((image, n) => `<a class="archive-item stack-item" style="--i: ${n}" href="${href}"><img src="./${escape(image.src)}" alt="${escape(image.en || `${title.en} · photo ${n + 1}`)}" loading="lazy" /></a>`).join('');
    return `<article class="log-group panel" id="${slug}"><div class="log-head"><span>${String(i + 1).padStart(2, '0')}</span><h3><a href="${href}" ${both(title, ' ↗')}>${escape(title.en)} ↗</a></h3></div><div class="log-stack">${photos}</div><p class="log-description" ${both(text)}>${escape(text.en)}</p></article>`;
  }).join('');
})();
