// Admin Interface Controller Logic (js/admin.js)

(function() {
  // 1. Guard check: Must be admin role
  const currUser = JobConnectAPI.getCurrentUser();
  if (!currUser || currUser.role !== 'admin') {
    return;
  }

  // 2. Page Router
  document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;

    if (path.includes("admin/dashboard.html")) {
      initAdminDashboard();
    } else if (path.includes("admin/job-seekers.html")) {
      initAdminStudents();
    } else if (path.includes("admin/recruiters.html")) {
      initAdminHR();
    } else if (path.includes("admin/jobs.html")) {
      initAdminJobs();
    } else if (path.includes("admin/applications.html")) {
      initAdminApplications();
    } else if (path.includes("admin/reports.html")) {
      initAdminReports();
    }
  });

  // Simulated global activity logs
  const STATIC_AUDIT_LOGS = [
    { event: "Student Account registration success: Jane Doe (student@example.com)", time: "10 mins ago", icon: "bi-person-plus text-primary" },
    { event: "Vacancy Openings posted: Senior React Engineer (Stripe)", time: "25 mins ago", icon: "bi-briefcase text-success" },
    { event: "Student submitted application: Jane Doe applied for Junior Java Developer", time: "1 hour ago", icon: "bi-send text-info" },
    { event: "HR status update: Jane Doe shortlisted for Junior Java Developer", time: "2 hours ago", icon: "bi-patch-check text-warning" },
    { event: "HR brand registered: Stripe Corporate (stripe)", time: "1 day ago", icon: "bi-building text-secondary" }
  ];

  // ==========================================
  // ADMIN DASHBOARD CONTROLLER
  // ==========================================
  function initAdminDashboard() {
    const seekers = JobConnectAPI.getUsersByRole('student');
    const recruiters = JobConnectAPI.getUsersByRole('hr');
    const jobs = JobConnectAPI.getJobs();
    const apps = JobConnectAPI.getApplications();

    // Set stats
    document.getElementById("stat-seekers").innerText = seekers.length;
    document.getElementById("stat-recruiters").innerText = recruiters.length;
    document.getElementById("stat-jobs").innerText = jobs.length;
    document.getElementById("stat-apps").innerText = apps.length;

    // Render activity logs
    const logContainer = document.getElementById("admin-audit-trail");
    logContainer.innerHTML = STATIC_AUDIT_LOGS.map(log => `
      <li class="list-group-item d-flex justify-content-between align-items-start px-0 py-2 border-bottom">
        <div class="d-flex gap-2">
          <span class="fs-5"><i class="bi ${log.icon}"></i></span>
          <div>
            <span class="small d-block text-dark fw-medium">${log.event}</span>
            <small class="text-muted" style="font-size:0.7rem;">${log.time}</small>
          </div>
        </div>
      </li>
    `).join("");

    // Draw Chart
    const ctx = document.getElementById("adminRegistrationChart");
    if (ctx) {
      new Chart(ctx, {
        type: 'bar',
        data: {
          labels: ['Students', 'Company HR', 'Administrators'],
          datasets: [{
            label: 'Registered Accounts',
            data: [seekers.length, recruiters.length, 1],
            backgroundColor: ['#2563eb', '#16a34a', '#ca8a04'],
            borderRadius: 6
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, grid: { color: '#f3f4f6' }, ticks: { stepSize: 1 } }
          }
        }
      });
    }
  }

  // Helper to render user avatar or default icon if no photo has been provided
  function renderUserAvatar(user) {
    if (user && user.avatar && user.avatar.trim()) {
      return `<img src="${user.avatar}" class="rounded-circle" style="width:32px; height:32px; object-fit:cover;">`;
    }
    return `<div class="d-inline-flex align-items-center justify-content-center bg-light text-secondary rounded-circle border" style="width:32px; height:32px; font-size:0.85rem;"><i class="bi bi-person-fill"></i></div>`;
  }

  // ==========================================
  // MANAGE SEEKERS CONTROLLER
  // ==========================================
  function initAdminStudents() {
    const tbody = document.getElementById("admin-seekers-tbody");
    const seekers = JobConnectAPI.getUsersByRole('student');

    if (seekers.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No students registered.</td></tr>';
      return;
    }

    tbody.innerHTML = seekers.map(user => {
      const activeText = user.blocked ? 'Suspended' : 'Active';
      const badgeClass = user.blocked ? 'bg-danger' : 'bg-success';
      const actionText = user.blocked ? 'Unblock' : 'Suspend';
      const btnClass = user.blocked ? 'btn-outline-success' : 'btn-outline-danger';

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              ${renderUserAvatar(user)}
              <div>
                <strong class="text-dark d-block">${user.name}</strong>
                <small class="text-muted">${user.email}</small>
              </div>
            </div>
          </td>
          <td>${user.title || 'Student'}</td>
          <td><span class="text-muted" style="font-size:0.75rem;">${user.technicalSkills || 'N/A'}</span></td>
          <td><span class="badge ${badgeClass} text-white">${activeText}</span></td>
          <td>
            <button class="btn btn-sm ${btnClass} toggle-block-btn" data-email="${user.email}">${actionText}</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".toggle-block-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const email = btn.getAttribute("data-email");
        JobConnectAPI.toggleUserBlock(email);
        showToast("Account settings toggled.");
        initAdminStudents();
      });
    });
  }

  // ==========================================
  // MANAGE RECRUITERS CONTROLLER
  // ==========================================
  function initAdminHR() {
    const tbody = document.getElementById("admin-recruiters-tbody");
    const recruiters = JobConnectAPI.getUsersByRole('hr');

    if (recruiters.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No HR accounts registered.</td></tr>';
      return;
    }

    tbody.innerHTML = recruiters.map(user => {
      const activeText = user.blocked ? 'Suspended' : 'Active';
      const badgeClass = user.blocked ? 'bg-danger' : 'bg-success';
      const actionText = user.blocked ? 'Unblock' : 'Suspend';
      const btnClass = user.blocked ? 'btn-outline-success' : 'btn-outline-danger';
      const company = JobConnectAPI.getCompany(user.companyId) || { name: "Stripe" };

      return `
        <tr>
          <td>
            <div class="d-flex align-items-center gap-2">
              ${renderUserAvatar(user)}
              <div>
                <strong class="text-dark d-block">${user.name}</strong>
                <small class="text-muted">${user.email}</small>
              </div>
            </div>
          </td>
          <td><strong class="text-dark">${company.name}</strong></td>
          <td>${user.phone || 'N/A'}</td>
          <td><span class="badge ${badgeClass} text-white">${activeText}</span></td>
          <td>
            <button class="btn btn-sm ${btnClass} toggle-block-btn" data-email="${user.email}">${actionText}</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".toggle-block-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const email = btn.getAttribute("data-email");
        JobConnectAPI.toggleUserBlock(email);
        showToast("Account settings toggled.");
        initAdminHR();
      });
    });
  }

  // ==========================================
  // MANAGE VACANCIES MODERATION
  // ==========================================
  function initAdminJobs() {
    const tbody = document.getElementById("admin-jobs-tbody");
    const jobs = JobConnectAPI.getJobs();
    const apps = JobConnectAPI.getApplications();

    if (jobs.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No job listings found in database.</td></tr>';
      return;
    }

    tbody.innerHTML = jobs.map(job => {
      const candidates = apps.filter(a => a.jobId === job.id).length;
      return `
        <tr>
          <td>
            <strong class="text-dark d-block">${job.title}</strong>
            <small class="text-muted">${job.companyName}</small>
          </td>
          <td>
            <span class="small d-block text-dark">${job.location}</span>
            <small class="text-muted">${job.type}</small>
          </td>
          <td>
            <div class="form-check form-switch">
              <input class="form-check-input toggle-job-status" type="checkbox" role="switch" data-job-id="${job.id}" ${job.active ? 'checked' : ''}>
              <label class="form-check-label text-muted small">${job.active ? 'Active' : 'Closed'}</label>
            </div>
          </td>
          <td><strong>${candidates} Candidates</strong></td>
          <td>
            <button class="btn btn-sm btn-outline-danger delete-job-btn" data-job-id="${job.id}"><i class="bi bi-trash"></i> Delete</button>
          </td>
        </tr>
      `;
    }).join("");

    tbody.querySelectorAll(".toggle-job-status").forEach(el => {
      el.addEventListener("change", (e) => {
        const id = e.target.getAttribute("data-job-id");
        JobConnectAPI.toggleJobStatus(id);
        showToast("Job active status toggled.");
        initAdminJobs();
      });
    });

    tbody.querySelectorAll(".delete-job-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-job-id");
        if (confirm("Are you sure you want to permanently delete this listing?")) {
          JobConnectAPI.deleteJob(id);
          showToast("Listing deleted successfully.");
          initAdminJobs();
        }
      });
    });
  }

  // ==========================================
  // MANAGE APPLICATIONS SUBMISSIONS
  // ==========================================
  // ==========================================
  // MANAGE APPLICATIONS SUBMISSIONS
  // ==========================================
  function initAdminApplications() {
    const tbody = document.getElementById("admin-apps-tbody");
    const searchInput = document.getElementById("app-search-input");
    const statusFilter = document.getElementById("app-status-filter");
    const emptyState = document.getElementById("apps-empty-state");
    const clearSearchBtn = document.getElementById("clear-search-btn");
    const resetDbBtn = document.getElementById("reset-db-btn");
    
    // Bind global DB reset button once
    if (resetDbBtn && !resetDbBtn.dataset.bound) {
      resetDbBtn.dataset.bound = "true";
      resetDbBtn.addEventListener("click", () => {
        if (confirm("Are you sure you want to reset the database? This will seed all default applications, jobs, and user accounts.")) {
          JobConnectAPI.resetDatabase();
          showToast("Database reset to defaults.");
          initAdminApplications();
        }
      });
    }

    function render() {
      const allApps = JobConnectAPI.getApplications();
      
      // Calculate dynamic metrics
      const totalCount = allApps.length;
      const reviewCount = allApps.filter(a => a.status === 'Under Review').length;
      const shortlistedCount = allApps.filter(a => a.status === 'Shortlisted').length;
      const selectedCount = allApps.filter(a => a.status === 'Selected').length;

      document.getElementById("metric-total-apps").innerText = totalCount;
      document.getElementById("metric-review-apps").innerText = reviewCount;
      document.getElementById("metric-shortlist-apps").innerText = shortlistedCount;
      document.getElementById("metric-selected-apps").innerText = selectedCount;

      // Filter logic
      const query = (searchInput ? searchInput.value : "").toLowerCase().trim();
      const statusVal = statusFilter ? statusFilter.value : "All";

      let filteredApps = allApps.filter(app => {
        const matchesStatus = (statusVal === 'All' || app.status === statusVal);
        
        const job = JobConnectAPI.getJob(app.jobId) || { title: "" };
        const matchesQuery = !query || 
          app.studentName.toLowerCase().includes(query) ||
          app.studentEmail.toLowerCase().includes(query) ||
          job.title.toLowerCase().includes(query);

        return matchesStatus && matchesQuery;
      });

      if (filteredApps.length === 0) {
        tbody.innerHTML = "";
        emptyState.classList.remove("d-none");
        tbody.closest("table").classList.add("d-none");
      } else {
        emptyState.classList.add("d-none");
        tbody.closest("table").classList.remove("d-none");

        tbody.innerHTML = filteredApps.map(app => {
          const job = JobConnectAPI.getJob(app.jobId) || { title: "Deleted vacancy role", companyName: "Unknown" };
          let badge = 'status-applied';
          if (app.status === 'Under Review') badge = 'status-under-review';
          if (app.status === 'Shortlisted') badge = 'status-shortlisted';
          if (app.status === 'Rejected') badge = 'status-rejected';
          if (app.status === 'Selected') badge = 'status-selected';

          // Candidate avatar placeholder or photo if provided by user
          const studentUser = JobConnectAPI.getUser(app.studentEmail);
          const hasAvatar = studentUser && studentUser.avatar && studentUser.avatar.trim();
          const nameInitial = app.studentName ? app.studentName.charAt(0).toUpperCase() : '?';
          const avatarHtml = hasAvatar
            ? `<img src="${studentUser.avatar}" class="rounded-circle" style="width: 38px; height: 38px; object-fit: cover;">`
            : `<div class="d-inline-flex align-items-center justify-content-center bg-primary text-white rounded-circle fw-semibold shadow-sm" style="width: 38px; height: 38px; font-size: 0.95rem; background: linear-gradient(135deg, var(--primary-color), #818cf8);">${nameInitial}</div>`;

          return `
            <tr>
              <td>
                <div class="d-flex align-items-center gap-3">
                  ${avatarHtml}
                  <div>
                    <strong class="text-dark d-block">${app.studentName}</strong>
                    <small class="text-muted d-block" style="font-size: 0.78rem;">${app.studentEmail}</small>
                  </div>
                </div>
              </td>
              <td>
                <span class="fw-semibold text-dark d-block">${job.title}</span>
                <span class="badge bg-light text-muted border small" style="font-size: 0.7rem; font-weight: 500;">${job.companyName}</span>
              </td>
              <td>
                <div class="text-muted" style="font-size: 0.82rem;">
                  <i class="bi bi-calendar3 me-1"></i> ${app.appliedDate}
                </div>
              </td>
              <td><span class="badge-status ${badge}">${app.status}</span></td>
              <td class="text-end">
                <div class="d-inline-flex gap-2">
                  <button class="btn btn-sm btn-outline-premium px-3 py-1.5 inspect-app-btn" data-app-id="${app.id}">
                    <i class="bi bi-eye"></i> Inspect
                  </button>
                  <button class="btn btn-sm btn-outline-danger px-3 py-1.5 delete-app-btn" data-app-id="${app.id}">
                    <i class="bi bi-trash"></i> Delete
                  </button>
                </div>
              </td>
            </tr>
          `;
        }).join("");

        // Bind delete action
        tbody.querySelectorAll(".delete-app-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-app-id");
            if (confirm("Are you sure you want to permanently delete this application record?")) {
              JobConnectAPI.deleteApplication(id);
              showToast("Application deleted successfully.");
              render();
            }
          });
        });

        // Bind inspect modal details injection
        tbody.querySelectorAll(".inspect-app-btn").forEach(btn => {
          btn.addEventListener("click", () => {
            const id = btn.getAttribute("data-app-id");
            openAppDetailsModal(id);
          });
        });
      }
    }

    // Modal populate and reveal helper
    function openAppDetailsModal(appId) {
      const app = JobConnectAPI.getApplication(appId);
      if (!app) return;

      const job = JobConnectAPI.getJob(app.jobId) || { title: "Deleted vacancy role" };

      // Set candidate visual card (photo if provided, otherwise initials)
      const studentUser = JobConnectAPI.getUser(app.studentEmail);
      const hasAvatar = studentUser && studentUser.avatar && studentUser.avatar.trim();
      const nameInitial = app.studentName ? app.studentName.charAt(0).toUpperCase() : '?';
      const avatarHtml = hasAvatar
        ? `<img src="${studentUser.avatar}" class="rounded-circle shadow-sm" style="width: 56px; height: 56px; object-fit: cover;">`
        : `<div class="d-inline-flex align-items-center justify-content-center text-white rounded-circle fw-bold fs-4" style="width: 56px; height: 56px; background: linear-gradient(135deg, var(--primary-color), #818cf8); shadow: 0 4px 8px rgba(79, 70, 229, 0.15);">${nameInitial}</div>`;
      document.getElementById("modal-avatar-container").innerHTML = avatarHtml;
      document.getElementById("modal-candidate-name").innerText = app.studentName;
      document.getElementById("modal-candidate-email").innerText = app.studentEmail;

      // Info panel details
      document.getElementById("modal-job-title").innerText = job.title;
      document.getElementById("modal-applied-date").innerText = app.appliedDate;

      // Set Status badge
      let badgeClass = 'status-applied';
      if (app.status === 'Under Review') badgeClass = 'status-under-review';
      if (app.status === 'Shortlisted') badgeClass = 'status-shortlisted';
      if (app.status === 'Rejected') badgeClass = 'status-rejected';
      if (app.status === 'Selected') badgeClass = 'status-selected';
      document.getElementById("modal-status-badge-wrapper").innerHTML = `<span class="badge-status ${badgeClass}">${app.status}</span>`;

      // Resume link details
      document.getElementById("modal-resume-name").innerText = app.resumeName || "Resume.pdf";
      
      // Cover letter details
      const coverLetter = app.coverLetter ? app.coverLetter.trim() : "";
      document.getElementById("modal-cover-letter").innerText = coverLetter || "No cover letter notes were submitted with this application.";

      // Skills badges
      const skillsContainer = document.getElementById("modal-tech-skills");
      skillsContainer.innerHTML = "";
      if (app.technicalSkills) {
        const skillsList = app.technicalSkills.split(",").map(s => s.trim()).filter(Boolean);
        skillsContainer.innerHTML = skillsList.map(skill => `<span class="skill-badge">${skill}</span>`).join("");
      } else {
        skillsContainer.innerHTML = `<span class="text-muted small">None listed</span>`;
      }

      // Academic details
      const edu = app.education || {};
      document.getElementById("modal-education-degree").innerText = edu.degree || "Bachelor / General degree";
      document.getElementById("modal-education-college").innerText = edu.college || "N/A";
      document.getElementById("modal-education-year").innerText = edu.graduationYear || "N/A";
      document.getElementById("modal-education-gpa").innerText = edu.gpa || "N/A";

      // Setup status updater within the dropdown options inside the modal
      const modalEl = document.getElementById("appDetailsModal");
      
      // Remove old status update listeners to avoid memory leaks
      const options = modalEl.querySelectorAll(".change-status-option");
      options.forEach(opt => {
        // Clone opt to strip previous event listeners
        const newOpt = opt.cloneNode(true);
        opt.parentNode.replaceChild(newOpt, opt);
        
        newOpt.addEventListener("click", () => {
          const newStatus = newOpt.getAttribute("data-status");
          const updateSuccess = JobConnectAPI.updateApplicationStatus(appId, newStatus);
          if (updateSuccess) {
            showToast(`Status updated to "${newStatus}"`);
            
            // Close current modal via Bootstrap
            const modalInstance = bootstrap.Modal.getInstance(modalEl);
            if (modalInstance) {
              modalInstance.hide();
            }
            
            // Re-render dashboard table rows
            render();
          } else {
            showToast("Failed to update status.", "danger");
          }
        });
      });

      // Show Bootstrap Modal
      const modalInstance = new bootstrap.Modal(modalEl);
      modalInstance.show();
    }

    // Input search listeners
    if (searchInput) {
      searchInput.addEventListener("input", render);
    }
    if (statusFilter) {
      statusFilter.addEventListener("change", render);
    }

    // Clear filters action
    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        if (statusFilter) statusFilter.value = "All";
        render();
      });
    }

    // Execute first render
    render();
  }

  // ==========================================
  // ADMIN SYSTEM REPORTS CONTROLLER
  // ==========================================
  function initAdminReports() {
    const seekers = JobConnectAPI.getUsersByRole('student');
    const recruiters = JobConnectAPI.getUsersByRole('hr');
    const jobs = JobConnectAPI.getJobs();
    const apps = JobConnectAPI.getApplications();

    document.getElementById("report-total-users").innerText = seekers.length + recruiters.length + 1;
    document.getElementById("report-total-jobs").innerText = jobs.length;
    document.getElementById("report-active-jobs").innerText = jobs.filter(j => j.active).length;
    document.getElementById("report-applications").innerText = apps.length;

    // JSON Job Openings Exporter
    document.getElementById("btn-download-jobs").addEventListener("click", () => {
      const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(jobs, null, 2));
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", dataStr);
      downloadAnchor.setAttribute("download", "JobConnect_Vacancies_List.json");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast("Download started.");
    });

    // CSV Seekers Exporter
    document.getElementById("btn-download-seekers").addEventListener("click", () => {
      let csvContent = "data:text/csv;charset=utf-8,Name,Email,Title,Skills,Education,Status\n";
      seekers.forEach(user => {
        const statusStr = user.blocked ? "Suspended" : "Active";
        const eduStr = user.education?.degree || "";
        csvContent += `"${user.name}","${user.email}","${user.title}","${user.technicalSkills || ''}","${eduStr}","${statusStr}"\n`;
      });
      
      const encodedUri = encodeURI(csvContent);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", encodedUri);
      downloadAnchor.setAttribute("download", "JobConnect_Students_Roster.csv");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast("Download started.");
    });

    // CSV Recruiters Exporter
    document.getElementById("btn-download-recruiters").addEventListener("click", () => {
      let csvContent = "data:text/csv;charset=utf-8,Name,Email,CompanyId,Phone,Status\n";
      recruiters.forEach(user => {
        const statusStr = user.blocked ? "Suspended" : "Active";
        csvContent += `"${user.name}","${user.email}","${user.companyId}","${user.phone || ''}","${statusStr}"\n`;
      });

      const encodedUri = encodeURI(csvContent);
      const downloadAnchor = document.createElement('a');
      downloadAnchor.setAttribute("href", encodedUri);
      downloadAnchor.setAttribute("download", "JobConnect_HR_Roster.csv");
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      downloadAnchor.remove();
      showToast("Download started.");
    });
  }

})();
