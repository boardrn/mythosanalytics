const header = document.querySelector('[data-header]');
const nav = document.querySelector('[data-nav]');
const navToggle = document.querySelector('[data-nav-toggle]');

function updateHeader() {
  if (!header) return;
  header.classList.toggle('scrolled', window.scrollY > 14);
}

updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

if (navToggle && nav) {
  navToggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.addEventListener('click', (event) => {
    if (event.target.matches('a')) {
      nav.classList.remove('open');
      navToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in-view');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.14 });

  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add('in-view'));
}

const accordion = document.querySelector('[data-accordion]');
if (accordion) {
  accordion.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (!button) return;

    const item = button.closest('.faq-item');
    const isOpen = item.classList.contains('open');

    accordion.querySelectorAll('.faq-item').forEach((faqItem) => {
      faqItem.classList.remove('open');
      const faqButton = faqItem.querySelector('button');
      if (faqButton) faqButton.setAttribute('aria-expanded', 'false');
    });

    if (!isOpen) {
      item.classList.add('open');
      button.setAttribute('aria-expanded', 'true');
    }
  });
}

const leadForm = document.getElementById('leadForm');
const formStatus = document.querySelector('[data-form-status]');

if (leadForm) {
  leadForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(leadForm);
    const business = data.get('business') || '';
    const name = data.get('name') || '';
    const phone = data.get('phone') || '';
    const selectedPackage = data.get('package') || '';
    const message = data.get('message') || '';

    const subject = encodeURIComponent(`Mythos build request: ${business}`);
    const body = encodeURIComponent([
      'New Mythos Analytics build request',
      '',
      `Business: ${business}`,
      `Owner: ${name}`,
      `Phone: ${phone}`,
      `Package: ${selectedPackage}`,
      '',
      'Notes:',
      message,
      '',
      'Requested through mythosanalytics.com'
    ].join('\n'));

    if (formStatus) {
      formStatus.textContent = 'Opening your email app with the build request addressed to Mythos.';
    }

    window.location.href = `mailto:boardrn@gmail.com?subject=${subject}&body=${body}`;
  });
}
