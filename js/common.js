// Global dynamic layouts, modals & auth control (js/common.js)

(function() {
  // Determine root path prefix based on subdirectory nesting
  const path = window.location.pathname;
  let rootPrefix = "./";
  let isSubFolder = false;

  if (path.includes('/student/') || path.includes('/hr/') || path.includes('/admin/')) {
    rootPrefix = "../";
    isSubFolder = true;
  }

  // ==========================================
  // GLOBAL TOAST NOTIFICATIONS
  // ==========================================
  window.showToast = function(message, type = "success") {
    let container = document.getElementById("toast-notification-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-notification-container";
      container.style.cssText = "position: fixed; top: 20px; right: 20px; z-index: 9999; display: flex; flex-direction: column; gap: 10px; max-width: 380px; pointer-events: none;";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.style.cssText = "pointer-events: auto; box-shadow: 0 4px 16px rgba(0,0,0,0.18); border-radius: 8px; padding: 12px 18px; font-size: 0.875rem; display: flex; align-items: center; gap: 12px; color: #fff; font-weight: 500; transition: all 0.3s ease;";
    
    let bg = "#10b981"; // success
    let icon = "bi-check-circle-fill";
    if (type === "danger" || type === "error") {
      bg = "#ef4444";
      icon = "bi-x-circle-fill";
    } else if (type === "warning") {
      bg = "#f59e0b";
      icon = "bi-exclamation-triangle-fill";
    } else if (type === "info") {
      bg = "#2563eb";
      icon = "bi-info-circle-fill";
    }
    toast.style.backgroundColor = bg;

    toast.innerHTML = `<i class="bi ${icon} fs-5"></i> <div style="flex:1; line-height: 1.35;">${message}</div>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(-10px)";
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };
  showToast = window.showToast;

  // ==========================================
  // GLOBAL POPUP ALERT MODAL
  // ==========================================
  window.showAlert = function(message, type = "info", callback = null) {
    const overlay = document.createElement("div");
    overlay.className = "custom-alert-overlay active";
    overlay.style.zIndex = "3000";

    let iconClass = "bi-info-circle-fill text-primary";
    let btnClass = "btn-primary-premium";
    if (type === "success") {
      iconClass = "bi-check-circle-fill text-success";
      btnClass = "btn-success";
    } else if (type === "danger" || type === "error") {
      iconClass = "bi-exclamation-octagon-fill text-danger";
      btnClass = "btn-danger";
    } else if (type === "warning") {
      iconClass = "bi-exclamation-triangle-fill text-warning";
      btnClass = "btn-warning";
    }

    overlay.innerHTML = `
      <div class="custom-alert-card text-center p-4" style="max-width: 440px; width: 90%; background: #fff; border-radius: 12px; box-shadow: 0 10px 25px rgba(0,0,0,0.2);">
        <div class="mb-3">
          <i class="bi ${iconClass}" style="font-size: 2.8rem;"></i>
        </div>
        <div class="mb-4 text-dark" style="font-size: 0.95rem; line-height: 1.5;">
          ${message}
        </div>
        <div>
          <button class="btn ${btnClass} px-4 py-2 fw-semibold" id="custom-alert-ok-btn" style="min-width: 110px;">OK</button>
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeAlert = () => {
      overlay.classList.remove("active");
      setTimeout(() => {
        overlay.remove();
        if (callback && typeof callback === "function") {
          callback();
        }
      }, 150);
    };

    overlay.querySelector("#custom-alert-ok-btn").addEventListener("click", closeAlert);
  };

  // 1. Session Guard Checks
  function checkAuthGuard() {
    if (typeof JobConnectAPI === "undefined") return;
    const user = JobConnectAPI.getCurrentUser();
    if (isSubFolder) {
      if (!user) {
        window.showAlert("Authentication required. Redirecting to login.", "info", () => {
          window.location.href = rootPrefix + "login.html";
        });
        return;
      }
      // Role validation
      if (path.includes('/student/') && user.role !== 'student') {
        window.showAlert("Access Denied: Redirecting to login.", "danger", () => {
          window.location.href = rootPrefix + "login.html";
        });
        return;
      }
      if (path.includes('/hr/') && user.role !== 'hr') {
        window.showAlert("Access Denied: Redirecting to login.", "danger", () => {
          window.location.href = rootPrefix + "login.html";
        });
        return;
      }
      if (path.includes('/admin/') && user.role !== 'admin') {
        window.showAlert("Access Denied: Redirecting to login.", "danger", () => {
          window.location.href = rootPrefix + "login.html";
        });
        return;
      }
    }
  }

  checkAuthGuard();

  // 2. Initialize layouts on load
  document.addEventListener("DOMContentLoaded", () => {
    renderHeader();
    renderFooter();
    highlightActiveLinks();
    bindLogoutButtons();
  });

  function bindLogoutButtons() {
    document.querySelectorAll(".logout-btn, #nav-logout-btn").forEach(btn => {
      btn.removeEventListener("click", handleLogout);
      btn.addEventListener("click", handleLogout);
    });
  }

  function handleLogout(e) {
    if (e) e.preventDefault();
    if (typeof JobConnectAPI !== "undefined" && JobConnectAPI.logout) {
      JobConnectAPI.logout();
    }
    window.location.href = rootPrefix + "login.html";
  }

  function renderHeader() {
    const headerNode = document.getElementById("global-header");
    if (!headerNode || typeof JobConnectAPI === "undefined") return;

    const currUser = JobConnectAPI.getCurrentUser();
    let navLinks = '';
    let userButton = '';
    let roleText = 'Guest Visitor';
    let badgeClass = 'bg-secondary';

    if (currUser) {
      if (!currUser.name || typeof currUser.name !== 'string') {
        currUser.name = currUser.username || "User";
      }
      const displayName = currUser.name || currUser.username || "User";
      const firstName = displayName.trim().split(/\s+/)[0] || "User";

      if (currUser.role === 'student') {
        roleText = `Student (${firstName})`;
        badgeClass = 'bg-primary';
      } else if (currUser.role === 'hr') {
        roleText = `Company HR (${firstName})`;
        badgeClass = 'bg-success';
      } else if (currUser.role === 'admin') {
        roleText = 'Administrator';
        badgeClass = 'bg-warning text-dark';
      }
    }

    const getAvatarHtml = (user) => {
      if (user && user.avatar && user.avatar.trim()) {
        return `<img src="${user.avatar}" alt="Avatar" class="rounded-circle" style="width: 32px; height: 32px; object-fit: cover; border: 1.5px solid var(--primary-color);">`;
      }
      return `<div class="d-inline-flex align-items-center justify-content-center bg-light text-primary rounded-circle border border-primary fw-semibold" style="width: 32px; height: 32px; font-size: 0.85rem;"><i class="bi bi-person-fill"></i></div>`;
    };

    if (!currUser) {
      // Public Visitor Navbar
      navLinks = `
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}index.html">Home</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}about.html">About Us</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}jobs.html">Find Jobs</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}companies.html">Companies</a></li>
      `;
      userButton = `
        <a href="${rootPrefix}login.html" class="btn btn-outline-premium me-2 btn-sm">Log In</a>
        <a href="${rootPrefix}register.html" class="btn btn-primary-premium btn-sm">Register</a>
      `;
    } else if (currUser.role === 'student') {
      // Student Navbar
      const displayName = currUser.name || currUser.username || "Student";
      navLinks = `
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}student/dashboard.html"><i class="bi bi-grid-fill"></i> Dashboard</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}student/jobs.html"><i class="bi bi-search"></i> Find Jobs</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}student/saved-jobs.html"><i class="bi bi-bookmark-fill"></i> Saved Jobs</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}student/applications.html"><i class="bi bi-file-earmark-person"></i> My Applications</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}student/profile.html"><i class="bi bi-person"></i> My Profile</a></li>
      `;
      userButton = `
        <div class="d-flex align-items-center gap-2">
          ${getAvatarHtml(currUser)}
          <span class="d-none d-md-inline fw-semibold text-dark small">${displayName}</span>
          <button class="btn btn-sm btn-outline-danger ms-2 py-1 logout-btn" id="nav-logout-btn"><i class="bi bi-box-arrow-right"></i> Log Out</button>
        </div>
      `;
    } else if (currUser.role === 'hr') {
      // HR Navbar
      const company = (typeof JobConnectAPI.getCompany === "function" ? JobConnectAPI.getCompany(currUser.companyId) : null) || { name: "Company" };
      const displayName = currUser.name || currUser.username || "HR Manager";
      navLinks = `
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}hr/dashboard.html"><i class="bi bi-speedometer2"></i> Dashboard</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}hr/post-job.html"><i class="bi bi-plus-circle"></i> Post Job</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}hr/manage-jobs.html"><i class="bi bi-briefcase"></i> Manage Jobs</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}hr/applicants.html"><i class="bi bi-people"></i> Applicants</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}hr/company-profile.html"><i class="bi bi-shop"></i> Company Profile</a></li>
      `;
      userButton = `
        <div class="d-flex align-items-center gap-2">
          ${getAvatarHtml(currUser)}
          <div class="d-none d-md-block text-start" style="line-height:1.2;">
            <div class="fw-semibold text-dark small">${displayName}</div>
            <small class="text-muted" style="font-size: 0.65rem;">HR at ${company.name}</small>
          </div>
          <button class="btn btn-sm btn-outline-danger ms-2 py-1 logout-btn" id="nav-logout-btn"><i class="bi bi-box-arrow-right"></i> Log Out</button>
        </div>
      `;
    } else if (currUser.role === 'admin') {
      // Admin Navbar
      const displayName = currUser.name || currUser.username || "Administrator";
      navLinks = `
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}admin/dashboard.html"><i class="bi bi-speedometer"></i> Admin Portal</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}admin/job-seekers.html"><i class="bi bi-people"></i> Students</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}admin/recruiters.html"><i class="bi bi-building"></i> Companies</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}admin/jobs.html"><i class="bi bi-briefcase"></i> Jobs</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}admin/applications.html"><i class="bi bi-file-earmark-spreadsheet"></i> Applications</a></li>
        <li class="nav-item"><a class="nav-link" href="${rootPrefix}admin/reports.html"><i class="bi bi-bar-chart-line"></i> Reports</a></li>
      `;
      userButton = `
        <div class="d-flex align-items-center gap-2">
          ${getAvatarHtml(currUser)}
          <span class="d-none d-md-inline fw-semibold text-dark small">${displayName}</span>
          <button class="btn btn-sm btn-outline-danger ms-2 py-1 logout-btn" id="nav-logout-btn"><i class="bi bi-box-arrow-right"></i> Log Out</button>
        </div>
      `;
    }

    headerNode.innerHTML = `
      <!-- Demonstration Role Switcher Bar -->
      <div class="demo-switcher-bar bg-dark text-white py-1 px-3 d-flex justify-content-between align-items-center small" style="font-size: 0.78rem; z-index: 1050; position: relative;">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-info-circle-fill text-primary"></i>
          <span><strong>Demonstration Switcher:</strong> Role: <span class="badge ${badgeClass}">${roleText}</span></span>
        </div>
        <div class="d-flex align-items-center gap-1">
          <button class="btn btn-sm ${!currUser ? 'btn-light text-dark' : 'btn-outline-light'} py-0 px-2 btn-switch-public" style="font-size:0.72rem;">Public View</button>
          <button class="btn btn-sm ${currUser?.role === 'student' ? 'btn-primary' : 'btn-outline-light'} py-0 px-2 btn-switch-student" style="font-size:0.72rem;">Student</button>
          <button class="btn btn-sm ${currUser?.role === 'hr' ? 'btn-success' : 'btn-outline-light'} py-0 px-2 btn-switch-hr" style="font-size:0.72rem;">Company HR</button>
          <button class="btn btn-sm ${currUser?.role === 'admin' ? 'btn-warning text-dark' : 'btn-outline-light'} py-0 px-2 btn-switch-admin" style="font-size:0.72rem;">Admin Panel</button>
        </div>
      </div>

      <nav class="navbar navbar-expand-lg navbar-premium navbar-light sticky-top shadow-sm">
        <div class="container-fluid">
          <a class="navbar-brand" href="${rootPrefix}index.html">
            <i class="bi bi-link-45deg fs-2 text-primary"></i>
            <span>JobConnect</span>
          </a>
          <button class="navbar-toggler border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarContent" aria-controls="navbarContent" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
          </button>
          <div class="collapse navbar-collapse" id="navbarContent">
            <ul class="navbar-nav me-auto mb-2 mb-lg-0 gap-1 ms-lg-4">
              ${navLinks}
            </ul>
            <div class="d-flex align-items-center">
              ${userButton}
            </div>
          </div>
        </div>
      </nav>
    `;

    bindLogoutButtons();

    // Bind Switcher actions
    headerNode.querySelector(".btn-switch-public")?.addEventListener("click", () => {
      JobConnectAPI.logout();
      window.location.href = rootPrefix + "index.html";
    });

    headerNode.querySelector(".btn-switch-student")?.addEventListener("click", () => {
      JobConnectAPI.login("student@example.com", "password");
      window.location.href = rootPrefix + "student/dashboard.html";
    });

    headerNode.querySelector(".btn-switch-hr")?.addEventListener("click", () => {
      JobConnectAPI.login("hr@abctech.com", "password");
      window.location.href = rootPrefix + "hr/dashboard.html";
    });

    headerNode.querySelector(".btn-switch-admin")?.addEventListener("click", () => {
      JobConnectAPI.login("admin@jobconnect.com", "password");
      window.location.href = rootPrefix + "admin/dashboard.html";
    });
  }

  function renderFooter() {
    const footerNode = document.getElementById("global-footer");
    if (!footerNode) return;

    if (isSubFolder) {
      footerNode.innerHTML = "";
      return;
    }

    footerNode.className = "footer-premium mt-auto";
    footerNode.style.cssText = "background: #ffffff !important; color: #334155 !important; border-top: 1px solid #e2e8f0 !important; box-shadow: 0 -4px 20px rgba(0,0,0,0.04); padding-top: 3.5rem; padding-bottom: 2rem; position: relative;";
    
    footerNode.innerHTML = `
      <!-- Top accent gradient line -->
      <div style="position: absolute; top: 0; left: 0; right: 0; height: 3px; background: linear-gradient(90deg, #2563eb 0%, #3b82f6 30%, #06b6d4 70%, #10b981 100%);"></div>

      <div class="container">
        <div class="row g-4 justify-content-between">
          
          <!-- Col 1: Brand & Mission -->
          <div class="col-lg-4 col-md-6 mb-3 mb-lg-0">
            <div class="d-flex align-items-center gap-2 mb-3">
              <i class="bi bi-link-45deg fs-2 text-primary"></i>
              <span class="footer-brand-title" style="color: #0f172a !important; font-size: 1.4rem; font-weight: 700; letter-spacing: -0.3px;">JobConnect</span>
            </div>
            <p class="footer-desc mb-4" style="color: #334155 !important; line-height: 1.65; font-size: 0.875rem;">
              JobConnect bridges the gap between students, job seekers, and premier tech enterprises with structured recruitment pipelines, verified application tracking, and integrated virtual interviews.
            </p>
            <div class="d-flex gap-2">
              <a href="#" class="social-icon-btn" title="Twitter" style="width: 38px; height: 38px; border-radius: 50%; background: #f1f5f9; color: #334155; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; border: 1px solid #cbd5e1;"><i class="bi bi-twitter"></i></a>
              <a href="#" class="social-icon-btn" title="LinkedIn" style="width: 38px; height: 38px; border-radius: 50%; background: #f1f5f9; color: #334155; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; border: 1px solid #cbd5e1;"><i class="bi bi-linkedin"></i></a>
              <a href="#" class="social-icon-btn" title="GitHub" style="width: 38px; height: 38px; border-radius: 50%; background: #f1f5f9; color: #334155; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; border: 1px solid #cbd5e1;"><i class="bi bi-github"></i></a>
              <a href="#" class="social-icon-btn" title="Facebook" style="width: 38px; height: 38px; border-radius: 50%; background: #f1f5f9; color: #334155; display: inline-flex; align-items: center; justify-content: center; text-decoration: none; border: 1px solid #cbd5e1;"><i class="bi bi-facebook"></i></a>
            </div>
          </div>

          <!-- Col 2: For Students -->
          <div class="col-lg-2 col-md-3 col-6">
            <h6 style="color: #0f172a !important; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; font-size: 0.82rem; margin-bottom: 1.25rem;">For Students</h6>
            <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><a href="${rootPrefix}jobs.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-primary" style="font-size: 0.7rem;"></i> Find Jobs</a></li>
              <li><a href="${rootPrefix}companies.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-primary" style="font-size: 0.7rem;"></i> Companies</a></li>
              <li><a href="${rootPrefix}student/dashboard.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-primary" style="font-size: 0.7rem;"></i> Student Portal</a></li>
              <li><a href="${rootPrefix}student/applications.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-primary" style="font-size: 0.7rem;"></i> My Applications</a></li>
            </ul>
          </div>

          <!-- Col 3: For Recruiters -->
          <div class="col-lg-2 col-md-3 col-6">
            <h6 style="color: #0f172a !important; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; font-size: 0.82rem; margin-bottom: 1.25rem;">For Employers</h6>
            <ul class="list-unstyled d-flex flex-column gap-2 mb-0">
              <li><a href="${rootPrefix}hr/post-job.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-success" style="font-size: 0.7rem;"></i> Post a Vacancy</a></li>
              <li><a href="${rootPrefix}hr/dashboard.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-success" style="font-size: 0.7rem;"></i> HR Dashboard</a></li>
              <li><a href="${rootPrefix}hr/applicants.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-success" style="font-size: 0.7rem;"></i> Applicant Roster</a></li>
              <li><a href="${rootPrefix}hr/company-profile.html" class="footer-link" style="color: #334155 !important; text-decoration: none; font-size: 0.875rem;"><i class="bi bi-chevron-right text-success" style="font-size: 0.7rem;"></i> Company Profile</a></li>
            </ul>
          </div>

          <!-- Col 4: Platform & Status -->
          <div class="col-lg-3 col-md-6">
            <h6 style="color: #0f172a !important; font-weight: 700; letter-spacing: 0.6px; text-transform: uppercase; font-size: 0.82rem; margin-bottom: 1.25rem;">Academic Project</h6>
            <p class="footer-desc mb-3" style="color: #334155 !important; line-height: 1.65; font-size: 0.875rem;">
              Job Application & Recruitment System featuring role-based access control, applicant tracking, and video interview screening.
            </p>
            <div class="footer-badge mb-2" style="background: #ecfdf5; border: 1px solid #a7f3d0; color: #065f46; font-size: 0.75rem; font-weight: 600; padding: 6px 12px; border-radius: 20px; display: inline-flex; align-items: center; gap: 8px;">
              <span class="spinner-grow spinner-grow-sm text-success" style="width: 8px; height: 8px;" role="status"></span>
              <span>System Status: Fully Operational</span>
            </div>
          </div>

        </div>

        <!-- Bottom bar -->
        <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-2" style="border-top: 1px solid #e2e8f0; padding-top: 1.5rem; margin-top: 2.75rem; color: #475569; font-size: 0.8125rem;">
          <div>
            &copy; 2026 <strong style="color: #0f172a;">JobConnect</strong>. MCA Project. All rights reserved.
          </div>
          <div class="d-flex gap-3">
            <a href="#" class="footer-link" style="color: #475569 !important; text-decoration: none; font-size: 0.8rem;">Privacy Policy</a>
            <a href="#" class="footer-link" style="color: #475569 !important; text-decoration: none; font-size: 0.8rem;">Terms of Service</a>
            <a href="#" class="footer-link" style="color: #475569 !important; text-decoration: none; font-size: 0.8rem;">Security</a>
          </div>
        </div>

      </div>
    `;
  }

  function highlightActiveLinks() {
    const currentPath = window.location.pathname;
    document.querySelectorAll(".nav-link, .sidebar-link").forEach(link => {
      const href = link.getAttribute("href");
      if (!href) return;
      const cleanHref = href.replace("./", "").replace("../", "");
      if (currentPath.endsWith(cleanHref) || (cleanHref === "index.html" && (currentPath.endsWith("/") || currentPath.endsWith("/index.html")))) {
        link.classList.add("active");
      }
    });
  }

  // ==========================================
  // GLOBAL RESUME VIEWER MODAL
  // ==========================================
  window.openResumeModal = function(param, jobTitle = '', appId = '') {
    let app = null;
    let student = null;

    if (typeof param === 'string') {
      if (param.startsWith('APP-')) {
        app = JobConnectAPI.getApplication(param);
        if (app) {
          student = JobConnectAPI.getStudentByEmail(app.studentEmail);
        }
      } else if (param.includes('@')) {
        student = JobConnectAPI.getStudentByEmail(param);
        if (!student && appId) {
          app = JobConnectAPI.getApplication(appId);
        }
      }
    } else if (typeof param === 'object' && param !== null) {
      if (param.id && String(param.id).startsWith('APP-')) {
        app = param;
        student = JobConnectAPI.getStudentByEmail(app.studentEmail);
      } else {
        student = param;
        if (appId) {
          app = JobConnectAPI.getApplication(appId);
        }
      }
    }

    // Default fallback values
    const name = app?.studentName || student?.name || "Jane Doe";
    const email = app?.studentEmail || student?.email || "student@example.com";
    const phone = app?.studentPhone || student?.phone || "+91 98765 43210";
    const city = app?.studentCity || student?.city || "Bangalore, India";
    const title = student?.title || "Software Engineer & Full Stack Developer";
    const bio = student?.bio || "Passionate and dedicated software engineering candidate with strong foundations in object-oriented programming, data structures, modern web interfaces, and agile software development principles.";
    const resumeFileName = app?.resumeName || student?.resume || "Jane_Doe_Resume_MCA.pdf";
    const appliedJobTitle = jobTitle || (app ? (JobConnectAPI.getJob(app.jobId)?.title || "Software Engineering Role") : "Software Engineer");

    // Education
    const edu = app?.education || student?.education || {
      degree: "Master of Computer Applications (MCA)",
      college: "Kristu Jayanti College",
      graduationYear: "2026",
      specialization: "Computer Science & Engineering",
      gpa: "8.9 CGPA",
      highestQualification: "MCA"
    };

    // Skills
    const techSkillsStr = app?.skills?.technical || student?.technicalSkills || "Java, Spring Boot, MySQL, JavaScript, React, HTML5, CSS3, Git, REST APIs";
    const softSkillsStr = app?.skills?.soft || student?.softSkills || "Communication, Agile Collaboration, Problem Solving, Analytical Thinking";
    const techSkillsList = techSkillsStr.split(',').map(s => s.trim()).filter(Boolean);
    const softSkillsList = softSkillsStr.split(',').map(s => s.trim()).filter(Boolean);

    // Experience
    const exp = app?.experience || student?.experience || {
      isFresher: true,
      company: "",
      role: "",
      years: "",
      description: ""
    };
    const isFresher = exp.isFresher !== undefined ? exp.isFresher : (!exp.company);

    const coverLetter = app?.coverLetter || "I am enthusiastic about applying for this role at your company. With strong programming fundamentals and practical project experience in full-stack application development, I am confident in my ability to contribute effectively to your development team.";

    const currUser = JobConnectAPI.getCurrentUser();
    const isHR = currUser?.role === 'hr' || currUser?.role === 'admin';

    const overlay = document.createElement("div");
    overlay.className = "custom-alert-overlay active";
    overlay.style.zIndex = "2000";

    overlay.innerHTML = `
      <div class="custom-alert-card text-start p-0 overflow-hidden" style="max-width: 780px; width: 95%; max-height: 90vh; display: flex; flex-direction: column; background: #fff; border-radius: 12px; box-shadow: 0 15px 35px rgba(0,0,0,0.25);">
        
        <!-- Header Bar -->
        <div class="resume-modal-header d-flex justify-content-between align-items-center p-3 text-white" style="background: linear-gradient(135deg, #1e3a8a 0%, #3b82f6 100%);">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-file-earmark-person-fill fs-4"></i>
            <div>
              <h5 class="fw-bold mb-0">${name}</h5>
              <small class="text-white-50">${appliedJobTitle} &bull; Official Resume Preview</small>
            </div>
          </div>
          <div class="d-flex align-items-center gap-2">
            <button class="btn btn-sm btn-light py-1 px-2" id="btn-print-resume" title="Print Resume">
              <i class="bi bi-printer"></i>
            </button>
            <button class="btn btn-sm btn-outline-light py-1 px-2" id="btn-download-resume" title="Download Document">
              <i class="bi bi-download"></i>
            </button>
            <button class="btn-close btn-close-white ms-2" id="btn-close-resume-modal"></button>
          </div>
        </div>

        <!-- Scrollable Resume Body -->
        <div class="resume-modal-body p-4 overflow-y-auto" style="flex: 1; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          
          <!-- Candidate Header & Contact info -->
          <div class="border-bottom pb-3 mb-4">
            <div class="row align-items-center">
              <div class="col-md-8">
                <h3 class="fw-bold text-dark mb-1">${name}</h3>
                <h6 class="text-primary fw-semibold mb-2">${title}</h6>
                <div class="d-flex flex-wrap gap-3 text-muted small">
                  <span><i class="bi bi-envelope text-primary me-1"></i>${email}</span>
                  <span><i class="bi bi-telephone text-primary me-1"></i>${phone}</span>
                  <span><i class="bi bi-geo-alt text-primary me-1"></i>${city}</span>
                </div>
              </div>
              <div class="col-md-4 text-md-end mt-3 mt-md-0">
                <span class="badge bg-light text-dark border p-2 text-start">
                  <i class="bi bi-file-earmark-pdf text-danger fs-5 me-1 align-middle"></i>
                  <strong class="d-inline-block text-truncate" style="max-width: 140px; vertical-align: middle;">${resumeFileName}</strong>
                </span>
              </div>
            </div>
          </div>

          <!-- Summary / Objective -->
          <div class="resume-section mb-4">
            <h6 class="resume-section-title text-uppercase fw-bold text-dark border-bottom pb-1 mb-2">
              <i class="bi bi-person-lines-fill text-primary me-1"></i> Professional Profile
            </h6>
            <p class="text-secondary small mb-0" style="line-height: 1.6;">${bio}</p>
          </div>

          <!-- Education -->
          <div class="resume-section mb-4">
            <h6 class="resume-section-title text-uppercase fw-bold text-dark border-bottom pb-1 mb-3">
              <i class="bi bi-mortarboard-fill text-primary me-1"></i> Academic Qualifications
            </h6>
            <div class="resume-item">
              <div class="d-flex justify-content-between align-items-baseline flex-wrap">
                <h6 class="fw-bold text-dark mb-0">${edu.degree || 'Master of Computer Applications'} ${edu.specialization ? `(${edu.specialization})` : ''}</h6>
                <span class="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25">${edu.graduationYear || '2026'}</span>
              </div>
              <div class="text-muted small">${edu.college || 'Kristu Jayanti College'}</div>
              <div class="text-secondary small mt-1"><strong>Grade / Score:</strong> ${edu.gpa || '8.8 CGPA'}</div>
            </div>
          </div>

          <!-- Technical & Soft Skills -->
          <div class="resume-section mb-4">
            <h6 class="resume-section-title text-uppercase fw-bold text-dark border-bottom pb-1 mb-2">
              <i class="bi bi-cpu-fill text-primary me-1"></i> Core Competencies & Skills
            </h6>
            <div class="mb-2">
              <strong class="text-dark small d-block mb-1">Technical Skills:</strong>
              <div class="d-flex flex-wrap gap-1">
                ${techSkillsList.map(s => `<span class="badge bg-primary bg-opacity-10 text-primary border border-primary border-opacity-25 px-2 py-1 small">${s}</span>`).join(" ")}
              </div>
            </div>
            <div class="mt-2">
              <strong class="text-dark small d-block mb-1">Interpersonal & Soft Skills:</strong>
              <div class="d-flex flex-wrap gap-1">
                ${softSkillsList.map(s => `<span class="badge bg-success bg-opacity-10 text-success border border-success border-opacity-25 px-2 py-1 small">${s}</span>`).join(" ")}
              </div>
            </div>
          </div>

          <!-- Experience / Internship Projects -->
          <div class="resume-section mb-4">
            <h6 class="resume-section-title text-uppercase fw-bold text-dark border-bottom pb-1 mb-3">
              <i class="bi bi-briefcase-fill text-primary me-1"></i> Experience & Internship Projects
            </h6>
            ${!isFresher && exp.company ? `
              <div class="resume-item mb-3">
                <div class="d-flex justify-content-between align-items-baseline flex-wrap">
                  <h6 class="fw-bold text-dark mb-0">${exp.role || 'Software Intern'} at ${exp.company}</h6>
                  <span class="text-muted small">${exp.years || '1 Year'}</span>
                </div>
                <p class="text-secondary small mt-1 mb-0">${exp.description || 'Assisted development teams with coding responsive features and backend services.'}</p>
              </div>
            ` : `
              <div class="resume-item mb-3">
                <div class="d-flex justify-content-between align-items-baseline flex-wrap">
                  <h6 class="fw-bold text-dark mb-0">Full-Stack Web & Software Engineering Capstone Project</h6>
                  <span class="badge bg-light text-dark border small">Academic Capstone</span>
                </div>
                <p class="text-secondary small mt-1 mb-0">Designed and deployed an interactive recruitment management system supporting multi-role authentication, applicant tracking pipelines, responsive UI styling, and integrated video conferencing.</p>
              </div>
              <div class="resume-item">
                <div class="d-flex justify-content-between align-items-baseline flex-wrap">
                  <h6 class="fw-bold text-dark mb-0">RESTful Services & Cloud Data Management Pipeline</h6>
                  <span class="badge bg-light text-dark border small">Independent Project</span>
                </div>
                <p class="text-secondary small mt-1 mb-0">Built modular API endpoints, structured relational schemas, and integrated unit testing scripts for high reliability and throughput.</p>
              </div>
            `}
          </div>

          <!-- Cover Letter Preview -->
          <div class="resume-section mb-2">
            <h6 class="resume-section-title text-uppercase fw-bold text-dark border-bottom pb-1 mb-2">
              <i class="bi bi-chat-quote-fill text-primary me-1"></i> Statement of Interest & Cover Letter
            </h6>
            <div class="p-3 bg-light rounded-3 text-secondary small border-start border-4 border-primary" style="line-height: 1.65;">
              "${coverLetter}"
            </div>
          </div>

        </div>

        <!-- Bottom Action Bar -->
        <div class="resume-modal-footer d-flex justify-content-between align-items-center p-3 bg-light border-top">
          <div>
            ${app ? `<span class="small text-muted">Application ID: <strong>${app.id}</strong> &bull; Status: <span class="badge bg-primary">${app.status}</span></span>` : ''}
          </div>
          <div class="d-flex gap-2">
            ${isHR && app ? `
              <button class="btn btn-sm btn-success px-3 modal-shortlist-btn" data-app-id="${app.id}">
                <i class="bi bi-patch-check"></i> Shortlist Candidate
              </button>
              <button class="btn btn-sm btn-primary-premium px-3 modal-schedule-btn" data-app-id="${app.id}">
                <i class="bi bi-camera-video"></i> Schedule Video Interview
              </button>
            ` : ''}
            <button class="btn btn-sm btn-secondary px-3" id="btn-footer-close-resume">Close Preview</button>
          </div>
        </div>

      </div>
    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
      overlay.classList.add("active");
    });

    const closeModal = () => {
      overlay.classList.remove("active");
      setTimeout(() => overlay.remove(), 200);
    };

    overlay.querySelector("#btn-close-resume-modal").addEventListener("click", closeModal);
    overlay.querySelector("#btn-footer-close-resume").addEventListener("click", closeModal);

    // Print button handler
    overlay.querySelector("#btn-print-resume").addEventListener("click", () => {
      window.print();
    });

    // Simulated Resume File Download
    overlay.querySelector("#btn-download-resume").addEventListener("click", () => {
      const element = document.createElement('a');
      const resumeContent = 
        `============================================================\n` +
        `                      RESUME CURRICULUM VITAE\n` +
        `============================================================\n\n` +
        `CANDIDATE: ${name}\n` +
        `ROLE: ${title}\n` +
        `EMAIL: ${email} | PHONE: ${phone} | LOCATION: ${city}\n\n` +
        `------------------------------------------------------------\n` +
        `PROFESSIONAL OBJECTIVE\n` +
        `------------------------------------------------------------\n` +
        `${bio}\n\n` +
        `------------------------------------------------------------\n` +
        `EDUCATION\n` +
        `------------------------------------------------------------\n` +
        `Degree: ${edu.degree} (${edu.graduationYear || '2026'})\n` +
        `Institution: ${edu.college || 'Kristu Jayanti College'}\n` +
        `Score: ${edu.gpa || '8.8 CGPA'}\n\n` +
        `------------------------------------------------------------\n` +
        `SKILLS\n` +
        `------------------------------------------------------------\n` +
        `Technical: ${techSkillsStr}\n` +
        `Interpersonal: ${softSkillsStr}\n\n` +
        `------------------------------------------------------------\n` +
        `COVER LETTER STATEMENT\n` +
        `------------------------------------------------------------\n` +
        `${coverLetter}\n\n` +
        `-- Generated via JobConnect Career Portal --\n`;

      const file = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
      element.href = URL.createObjectURL(file);
      element.download = `${name.replace(/\s+/g, '_')}_Resume.txt`;
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
      window.showToast("Resume document downloaded successfully.");
    });

    // HR Actions inside modal
    if (isHR && app) {
      const shortlistBtn = overlay.querySelector(".modal-shortlist-btn");
      if (shortlistBtn) {
        shortlistBtn.addEventListener("click", () => {
          JobConnectAPI.updateApplicationStatus(app.id, "Shortlisted");
          window.showAlert(`Candidate <strong>${name}</strong> has been successfully Shortlisted for <strong>${appliedJobTitle}</strong>!`, "success", () => {
            closeModal();
            window.location.reload();
          });
        });
      }

      const scheduleBtn = overlay.querySelector(".modal-schedule-btn");
      if (scheduleBtn) {
        scheduleBtn.addEventListener("click", () => {
          closeModal();
          setTimeout(() => {
            window.openScheduleInterviewModal(app.id);
          }, 300);
        });
      }
    }
  };

  // ==========================================
  // GLOBAL INTERVIEW SCHEDULING MODAL
  // ==========================================
  window.openScheduleInterviewModal = function(appId, onScheduleSuccess = null) {
    const app = JobConnectAPI.getApplication(appId);
    if (!app) {
      alert("Application profile not found.");
      return;
    }

    const job = JobConnectAPI.getJob(app.jobId) || { title: "Position", companyName: "Company" };
    const currUser = JobConnectAPI.getCurrentUser();
    const company = JobConnectAPI.getCompany(app.companyId) || { name: job.companyName };

    // Check if an interview already exists
    const existingInterview = JobConnectAPI.getInterviewByAppId(appId);

    // Base today date from system (defaults to 2026-10-08 or real current date if ahead)
    const todayStr = JobConnectAPI.getTodayDate ? JobConnectAPI.getTodayDate() : '2026-10-08';
    const defaultDate = JobConnectAPI.getTomorrowDate ? JobConnectAPI.getTomorrowDate() : '2026-10-09';

    // Use existing date only if it is today or in the future
    const initialDate = (existingInterview?.date && existingInterview.date >= todayStr)
      ? existingInterview.date
      : todayStr;

    const overlay = document.createElement("div");
    overlay.className = "custom-alert-overlay active";
    overlay.style.zIndex = "2100";

    overlay.innerHTML = `
      <div class="custom-alert-card text-start p-4" style="max-width: 540px; width: 95%; max-height: 90vh; overflow-y: auto; background: #fff; border-radius: 12px; box-shadow: 0 15px 35px rgba(0,0,0,0.25);">
        <div class="d-flex justify-content-between align-items-center mb-3 border-bottom pb-2">
          <div>
            <h5 class="fw-bold mb-0 text-dark"><i class="bi bi-camera-video-fill text-primary me-2"></i>Schedule Video Interview</h5>
            <small class="text-muted">Plan virtual conference round for candidate evaluation</small>
          </div>
          <button class="btn-close" id="btn-close-sched-modal"></button>
        </div>

        <div class="bg-light p-3 rounded-3 mb-3 border">
          <div class="row g-2 small">
            <div class="col-6"><strong>Candidate:</strong> ${app.studentName}</div>
            <div class="col-6"><strong>Target Role:</strong> ${job.title}</div>
            <div class="col-6"><strong>Company:</strong> ${company.name}</div>
            <div class="col-6"><strong>App ID:</strong> ${app.id}</div>
          </div>
        </div>

        <form id="schedule-interview-form" class="small">
          <div class="mb-3">
            <label class="form-label fw-bold text-dark mb-1">Interview Round Title</label>
            <select id="sched-round-title" class="form-select form-select-sm form-control-premium">
              <option value="Round 1 - Technical & Live Coding Assessment">Round 1 - Technical & Live Coding Assessment</option>
              <option value="Round 2 - Architecture & Problem Solving">Round 2 - Architecture & Problem Solving</option>
              <option value="Round 3 - HR & Culture Fit Discussion">Round 3 - HR & Culture Fit Discussion</option>
              <option value="Final Round - Leadership & Offer Discussion">Final Round - Leadership & Offer Discussion</option>
            </select>
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label fw-bold text-dark mb-1">Interview Date <span class="text-danger">*</span></label>
              <input type="date" id="sched-date" min="${todayStr}" class="form-control form-control-sm form-control-premium" value="${initialDate}" required>
              <div class="form-text text-muted" style="font-size: 0.72rem;"><i class="bi bi-lock-fill text-danger me-1"></i>Previous dates & months are frozen (Min: ${todayStr})</div>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold text-dark mb-1">Meeting Time <span class="text-danger">*</span></label>
              <input type="time" id="sched-time" class="form-control form-control-sm form-control-premium" value="${existingInterview?.time || '10:30'}" required>
              <div class="form-text text-muted" style="font-size: 0.72rem;"><i class="bi bi-clock me-1"></i>Select upcoming time slot</div>
            </div>
          </div>

          <div class="row g-3 mb-3">
            <div class="col-md-6">
              <label class="form-label fw-bold text-dark mb-1">Estimated Duration</label>
              <select id="sched-duration" class="form-select form-select-sm form-control-premium">
                <option value="30 Minutes">30 Minutes</option>
                <option value="45 Minutes" selected>45 Minutes</option>
                <option value="60 Minutes">60 Minutes</option>
                <option value="90 Minutes">90 Minutes</option>
              </select>
            </div>
            <div class="col-md-6">
              <label class="form-label fw-bold text-dark mb-1">Interviewer Name</label>
              <input type="text" id="sched-interviewer" class="form-control form-control-sm form-control-premium" value="${currUser?.name || 'Hiring Manager'}" required>
            </div>
          </div>

          <div class="mb-3">
            <label class="form-label fw-bold text-dark mb-1">Interview Agenda & Candidate Instructions</label>
            <textarea id="sched-notes" class="form-control form-control-sm form-control-premium" rows="3" placeholder="e.g. Please join on a desktop browser with webcam and microphone ready. We will review code structures.">${existingInterview?.notes || 'Please be ready with a camera-enabled device and desktop browser. We will cover project experience and live coding.'}</textarea>
          </div>

          <div class="mb-3 p-2 bg-primary bg-opacity-10 rounded-2 border border-primary border-opacity-25 d-flex align-items-center gap-2">
            <i class="bi bi-shield-lock-fill text-primary fs-5"></i>
            <div style="font-size: 0.75rem;">
              <strong>JobConnect Secure Video Room:</strong> Room link will be generated automatically and shared directly to the student's dashboard.
            </div>
          </div>

          <div class="d-flex justify-content-end gap-2 pt-2 border-top">
            <button type="button" class="btn btn-sm btn-secondary px-3" id="btn-cancel-sched">Cancel</button>
            <button type="submit" class="btn btn-sm btn-primary-premium px-4" id="btn-confirm-sched">
              <i class="bi bi-calendar-check-fill me-1"></i> Confirm & Schedule Interview
            </button>
          </div>
        </form>
      </div>
    `;

    document.body.appendChild(overlay);

    const closeOverlay = () => {
      overlay.classList.remove("active");
      setTimeout(() => overlay.remove(), 200);
    };

    overlay.querySelector("#btn-close-sched-modal").addEventListener("click", closeOverlay);
    overlay.querySelector("#btn-cancel-sched").addEventListener("click", closeOverlay);

    const dateInput = overlay.querySelector("#sched-date");
    const timeInput = overlay.querySelector("#sched-time");

    // Live validation for date selection
    dateInput.addEventListener("input", () => {
      if (dateInput.value && dateInput.value < todayStr) {
        dateInput.classList.add("is-invalid");
      } else {
        dateInput.classList.remove("is-invalid");
      }
    });

    dateInput.addEventListener("change", () => {
      if (dateInput.value && dateInput.value < todayStr) {
        window.showAlert(`Today's date is ${todayStr}. All previous dates and months are frozen. Date has been reset to ${todayStr}.`, "warning");
        dateInput.value = todayStr;
        dateInput.classList.remove("is-invalid");
      }
    });

    // Live validation for time selection if date is today
    timeInput.addEventListener("change", () => {
      const realNow = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const realTodayStr = `${realNow.getFullYear()}-${pad(realNow.getMonth() + 1)}-${pad(realNow.getDate())}`;

      if (dateInput.value === todayStr && realTodayStr === todayStr && timeInput.value) {
        const [hr, min] = timeInput.value.split(':').map(Number);
        if (hr < realNow.getHours() || (hr === realNow.getHours() && min < realNow.getMinutes())) {
          window.showAlert("The selected time has already passed for today. Please pick a future time slot.", "warning");
        }
      }
    });

    const form = overlay.querySelector("#schedule-interview-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const roundTitle = document.getElementById("sched-round-title").value;
      const date = document.getElementById("sched-date").value;
      const time = document.getElementById("sched-time").value;
      const duration = document.getElementById("sched-duration").value;
      const interviewerName = document.getElementById("sched-interviewer").value;
      const notes = document.getElementById("sched-notes").value;

      if (!date || !time) {
        window.showAlert("Please specify both interview date and time.", "warning");
        return;
      }

      // Past date check
      if (date < todayStr) {
        dateInput.classList.add("is-invalid");
        dateInput.focus();
        window.showAlert(`Interview date cannot be before today (${todayStr}). All previous dates and months are frozen. Please select ${todayStr} or a future date.`, "danger");
        return;
      } else {
        dateInput.classList.remove("is-invalid");
      }

      // Past time check if scheduled for real today
      const realNow = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      const realTodayStr = `${realNow.getFullYear()}-${pad(realNow.getMonth() + 1)}-${pad(realNow.getDate())}`;

      if (date === todayStr && realTodayStr === todayStr) {
        const [hr, min] = time.split(':').map(Number);
        if (hr < realNow.getHours() || (hr === realNow.getHours() && min <= realNow.getMinutes())) {
          timeInput.classList.add("is-invalid");
          timeInput.focus();
          window.showAlert("The selected interview time has already passed for today. Please choose a future time slot.", "danger");
          return;
        } else {
          timeInput.classList.remove("is-invalid");
        }
      }

      const interviewData = {
        appId: app.id,
        jobId: app.jobId,
        companyId: app.companyId,
        companyName: company.name,
        jobTitle: job.title,
        studentEmail: app.studentEmail,
        studentName: app.studentName,
        roundTitle,
        date,
        time,
        duration,
        interviewerName,
        interviewerEmail: currUser?.email || "hr@company.com",
        notes
      };

      const scheduled = JobConnectAPI.scheduleInterview(interviewData);

      closeOverlay();

      window.showAlert(
        `Video Interview scheduled successfully for <strong>${app.studentName}</strong> on <strong>${date} at ${time}</strong>!<br><br>` +
        `Candidate status updated to <strong>Shortlisted</strong>.<br>` +
        `Meeting Code: <span class="badge bg-primary">${scheduled.meetingLink}</span>`,
        "success",
        () => {
          if (onScheduleSuccess && typeof onScheduleSuccess === 'function') {
            onScheduleSuccess(scheduled);
          } else {
            window.location.reload();
          }
        }
      );
    });
  };

  // Override native alert to use custom style
  window.alert = function(message) {
    let type = 'success';
    const lowerMsg = String(message).toLowerCase();
    if (lowerMsg.includes("fail") || lowerMsg.includes("denied") || lowerMsg.includes("unauthorized") || lowerMsg.includes("error") || lowerMsg.includes("required") || lowerMsg.includes("incorrect")) {
      type = 'danger';
    } else if (lowerMsg.includes("warn") || lowerMsg.includes("attention")) {
      type = 'warning';
    } else if (lowerMsg.includes("redirect") || lowerMsg.includes("simulation") || lowerMsg.includes("downloading")) {
      type = 'info';
    }
    window.showAlert(message, type);
  };
})();
