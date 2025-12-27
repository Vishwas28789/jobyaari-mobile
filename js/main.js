// ========== JOBYAARI MOBILE APP JS ==========

// Theme handling
const body = document.body;

function applyTheme(theme) {
  body.classList.remove('theme-light', 'theme-dark');
  if (theme === 'dark') {
    body.classList.add('theme-dark');
  } else {
    body.classList.add('theme-light');
  }
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem('jy-theme');
} catch (e) {
  savedTheme = null;
}

if (savedTheme === 'light' || savedTheme === 'dark') {
  applyTheme(savedTheme);
} else {
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(prefersDark ? 'dark' : 'light');
}

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

if (backToTopBtn) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// Close Notification Banner
const closeBanner = document.querySelector('.close-banner');
const banner = document.querySelector('.notification-banner');

if (closeBanner && banner) {
  closeBanner.addEventListener('click', () => {
    banner.style.transform = 'translateY(-100%)';
    banner.style.opacity = '0';
    setTimeout(() => {
      banner.style.display = 'none';
    }, 300);
  });
}

// Bottom Navigation Active State + Screen Switching
const navItems = document.querySelectorAll('.nav-item');
const backBtn = document.getElementById('backBtn');

function updateBackButton(targetScreen) {
  if (!backBtn) return;
  if (targetScreen && targetScreen !== 'home') {
    backBtn.style.display = 'flex';
  } else {
    backBtn.style.display = 'none';
  }
}

navItems.forEach(item => {
  item.addEventListener('click', (e) => {
    e.preventDefault();

    navItems.forEach(nav => nav.classList.remove('active'));
    item.classList.add('active');

    const targetScreen = item.dataset.screen;
    if (targetScreen) {
      const screens = document.querySelectorAll('.screen');
      screens.forEach(screen => screen.classList.remove('active-screen'));

      const screenToShow = document.querySelector(`.screen-${targetScreen}`);
      if (screenToShow) {
        screenToShow.classList.add('active-screen');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }

      updateBackButton(targetScreen);

      // When user opens Jobs tab, reset filters/search so jobs always show
      if (targetScreen === 'jobs') {
        activeSectorFilter = null;
        activeLevelFilter = null;
        activeSearchTerm = '';

        if (searchInput) {
          searchInput.value = '';
        }

        if (typeof applyJobFilters === 'function') {
          // Clear selected states on sector chips and level categories
          if (typeof chips !== 'undefined') {
            chips.forEach(c => c.classList.remove('selected'));
          }
          if (typeof categoryIcons !== 'undefined') {
            categoryIcons.forEach(i => i.classList.remove('selected'));
          }
          applyJobFilters();
        }
      }
    }
  });
});

if (backBtn) {
  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const homeNav = document.querySelector('.bottom-nav .nav-item[data-screen="home"]');
    if (homeNav) {
      homeNav.click();
    }
  });
  updateBackButton('home');
}

// Header notification button -> open notifications modal
const notificationBtn = document.querySelector('.notification-btn');
const notificationsModal = document.querySelector('.notifications-modal');
const notificationsOverlay = document.querySelector('.notifications-overlay');
const closeNotificationsBtn = document.querySelector('.close-notifications');

function toggleNotifications(open) {
  if (!notificationsModal || !notificationsOverlay) return;
  if (open) {
    notificationsModal.classList.add('open');
    notificationsOverlay.classList.add('open');
  } else {
    notificationsModal.classList.remove('open');
    notificationsOverlay.classList.remove('open');
  }
}

if (notificationBtn) {
  notificationBtn.addEventListener('click', () => toggleNotifications(true));
}

if (closeNotificationsBtn) {
  closeNotificationsBtn.addEventListener('click', () => toggleNotifications(false));
}

if (notificationsOverlay) {
  notificationsOverlay.addEventListener('click', () => toggleNotifications(false));
}

// Header profile button -> open profile screen
const headerProfileBtn = document.querySelector('.profile-btn');
if (headerProfileBtn) {
  headerProfileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const profileNav = document.querySelector('.bottom-nav .nav-item[data-screen="profile"]');
    if (profileNav) {
      profileNav.click();
    }
  });
}

// Link CTA buttons to sections/screens
const latestJobsBtn = document.querySelector('.cta .green');
const admitCardsBtn = document.querySelector('.cta .orange');

if (latestJobsBtn) {
  latestJobsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
    if (jobsNav) {
      jobsNav.click();
    } else {
      const latestSection = document.getElementById('latestJobsSection');
      if (latestSection) {
        latestSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
}

if (admitCardsBtn) {
  admitCardsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const admitSection = document.getElementById('admitCardsSection');
    if (admitSection) {
      admitSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Search destination quick options (Jobs / Exams / Companies)
const searchDestButtons = document.querySelectorAll('.search-destination');
if (searchDestButtons.length) {
  searchDestButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const target = btn.dataset.target;

      if (target === 'jobs') {
        const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
        if (jobsNav) jobsNav.click();
      } else if (target === 'exams') {
        // Go to Home screen and scroll to Upcoming Exams
        const homeNav = document.querySelector('.bottom-nav .nav-item[data-screen="home"]');
        if (homeNav) homeNav.click();
        setTimeout(() => {
          const examsSection = document.querySelector('.exam-calendar');
          if (examsSection) {
            examsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      } else if (target === 'companies') {
        // Go to Home screen and scroll to Top Recruiters (companies)
        const homeNav = document.querySelector('.bottom-nav .nav-item[data-screen="home"]');
        if (homeNav) homeNav.click();
        setTimeout(() => {
          const companiesSection = document.querySelector('.top-recruiters');
          if (companiesSection) {
            companiesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 300);
      }
    });
  });
}

// Upcoming exams View All -> expand / collapse list
const examsViewAll = document.querySelector('.exam-calendar .view-all');
const examCalendar = document.querySelector('.exam-calendar');

if (examsViewAll && examCalendar) {
  examsViewAll.addEventListener('click', (e) => {
    e.preventDefault();
    const isExpanded = examCalendar.classList.toggle('show-all');
    examsViewAll.innerHTML = isExpanded
      ? 'Show Less <i class="fas fa-chevron-up"></i>'
      : 'View All <i class="fas fa-chevron-right"></i>';
  });
}

// Hot jobs View All -> go to Jobs screen
const hotJobsViewAll = document.querySelector('.hot .view-all');
if (hotJobsViewAll) {
  hotJobsViewAll.addEventListener('click', (e) => {
    e.preventDefault();
    const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
    if (jobsNav) {
      jobsNav.click();
    }
  });
}

// Three-column View All links -> highlight respective column
const columnViewLinks = document.querySelectorAll('.three-columns .column-link');
columnViewLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    const column = link.closest('.column');
    if (column) {
      column.scrollIntoView({ behavior: 'smooth', block: 'center' });
      column.classList.add('highlight');
      setTimeout(() => {
        column.classList.remove('highlight');
      }, 600);
    }
  });
});

// Success stories View All -> scroll to success section
const successViewAll = document.querySelector('.success-stories .view-all');
if (successViewAll) {
  successViewAll.addEventListener('click', (e) => {
    e.preventDefault();
    const successSection = document.querySelector('.success-stories');
    if (successSection) {
      successSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Save Button Toggle + sync to Saved screen
const saveBtns = document.querySelectorAll('.save-btn');
const savedJobsList = document.querySelector('.saved-jobs-list');
const savedEmptyState = document.querySelector('.saved-empty');

function updateSavedEmptyState() {
  if (!savedJobsList || !savedEmptyState) return;
  if (savedJobsList.children.length > 0) {
    savedEmptyState.style.display = 'none';
  } else {
    savedEmptyState.style.display = '';
  }
}

saveBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.classList.toggle('active');
    const icon = btn.querySelector('i');
    if (btn.classList.contains('active')) {
      icon.classList.remove('far');
      icon.classList.add('fas');
    } else {
      icon.classList.remove('fas');
      icon.classList.add('far');
    }

    const jobCard = btn.closest('.job-card');
    if (!jobCard || !savedJobsList) return;

    const jobId = jobCard.dataset.jobId;
    if (!jobId) return;

    if (btn.classList.contains('active')) {
      // Add to saved list if not already present
      const existing = savedJobsList.querySelector(`.job-card[data-job-id="${jobId}"]`);
      if (!existing) {
        const clone = jobCard.cloneNode(true);
        savedJobsList.appendChild(clone);
      }
    } else {
      // Remove from saved list
      const savedCard = savedJobsList.querySelector(`.job-card[data-job-id="${jobId}"]`);
      if (savedCard) {
        savedCard.remove();
      }
    }

    updateSavedEmptyState();
  });
});

// Remind Button Toggle
const remindBtns = document.querySelectorAll('.remind-btn');

remindBtns.forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    btn.classList.toggle('active');
  });
});

// Search Box Focus Effect
const searchInput = document.querySelector('.search-box input');
const searchBox = document.querySelector('.search-box');

if (searchInput && searchBox) {
  searchInput.addEventListener('focus', () => {
    searchBox.style.boxShadow = '0 15px 40px rgba(30, 90, 232, 0.25)';
  });
  
  searchInput.addEventListener('blur', () => {
    searchBox.style.boxShadow = '0 10px 30px rgba(0,0,0,0.15)';
  });

  searchInput.addEventListener('input', () => {
    activeSearchTerm = searchInput.value || '';
    applyJobFilters();

    // When user starts typing, automatically show Jobs tab so results are visible
    const term = (searchInput.value || '').trim();
    if (term.length > 0) {
      const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
      const activeNav = document.querySelector('.bottom-nav .nav-item.active');
      if (jobsNav && activeNav && activeNav !== jobsNav) {
        jobsNav.click();
      }
    }
  });

   // Pressing Enter also confirms search and focuses on Jobs list
   searchInput.addEventListener('keydown', (e) => {
     if (e.key === 'Enter') {
       e.preventDefault();
       activeSearchTerm = searchInput.value || '';
       applyJobFilters();

       const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
       const activeNav = document.querySelector('.bottom-nav .nav-item.active');
       if (jobsNav && activeNav && activeNav !== jobsNav) {
         jobsNav.click();
       }

       setTimeout(() => {
         const firstJob = document.querySelector('.screen-jobs .job-card:not(.filter-hidden)');
         if (firstJob) {
           firstJob.scrollIntoView({ behavior: 'smooth', block: 'start' });
         }
       }, 300);
     }
   });
}

// Haptic Feedback Simulation (for touch devices)
const interactiveElements = document.querySelectorAll('.card, .job-card, .blog-card, .chips span, .icons span, .cta button');

interactiveElements.forEach(el => {
  el.addEventListener('touchstart', () => {
    if (navigator.vibrate) {
      navigator.vibrate(10);
    }
  });
});

// Intersection Observer for Scroll Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

// Observe sections for scroll animations
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Pull to Refresh Simulation
let startY = 0;
let isPulling = false;

document.addEventListener('touchstart', (e) => {
  if (window.scrollY === 0) {
    startY = e.touches[0].pageY;
    isPulling = true;
  }
});

document.addEventListener('touchmove', (e) => {
  if (isPulling && window.scrollY === 0) {
    const currentY = e.touches[0].pageY;
    const pullDistance = currentY - startY;
    
    if (pullDistance > 100) {
      // Show refresh indicator (optional)
    }
  }
});

document.addEventListener('touchend', () => {
  isPulling = false;
});

// Filtering helpers
let activeSectorFilter = null;
let activeLevelFilter = null;
let activeSearchTerm = '';

function applyJobFilters() {
  const jobCards = document.querySelectorAll('.screen-home .job-card, .screen-jobs .job-card');
  jobCards.forEach(card => {
    const sectors = (card.dataset.sector || '').split(' ');
    const levels = (card.dataset.level || '').split(' ');
    const title = (card.querySelector('h4')?.textContent || '').toLowerCase();
    const company = (card.querySelector('.company')?.textContent || '').toLowerCase();
    const matchesSector = !activeSectorFilter || sectors.includes(activeSectorFilter);
    const matchesLevel = !activeLevelFilter || levels.includes(activeLevelFilter);
    const search = (activeSearchTerm || '').trim().toLowerCase();
    const matchesSearch = !search || title.includes(search) || company.includes(search);
    const shouldShow = matchesSector && matchesLevel && matchesSearch;
    if (shouldShow) {
      card.classList.remove('filter-hidden');
    } else {
      card.classList.add('filter-hidden');
    }
  });
}

// Smooth Chip Selection + sector filtering
const chips = document.querySelectorAll('.chips span');

chips.forEach(chip => {
  chip.addEventListener('click', () => {
    chips.forEach(c => c.classList.remove('selected'));
    const wasSelected = chip.classList.contains('selected');
    chip.classList.toggle('selected', !wasSelected);

    if (!wasSelected) {
      activeSectorFilter = chip.dataset.sector || null;
    } else {
      activeSectorFilter = null;
    }

    // Clear level filter when sector changes
    const categoryIcons = document.querySelectorAll('.category-grid .icons span');
    categoryIcons.forEach(i => i.classList.remove('selected'));
    activeLevelFilter = null;

    applyJobFilters();
  });
});

// Category grid filtering by level
const categoryIcons = document.querySelectorAll('.category-grid .icons span');

categoryIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    categoryIcons.forEach(i => i.classList.remove('selected'));
    const wasSelected = icon.classList.contains('selected');
    icon.classList.toggle('selected', !wasSelected);

    if (!wasSelected) {
      activeLevelFilter = icon.dataset.level || null;
    } else {
      activeLevelFilter = null;
    }

    // Clear sector filter when level changes
    chips.forEach(c => c.classList.remove('selected'));
    activeSectorFilter = null;

    applyJobFilters();

    const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
    if (jobsNav) {
      jobsNav.click();
    }
  });
});

// Newsletter Form Validation
const newsletterForm = document.querySelector('.newsletter-form');
const newsletterInput = document.querySelector('.newsletter-form input');
const newsletterBtn = document.querySelector('.newsletter-form button');

if (newsletterBtn) {
  newsletterBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const phone = newsletterInput.value.trim();
    
    if (phone.length === 10 && /^\d+$/.test(phone)) {
      newsletterBtn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
      newsletterBtn.style.background = '#1aa34a';
      newsletterBtn.style.color = '#fff';
      newsletterInput.value = '';
      
      setTimeout(() => {
        newsletterBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Subscribe';
        newsletterBtn.style.background = '#fff';
        newsletterBtn.style.color = '#1e5ae8';
      }, 3000);
    } else {
      newsletterInput.style.border = '2px solid #ff4757';
      newsletterInput.placeholder = 'Enter valid 10-digit number';
      
      setTimeout(() => {
        newsletterInput.style.border = 'none';
        newsletterInput.placeholder = 'Enter WhatsApp Number';
      }, 2000);
    }
  });
}

// Add ripple effect to buttons
function createRipple(event) {
  const button = event.currentTarget;
  const circle = document.createElement('span');
  const diameter = Math.max(button.clientWidth, button.clientHeight);
  const radius = diameter / 2;
  
  circle.style.width = circle.style.height = `${diameter}px`;
  circle.style.left = `${event.clientX - button.offsetLeft - radius}px`;
  circle.style.top = `${event.clientY - button.offsetTop - radius}px`;
  circle.classList.add('ripple');
  
  const ripple = button.getElementsByClassName('ripple')[0];
  if (ripple) {
    ripple.remove();
  }
  
  button.appendChild(circle);
}

// Apply ripple to CTA buttons
document.querySelectorAll('.cta button').forEach(button => {
  button.addEventListener('click', createRipple);
});

// Empty state buttons
const emptyBrowseJobsBtn = document.querySelector('.empty-browse-jobs');
if (emptyBrowseJobsBtn) {
  emptyBrowseJobsBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const jobsNav = document.querySelector('.bottom-nav .nav-item[data-screen="jobs"]');
    if (jobsNav) {
      jobsNav.click();
    }
  });
}

// Complete profile button -> scroll to profile details/settings
const completeProfileBtn = document.querySelector('.empty-complete-profile');
if (completeProfileBtn) {
  completeProfileBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const profileDetails = document.querySelector('.profile-details');
    if (profileDetails) {
      profileDetails.scrollIntoView({ behavior: 'smooth' });
      profileDetails.classList.add('highlight');
      setTimeout(() => {
        profileDetails.classList.remove('highlight');
      }, 800);
    }
  });
}

// Profile feedback submission
const feedbackBtn = document.querySelector('.feedback-submit');
const feedbackInput = document.querySelector('.feedback-input');
const feedbackMessage = document.querySelector('.feedback-message');

if (feedbackBtn && feedbackInput && feedbackMessage) {
  feedbackBtn.addEventListener('click', (e) => {
    e.preventDefault();

    const value = feedbackInput.value.trim();
    if (!value) return;

    feedbackMessage.classList.add('visible');
    feedbackInput.value = '';

    setTimeout(() => {
      feedbackMessage.classList.remove('visible');
    }, 2500);
  });
}

// Console welcome message
console.log('%c🎉 Welcome to JobYaari!', 'font-size: 24px; color: #1e5ae8; font-weight: bold;');
console.log('%cYour trusted partner for government jobs.', 'font-size: 14px; color: #666;');
