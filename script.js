const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', String(open));
});

const articleSlugs = [
  'top-insurance-companies', 'gravel-and-sand-hauling', 'commercial-truck-quote',
  'customized-trucking-insurance', 'choose-truck-insurance', 'tractor-trailer-insurance'
];
const articleCards = [...document.querySelectorAll('.article-card[data-category]')];
articleCards.forEach((card, index) => {
  const url = `article.html?article=${articleSlugs[index]}`;
  const title = card.querySelector('h3');
  const titleLink = document.createElement('a');
  titleLink.className = 'article-title-link';
  titleLink.href = url;
  titleLink.textContent = title.textContent;
  title.replaceChildren(titleLink);
  const artwork = card.querySelector('.article-art');
  const artworkLink = document.createElement('a');
  artworkLink.className = 'article-image-link';
  artworkLink.href = url;
  artworkLink.setAttribute('aria-label', `Read ${titleLink.textContent}`);
  artwork.before(artworkLink);
  artworkLink.append(artwork);
  const readLink = card.querySelector('.text-link');
  if (readLink) readLink.href = url;
});

const filters = [...document.querySelectorAll('.filter[data-filter]')];
const search = document.querySelector('#article-search');
const emptyState = document.querySelector('.empty-state');
const articleCount = document.querySelector('#article-count');
let activeCategory = new URLSearchParams(location.search).get('category') || 'all';
if (!filters.some(button => button.dataset.filter === activeCategory)) activeCategory = 'all';

function applyArticleFilters() {
  const term = search?.value.trim().toLowerCase() || '';
  let visible = 0;
  articleCards.forEach(card => {
    const categoryMatches = activeCategory === 'all' || card.dataset.category === activeCategory;
    const searchMatches = !term || card.textContent.toLowerCase().includes(term);
    card.hidden = !(categoryMatches && searchMatches);
    if (!card.hidden) visible++;
  });
  filters.forEach(button => button.classList.toggle('active', button.dataset.filter === activeCategory));
  if (emptyState) emptyState.hidden = visible > 0;
  if (articleCount) articleCount.textContent = `Showing ${visible} ${visible === 1 ? 'article' : 'articles'}`;
}

filters.forEach(button => button.addEventListener('click', () => {
  activeCategory = button.dataset.filter;
  const url = new URL(location.href);
  if (activeCategory === 'all') url.searchParams.delete('category');
  else url.searchParams.set('category', activeCategory);
  history.replaceState({}, '', url);
  applyArticleFilters();
}));
if (search) search.addEventListener('input', applyArticleFilters);
if (filters.length) applyArticleFilters();

const articles = {
  'top-insurance-companies': {
    title: 'Top Insurance Companies for Commercial Trucks: What to Look For', category: 'insurance', label: 'Insurance Insights', read: '6 min read', image: 'svg-image-31.jpg',
    excerpt: 'Choosing commercial truck insurance is about finding coverage and service that fit the way your operation works.',
    sections: [
      ['Start with the coverage your operation needs', 'Compare the protection offered for liability, physical damage, cargo and the vehicles you operate. Make sure the options fit your routes, freight and contracts.'],
      ['Look at service as well as price', 'Ask how policy changes, certificates and claims are handled. Clear communication and responsive support can make a difference when your business needs help.'],
      ['Compare quotes on the same basis', 'Review limits, deductibles, exclusions and payment terms together. A lower premium can reflect different coverage or out-of-pocket costs.'],
      ['Choose a partner who understands trucking', 'Discuss your fleet and future plans with an agent who can explain trade-offs in plain language and help you compare suitable options.']
    ]
  },
  'gravel-and-sand-hauling': {
    title: 'Protect Your Gravel and Sand Hauling Business', category: 'business', label: 'Trucking Insurance', read: '5 min read', image: 'svg-image-56.jpg',
    excerpt: 'Gravel and sand hauling brings vehicle, cargo and job-site risks. Understand the coverage questions to raise when reviewing a policy.',
    sections: [
      ['Understand the work and the load', 'Haul type, loading practices, job-site access and operating radius can affect the risks your business faces. Keep these details ready when discussing coverage.'],
      ['Review truck and trailer protection', 'Ask how physical damage coverage applies to your equipment and what deductibles or exclusions may apply to your vehicles and trailers.'],
      ['Discuss cargo and liability', 'Confirm how your policy treats the materials you haul and liability exposures connected with your operations. Coverage varies by policy and business activity.'],
      ['Keep records current', 'Maintain accurate vehicle, driver and route information, and tell your insurance contact when your operation changes.']
    ]
  },
  'commercial-truck-quote': {
    title: 'How to Get a Commercial Truck Insurance Quote', category: 'coverage', label: 'Coverage Guide', read: '4 min read', image: 'svg-image-32.jpg',
    excerpt: 'A few key details can help an insurance professional prepare a quote that reflects your trucks, freight and operations.',
    sections: [
      ['Gather your business details', 'Have your business name, contact information, years in operation and a short description of your services ready.'],
      ['Prepare vehicle and driver information', 'List the trucks and trailers you want insured, plus relevant driver details and operating areas.'],
      ['Describe your cargo and routes', 'Share the commodities you haul, how far you travel and whether you use refrigerated or specialized equipment.'],
      ['Compare the full proposal', 'Review coverage limits, deductibles, exclusions and payment options with the premium so you can understand what each quote provides.']
    ]
  },
  'customized-trucking-insurance': {
    title: 'Customized Trucking Insurance: Tailored Solutions for Your Needs', category: 'insurance', label: 'Insurance Insights', read: '5 min read', image: 'svg-image-33.jpg',
    excerpt: 'A trucking policy should be reviewed against your fleet, cargo, drivers and changing business needs.',
    sections: [
      ['Describe how your business operates', 'Share the vehicle types you use, routes, cargo and whether you work under specific customer or contract requirements.'],
      ['Build around relevant coverages', 'Discuss liability, physical damage, cargo and other options that may fit your operation. The right mix depends on your needs and policy terms.'],
      ['Check limits and deductibles', 'Understand how much protection is available and what you may pay out of pocket when a covered loss occurs.'],
      ['Revisit coverage as you grow', 'Adding vehicles, changing routes or hauling new commodities can change your exposure. Review those changes with your insurance professional.']
    ]
  },
  'choose-truck-insurance': {
    title: 'How to Choose the Best Commercial Truck Insurance for Your Fleet', category: 'coverage', label: 'Coverage Tips', read: '6 min read', image: 'svg-image-34.jpg',
    excerpt: 'Use a consistent checklist to compare commercial truck policies and find an option that suits your fleet.',
    sections: [
      ['Identify your essential protections', 'List the vehicles and operations to protect, and consider liability, physical damage and cargo needs.'],
      ['Check policy details', 'Compare limits, deductibles, exclusions and any requirements tied to the work you do.'],
      ['Consider support and flexibility', 'Ask how certificates, policy changes and claims are supported, and how the policy can adapt as your fleet changes.'],
      ['Compare total value', 'Look at premium and payment terms alongside coverage and service. Ask your agent to explain any differences between proposals.']
    ]
  },
  'tractor-trailer-insurance': {
    title: 'Everything You Need to Know About Tractor Trailer Insurance', category: 'business', label: 'Business Guide', read: '5 min read', image: 'svg-image-37.png',
    excerpt: 'Tractor-trailer operations have distinct vehicle, cargo and liability considerations. Here are useful topics to review with your agent.',
    sections: [
      ['Know the equipment being insured', 'Confirm that the tractor and the trailers used by your business are accurately listed and that the policy reflects how they are operated.'],
      ['Review liability and physical damage', 'Ask about applicable limits and deductibles for covered vehicle damage and liability exposures.'],
      ['Consider the freight you haul', 'Cargo needs can differ by commodity, value and handling. Tell your insurance professional what you transport and where.'],
      ['Keep the policy up to date', 'Report changes to vehicles, drivers, routes and business activities so your coverage can be reviewed.']
    ]
  }
};

const articleView = document.querySelector('#article-view');
if (articleView) {
  const slug = new URLSearchParams(location.search).get('article');
  const article = articles[slug];
  if (!article) {
    document.title = 'Article Not Found | Links Insurance';
    articleView.innerHTML = '<div class="wrap article-not-found"><span class="eyebrow">NEWS &amp; INSIGHTS</span><h1>Article not found</h1><p>That article may have moved. Browse all of our trucking insights below.</p><a class="button button-gradient" href="news.html">Browse articles</a></div>';
  } else {
    document.title = `${article.title} | Links Insurance`;
    const paragraphs = article.sections.map(([heading, text]) => `<section class="article-section"><h2>${heading}</h2><p>${text}</p></section>`).join('');
    articleView.innerHTML = `<div class="article-breadcrumb"><div class="wrap"><a href="index.html">Home</a> / <a href="news.html">News &amp; Insights</a> / <span>${article.label}</span></div></div><header class="article-detail-head wrap"><span class="eyebrow">${article.label.toUpperCase()}</span><h1>${article.title}</h1><p>${article.excerpt}</p><div class="article-meta">Links Insurance &nbsp; · &nbsp; ${article.read}</div></header><div class="wrap article-detail-layout"><div class="article-detail-image" role="img" aria-label="${article.title}" style="background-image:url('assets/${article.image}')"></div><article class="article-body"><p class="article-intro">${article.excerpt}</p>${paragraphs}<div class="article-contact"><h2>Questions about your coverage?</h2><p>Talk with our team about options for your trucking business.</p><a class="button button-gradient" href="contact.html">Contact Our Team</a></div></article><aside class="article-sidebar"><h2>In this article</h2><ol>${article.sections.map(([heading]) => `<li>${heading}</li>`).join('')}</ol><a class="text-link" href="news.html?category=${article.category}">More in ${article.label} →</a></aside></div><div class="wrap back-to-news"><a class="text-link" href="news.html">← Back to all insights</a></div>`;
  }
}

document.querySelectorAll('form').forEach(form => form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  if (form.id === 'new-portal-form') {
    form.querySelector('.portal-login-status').textContent = 'This portal screen is a design preview. Contact support to sign in to your account.';
    return;
  }
  if (form.id === 'old-portal-form') {
    form.querySelector('.old-portal-status').textContent = 'This portal screen is a design preview. Contact support to sign in to your account.';
    return;
  }
  const status = form.querySelector('.form-status');
  if (status) status.textContent = form.id === 'claim-form'
    ? 'Your claim details are ready. Please call 925-361-5185 to complete secure submission.'
    : 'Thanks for reaching out. Your message is ready; call 925-361-5185 for immediate help.';
}));

const portalPassword = document.querySelector('#portal-password');
const portalPasswordToggle = document.querySelector('.password-toggle');
if (portalPassword && portalPasswordToggle) portalPasswordToggle.addEventListener('click', () => {
  const reveal = portalPassword.type === 'password';
  portalPassword.type = reveal ? 'text' : 'password';
  portalPasswordToggle.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
  portalPasswordToggle.setAttribute('aria-pressed', String(reveal));
});

const oldPortalPassword = document.querySelector('#old-portal-password');
const oldPortalToggle = document.querySelector('.old-password-toggle');
if (oldPortalPassword && oldPortalToggle) oldPortalToggle.addEventListener('click', () => {
  const reveal = oldPortalPassword.type === 'password';
  oldPortalPassword.type = reveal ? 'text' : 'password';
  oldPortalToggle.setAttribute('aria-label', reveal ? 'Hide password' : 'Show password');
  oldPortalToggle.setAttribute('aria-pressed', String(reveal));
});

const claimForm = document.querySelector('#claim-form');
if (claimForm) {
  claimForm.querySelectorAll('label').forEach(label => {
    const control = label.querySelector('input:not([type="checkbox"]):not([type="radio"]), select, textarea');
    if (!control || label.querySelector('.field-label')) return;
    const textNodes = [...label.childNodes].filter(node => node.nodeType === Node.TEXT_NODE);
    const labelText = textNodes.map(node => node.textContent).join(' ').replace(/\s+/g, ' ').trim();
    if (!labelText) return;
    textNodes.forEach(node => node.remove());
    const title = document.createElement('span');
    title.className = 'field-label';
    title.textContent = labelText;
    label.insertBefore(title, control);
    const syncValueState = () => {
      const hasValue = control.type === 'checkbox' || control.type === 'radio'
        ? control.checked
        : Boolean(control.value);
      label.classList.toggle('has-value', hasValue);
    };
    syncValueState();
    control.addEventListener('input', syncValueState);
    control.addEventListener('change', syncValueState);
    control.addEventListener('blur', syncValueState);
  });
}

// Home page coverage cards: full-width, seamless horizontal marquee.
document.querySelectorAll('[data-service-carousel]').forEach(carousel => {
  const track = carousel.querySelector('.service-track');
  if (!track) return;
  const originals = [...track.children];
  if (originals.length < 2) return;
  const firstGroup = document.createElement('div');
  firstGroup.className = 'service-marquee-group';
  originals.forEach(card => firstGroup.append(card));
  const secondGroup = document.createElement('div');
  secondGroup.className = 'service-marquee-group';
  originals.forEach(card => {
    const clone = card.cloneNode(true);
    clone.dataset.carouselClone = 'true';
    clone.setAttribute('aria-hidden', 'true');
    clone.inert = true;
    clone.querySelectorAll('a,button,input,select,textarea,[tabindex]').forEach(item => item.tabIndex = -1);
    secondGroup.append(clone);
  });
  track.replaceChildren(firstGroup, secondGroup);
  carousel.classList.add('is-enhanced');
});

if (document.body.classList.contains('page-about') && 'IntersectionObserver' in window) {
  const aboutRevealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      aboutRevealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' });
  document.querySelectorAll('.about-hero .hero-copy, .about-hero .hero-illustration, .about-section .wrap > .eyebrow, .about-section .wrap > h2, .about-section .card, .about-section .cargo-limits > div, .about-section .cargo-list li').forEach(item => {
    item.classList.add('about-reveal');
    aboutRevealObserver.observe(item);
  });
}

if ('IntersectionObserver' in window) {
  const pageRevealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      pageRevealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -20px 0px' });
  document.querySelectorAll('.about-preview .split > *, .home-reasons .reason-card, .home-news .article-card, .news-hero .wrap > div, .articles .article-card, .claims-intro .wrap > div, .steps .wrap > div, .claim-form fieldset, .portal-grid > *, .portal-step-grid > *, .portal-access .faq, .contact-layout > *, .contact-promise .wrap, .article-detail-head, .article-detail-layout > *, .article-contact').forEach(item => {
    item.classList.add('page-reveal');
    pageRevealObserver.observe(item);
  });
}
