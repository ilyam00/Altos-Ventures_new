// burger menu toggle
const burgerBtn = document.querySelector('.burger');
const mobileNav = document.getElementById('mobileNav');

if (burgerBtn && mobileNav) {
  burgerBtn.addEventListener('click', () => {
    const isOpen = mobileNav.classList.toggle('is-open');
    burgerBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileNav.classList.remove('is-open');
      burgerBtn.setAttribute('aria-expanded', 'false');
    });
  });
}

// hero dots toggle
const dots = document.querySelectorAll('.dot');
dots.forEach((dot) => {
  dot.addEventListener('click', () => {
    dots.forEach((d) => {
      d.classList.remove('is-active');
      d.setAttribute('aria-pressed', 'false');
    });
    dot.classList.add('is-active');
    dot.setAttribute('aria-pressed', 'true');
  });
});

// portfolio tabs & showcase
const portfolioData = {
  americas: {
    companies: ['airspace link', 'bench', 'bitfinder', 'brightedge', 'csc generation', 'candex', 'chairish', 'chowbus'],
    showcaseName: 'hyperconnect',
    showcaseCaption: 'acquired by match group (nasdaq:mtch) in 2021'
  },
  asia: {
    companies: ['krafton', 'woowa brothers', 'viva republica', 'coupang', 'hyperconnect', 'danggeun market', 'zigbang', 'bucketplace'],
    showcaseName: 'hyperconnect',
    showcaseCaption: 'seoul & global · acquired by match group in 2021'
  },
  exited: {
    companies: ['hyperconnect', 'roblox', 'pandora', 'demandbase', 'coupa', 'blue nile', 'tubular', 'aarki'],
    showcaseName: 'hyperconnect',
    showcaseCaption: 'selected exit · acquired by match group in 2021'
  }
};

const tabs = document.querySelectorAll('.portfolio__tab');
const table = document.getElementById('portfolioTable');
const captionEl = document.querySelector('.company-showcase__caption');

tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    tabs.forEach((t) => t.classList.remove('is-active'));
    tab.classList.add('is-active');

    const key = tab.dataset.tab;
    const item = portfolioData[key] || portfolioData.americas;
    if (table) {
      table.innerHTML = item.companies.map((name) => `<div class="portfolio__cell">${name}</div>`).join('');
    }
    if (captionEl) {
      captionEl.textContent = item.showcaseCaption;
    }
  });
});

// philosophy article switcher
const articlesData = {
  know: {
    title: 'how do you know?',
    meta: 'investing / conviction / process',
    paragraphs: [
      'great early-stage decisions rarely come from consensus alone. they come from talking directly with builders and customers who see a shift before it becomes obvious.',
      'we focus on clear signals over noise: how a team thinks under pressure, how thoughtfully it allocates capital, and whether the product solves a real, recurring need.'
    ]
  },
  foxes: {
    title: 'foxes and hedgehogs',
    meta: 'entrepreneurship / efficiency / management',
    paragraphs: [
      '“the fox knows many things; the hedgehog knows one big thing.”',
      '– archilochus, 8th century bc',
      'for centuries, writers, poets and philosophers have pondered the dichotomy of the fox and the hedgehog. in a business context, we first read about these characters in the book “good to great.” according to its author, jim collins,',
      '“the fox is a cunning creature, able to devise a myriad of strategies for sneak attacks upon the hedgehog...fast, sleek, beautiful, fleet of foot, and crafty – the fox looks like the sure winner. the hedgehog on the other hand, is a dowdier creature...he waddles along, going about his simple day, searching for lunch and taking care of his home...(but) despite the greater cunning of the fox, the hedgehog always wins.”',
      'in our business, we\'ve also thought about the fox and the hedgehog – and by observing them carefully, we\'ve learned a few things. (the following comments may seem unconventional and a bit tongue in cheek, but based on real life characters in silicon valley).',
      'foxes tend to be serial entrepreneurs. hedgehogs tend to stay at one company forever. (some people must think that hedgehogs are related to dinosaurs).',
      'foxes are very smart and quick on their feet. in meetings, if vcs try to nail them with tough questions, they will fire back great answers. hedgehogs don\'t like meetings (especially with vcs).',
      'foxes are well connected and excel at various games played in silicon valley and on sand hill road. naturally, foxes are great at raising capital – they thrive in bubble markets. hedgehogs would rather bootstrap – they do far better during the inevitable crashes.'
    ]
  },
  lotto: {
    title: 'venture lotto',
    meta: 'strategy / discipline / risk',
    paragraphs: [
      'treating venture like a lottery leads to chasing hype rather than building durable partnerships.',
      'discipline means staying grounded in fundamentals, valuing time horizons, and backing founders who build for the long run.'
    ]
  },
  vertical: {
    title: 'vertical markets: a trillion dollar opportunity',
    meta: 'software / workflows / vertical saas',
    paragraphs: [
      'specialized industries often run on legacy processes that modern software can transform end-to-end.',
      'when a product embeds deeply into daily operations, it creates lasting value for both customers and teams.'
    ]
  },
  advantage: {
    title: 'beyond competitive advantage',
    meta: 'moats / execution / resilience',
    paragraphs: [
      'initial advantages fade quickly if execution slows down. lasting companies compound through product quality, customer trust, and unit economics.'
    ]
  },
  paradox: {
    title: 'paradox of the power law in venture capital',
    meta: 'portfolio / patience / compounding',
    paragraphs: [
      'outliers matter enormously, yet you cannot predict them on day one by chasing crowded rounds. patience and long-term support remain central.'
    ]
  },
  seriesb: {
    title: 'the series b trap – and how to avoid it',
    meta: 'growth / metrics / scaling',
    paragraphs: [
      'scaling spend ahead of product-market fit or retention creates fragile growth. strong fundamentals keep companies resilient when capital markets tighten.'
    ]
  },
  archive: {
    title: 'full archive',
    meta: 'essays / notes / letters',
    paragraphs: [
      'select an essay on the left to read our notes on founders, operating fundamentals, and long-term company building.'
    ]
  }
};

const philBtns = document.querySelectorAll('.philosophy__btn');
const articleContainer = document.getElementById('philosophyArticle');

philBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    philBtns.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');

    const key = btn.dataset.article;
    const data = articlesData[key] || articlesData.foxes;
    if (!articleContainer) return;

    const paragraphsHtml = data.paragraphs.map((p) => `<p>${p}</p>`).join('');
    articleContainer.innerHTML = `
      <h3 class="article__title">${data.title}</h3>
      <p class="article__meta">${data.meta}</p>
      ${paragraphsHtml}
      <a href="#philosophy" class="article__more">read more</a>
    `;
  });
});