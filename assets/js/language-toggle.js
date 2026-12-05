// Language Toggle Script for Quarto Multi-Language Site
document.addEventListener('DOMContentLoaded', function() {
  addLanguageFlagToTitle();
  updateNavbarTextsAndLinks();
});

function updateNavbarTextsAndLinks() {
  // Determine current language from URL
  const path = window.location.pathname;
  const isEnglish = path.includes('-EN');
  
  if (!isEnglish) return; // Only update for English pages
  
  // Find the _site base in the path
  const siteIndex = path.indexOf('/_site/');
  if (siteIndex === -1) return;
  
  // Get the relative path from _site to current file
  const relativeToSite = path.substring(siteIndex + 7);
  
  // Get the directory of the current file
  const lastSlash = relativeToSite.lastIndexOf('/');
  const currentDir = lastSlash > 0 ? relativeToSite.substring(0, lastSlash) : '';
  
  // Calculate depth
  const depth = currentDir ? currentDir.split('/').length : 0;
  
  // Build relative prefix
  let relativePrefix = './';
  for (let i = 0; i < depth; i++) {
    relativePrefix += '../';
  }
  
  const linkTranslations = {
    'Start': { text: 'Home', href: relativePrefix + 'index-EN.html' },
    'Über mich': { text: 'About Me', href: relativePrefix + 'cv-EN.html' },
    'Arbeitsschwerpunkte': { text: 'Research Areas', href: relativePrefix + 'research/index-EN.html' },
    'Publikationen': { text: 'Publications', href: relativePrefix + 'publications/index-EN.html' },
    'Dissertationen': { text: 'Dissertations', href: relativePrefix + 'dissertations/index-EN.html' },
    'Lehre': { text: 'Teaching', href: relativePrefix + 'teaching/index-EN.html' },
    'Selbstverwaltung': { text: 'University Administration', href: relativePrefix + 'self-administration-EN.html' },
    'Praxis': { text: 'Practice', href: relativePrefix + 'consulting/index-EN.html' }
  };
  
  const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
  navLinks.forEach(link => {
    const menuTextSpan = link.querySelector('.menu-text');
    if (menuTextSpan) {
      const currentText = menuTextSpan.textContent.trim();
      if (linkTranslations[currentText]) {
        menuTextSpan.textContent = linkTranslations[currentText].text;
        link.setAttribute('href', linkTranslations[currentText].href);
      }
    }
  });
  
  // Update footer Impressum link (for both DE and EN footers)
  const footerLinks = document.querySelectorAll('.nav-footer-center a, .page-footer a');
  footerLinks.forEach(link => {
    const linkText = link.textContent.trim();
    if (linkText === 'Impressum' || linkText === 'Imprint') {
      link.setAttribute('href', relativePrefix + 'impressum-EN.html');
    }
  });
}

function addLanguageFlagToTitle() {
  const navbarBrand = document.querySelector('.navbar-brand');
  if (!navbarBrand) return;
  if (document.querySelector('.lang-flag-indicator')) return;
  
  const path = window.location.pathname;
  const isEnglish = path.includes('-EN');
  
  const flagSpan = document.createElement('span');
  flagSpan.className = 'lang-flag-indicator';
  flagSpan.innerHTML = isEnglish ? '🇬🇧 ' : '🇩🇪 ';
  flagSpan.style.marginRight = '0.5rem';
  flagSpan.style.fontSize = '1.2em';
  
  navbarBrand.insertBefore(flagSpan, navbarBrand.firstChild);
}

// Update language toggle button text based on current language
document.addEventListener('DOMContentLoaded', function() {
  const toggleBtn = document.getElementById('lang-toggle');
  if (!toggleBtn) return;
  
  const path = window.location.pathname;
  const isEnglish = path.includes('-EN');
  
  // Set initial text
  toggleBtn.textContent = isEnglish ? '🇩🇪 DE' : '🇬🇧 EN';
  
  toggleBtn.addEventListener('click', function(e) {
    e.preventDefault();
    switchLanguage();
  });
});

function switchLanguage() {
  const path = window.location.pathname;
  const filename = path.split('/').pop();
  const dir = path.substring(0, path.lastIndexOf('/') + 1);
  
  let newFilename;
  if (filename.includes('-EN.html')) {
    // English to German
    newFilename = filename.replace('-EN.html', '.html');
  } else if (filename.includes('.html')) {
    // German to English
    newFilename = filename.replace('.html', '-EN.html');
  } else {
    return;
  }
  
  window.location.href = dir + newFilename;
}
