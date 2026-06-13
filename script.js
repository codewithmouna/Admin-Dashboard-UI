/* ============================================
   ADMIN DASHBOARD - JAVASCRIPT
   ============================================ */

// ==================== DOM ELEMENTS ====================
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebarToggle");
const mobileToggle = document.getElementById("mobileToggle");
const themeToggle = document.getElementById("themeToggle");
const dashboardContainer = document.querySelector(".dashboard-container");
const profileBtn = document.querySelector(".profile-btn");
const notificationBtn = document.querySelector(".notification-btn");
const navLinks = document.querySelectorAll(".nav-link");

// ==================== SIDEBAR TOGGLE ====================
/**
 * Toggle sidebar collapse state
 */
function toggleSidebar() {
  const isMobile = window.innerWidth <= 768;

  if (isMobile) {
    // Mobile: show/hide
    dashboardContainer.classList.toggle("sidebar-open");
  } else {
    // Desktop: collapse/expand
    dashboardContainer.classList.toggle("sidebar-collapsed");

    // Save state to localStorage
    const isCollapsed =
      dashboardContainer.classList.contains("sidebar-collapsed");
    localStorage.setItem("sidebarCollapsed", isCollapsed);
  }
}

sidebarToggle.addEventListener("click", toggleSidebar);
mobileToggle.addEventListener("click", toggleSidebar);

// ==================== RESTORE SIDEBAR STATE ====================
/**
 * Restore sidebar state from localStorage on page load
 */
function restoreSidebarState() {
  const isCollapsed = localStorage.getItem("sidebarCollapsed") === "true";
  const isMobile = window.innerWidth <= 768;

  if (!isMobile && isCollapsed) {
    dashboardContainer.classList.add("sidebar-collapsed");
  }
}

// Call on page load
window.addEventListener("DOMContentLoaded", restoreSidebarState);

// ==================== DARK/LIGHT MODE TOGGLE ====================
/**
 * Toggle between dark and light theme
 */
function toggleTheme() {
  const isDarkMode = document.body.classList.contains("light-mode");

  if (isDarkMode) {
    document.body.classList.remove("light-mode");
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    localStorage.setItem("theme", "dark");
  } else {
    document.body.classList.add("light-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    localStorage.setItem("theme", "light");
  }
}

themeToggle.addEventListener("click", toggleTheme);

// ==================== RESTORE THEME STATE ====================
/**
 * Restore theme from localStorage on page load
 */
function restoreTheme() {
  const savedTheme = localStorage.getItem("theme") || "dark";

  if (savedTheme === "light") {
    document.body.classList.add("light-mode");
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
  } else {
    document.body.classList.remove("light-mode");
    themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
  }
}

window.addEventListener("DOMContentLoaded", restoreTheme);

// ==================== ACTIVE NAV LINK ====================
/**
 * Set active nav link based on user click
 */
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    // Only prevent default and handle styling for demo (not real navigation)
    e.preventDefault();

    // Remove active class from all items
    document.querySelectorAll(".nav-item").forEach((item) => {
      item.classList.remove("active");
    });

    // Add active class to clicked item
    link.parentElement.classList.add("active");

    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
      dashboardContainer.classList.remove("sidebar-open");
    }
  });
});

// ==================== NOTIFICATION DROPDOWN ====================
/**
 * Handle notification button click
 */
notificationBtn.addEventListener("click", () => {
  // Create and show notification toast (optional feature)
  showNotification("You have 3 new notifications", "info");
});

// ==================== ANIMATED COUNTER ====================
/**
 * Animate counter numbers
 */
class AnimatedCounter {
  constructor(element, target, duration = 2000) {
    this.element = element;
    this.target = parseInt(target);
    this.duration = duration;
    this.current = 0;
    this.hasAnimated = false;
  }

  animate() {
    if (this.hasAnimated) return;

    const increment = this.target / (this.duration / 16);
    const timer = setInterval(() => {
      this.current += increment;

      if (this.current >= this.target) {
        this.current = this.target;
        clearInterval(timer);
      }

      this.element.textContent = this.formatNumber(Math.floor(this.current));
    }, 16);

    this.hasAnimated = true;
  }

  formatNumber(num) {
    return num.toLocaleString();
  }
}

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
/**
 * Trigger animations when elements come into view
 */
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      // Animate card values
      if (entry.target.classList.contains("card-value")) {
        const counter = new AnimatedCounter(
          entry.target,
          entry.target.textContent.replace(/[^0-9]/g, ""),
          1500,
        );
        counter.animate();
      }

      observer.unobserve(entry.target);
    }
  });
}, observerOptions);

// Observe all card values
document.querySelectorAll(".card-value").forEach((element) => {
  observer.observe(element);
});

// ==================== SEARCH FUNCTIONALITY ====================
/**
 * Handle search bar input
 */
const searchInput = document.querySelector(".search-bar input");

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();

  if (query.length > 0) {
    // Here you could add search suggestions
    console.log("Search query:", query);
  }
});

// ==================== RESPONSIVE SIDEBAR ====================
/**
 * Close mobile sidebar when window is resized to desktop size
 */
window.addEventListener("resize", () => {
  const isMobile = window.innerWidth <= 768;

  if (!isMobile) {
    dashboardContainer.classList.remove("sidebar-open");
  }
});

// ==================== NOTIFICATION SYSTEM ====================
/**
 * Show notification toast
 */
function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        background: ${
          type === "success"
            ? "#10B981"
            : type === "error"
              ? "#EF4444"
              : type === "warning"
                ? "#F59E0B"
                : "#38BDF8"
        };
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
        font-size: 14px;
        font-weight: 500;
        z-index: 1000;
        animation: slideInUp 0.3s ease-out;
    `;

  notification.textContent = message;
  document.body.appendChild(notification);

  // Remove notification after 3 seconds
  setTimeout(() => {
    notification.style.animation = "slideInUp 0.3s ease-out reverse";
    setTimeout(() => notification.remove(), 300);
  }, 3000);
}

// ==================== CHART INTERACTIONS ====================
/**
 * Add hover effects to charts
 */
const chartCards = document.querySelectorAll(".chart-card");

chartCards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.boxShadow = "var(--shadow-xl)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.boxShadow = "var(--shadow-md)";
  });
});

// ==================== PROGRESS BAR ANIMATION ====================
/**
 * Animate progress bars on page load
 */
function animateProgressBars() {
  const progressBars = document.querySelectorAll(".progress");

  progressBars.forEach((bar) => {
    const width = bar.style.width;
    bar.style.width = "0";

    setTimeout(() => {
      bar.style.transition = "width 1.5s ease-out";
      bar.style.width = width;
    }, 100);
  });
}

window.addEventListener("DOMContentLoaded", animateProgressBars);

// ==================== KEYBOARD SHORTCUTS ====================
/**
 * Handle keyboard shortcuts
 */
document.addEventListener("keydown", (e) => {
  // Ctrl/Cmd + K for search focus
  if ((e.ctrlKey || e.metaKey) && e.key === "k") {
    e.preventDefault();
    searchInput.focus();
    searchInput.select();
  }

  // Ctrl/Cmd + / for theme toggle
  if ((e.ctrlKey || e.metaKey) && e.key === "/") {
    e.preventDefault();
    toggleTheme();
  }
});

// ==================== SMOOTH SCROLL ====================
/**
 * Add smooth scroll behavior for internal links
 */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (href !== "#" && document.querySelector(href)) {
      e.preventDefault();
      document.querySelector(href).scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// ==================== INITIALIZE ON PAGE LOAD ====================
window.addEventListener("DOMContentLoaded", () => {
  console.log("Admin Dashboard Initialized");

  // Restore saved states
  restoreSidebarState();
  restoreTheme();

  // Show welcome notification (optional)
  // showNotification('Welcome to Admin Dashboard', 'success');
});

// ==================== ACTIVITY COUNTER UPDATE ====================
/**
 * Simulate real-time updates
 */
function simulateActivityUpdate() {
  const activityItems = document.querySelectorAll(".activity-item");
  const timeElements = document.querySelectorAll(".activity-time");

  // Update timestamps
  timeElements.forEach((element) => {
    const currentText = element.textContent;

    // Parse and increment time (for demo purposes)
    const match = currentText.match(/(\d+)\s*(mins?|hours?|days?)/);
    if (match) {
      const number = parseInt(match[1]);
      const unit = match[2];

      // This is just for demo - you would fetch real data from an API
      // element.textContent = `${number + 1} ${unit} ago`;
    }
  });
}

// Update activity every minute (optional)
// setInterval(simulateActivityUpdate, 60000);

// ==================== EXPORT FUNCTIONS ====================
window.dashboardUtils = {
  toggleSidebar,
  toggleTheme,
  showNotification,
  AnimatedCounter,
};
