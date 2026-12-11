// Company HR Interface Controller Logic (js/hr.js)

(function() {
  // 1. Guard check: Must be company HR role
  const currUser = JobConnectAPI.getCurrentUser();
  if (!currUser || currUser.role !== 'hr') {
    return;
  }

  // 2. Page Router
  document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;

    if (path.includes("hr/dashboard.html")) {
      initHRDashboard();
    } else if (path.includes("hr/company-profile.html")) {
      initHRCompanyProfile();
    } else if (path.includes("hr/post-job.html")) {
      initHRPostForm();
    } else if (path.includes("hr/manage-jobs.html")) {
      initHRManageJobs();
    } else if (path.includes("hr/applicants.html")) {
      initHRApplicantsList();
    } else if (path.includes("hr/applicant-details.html")) {
      initHRApplicantDetails();
    }
  });

  // Helper: Get company for current HR user
  function getHRCompany() {
    return JobConnectAPI.getCompany(currUser.companyId) || { id: currUser.companyId, name: "Stripe", logo: "💳" };
  }

  // ==========================================
  // HR DASHBOARD CONTROLLER
  // ==========================================
  function initHRDashboard() {
    const company = getHRCompany();
    const welcomeEl = document.getElementById("rec-welcome-name");
    if (welcomeEl) {
      welcomeEl.innerText = currUser.name || currUser.username || "HR Manager";
    }
    const compEl = document.getElementById("rec-company-name");
    if (compEl) {
      compEl.innerText = company.name;
    }

    const allJobs = JobConnectAPI.getJobs();
    const compJobs = allJobs.filter(j => j.companyId === company.id);
    const activeJobs = compJobs.filter(j => j.active);

    const compApps = JobConnectAPI.getApplications(); // Already filtered by companyId in data.js!
    const interviews = JobConnectAPI.getInterviews(); // Filtered by companyId

    // Set stats
    document.getElementById("stat-active-jobs").innerText = activeJobs.length;
    document.getElementById("stat-total-applicants").innerText = compApps.length;
    document.getElementById("stat-shortlisted-applicants").innerText = compApps.filter(a => a.status === 'Shortlisted').length;

    // Load active list summary
    const listNode = document.getElementById("rec-active-listings");
    if (listNode) {
      if (activeJobs.length === 0) {
        listNode.innerHTML = '<li class="list-group-item text-center text-muted small py-3">No active vacancies published.</li>';
      } else {
        listNode.innerHTML = activeJobs.slice(0, 4).map(job => {
          const appCount = compApps.filter(a => a.jobId === job.id).length;
          return `
            <li class="list-group-item d-flex justify-content-between align-items-center px-0 py-2 border-bottom">
              <div>
                <strong class="text-dark small d-block">${job.title}</strong>
                <span class="text-muted" style="font-size:0.75rem;"><i class="bi bi-geo-alt"></i> ${job.location} &bull; ${job.salary}</span>
              </div>
              <span class="badge bg-primary rounded-pill small">${appCount} Applications</span>
            </li>
          `;
        }).join("");
      }
    }

    // Load upcoming interviews
    const interviewsContainer = document.getElementById("hr-upcoming-interviews");
    if (interviewsContainer) {
      if (interviews.length === 0) {
        interviewsContainer.innerHTML = `
          <div class="col-12 text-center text-muted py-3 small">
            <i class="bi bi-calendar-x display-6 d-block mb-2 text-muted"></i>
            No upcoming video interviews scheduled. Shortlist candidate submissions to plan a video conference.
          </div>
        `;
      } else {
        interviewsContainer.innerHTML = interviews.slice(0, 3).map(i => {
          return `
            <div class="col-md-6 col-lg-4">
              <div class="p-3 rounded-3 border bg-light h-100 d-flex flex-column justify-content-between small">
                <div>
                  <div class="d-flex justify-content-between align-items-center mb-1">
                    <span class="badge bg-primary text-white"><i class="bi bi-broadcast"></i> ${i.status}</span>
                    <span class="text-muted" style="font-size:0.75rem;">${i.duration}</span>
                  </div>
                  <strong class="text-dark d-block mb-1">${i.roundTitle}</strong>
                  <div class="text-muted mb-2" style="font-size:0.78rem;">
                    <div><i class="bi bi-person text-primary"></i> <strong>Candidate:</strong> ${i.studentName}</div>
                    <div><i class="bi bi-calendar-event text-success"></i> <strong>Date:</strong> ${i.date} at ${i.time}</div>
                    <div><i class="bi bi-key text-warning"></i> <strong>Code:</strong> <code>${i.meetingLink}</code></div>
                  </div>
                </div>
                <div class="mt-2 pt-2 border-top d-flex gap-2">
                  <a href="../video-call.html?room=${i.meetingLink}&appId=${i.appId}" class="btn btn-sm btn-primary-premium flex-grow-1 py-1 text-white">
                    <i class="bi bi-camera-video-fill me-1"></i> Start Call
                  </a>
                  <a href="./applicant-details.html?id=${i.appId}" class="btn btn-sm btn-outline-secondary py-1 px-2" title="View Application">
                    <i class="bi bi-person-bounding-box"></i>
                  </a>
                </div>
              </div>
            </div>
          `;
        }).join("");
      }
    }

    // Chart.js render status stats
    const ctx = document.getElementById("recruiterStatusChart");
    if (ctx) {
      const counts = { Applied: 0, "Under Review": 0, Shortlisted: 0, Selected: 0, Rejected: 0 };
      compApps.forEach(a => {
        if (counts[a.status] !== undefined) counts[a.status]++;
      });

      new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: ['Applied', 'Under Review', 'Shortlisted', 'Selected', 'Rejected'],
          datasets: [{
            data: [counts.Applied, counts["Under Review"], counts.Shortlisted, counts.Selected, counts.Rejected],
            backgroundColor: ['#3b82f6', '#f59e0b', '#10b981', '#6366f1', '#ef4444'],
            borderWidth: 2,
            borderColor: '#ffffff'
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: {
              position: 'bottom',
              labels: { boxWidth: 12, font: { size: 11 } }
            }
          }
        }
      });
    }
  }

  // ==========================================
  // COMPANY PROFILE CONTROLLER
  // ==========================================
  function initHRCompanyProfile() {
    const company = getHRCompany();

    document.getElementById("input-co-name").value = company.name;
    document.getElementById("input-co-logo").value = company.logo;
    document.getElementById("input-co-industry").value = company.industry || "";
    document.getElementById("input-co-size").value = company.size || "10 - 50";
    document.getElementById("input-co-location").value = company.location || "";
    document.getElementById("input-co-website").value = company.website || "";
    document.getElementById("input-co-desc").value = company.description || "";

    const form = document.getElementById("recruiter-company-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let valid = true;
      const name = document.getElementById("input-co-name");
      const logo = document.getElementById("input-co-logo");
      const ind = document.getElementById("input-co-industry");
      const loc = document.getElementById("input-co-location");
      const web = document.getElementById("input-co-website");
      const desc = document.getElementById("input-co-desc");

      if (!name.value.trim()) { name.classList.add("is-invalid"); valid = false; } else name.classList.remove("is-invalid");
      if (!logo.value.trim()) { logo.classList.add("is-invalid"); valid = false; } else logo.classList.remove("is-invalid");
      if (!ind.value.trim()) { ind.classList.add("is-invalid"); valid = false; } else ind.classList.remove("is-invalid");
      if (!loc.value.trim()) { loc.classList.add("is-invalid"); valid = false; } else loc.classList.remove("is-invalid");
      if (!web.value.trim() || !web.value.startsWith("http")) { web.classList.add("is-invalid"); valid = false; } else web.classList.remove("is-invalid");
      if (desc.value.trim().length < 30) { desc.classList.add("is-invalid"); valid = false; } else desc.classList.remove("is-invalid");

      if (!valid) return;

      const profile = {
        id: company.id,
        name: name.value.trim(),
        logo: logo.value.trim(),
        industry: ind.value.trim(),
        size: document.getElementById("input-co-size").value,
        location: loc.value.trim(),
        website: web.value.trim(),
        description: desc.value.trim()
      };

      JobConnectAPI.saveCompany(profile);
      alert("Company brand details updated successfully.");
      window.location.reload();
    });
  }

  // ==========================================
  // POST & EDIT JOB FORM VIEW CONTROLLER
  // ==========================================
  function initHRPostForm() {
    const params = new URLSearchParams(window.location.search);
    const editId = parseInt(params.get("id"));
    const titleHeader = document.getElementById("recruiter-post-title");
    const submitBtn = document.getElementById("recruiter-post-submit-btn");

    const idInput = document.getElementById("input-post-id");
    const titleInput = document.getElementById("input-post-title-field");
    const locInput = document.getElementById("input-post-location");
    const typeSelect = document.getElementById("input-post-type");
    const expSelect = document.getElementById("input-post-exp");
    const salInput = document.getElementById("input-post-salary");
    const reqsInput = document.getElementById("input-post-reqs");
    
    // Additional fields
    const respsInput = document.getElementById("input-post-responsibilities");
    const qualInput = document.getElementById("input-post-qualifications");
    const prefSkillsInput = document.getElementById("input-post-prefskills");
    const descText = document.getElementById("input-post-desc");
    const deadlineInput = document.getElementById("input-post-deadline");

    // Restrict deadline calendar to today or future dates (2026-10-08+)
    const todayStr = JobConnectAPI.getTodayDate ? JobConnectAPI.getTodayDate() : '2026-10-08';

    if (deadlineInput) {
      deadlineInput.min = todayStr;
      deadlineInput.addEventListener("change", () => {
        if (deadlineInput.value && deadlineInput.value < todayStr) {
          window.showAlert("Application deadline cannot be in the past. Date adjusted to today.", "warning");
          deadlineInput.value = todayStr;
        }
      });
    }

    if (!isNaN(editId)) {
      titleHeader.innerText = "Edit Vacancy Posting";
      submitBtn.innerHTML = 'Update Vacancy <i class="bi bi-check-lg"></i>';
      
      const job = JobConnectAPI.getJob(editId);
      if (job) {
        // Guard check: HR cannot edit other company's jobs
        if (job.companyId !== currUser.companyId) {
          window.showAlert("Unauthorized access.", "danger", () => {
            window.location.href = "./manage-jobs.html";
          });
          return;
        }
        idInput.value = job.id;
        titleInput.value = job.title;
        locInput.value = job.location;
        typeSelect.value = job.type;
        expSelect.value = job.experience;
        salInput.value = job.salary;
        reqsInput.value = job.requirements;
        respsInput.value = job.responsibilities || "";
        qualInput.value = job.preferredQualifications || "";
        prefSkillsInput.value = job.preferredSkills || "";
        descText.value = job.description;
        deadlineInput.value = job.deadline || "";
      }
    }

    const form = document.getElementById("recruiter-post-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let valid = true;
      if (!titleInput.value.trim()) { titleInput.classList.add("is-invalid"); valid = false; } else titleInput.classList.remove("is-invalid");
      if (!locInput.value.trim()) { locInput.classList.add("is-invalid"); valid = false; } else locInput.classList.remove("is-invalid");
      if (!salInput.value.trim()) { salInput.classList.add("is-invalid"); valid = false; } else salInput.classList.remove("is-invalid");
      if (!reqsInput.value.trim()) { reqsInput.classList.add("is-invalid"); valid = false; } else reqsInput.classList.remove("is-invalid");
      if (descText.value.trim().length < 50) { descText.classList.add("is-invalid"); valid = false; } else descText.classList.remove("is-invalid");
      if (deadlineInput && deadlineInput.value && deadlineInput.value < todayStr) {
        deadlineInput.classList.add("is-invalid");
        window.showAlert("Application deadline cannot be in the past. Please select today or a future date.", "danger");
        valid = false;
      } else if (deadlineInput) {
        deadlineInput.classList.remove("is-invalid");
      }

      if (!valid) return;

      const jobData = {
        title: titleInput.value.trim(),
        companyId: currUser.companyId,
        companyName: getHRCompany().name,
        location: locInput.value.trim(),
        type: typeSelect.value,
        experience: expSelect.value,
        salary: salInput.value.trim(),
        requirements: reqsInput.value.trim(),
        responsibilities: respsInput.value ? respsInput.value.trim() : "",
        preferredQualifications: qualInput ? qualInput.value.trim() : "",
        preferredSkills: prefSkillsInput ? prefSkillsInput.value.trim() : "",
        description: descText.value.trim(),
        deadline: deadlineInput ? deadlineInput.value : ""
      };

      if (idInput.value) {
        jobData.id = parseInt(idInput.value);
        JobConnectAPI.saveJob(jobData);
        window.showAlert("Vacancy posting updated successfully.", "success", () => {
          window.location.href = "./manage-jobs.html";
        });
      } else {
        JobConnectAPI.saveJob(jobData);
        window.showAlert("Vacancy posting published successfully.", "success", () => {
          window.location.href = "./manage-jobs.html";
        });
      }
    });
  }

  // ==========================================
  // MANAGE JOBS CONTROLLER
  // ==========================================
  function initHRManageJobs() {
    const tbody = document.getElementById("recruiter-jobs-table-body");
    const company = getHRCompany();

    const compJobs = JobConnectAPI.getJobs().filter(j => j.companyId === company.id);
    const apps = JobConnectAPI.getApplications();

    if (compJobs.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" class="text-center text-muted py-4">No vacancies published yet. <a href="./post-job.html">Post a job</a></td></tr>';
      return;
    }

    tbody.innerHTML = compJobs.map(job => {
      const appCount = apps.filter(a => a.jobId === job.id).length;
      return `
        <tr>
          <td>
            <div class="fw-semibold text-dark">${job.title}</div>
            <small class="text-muted"><i class="bi bi-geo-alt"></i> ${job.location}</small>
          </td>
          <td>${job.postedDate}</td>
          <td>
            <div class="d-flex flex-wrap gap-1">
              <span class="badge bg-light text-dark border small">${job.type}</span>
              <span class="badge bg-light text-dark border small">${job.salary}</span>
            </div>
          </td>
          <td>
            <div class="form-check form-switch">
              <input class="form-check-input toggle-status-btn" type="checkbox" role="switch" data-job-id="${job.id}" ${job.active ? 'checked' : ''}>
              <label class="form-check-label text-muted" style="font-size:0.75rem;">${job.active ? 'Active' : 'Closed'}</label>
            </div>
          </td>
          <td><strong class="text-primary">${appCount} Applications</strong></td>
          <td>
            <div class="d-flex gap-2">
              <a href="./post-job.html?id=${job.id}" class="btn btn-sm btn-outline-premium py-1"><i class="bi bi-pencil"></i> Edit</a>
              <button class="btn btn-sm btn-outline-danger py-1 delete-job-btn" data-job-id="${job.id}"><i class="bi bi-trash"></i> Delete</button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Toggle active status
    tbody.querySelectorAll(".toggle-status-btn").forEach(el => {
      el.addEventListener("change", (e) => {
        const jobId = e.target.getAttribute("data-job-id");
        const status = JobConnectAPI.toggleJobStatus(jobId);
        showToast(status ? "Vacancy is now open for students." : "Vacancy has been closed.");
        initHRManageJobs();
      });
    });

    // Delete vacancy
    tbody.querySelectorAll(".delete-job-btn").forEach(el => {
      el.addEventListener("click", (e) => {
        const jobId = e.target.closest(".delete-job-btn").getAttribute("data-job-id");
        if (confirm("Are you sure you want to permanently delete this job listing?")) {
          JobConnectAPI.deleteJob(jobId);
          showToast("Listing deleted successfully.");
          initHRManageJobs();
        }
      });
    });
  }

  // ==========================================
  // APPLICANTS LIST CONTROLLER (RECRUITER ACCESS CONTROLLED)
  // ==========================================
  function initHRApplicantsList() {
    const selectFilter = document.getElementById("select-job-filter");
    const statusFilter = document.getElementById("select-status-filter");
    const tbody = document.getElementById("recruiter-applicants-table-body");
    const company = getHRCompany();

    const compJobs = JobConnectAPI.getJobs().filter(j => j.companyId === company.id);

    // Populate jobs select filter
    selectFilter.innerHTML = '<option value="all">All Jobs</option>' + compJobs.map(j => `<option value="${j.id}">${j.title}</option>`).join("");

    selectFilter.addEventListener("change", applyFilters);
    statusFilter.addEventListener("change", applyFilters);

    function applyFilters() {
      const companyApps = JobConnectAPI.getApplications(); // Already filtered by companyId in data.js!

      const jobVal = selectFilter.value;
      const statusVal = statusFilter.value;

      const filtered = companyApps.filter(app => {
        const matchesJob = jobVal === 'all' || app.jobId === parseInt(jobVal);
        const matchesStatus = statusVal === 'all' || app.status === statusVal;
        return matchesJob && matchesStatus;
      });

      renderApplicants(filtered);
    }

    function renderApplicants(list) {
      if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="text-center text-muted py-4">No candidates found matching criteria filters.</td></tr>';
        return;
      }

      tbody.innerHTML = list.map(app => {
        const job = JobConnectAPI.getJob(app.jobId) || { title: "Deleted vacancy" };
        let badge = 'status-applied';
        if (app.status === 'Under Review') badge = 'status-under-review';
        if (app.status === 'Shortlisted') badge = 'status-shortlisted';
        if (app.status === 'Rejected') badge = 'status-rejected';
        if (app.status === 'Selected') badge = 'status-selected';

        const interview = JobConnectAPI.getInterviewByAppId(app.id);

        return `
          <tr>
            <td>
              <div class="fw-semibold text-dark">${app.studentName}</div>
              <small class="text-muted">${app.studentEmail}</small>
            </td>
            <td>
              <div class="fw-medium text-dark">${job.title}</div>
              <button class="btn btn-sm btn-link p-0 text-decoration-none text-primary hr-open-resume-btn small" data-app-id="${app.id}" style="font-size:0.75rem;">
                <i class="bi bi-file-earmark-pdf text-danger"></i> ${app.resumeName || 'Resume.pdf'}
              </button>
            </td>
            <td>${app.education?.highestQualification || 'N/A'}</td>
            <td><span class="text-muted" style="font-size:0.75rem;">${app.technicalSkills || 'N/A'}</span></td>
            <td>${app.appliedDate}</td>
            <td>
              <span class="badge-status ${badge}">${app.status}</span>
              ${interview ? `<div class="mt-1"><span class="badge bg-primary text-white" style="font-size:0.65rem;"><i class="bi bi-camera-video"></i> Interview: ${interview.date}</span></div>` : ''}
            </td>
            <td>
              <div class="d-flex flex-wrap gap-1">
                <a href="./applicant-details.html?id=${app.id}" class="btn btn-sm btn-outline-premium py-1 px-2" title="Review Details"><i class="bi bi-person-bounding-box"></i> Review</a>
                <button class="btn btn-sm btn-light border py-1 px-2 hr-open-resume-btn" data-app-id="${app.id}" title="Preview Resume"><i class="bi bi-file-earmark-person text-danger"></i></button>
                ${interview ? `
                  <a href="../video-call.html?room=${interview.meetingLink}&appId=${app.id}" class="btn btn-sm btn-primary-premium py-1 px-2 text-white" title="Join Video Call"><i class="bi bi-camera-video-fill"></i> Call</a>
                ` : (app.status === 'Shortlisted' ? `
                  <button class="btn btn-sm btn-outline-primary py-1 px-2 hr-quick-sched-btn" data-app-id="${app.id}" title="Schedule Video Interview"><i class="bi bi-calendar-plus"></i></button>
                ` : '')}
              </div>
            </td>
          </tr>
        `;
      }).join("");

      // Bind Resume Viewer Modal Triggers
      tbody.querySelectorAll(".hr-open-resume-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const targetAppId = btn.getAttribute("data-app-id");
          window.openResumeModal(targetAppId);
        });
      });

      // Bind Quick Schedule Triggers
      tbody.querySelectorAll(".hr-quick-sched-btn").forEach(btn => {
        btn.addEventListener("click", (e) => {
          e.preventDefault();
          const targetAppId = btn.getAttribute("data-app-id");
          window.openScheduleInterviewModal(targetAppId);
        });
      });
    }

    applyFilters();
  }

  // ==========================================
  // APPLICANT DETAILS & STATUS CONFIRMATION MODALS
  // ==========================================
  function initHRApplicantDetails() {
    const cardNode = document.getElementById("recruiter-applicant-details-card");
    const params = new URLSearchParams(window.location.search);
    const appId = params.get("id");

    if (!appId) {
      cardNode.innerHTML = '<div class="text-center py-4"><h4>Candidate submission ID is missing.</h4></div>';
      return;
    }

    const app = JobConnectAPI.getApplication(appId);
    if (!app) {
      cardNode.innerHTML = '<div class="text-center py-4"><h4>Application profile not found or unauthorized access.</h4></div>';
      return;
    }

    const job = JobConnectAPI.getJob(app.jobId) || { title: "Deleted vacancy" };
    const interview = JobConnectAPI.getInterviewByAppId(app.id);
    
    let badge = 'status-applied';
    if (app.status === 'Under Review') badge = 'status-under-review';
    if (app.status === 'Shortlisted') badge = 'status-shortlisted';
    if (app.status === 'Rejected') badge = 'status-rejected';
    if (app.status === 'Selected') badge = 'status-selected';

    const expStr = app.experience?.isFresher ? "Fresher" : `${app.experience?.role} at ${app.experience?.company} (${app.experience?.years} Years)`;

    cardNode.innerHTML = `
      <div class="row g-4">
        <!-- Sidebar Candidate Stats -->
        <div class="col-lg-4">
          <div class="card card-premium p-4 text-center bg-white border-0 shadow-sm mb-4">
            <div class="fs-1 text-primary mb-2"><i class="bi bi-person-badge"></i></div>
            <h4 class="fw-bold mb-1">${app.studentName}</h4>
            <p class="text-muted small mb-3">${app.studentEmail}</p>
            
            <div class="border-top pt-3 text-start small">
              <div class="mb-3 p-3 bg-light rounded-3 border">
                <span class="text-muted d-block small mb-1"><i class="bi bi-file-earmark-pdf text-danger"></i> Selected Resume Attachment:</span>
                <strong class="text-dark d-block mb-2">${app.resumeName || 'Jane_Doe_Resume_MCA.pdf'}</strong>
                <button type="button" class="btn btn-sm btn-primary-premium w-100 py-1" id="btn-view-applicant-resume">
                  <i class="bi bi-eye-fill me-1"></i> Preview Full Resume
                </button>
              </div>

              <div class="mb-2">
                <span class="text-muted d-block">Education Qualification:</span>
                <strong class="text-dark">${app.education?.degree || app.education?.highestQualification} &bull; ${app.education?.college}</strong>
              </div>
              <div class="mb-3">
                <span class="text-muted d-block">Percentage / CGPA:</span>
                <strong class="text-dark">${app.education?.gpa}</strong>
              </div>
              <div class="mb-3">
                <span class="text-muted d-block mb-1">Current Application Status:</span>
                <span class="badge-status ${badge}">${app.status}</span>
              </div>
            </div>
          </div>

          <!-- Video Conference Schedule Card -->
          <div class="card card-premium p-4 bg-white border-0 shadow-sm">
            <h6 class="fw-bold text-dark border-bottom pb-2 mb-3">
              <i class="bi bi-camera-video-fill text-primary me-1"></i> Virtual Interview Schedule
            </h6>
            
            ${interview ? `
              <div class="p-3 bg-primary bg-opacity-10 rounded-3 border border-primary border-opacity-25 mb-3 small">
                <div class="d-flex justify-content-between align-items-center mb-2">
                  <span class="badge bg-success"><i class="bi bi-check-circle"></i> ${interview.status}</span>
                  <span class="text-muted" style="font-size:0.75rem;">${interview.duration}</span>
                </div>
                <strong class="text-dark d-block mb-1">${interview.roundTitle}</strong>
                <div class="text-muted mb-2">
                  <div><i class="bi bi-calendar3"></i> <strong>Date:</strong> ${interview.date}</div>
                  <div><i class="bi bi-clock"></i> <strong>Time:</strong> ${interview.time}</div>
                  <div><i class="bi bi-person-check"></i> <strong>Interviewer:</strong> ${interview.interviewerName}</div>
                  <div><i class="bi bi-key"></i> <strong>Meeting ID:</strong> <code>${interview.meetingLink}</code></div>
                </div>
                <p class="text-muted italic mb-0" style="font-size:0.75rem;">"${interview.notes}"</p>
              </div>

              <div class="d-grid gap-2">
                <a href="../video-call.html?room=${interview.meetingLink}&appId=${app.id}" class="btn btn-primary-premium btn-sm">
                  <i class="bi bi-camera-video-fill me-1"></i> Start Video Conference
                </a>
                <button type="button" class="btn btn-outline-secondary btn-sm" id="btn-reschedule-interview">
                  <i class="bi bi-calendar-event me-1"></i> Reschedule / Edit Meeting
                </button>
              </div>
            ` : `
              <div class="text-center py-3 text-muted small">
                <i class="bi bi-camera-video-off display-6 d-block mb-2 text-muted"></i>
                <p class="mb-3">No video conference scheduled for this applicant yet.</p>
                <button type="button" class="btn btn-primary-premium btn-sm" id="btn-open-schedule-modal">
                  <i class="bi bi-calendar-plus me-1"></i> Schedule Video Interview
                </button>
              </div>
            `}
          </div>
        </div>

        <!-- Details -->
        <div class="col-lg-8">
          <div class="card card-premium p-4 bg-white border-0 shadow-sm">
            
            ${app.status === 'Shortlisted' ? `
              <div class="alert alert-success d-flex align-items-center justify-content-between p-3 mb-4 rounded-3 border-0 bg-success bg-opacity-10">
                <div class="d-flex align-items-center gap-2">
                  <i class="bi bi-patch-check-fill text-success fs-4"></i>
                  <div>
                    <strong class="text-success d-block">Candidate is Shortlisted</strong>
                    <span class="text-muted small">This student was moved to the shortlisted candidate pool for <strong>${job.title}</strong>.</span>
                  </div>
                </div>
                ${!interview ? `
                  <button type="button" class="btn btn-sm btn-success text-white px-3" id="btn-banner-schedule">
                    <i class="bi bi-calendar-plus"></i> Schedule Interview
                  </button>
                ` : `
                  <a href="../video-call.html?room=${interview.meetingLink}&appId=${app.id}" class="btn btn-sm btn-success text-white px-3">
                    <i class="bi bi-camera-video-fill"></i> Join Call
                  </a>
                `}
              </div>
            ` : ''}

            <h5 class="fw-bold mb-3 border-bottom pb-2">Vacancy Target</h5>
            <div class="row g-2 small text-dark mb-3">
              <div class="col-md-6"><strong>Position Target:</strong> ${job.title}</div>
              <div class="col-md-6"><strong>Applied Date:</strong> ${app.appliedDate}</div>
              <div class="col-md-6"><strong>Application ID:</strong> ${app.id}</div>
              <div class="col-md-6"><strong>Contact Phone:</strong> ${app.studentPhone || 'Not provided'}</div>
            </div>

            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Technical Skills</h5>
            <p class="text-dark small"><i class="bi bi-braces text-success"></i> ${app.technicalSkills || 'Not specified'}</p>

            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Soft Skills</h5>
            <p class="text-dark small"><i class="bi bi-chat-left-text text-info"></i> ${app.softSkills || 'Not specified'}</p>

            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Experience Details</h5>
            <p class="text-dark small">${expStr}</p>
            ${!app.experience?.isFresher && app.experience?.description ? `<p class="text-muted small">${app.experience.description}</p>` : ''}

            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Cover Letter</h5>
            <div class="p-3 bg-light rounded-3 text-muted small" style="line-height:1.75; border-left: 3px solid var(--primary-color);">
              ${app.coverLetter}
            </div>

            <!-- Review Action buttons -->
            <div class="mt-4 pt-3 border-top">
              <label class="form-label text-muted small fw-bold text-uppercase d-block mb-2">Recruitment Pipeline Actions:</label>
              <div class="d-flex flex-wrap gap-2">
                <button class="btn btn-warning text-white btn-sm px-3 review-action-btn" data-status="Under Review">
                  <i class="bi bi-eye"></i> Mark Under Review
                </button>
                <button class="btn btn-success btn-sm px-3 review-action-btn" data-status="Shortlisted">
                  <i class="bi bi-patch-check-fill"></i> Shortlist Candidate
                </button>
                <button class="btn btn-primary-premium btn-sm px-3" id="btn-action-schedule-video">
                  <i class="bi bi-camera-video-fill"></i> Schedule Video Call
                </button>
                <button class="btn btn-indigo btn-sm px-3 text-white review-action-btn" data-status="Selected" style="background:#4f46e5;">
                  <i class="bi bi-trophy-fill"></i> Select & Confirm Hire
                </button>
                <button class="btn btn-outline-danger btn-sm px-3 review-action-btn" data-status="Rejected">
                  <i class="bi bi-slash-circle"></i> Reject Candidate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    // Bind Resume Preview
    const viewResumeBtn = cardNode.querySelector("#btn-view-applicant-resume");
    if (viewResumeBtn) {
      viewResumeBtn.addEventListener("click", () => {
        window.openResumeModal(app, job.title);
      });
    }

    // Bind Schedule Modal triggers
    const openSchedBtn = cardNode.querySelector("#btn-open-schedule-modal");
    if (openSchedBtn) {
      openSchedBtn.addEventListener("click", () => {
        window.openScheduleInterviewModal(app.id);
      });
    }

    const bannerSchedBtn = cardNode.querySelector("#btn-banner-schedule");
    if (bannerSchedBtn) {
      bannerSchedBtn.addEventListener("click", () => {
        window.openScheduleInterviewModal(app.id);
      });
    }

    const actionSchedBtn = cardNode.querySelector("#btn-action-schedule-video");
    if (actionSchedBtn) {
      actionSchedBtn.addEventListener("click", () => {
        window.openScheduleInterviewModal(app.id);
      });
    }

    const reschedBtn = cardNode.querySelector("#btn-reschedule-interview");
    if (reschedBtn) {
      reschedBtn.addEventListener("click", () => {
        window.openScheduleInterviewModal(app.id);
      });
    }

    // Confirmation Modals Logic for status changes
    cardNode.querySelectorAll(".review-action-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const targetStatus = btn.getAttribute("data-status");
        let confirmMsg = `Are you sure you want to change the candidate status to "${targetStatus}"?`;
        
        if (targetStatus === 'Shortlisted') {
          confirmMsg = `Are you sure you want to Shortlist ${app.studentName} for the ${job.title} vacancy?`;
        } else if (targetStatus === 'Selected') {
          confirmMsg = `Are you sure you want to Select and Confirm Hire for ${app.studentName} for the ${job.title} vacancy?`;
        } else if (targetStatus === 'Rejected') {
          confirmMsg = `Are you sure you want to reject ${app.studentName}'s application?`;
        }

        if (confirm(confirmMsg)) {
          JobConnectAPI.updateApplicationStatus(app.id, targetStatus);
          
          if (targetStatus === 'Shortlisted') {
            window.showAlert(
              `Candidate <strong>${app.studentName}</strong> has been successfully Shortlisted!<br><br>` +
              `Would you like to schedule a virtual video conference interview with them now?`,
              "success",
              () => {
                window.openScheduleInterviewModal(app.id);
              }
            );
          } else {
            window.showAlert(`Application status has been updated to "<strong>${targetStatus}</strong>".`, "success", () => {
              window.location.reload();
            });
          }
        }
      });
    });
  }

})();
