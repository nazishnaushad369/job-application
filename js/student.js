// Student Interface Controller Logic (js/student.js)

(function () {
  // 1. Guard check: Must be student role
  const currUser = JobConnectAPI.getCurrentUser();
  if (!currUser || currUser.role !== 'student') {
    return; // Block execution
  }

  // 2. Routing Page Controllers on DOM load
  document.addEventListener("DOMContentLoaded", () => {
    const path = window.location.pathname;

    if (path.includes("student/dashboard.html")) {
      initStudentDashboard();
    } else if (path.includes("student/jobs.html")) {
      initStudentJobsList();
    } else if (path.includes("student/job-details.html")) {
      initStudentJobDetails();
    } else if (path.includes("student/apply.html")) {
      initStudentApplyForm();
    } else if (path.includes("student/applications.html")) {
      initStudentApplicationsHistory();
    } else if (path.includes("student/saved-jobs.html")) {
      initStudentSavedJobs();
    } else if (path.includes("student/profile.html")) {
      initStudentProfile();
    }
  });

  // Calculate Profile Completion Percentage
  function calculateProfileCompletion(user) {
    let fields = 0;
    let filled = 0;

    // Personal Info fields
    const personalFields = ['name', 'email', 'phone', 'dob', 'age', 'gender', 'city', 'state', 'address'];
    personalFields.forEach(f => {
      fields++;
      if (user[f]) filled++;
    });

    // Education fields
    const eduFields = ['highestQualification', 'degree', 'specialization', 'college', 'graduationYear', 'gpa'];
    if (user.education) {
      eduFields.forEach(f => {
        fields++;
        if (user.education[f]) filled++;
      });
    } else {
      fields += eduFields.length;
    }

    // Skills
    fields += 2;
    if (user.technicalSkills) filled++;
    if (user.softSkills) filled++;

    // Experience
    fields++;
    if (user.experience) filled++;

    // Resume
    fields++;
    if (user.resume) filled++;

    return Math.round((filled / fields) * 100);
  }

  // ==========================================
  // STUDENT DASHBOARD VIEW CONTROLLER
  // ==========================================
  // ==========================================
  // STUDENT DASHBOARD VIEW CONTROLLER
  // ==========================================
  function initStudentDashboard() {
    const welcomeEl = document.getElementById("seeker-welcome-name");
    if (welcomeEl) {
      welcomeEl.innerText = currUser.name || currUser.username || "Student";
    }

    // Profile Completion Meter
    const completionPercent = calculateProfileCompletion(currUser);
    const completionMeter = document.getElementById("profile-completion-bar");
    if (completionMeter) {
      completionMeter.style.width = `${completionPercent}%`;
      completionMeter.innerText = `${completionPercent}%`;
    }
    const percentText = document.getElementById("profile-completion-text");
    if (percentText) {
      percentText.innerText = `${completionPercent}% Completed`;
    }

    const apps = JobConnectAPI.getApplications();
    const savedIds = JobConnectAPI.getSavedJobIds();
    const interviews = JobConnectAPI.getInterviews();

    const shortlistedApps = apps.filter(a => a.status === 'Shortlisted');

    // Stats
    document.getElementById("stat-applied").innerText = apps.length;
    document.getElementById("stat-shortlisted").innerText = shortlistedApps.length;
    document.getElementById("stat-saved").innerText = savedIds.length;

    // Display Shortlist / Video Interview Banner if active
    const contentArea = document.querySelector(".dashboard-content");
    const existingBanner = document.getElementById("seeker-highlight-banner");
    if (existingBanner) existingBanner.remove();

    if (interviews.length > 0 || shortlistedApps.length > 0) {
      const bannerDiv = document.createElement("div");
      bannerDiv.id = "seeker-highlight-banner";
      bannerDiv.className = "mb-4";

      if (interviews.length > 0) {
        const upcoming = interviews[0];
        const job = JobConnectAPI.getJob(upcoming.jobId) || { title: upcoming.jobTitle, companyName: upcoming.companyName };
        bannerDiv.innerHTML = `
          <div class="card card-premium p-4 border-0 text-white shadow-sm" style="background: linear-gradient(135deg, #1e1b4b, #312e81, #4338ca);">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div>
                <div class="d-flex align-items-center gap-2 mb-1">
                  <span class="badge bg-danger text-white px-2 py-1"><i class="bi bi-broadcast"></i> UPCOMING VIDEO INTERVIEW</span>
                  <span class="badge bg-success text-white px-2 py-1"><i class="bi bi-patch-check-fill"></i> SHORTLISTED</span>
                </div>
                <h4 class="fw-bold mb-1">${upcoming.roundTitle}</h4>
                <p class="text-white-50 small mb-0">
                  <i class="bi bi-building"></i> <strong>${upcoming.companyName}</strong> &bull; Position: <strong>${job.title}</strong> &bull; 
                  <i class="bi bi-calendar-event"></i> <strong>${upcoming.date} at ${upcoming.time}</strong> (${upcoming.duration})
                </p>
              </div>
              <div class="d-flex gap-2">
                <a href="../video-call.html?room=${upcoming.meetingLink}&appId=${upcoming.appId}" class="btn btn-success px-4 py-2 fw-bold text-white shadow-sm" style="border-radius: 8px;">
                  <i class="bi bi-camera-video-fill me-1"></i> Join Video Conference
                </a>
              </div>
            </div>
          </div>
        `;
      } else if (shortlistedApps.length > 0) {
        const latestShortlisted = shortlistedApps[0];
        const job = JobConnectAPI.getJob(latestShortlisted.jobId) || { title: "Position", companyName: "Company" };
        bannerDiv.innerHTML = `
          <div class="card card-premium p-4 border-0 bg-success bg-opacity-10 border border-success border-opacity-25 shadow-sm">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div class="d-flex align-items-center gap-3">
                <div class="fs-1 text-success"><i class="bi bi-patch-check-fill"></i></div>
                <div>
                  <h5 class="fw-bold text-success mb-1">🎉 Congratulations! You have been Shortlisted!</h5>
                  <p class="text-muted small mb-0">You were moved to the shortlisted candidate pool for <strong>${job.title}</strong> at <strong>${job.companyName}</strong>. Keep an eye out for interview scheduling!</p>
                </div>
              </div>
              <a href="./applications.html" class="btn btn-sm btn-success text-white px-3 py-2 text-nowrap">Track Status</a>
            </div>
          </div>
        `;
      }

      const welcomeHeader = contentArea.querySelector(".d-flex.justify-content-between");
      if (welcomeHeader) {
        welcomeHeader.insertAdjacentElement("afterend", bannerDiv);
      }
    }

    // Recent applications table
    const recentTbody = document.getElementById("recent-applications-list");
    const sortedApps = [...apps].sort((a, b) => b.id - a.id).slice(0, 3);

    if (sortedApps.length === 0) {
      recentTbody.innerHTML = '<tr><td colspan="4" class="text-center text-muted py-3">No applications submitted yet. <a href="./jobs.html">Find a job</a></td></tr>';
    } else {
      recentTbody.innerHTML = sortedApps.map(app => {
        const job = JobConnectAPI.getJob(app.jobId) || { title: "Deleted Vacancy", companyName: "Unknown" };
        let badge = 'status-applied';
        if (app.status === 'Under Review') badge = 'status-under-review';
        if (app.status === 'Shortlisted') badge = 'status-shortlisted';
        if (app.status === 'Rejected') badge = 'status-rejected';
        if (app.status === 'Selected') badge = 'status-selected';

        const interview = JobConnectAPI.getInterviewByAppId(app.id);

        return `
          <tr>
            <td>
              <div class="fw-semibold text-dark">${job.title}</div>
              <small class="text-muted">${job.companyName}</small>
            </td>
            <td>${app.appliedDate}</td>
            <td>
              <span class="badge-status ${badge}">${app.status}</span>
              ${interview ? `<div class="mt-1"><span class="badge bg-primary text-white" style="font-size:0.65rem;"><i class="bi bi-camera-video"></i> ${interview.date}</span></div>` : ''}
            </td>
            <td>
              <div class="d-flex gap-1">
                <a href="./job-details.html?id=${app.jobId}" class="btn btn-sm btn-outline-premium py-1 px-2">Job Details</a>
                ${interview ? `<a href="../video-call.html?room=${interview.meetingLink}&appId=${app.id}" class="btn btn-sm btn-success text-white py-1 px-2" title="Join Video Meeting"><i class="bi bi-camera-video-fill"></i> Join Call</a>` : ''}
              </div>
            </td>
          </tr>
        `;
      }).join("");
    }

    // Recommended matching jobs based on technical skills
    const recContainer = document.getElementById("recommended-jobs");
    const allActiveJobs = JobConnectAPI.getJobs().filter(j => j.active && !apps.some(a => a.jobId === j.id));

    let recommended = [];
    if (currUser.technicalSkills) {
      const skillsArray = currUser.technicalSkills.toLowerCase().split(',').map(s => s.trim());
      recommended = allActiveJobs.filter(job =>
        skillsArray.some(skill =>
          job.title.toLowerCase().includes(skill) ||
          job.requirements.toLowerCase().includes(skill)
        )
      );
    }

    if (recommended.length === 0) {
      recommended = allActiveJobs.slice(0, 3);
    }

    if (recommended.length === 0) {
      recContainer.innerHTML = '<div class="text-center text-muted small py-4">No recommended vacancies at this moment.</div>';
    } else {
      recContainer.innerHTML = recommended.slice(0, 3).map(job => {
        const comp = JobConnectAPI.getCompany(job.companyId) || { name: job.companyName, logo: "🏢" };
        return `
          <div class="card card-premium p-3 border-0 bg-light">
            <div class="d-flex align-items-center gap-3">
              <span class="fs-2">${comp.logo}</span>
              <div class="flex-grow-1 min-width-0">
                <h6 class="fw-bold mb-0 text-truncate"><a href="./job-details.html?id=${job.id}" class="text-dark hover-primary">${job.title}</a></h6>
                <p class="text-muted small mb-1 text-truncate">${comp.name} &bull; ${job.location}</p>
                <div class="d-flex gap-1">
                  <span class="badge bg-white text-dark border small py-0.5" style="font-size:0.65rem;">${job.type}</span>
                  <span class="badge bg-white text-dark border small py-0.5" style="font-size:0.65rem;">${job.salary}</span>
                </div>
              </div>
              <a href="./apply.html?id=${job.id}" class="btn btn-sm btn-primary-premium py-1 px-2" style="font-size:0.75rem;">Apply</a>
            </div>
          </div>
        `;
      }).join("");
    }
  }

  // ==========================================
  // STUDENT JOB SEARCH CONTROLLER
  // ==========================================
  function initStudentJobsList() {
    const container = document.getElementById("seeker-jobs-container");
    const countLabel = document.getElementById("seeker-jobs-count");

    const keywordInput = document.getElementById("input-seeker-keyword");
    const locationInput = document.getElementById("input-seeker-location");
    const salarySelect = document.getElementById("select-seeker-salary");

    // Parse initial URL parameters
    const params = new URLSearchParams(window.location.search);
    if (params.get("search")) keywordInput.value = params.get("search");
    if (params.get("location")) locationInput.value = params.get("location");
    if (params.get("type")) {
      const typeCheckbox = Array.from(document.querySelectorAll(".filter-type")).find(c => c.value.toLowerCase() === params.get("type").toLowerCase());
      if (typeCheckbox) typeCheckbox.checked = true;
    }

    // Populate locations datalist
    const locations = [...new Set(JobConnectAPI.getJobs().filter(j => j.active).map(j => j.location))];
    const locationsDatalist = document.getElementById("seeker-locations-list");
    if (locationsDatalist) {
      locationsDatalist.innerHTML = locations.map(loc => `<option value="${loc}"></option>`).join("");
    }

    document.getElementById("seeker-search-form").addEventListener("submit", (e) => {
      e.preventDefault();
      applyFilters();
    });

    document.querySelectorAll(".filter-seeker-checkbox, #select-seeker-salary").forEach(el => {
      el.addEventListener("change", applyFilters);
    });

    document.getElementById("btn-clear-seeker-filters").addEventListener("click", () => {
      keywordInput.value = "";
      locationInput.value = "";
      document.querySelectorAll(".filter-seeker-checkbox").forEach(c => c.checked = false);
      salarySelect.value = "all";
      applyFilters();
    });

    function applyFilters() {
      const jobs = JobConnectAPI.getJobs().filter(j => j.active);
      const keyword = keywordInput.value.trim().toLowerCase();
      const location = locationInput.value.trim().toLowerCase();

      const selectedTypes = Array.from(document.querySelectorAll(".filter-type:checked")).map(c => c.value);
      const selectedExps = Array.from(document.querySelectorAll(".filter-exp:checked")).map(c => c.value);
      const salaryVal = salarySelect.value;

      const filtered = jobs.filter(job => {
        const comp = JobConnectAPI.getCompany(job.companyId) || { name: job.companyName };

        const matchesKeyword = !keyword ||
          job.title.toLowerCase().includes(keyword) ||
          job.requirements.toLowerCase().includes(keyword) ||
          comp.name.toLowerCase().includes(keyword);

        const matchesLocation = !location || job.location.toLowerCase().includes(location);
        const matchesType = selectedTypes.length === 0 || selectedTypes.includes(job.type);
        const matchesExp = selectedExps.length === 0 || selectedExps.includes(job.experience);

        let matchesSalary = true;
        const minSal = parseInt(job.salary.replace(/[^\d-]/g, '').split('-')[0]) || 0;
        if (salaryVal === 'low') {
          matchesSalary = minSal < 100;
        } else if (salaryVal === 'mid') {
          matchesSalary = minSal >= 100 && minSal <= 150;
        } else if (salaryVal === 'high') {
          matchesSalary = minSal > 150;
        }

        return matchesKeyword && matchesLocation && matchesType && matchesExp && matchesSalary;
      });

      renderJobs(filtered);
    }

    function renderJobs(list) {
      countLabel.innerText = `${list.length} matching vacancies found`;

      if (list.length === 0) {
        container.innerHTML = `
          <div class="col-12 text-center py-5">
            <i class="bi bi-search text-muted display-4"></i>
            <h5 class="fw-bold mt-3">No matching listings found</h5>
            <p class="text-muted">Try resetting search filters or keywords.</p>
          </div>
        `;
        return;
      }

      container.innerHTML = list.map(job => {
        const comp = JobConnectAPI.getCompany(job.companyId) || { logo: "🏢", name: job.companyName };
        const saved = JobConnectAPI.isJobSaved(job.id);

        return `
          <div class="col-12">
            <div class="card card-premium p-4">
              <div class="row align-items-center gy-3">
                <div class="col-md-8">
                  <div class="d-flex align-items-center gap-3 mb-2">
                    <span class="fs-2 bg-light p-2 rounded-3">${comp.logo}</span>
                    <div>
                      <h5 class="fw-bold mb-0"><a href="./job-details.html?id=${job.id}" class="text-dark hover-primary">${job.title}</a></h5>
                      <p class="text-muted small mb-0">${comp.name} &bull; <i class="bi bi-geo-alt"></i> ${job.location}</p>
                    </div>
                  </div>
                  <div class="d-flex flex-wrap gap-2 mb-2">
                    <span class="badge bg-light text-dark border">${job.type}</span>
                    <span class="badge bg-light text-dark border"><i class="bi bi-mortarboard"></i> ${job.experience}</span>
                    <span class="badge bg-light text-dark border"><i class="bi bi-wallet2"></i> ${job.salary}</span>
                  </div>
                  <p class="text-muted small mb-0 text-truncate-2">${job.description}</p>
                </div>
                <div class="col-md-4 text-md-end d-flex flex-row flex-md-column justify-content-between align-items-end h-100 gap-2">
                  <button class="btn btn-sm btn-link p-0 text-decoration-none save-job-btn order-md-1" data-job-id="${job.id}">
                    <i class="bi ${saved ? 'bi-bookmark-fill text-primary' : 'bi-bookmark'} fs-5"></i>
                    <span class="d-md-none ms-1">Save Job</span>
                  </button>
                  <div class="d-flex gap-2 order-md-2 w-100 justify-content-end">
                    <a href="./job-details.html?id=${job.id}" class="btn btn-outline-premium btn-sm">Details</a>
                    <a href="./apply.html?id=${job.id}" class="btn btn-primary-premium btn-sm">Apply Now</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        `;
      }).join("");
    }

    container.addEventListener("click", (e) => {
      const saveBtn = e.target.closest(".save-job-btn");
      if (saveBtn) {
        const jobId = saveBtn.getAttribute("data-job-id");
        const nowSaved = JobConnectAPI.toggleSaveJob(jobId);
        saveBtn.querySelector("i").className = nowSaved ? "bi bi-bookmark-fill text-primary fs-5" : "bi bi-bookmark fs-5";
        showToast(nowSaved ? "Job bookmarked." : "Job bookmark removed.");
      }
    });

    applyFilters();
  }

  // ==========================================
  // STUDENT JOB DETAILS CONTROLLER
  // ==========================================
  function initStudentJobDetails() {
    const container = document.getElementById("seeker-details-container");
    const params = new URLSearchParams(window.location.search);
    const jobId = parseInt(params.get("id"));

    if (isNaN(jobId)) {
      container.innerHTML = '<div class="text-center py-5"><h4>Job ID is missing.</h4></div>';
      return;
    }

    const job = JobConnectAPI.getJob(jobId);
    if (!job) {
      container.innerHTML = '<div class="text-center py-5"><h4>Vacancy listing not found.</h4></div>';
      return;
    }

    const comp = JobConnectAPI.getCompany(job.companyId) || { name: job.companyName, logo: "🏢", industry: "N/A", size: "N/A", location: job.location, website: "#", description: "No description." };
    const saved = JobConnectAPI.isJobSaved(jobId);

    // Check application status
    const apps = JobConnectAPI.getApplications();
    const userApp = apps.find(a => a.jobId === jobId && a.studentEmail === currUser.email);
    let applicationStatusHtml = '';

    if (userApp) {
      let badge = 'status-applied';
      if (userApp.status === 'Under Review') badge = 'status-under-review';
      if (userApp.status === 'Shortlisted') badge = 'status-shortlisted';
      if (userApp.status === 'Rejected') badge = 'status-rejected';
      if (userApp.status === 'Selected') badge = 'status-selected';

      applicationStatusHtml = `
        <div class="d-flex flex-column align-items-md-end">
          <span class="badge-status ${badge}"><i class="bi bi-check-circle-fill"></i> Applied</span>
          <small class="text-muted mt-1">Status: <strong>${userApp.status}</strong></small>
        </div>
      `;
    }

    const reqsHtml = job.requirements.split(',').map(r => `<li><i class="bi bi-check-circle-fill text-success me-2"></i> ${r.trim()}</li>`).join("");

    container.innerHTML = `
      <div class="row g-4">
        <div class="col-lg-8">
          <nav aria-label="breadcrumb" class="mb-3">
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><a href="./jobs.html">Search Jobs</a></li>
              <li class="breadcrumb-item active" aria-current="page">${job.title}</li>
            </ol>
          </nav>

          <div class="card card-premium p-4 mb-4">
            <div class="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
              <div class="d-flex align-items-center gap-3">
                <span class="fs-1 bg-light p-3 rounded-3">${comp.logo}</span>
                <div>
                  <h2 class="fw-bold mb-1">${job.title}</h2>
                  <p class="text-muted mb-0">${comp.name} &bull; <i class="bi bi-geo-alt"></i> ${job.location}</p>
                </div>
              </div>
              
              <div class="d-flex gap-2 align-items-center">
                <button class="btn btn-outline-premium btn-sm" id="btn-seeker-save">
                  <i class="bi ${saved ? 'bi-bookmark-fill' : 'bi-bookmark'}"></i> ${saved ? 'Saved' : 'Save Job'}
                </button>
                ${applicationStatusHtml ? applicationStatusHtml : `<a href="./apply.html?id=${jobId}" class="btn btn-primary-premium btn-sm">Apply Now</a>`}
              </div>
            </div>

            <hr class="my-4">

            <div class="row g-3 text-center">
              <div class="col-6 col-md-3">
                <small class="text-muted d-block mb-1">SALARY</small>
                <strong class="text-dark"><i class="bi bi-wallet2 text-primary"></i> ${job.salary}</strong>
              </div>
              <div class="col-6 col-md-3">
                <small class="text-muted d-block mb-1">JOB TYPE</small>
                <strong class="text-dark"><i class="bi bi-clock text-success"></i> ${job.type}</strong>
              </div>
              <div class="col-6 col-md-3">
                <small class="text-muted d-block mb-1">EXPERIENCE</small>
                <strong class="text-dark"><i class="bi bi-award text-info"></i> ${job.experience}</strong>
              </div>
              <div class="col-6 col-md-3">
                <small class="text-muted d-block mb-1">DATE POSTED</small>
                <strong class="text-dark"><i class="bi bi-calendar-event text-warning"></i> ${job.postedDate}</strong>
              </div>
            </div>
          </div>

          <div class="card card-premium p-4 mb-4">
            <h5 class="fw-bold mb-3 border-bottom pb-2">Overview Description</h5>
            <p class="text-muted" style="line-height: 1.75;">${job.description}</p>
            
            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Responsibilities</h5>
            <p class="text-muted small">${job.responsibilities || 'N/A'}</p>
            
            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Required Qualifications</h5>
            <p class="text-muted small">${job.preferredQualifications || 'N/A'}</p>

            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Skills Required</h5>
            <ul class="list-unstyled mb-0 d-flex flex-column gap-2">
              ${reqsHtml}
            </ul>

            <h5 class="fw-bold mt-4 mb-3 border-bottom pb-2">Preferred Skills</h5>
            <p class="text-muted small">${job.preferredSkills || 'N/A'}</p>
          </div>
        </div>

        <div class="col-lg-4">
          <div class="card card-premium p-4 sticky-lg-top" style="top:90px;">
            <h5 class="fw-bold mb-3 border-bottom pb-2">Organization Info</h5>
            <div class="text-center mb-3">
              <span class="fs-1">${comp.logo}</span>
              <h4 class="fw-bold mt-2 mb-0">${comp.name}</h4>
              <p class="text-muted small">${comp.industry}</p>
            </div>
            <div class="d-flex flex-column gap-2 small border-top pt-3 mb-3">
              <div class="d-flex justify-content-between">
                <span class="text-muted">Employees:</span>
                <strong class="text-dark">${comp.size}</strong>
              </div>
              <div class="d-flex justify-content-between">
                <span class="text-muted">HQ Location:</span>
                <strong class="text-dark">${comp.location}</strong>
              </div>
              <div class="d-flex justify-content-between">
                <span class="text-muted">Website:</span>
                <a href="${comp.website}" target="_blank" class="fw-bold text-primary">Visit Website <i class="bi bi-box-arrow-up-right"></i></a>
              </div>
            </div>
            <p class="text-muted small mb-0">${comp.description}</p>
          </div>
        </div>
      </div>
    `;

    document.getElementById("btn-seeker-save").addEventListener("click", () => {
      const nowSaved = JobConnectAPI.toggleSaveJob(jobId);
      const icon = document.getElementById("btn-seeker-save").querySelector("i");
      icon.className = nowSaved ? "bi bi-bookmark-fill" : "bi bi-bookmark";
      document.getElementById("btn-seeker-save").innerHTML = nowSaved ? '<i class="bi bi-bookmark-fill"></i> Saved' : '<i class="bi bi-bookmark"></i> Save Job';
      showToast(nowSaved ? "Job bookmarked." : "Job bookmark removed.");
    });
  }

  // ==========================================
  // STUDENT APPLY FORM (MULTI-STEP PROCESS)
  // ==========================================
  let currentStep = 1;
  let applyData = {};

  function initStudentApplyForm() {
    const container = document.getElementById("seeker-apply-card");
    const params = new URLSearchParams(window.location.search);
    const jobId = parseInt(params.get("id"));

    if (isNaN(jobId)) {
      container.innerHTML = '<div class="text-center py-4 text-danger fw-bold"><i class="bi bi-x-circle"></i> Position ID is missing.</div>';
      return;
    }

    const job = JobConnectAPI.getJob(jobId);
    if (!job) {
      container.innerHTML = '<div class="text-center py-4 text-muted fw-bold">Vacancy position not found.</div>';
      return;
    }

    // Check if user already applied
    const apps = JobConnectAPI.getApplications();
    const alreadyApplied = apps.some(a => a.jobId === jobId && a.studentEmail === currUser.email);
    if (alreadyApplied) {
      container.innerHTML = `
        <div class="text-center py-5">
          <i class="bi bi-info-circle-fill text-primary display-4"></i>
          <h4 class="fw-bold mt-3">Already Applied</h4>
          <p class="text-muted">You have already submitted an application for this vacancy.</p>
          <a href="./applications.html" class="btn btn-primary-premium btn-sm mt-2">Track Application</a>
        </div>
      `;
      return;
    }

    // Initialize application workflow data from profile
    applyData = {
      personalInfo: {
        name: currUser.name || "",
        email: currUser.email || "",
        phone: currUser.phone || "",
        age: currUser.age || "",
        city: currUser.city || ""
      },
      education: {
        highestQualification: currUser.education?.highestQualification || "",
        degree: currUser.education?.degree || "",
        specialization: currUser.education?.specialization || "",
        college: currUser.education?.college || "",
        graduationYear: currUser.education?.graduationYear || "",
        gpa: currUser.education?.gpa || ""
      },
      skills: {
        technical: currUser.technicalSkills || "",
        soft: currUser.softSkills || ""
      },
      experience: {
        isFresher: currUser.experience ? currUser.experience.isFresher : true,
        company: currUser.experience ? currUser.experience.company : "",
        role: currUser.experience ? currUser.experience.role : "",
        years: currUser.experience ? currUser.experience.years : "",
        description: currUser.experience ? currUser.experience.description : ""
      },
      resumeName: currUser.resume || "Jane_Doe_Resume_MCA.pdf",
      coverLetter: ""
    };

    currentStep = 1;
    renderStep(job);
  }

  // Helper to validate single step data from memory
  function checkStepValidity(stepNum, data = applyData) {
    if (stepNum === 1) {
      const p = data.personalInfo || {};
      const name = (p.name || "").trim();
      const email = (p.email || "").trim();
      const phone = (p.phone || "").trim().replace(/\D/g, "");
      const age = parseInt(p.age);
      const city = (p.city || "").trim();

      if (name.length < 2) return { isValid: false, fieldId: "step-name", error: "Please enter your full name." };
      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { isValid: false, fieldId: "step-email", error: "A valid email is required." };
      if (phone.length < 10) return { isValid: false, fieldId: "step-phone", error: "Please enter a valid phone number (at least 10 digits)." };
      if (isNaN(age) || age < 16 || age > 99) return { isValid: false, fieldId: "step-age", error: "Please enter a valid age between 16 and 99." };
      if (city.length < 2) return { isValid: false, fieldId: "step-city", error: "Please enter your city." };
      return { isValid: true };
    }

    if (stepNum === 2) {
      const ed = data.education || {};
      const hq = (ed.highestQualification || "").trim();
      const deg = (ed.degree || "").trim();
      const spec = (ed.specialization || "").trim();
      const college = (ed.college || "").trim();
      const gradYear = parseInt(ed.graduationYear);
      const gpa = (ed.gpa || "").trim();

      if (hq.length < 2) return { isValid: false, fieldId: "step-hq", error: "Please enter your highest qualification." };
      if (deg.length < 2) return { isValid: false, fieldId: "step-degree", error: "Please enter your degree or course title." };
      if (spec.length < 2) return { isValid: false, fieldId: "step-spec", error: "Please enter your specialization or major." };
      if (college.length < 2) return { isValid: false, fieldId: "step-college", error: "Please enter your college or university." };
      if (isNaN(gradYear) || gradYear < 1970 || gradYear > 2035) return { isValid: false, fieldId: "step-gradyear", error: "Please enter a valid graduation year (1970 - 2035)." };
      if (gpa.length < 1) return { isValid: false, fieldId: "step-gpa", error: "Please enter your GPA or percentage." };
      return { isValid: true };
    }

    if (stepNum === 3) {
      const sk = data.skills || {};
      const tech = (sk.technical || "").trim();
      const soft = (sk.soft || "").trim();

      if (tech.length < 2) return { isValid: false, fieldId: "step-tech-skills", error: "Technical skills are required (comma-separated)." };
      if (soft.length < 2) return { isValid: false, fieldId: "step-soft-skills", error: "Soft skills are required (comma-separated)." };
      return { isValid: true };
    }

    if (stepNum === 4) {
      const exp = data.experience || {};
      if (exp.isFresher) {
        return { isValid: true };
      }
      const comp = (exp.company || "").trim();
      const role = (exp.role || "").trim();
      const yrs = parseFloat(exp.years);
      const desc = (exp.description || "").trim();

      if (comp.length < 2) return { isValid: false, fieldId: "step-exp-company", error: "Please enter your previous company name." };
      if (role.length < 2) return { isValid: false, fieldId: "step-exp-role", error: "Please enter your job role/title." };
      if (isNaN(yrs) || yrs <= 0) return { isValid: false, fieldId: "step-exp-years", error: "Please enter valid years of experience." };
      if (desc.length < 10) return { isValid: false, fieldId: "step-exp-desc", error: "Please provide an experience description (min 10 characters)." };
      return { isValid: true };
    }

    if (stepNum === 5) {
      const resume = (data.resumeName || "").trim();
      if (!resume) {
        return { isValid: false, fieldId: "step-resume-upload", error: "Please upload or attach your resume document." };
      }
      return { isValid: true };
    }

    if (stepNum === 6) {
      const cl = (data.coverLetter || "").trim();
      if (cl.length < 20) {
        return { isValid: false, fieldId: "step-coverletter", error: "Cover letter is required (minimum 20 characters)." };
      }
      return { isValid: true };
    }

    return { isValid: true };
  }

  // Validate fields in active DOM step, show feedback, and focus first error if any
  function validateActiveStepDom(stepNum) {
    let isValid = true;
    let firstInvalidInput = null;

    function markField(id, valid, message) {
      const el = document.getElementById(id);
      if (!el) return;
      const feedback = el.parentElement.querySelector(".invalid-feedback") || el.nextElementSibling;
      if (!valid) {
        isValid = false;
        el.classList.add("is-invalid");
        el.classList.remove("is-valid");
        if (feedback && feedback.classList.contains("invalid-feedback")) {
          if (message) feedback.textContent = message;
          feedback.style.display = "block";
        }
        if (!firstInvalidInput) firstInvalidInput = el;
      } else {
        el.classList.remove("is-invalid");
        el.classList.add("is-valid");
        if (feedback && feedback.classList.contains("invalid-feedback")) {
          feedback.style.display = "none";
        }
      }
    }

    if (stepNum === 1) {
      const nameEl = document.getElementById("step-name");
      const emailEl = document.getElementById("step-email");
      const phoneEl = document.getElementById("step-phone");
      const ageEl = document.getElementById("step-age");
      const cityEl = document.getElementById("step-city");

      const name = nameEl ? nameEl.value.trim() : "";
      const email = emailEl ? emailEl.value.trim() : "";
      const phone = phoneEl ? phoneEl.value.trim().replace(/\D/g, "") : "";
      const age = ageEl ? parseInt(ageEl.value) : NaN;
      const city = cityEl ? cityEl.value.trim() : "";

      markField("step-name", name.length >= 2, "Full name is required (minimum 2 characters).");
      markField("step-email", email.length > 0 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "A valid email address is required.");
      markField("step-phone", phone.length >= 10, "Please enter a valid phone number (at least 10 digits).");
      markField("step-age", !isNaN(age) && age >= 16 && age <= 99, "Please enter a valid age between 16 and 99.");
      markField("step-city", city.length >= 2, "City is required (minimum 2 characters).");

      if (isValid) {
        applyData.personalInfo = {
          name,
          email,
          phone: phoneEl ? phoneEl.value.trim() : "",
          age: ageEl ? ageEl.value.trim() : "",
          city
        };
      }
    } else if (stepNum === 2) {
      const hqEl = document.getElementById("step-hq");
      const degEl = document.getElementById("step-degree");
      const specEl = document.getElementById("step-spec");
      const collegeEl = document.getElementById("step-college");
      const gradYearEl = document.getElementById("step-gradyear");
      const gpaEl = document.getElementById("step-gpa");

      const hq = hqEl ? hqEl.value.trim() : "";
      const deg = degEl ? degEl.value.trim() : "";
      const spec = specEl ? specEl.value.trim() : "";
      const college = collegeEl ? collegeEl.value.trim() : "";
      const gradYear = gradYearEl ? parseInt(gradYearEl.value) : NaN;
      const gpa = gpaEl ? gpaEl.value.trim() : "";

      markField("step-hq", hq.length >= 2, "Highest qualification is required (e.g. MCA, BTech).");
      markField("step-degree", deg.length >= 2, "Degree or course title is required.");
      markField("step-spec", spec.length >= 2, "Specialization or major is required.");
      markField("step-college", college.length >= 2, "College or university name is required.");
      markField("step-gradyear", !isNaN(gradYear) && gradYear >= 1970 && gradYear <= 2035, "Valid graduation year is required (1970 - 2035).");
      markField("step-gpa", gpa.length >= 1, "Percentage or CGPA is required.");

      if (isValid) {
        applyData.education = {
          highestQualification: hq,
          degree: deg,
          specialization: spec,
          college: college,
          graduationYear: gradYearEl ? gradYearEl.value.trim() : "",
          gpa: gpa
        };
      }
    } else if (stepNum === 3) {
      const techEl = document.getElementById("step-tech-skills");
      const softEl = document.getElementById("step-soft-skills");

      const tech = techEl ? techEl.value.trim() : "";
      const soft = softEl ? softEl.value.trim() : "";

      markField("step-tech-skills", tech.length >= 2, "Technical skills are required (e.g. Java, Python, SQL).");
      markField("step-soft-skills", soft.length >= 2, "Soft skills are required (e.g. Communication, Teamwork).");

      if (isValid) {
        applyData.skills = {
          technical: tech,
          soft: soft
        };
      }
    } else if (stepNum === 4) {
      const isFresher = document.getElementById("exp-fresher") ? document.getElementById("exp-fresher").checked : true;
      if (isFresher) {
        applyData.experience = {
          isFresher: true,
          company: "",
          role: "",
          years: "",
          description: ""
        };
      } else {
        const compEl = document.getElementById("step-exp-company");
        const roleEl = document.getElementById("step-exp-role");
        const yrsEl = document.getElementById("step-exp-years");
        const descEl = document.getElementById("step-exp-desc");

        const comp = compEl ? compEl.value.trim() : "";
        const role = roleEl ? roleEl.value.trim() : "";
        const yrs = yrsEl ? parseFloat(yrsEl.value) : NaN;
        const desc = descEl ? descEl.value.trim() : "";

        markField("step-exp-company", comp.length >= 2, "Previous company name is required.");
        markField("step-exp-role", role.length >= 2, "Job role / title is required.");
        markField("step-exp-years", !isNaN(yrs) && yrs > 0, "Valid years of experience is required (e.g. 1 or 2.5).");
        markField("step-exp-desc", desc.length >= 10, "Description is required (minimum 10 characters).");

        if (isValid) {
          applyData.experience = {
            isFresher: false,
            company: comp,
            role: role,
            years: yrsEl ? yrsEl.value.trim() : "",
            description: desc
          };
        }
      }
    } else if (stepNum === 5) {
      const uploader = document.getElementById("step-resume-upload");
      if (uploader && uploader.files.length > 0) {
        const file = uploader.files[0];
        const validExtensions = [".pdf", ".doc", ".docx"];
        const lowerName = file.name.toLowerCase();
        const hasValidExt = validExtensions.some(ext => lowerName.endsWith(ext));
        if (!hasValidExt) {
          markField("step-resume-upload", false, "Only PDF, DOC, or DOCX documents are accepted.");
        } else {
          applyData.resumeName = file.name;
          markField("step-resume-upload", true);
        }
      }

      const hasResume = (applyData.resumeName || "").trim().length > 0;
      if (!hasResume) {
        markField("step-resume-upload", false, "A resume document is required. Please upload your resume.");
      }
    } else if (stepNum === 6) {
      const clEl = document.getElementById("step-coverletter");
      const cl = clEl ? clEl.value.trim() : "";
      markField("step-coverletter", cl.length >= 20, "Cover letter is required (minimum 20 characters).");
      if (isValid) {
        applyData.coverLetter = cl;
      }
    }

    if (!isValid && firstInvalidInput) {
      firstInvalidInput.focus();
    }
    return isValid;
  }

  // Silently cache values currently typed in DOM without blocking on incomplete input
  function saveCurrentStepDataSilently() {
    if (currentStep === 1) {
      const nameEl = document.getElementById("step-name");
      const phoneEl = document.getElementById("step-phone");
      const ageEl = document.getElementById("step-age");
      const cityEl = document.getElementById("step-city");
      if (nameEl) applyData.personalInfo.name = nameEl.value.trim();
      if (phoneEl) applyData.personalInfo.phone = phoneEl.value.trim();
      if (ageEl) applyData.personalInfo.age = ageEl.value.trim();
      if (cityEl) applyData.personalInfo.city = cityEl.value.trim();
    } else if (currentStep === 2) {
      const hqEl = document.getElementById("step-hq");
      const degEl = document.getElementById("step-degree");
      const specEl = document.getElementById("step-spec");
      const collegeEl = document.getElementById("step-college");
      const gradYearEl = document.getElementById("step-gradyear");
      const gpaEl = document.getElementById("step-gpa");
      if (hqEl) applyData.education.highestQualification = hqEl.value.trim();
      if (degEl) applyData.education.degree = degEl.value.trim();
      if (specEl) applyData.education.specialization = specEl.value.trim();
      if (collegeEl) applyData.education.college = collegeEl.value.trim();
      if (gradYearEl) applyData.education.graduationYear = gradYearEl.value.trim();
      if (gpaEl) applyData.education.gpa = gpaEl.value.trim();
    } else if (currentStep === 3) {
      const techEl = document.getElementById("step-tech-skills");
      const softEl = document.getElementById("step-soft-skills");
      if (techEl) applyData.skills.technical = techEl.value.trim();
      if (softEl) applyData.skills.soft = softEl.value.trim();
    } else if (currentStep === 4) {
      const isFresher = document.getElementById("exp-fresher") ? document.getElementById("exp-fresher").checked : true;
      applyData.experience.isFresher = isFresher;
      if (!isFresher) {
        const compEl = document.getElementById("step-exp-company");
        const roleEl = document.getElementById("step-exp-role");
        const yrsEl = document.getElementById("step-exp-years");
        const descEl = document.getElementById("step-exp-desc");
        if (compEl) applyData.experience.company = compEl.value.trim();
        if (roleEl) applyData.experience.role = roleEl.value.trim();
        if (yrsEl) applyData.experience.years = yrsEl.value.trim();
        if (descEl) applyData.experience.description = descEl.value.trim();
      }
    } else if (currentStep === 5) {
      const uploader = document.getElementById("step-resume-upload");
      if (uploader && uploader.files.length > 0) {
        applyData.resumeName = uploader.files[0].name;
      }
    } else if (currentStep === 6) {
      const clEl = document.getElementById("step-coverletter");
      if (clEl) applyData.coverLetter = clEl.value.trim();
    }
  }

  function renderStep(job) {
    const container = document.getElementById("seeker-apply-card");
    let stepContent = "";

    // Stepper header definition
    const stepsMeta = [
      { num: 1, label: "1. Personal Info" },
      { num: 2, label: "2. Education" },
      { num: 3, label: "3. Skills" },
      { num: 4, label: "4. Experience" },
      { num: 5, label: "5. Resume" },
      { num: 6, label: "6. Cover Letter" },
      { num: 7, label: "7. Review" }
    ];

    const stepperHeader = `
      <div class="d-flex justify-content-between mb-4 flex-wrap gap-2 text-center" style="font-size:0.75rem;">
        ${stepsMeta.map(s => {
          let badgeClass = "badge p-2 border stepper-step-badge ";
          let icon = "";
          const isDone = checkStepValidity(s.num, applyData).isValid;

          if (currentStep === s.num) {
            badgeClass += "bg-primary text-white shadow-sm fw-bold stepper-step-active";
          } else if (isDone) {
            badgeClass += "bg-success-subtle text-success border-success";
            icon = '<i class="bi bi-check-circle-fill me-1"></i>';
          } else if (s.num > currentStep) {
            badgeClass += "bg-light text-muted border stepper-step-locked";
          } else {
            badgeClass += "bg-light text-dark border";
          }
          return `<span class="${badgeClass}" data-step="${s.num}" role="button">${icon}${s.label}</span>`;
        }).join("")}
      </div>
    `;

    if (currentStep === 1) {
      stepContent = `
        <h5 class="fw-bold mb-3">Step 1 — Personal Information</h5>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Full Name <span class="text-danger">*</span></label>
            <input type="text" id="step-name" class="form-control form-control-premium" value="${applyData.personalInfo.name || ''}" placeholder="e.g. John Doe" required>
            <div class="invalid-feedback">Full name is required (minimum 2 characters).</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Contact Email <span class="text-danger">*</span></label>
            <input type="email" id="step-email" class="form-control form-control-premium bg-light" value="${applyData.personalInfo.email || ''}" readonly required>
            <div class="invalid-feedback">A valid contact email is required.</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Phone Number <span class="text-danger">*</span></label>
            <input type="tel" id="step-phone" class="form-control form-control-premium" value="${applyData.personalInfo.phone || ''}" placeholder="e.g. 9876543210" required>
            <div class="invalid-feedback">Please enter a valid phone number (at least 10 digits).</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Age <span class="text-danger">*</span></label>
            <input type="number" id="step-age" class="form-control form-control-premium" value="${applyData.personalInfo.age || ''}" placeholder="e.g. 23" min="16" max="99" required>
            <div class="invalid-feedback">Please enter a valid age between 16 and 99.</div>
          </div>
          <div class="col-12">
            <label class="form-label small text-muted fw-semibold">City <span class="text-danger">*</span></label>
            <input type="text" id="step-city" class="form-control form-control-premium" value="${applyData.personalInfo.city || ''}" placeholder="e.g. Bangalore" required>
            <div class="invalid-feedback">City is required.</div>
          </div>
        </div>
      `;
    } else if (currentStep === 2) {
      stepContent = `
        <h5 class="fw-bold mb-3">Step 2 — Education Credentials</h5>
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Highest Qualification <span class="text-danger">*</span></label>
            <input type="text" id="step-hq" class="form-control form-control-premium" value="${applyData.education.highestQualification || ''}" placeholder="e.g. MCA, BTech, BSc" required>
            <div class="invalid-feedback">Highest qualification is required (e.g. MCA, BTech).</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Degree / Course <span class="text-danger">*</span></label>
            <input type="text" id="step-degree" class="form-control form-control-premium" value="${applyData.education.degree || ''}" placeholder="e.g. Master of Computer Applications" required>
            <div class="invalid-feedback">Degree / Course title is required.</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Specialization <span class="text-danger">*</span></label>
            <input type="text" id="step-spec" class="form-control form-control-premium" value="${applyData.education.specialization || ''}" placeholder="e.g. Computer Science" required>
            <div class="invalid-feedback">Specialization is required.</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">College / University <span class="text-danger">*</span></label>
            <input type="text" id="step-college" class="form-control form-control-premium" value="${applyData.education.college || ''}" placeholder="e.g. Kristu Jayanti College" required>
            <div class="invalid-feedback">College or university name is required.</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Graduation Year <span class="text-danger">*</span></label>
            <input type="number" id="step-gradyear" class="form-control form-control-premium" value="${applyData.education.graduationYear || ''}" placeholder="e.g. 2026" min="1970" max="2035" required>
            <div class="invalid-feedback">Valid graduation year is required (1970 - 2035).</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Percentage / CGPA <span class="text-danger">*</span></label>
            <input type="text" id="step-gpa" class="form-control form-control-premium" value="${applyData.education.gpa || ''}" placeholder="e.g. 8.5 CGPA or 82%" required>
            <div class="invalid-feedback">Percentage or CGPA is required.</div>
          </div>
        </div>
      `;
    } else if (currentStep === 3) {
      stepContent = `
        <h5 class="fw-bold mb-3">Step 3 — Professional Skills</h5>
        <div class="row g-3">
          <div class="col-12">
            <label class="form-label small text-muted fw-semibold">Technical Skills (Comma-separated) <span class="text-danger">*</span></label>
            <input type="text" id="step-tech-skills" class="form-control form-control-premium" value="${applyData.skills.technical || ''}" placeholder="e.g. Java, Python, SQL, HTML" required>
            <div class="invalid-feedback">Technical skills are required (e.g. Java, Python, SQL).</div>
          </div>
          <div class="col-12">
            <label class="form-label small text-muted fw-semibold">Soft Skills (Comma-separated) <span class="text-danger">*</span></label>
            <input type="text" id="step-soft-skills" class="form-control form-control-premium" value="${applyData.skills.soft || ''}" placeholder="e.g. Communication, Teamwork" required>
            <div class="invalid-feedback">Soft skills are required (e.g. Communication, Teamwork).</div>
          </div>
        </div>
      `;
    } else if (currentStep === 4) {
      const isFr = applyData.experience.isFresher;
      stepContent = `
        <h5 class="fw-bold mb-3">Step 4 — Experience</h5>
        <div class="mb-3">
          <label class="form-label small text-muted fw-semibold d-block">Experience Status <span class="text-danger">*</span></label>
          <div class="form-check form-check-inline">
            <input class="form-check-input exp-radio" type="radio" name="expStatus" id="exp-fresher" value="fresher" ${isFr ? 'checked' : ''}>
            <label class="form-check-label" for="exp-fresher">Fresher</label>
          </div>
          <div class="form-check form-check-inline">
            <input class="form-check-input exp-radio" type="radio" name="expStatus" id="exp-experienced" value="experienced" ${!isFr ? 'checked' : ''}>
            <label class="form-check-label" for="exp-experienced">Experienced</label>
          </div>
        </div>

        <div id="exp-details-panel" class="${isFr ? 'd-none' : ''} row g-3">
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Previous Company <span class="text-danger">*</span></label>
            <input type="text" id="step-exp-company" class="form-control form-control-premium" value="${applyData.experience.company || ''}" placeholder="e.g. Acme Tech Solutions">
            <div class="invalid-feedback">Previous company name is required.</div>
          </div>
          <div class="col-md-6">
            <label class="form-label small text-muted fw-semibold">Job Role <span class="text-danger">*</span></label>
            <input type="text" id="step-exp-role" class="form-control form-control-premium" value="${applyData.experience.role || ''}" placeholder="e.g. Frontend Developer">
            <div class="invalid-feedback">Job role / title is required.</div>
          </div>
          <div class="col-md-12">
            <label class="form-label small text-muted fw-semibold">Years of Experience <span class="text-danger">*</span></label>
            <input type="number" id="step-exp-years" class="form-control form-control-premium" value="${applyData.experience.years || ''}" placeholder="e.g. 2" min="0.1" step="0.5">
            <div class="invalid-feedback">Valid years of experience is required (e.g. 1 or 2.5).</div>
          </div>
          <div class="col-12">
            <label class="form-label small text-muted fw-semibold">Description <span class="text-danger">*</span></label>
            <textarea id="step-exp-desc" class="form-control form-control-premium" rows="3" placeholder="Describe your key responsibilities and achievements...">${applyData.experience.description || ''}</textarea>
            <div class="invalid-feedback">Experience description is required (minimum 10 characters).</div>
          </div>
        </div>
      `;
    } else if (currentStep === 5) {
      stepContent = `
        <h5 class="fw-bold mb-3">Step 5 — Selected Resume</h5>
        <div class="p-3 bg-light rounded border mb-3 d-flex align-items-center justify-content-between">
          <div class="d-flex align-items-center">
            <i class="bi bi-file-earmark-pdf text-danger fs-3 me-2"></i>
            <div>
              <span class="fw-bold d-block" id="apply-selected-resume-label">${applyData.resumeName || 'No resume uploaded yet'}</span>
              <small class="text-muted" id="resume-status-badge">${applyData.resumeName ? 'Attached and ready for submission' : 'Please upload a resume file below'}</small>
            </div>
          </div>
          <span class="badge ${applyData.resumeName ? 'bg-success text-white' : 'bg-warning text-dark'} px-2 py-1">
            ${applyData.resumeName ? '<i class="bi bi-check-circle me-1"></i>Attached' : 'Required'}
          </span>
        </div>
        <div class="mb-3">
          <label class="form-label small text-muted fw-semibold">Upload / Replace Resume <span class="text-danger">*</span></label>
          <input type="file" id="step-resume-upload" class="form-control form-control-premium" accept=".pdf,.doc,.docx">
          <div class="invalid-feedback" id="resume-error-msg">A resume document is required (.pdf, .doc, .docx).</div>
          <small class="text-muted d-block mt-1">Accepted formats: PDF, DOC, DOCX (Max 5MB)</small>
        </div>
      `;
    } else if (currentStep === 6) {
      stepContent = `
        <h5 class="fw-bold mb-3">Step 6 — Cover Letter</h5>
        <div class="mb-3">
          <label class="form-label small text-muted fw-semibold">Why are you interested in this position? <span class="text-danger">*</span> (minimum 20 characters)</label>
          <textarea id="step-coverletter" class="form-control form-control-premium" rows="6" placeholder="Express your skills alignment and career goals..." required minlength="20">${applyData.coverLetter || ''}</textarea>
          <div class="invalid-feedback">Cover letter is required (minimum 20 characters).</div>
          <div class="d-flex justify-content-between mt-1">
            <small class="text-muted">Explain why your qualifications match this opportunity.</small>
            <small id="coverletter-counter" class="${(applyData.coverLetter || '').length >= 20 ? 'text-success fw-semibold' : 'text-muted'}">${(applyData.coverLetter || '').length} / 20 characters (minimum 20)</small>
          </div>
        </div>
      `;
    } else if (currentStep === 7) {
      const expStr = applyData.experience.isFresher ? "Fresher" : `${applyData.experience.role} at ${applyData.experience.company} (${applyData.experience.years} Yrs)`;
      stepContent = `
        <h5 class="fw-bold text-center text-primary mb-3">APPLICATION REVIEW</h5>
        
        <div class="p-3 border rounded bg-light mb-4">
          <div class="row g-2 small">
            <div class="col-md-6"><strong>Position Target:</strong> ${job.title}</div>
            <div class="col-md-6"><strong>Hiring Enterprise:</strong> ${job.companyName}</div>
          </div>
        </div>

        <div class="d-flex flex-column gap-3 small">
          <div>
            <div class="d-flex justify-content-between align-items-center border-bottom pb-1">
              <h6 class="fw-bold text-muted text-uppercase mb-0" style="font-size:0.7rem;">Personal Info</h6>
              <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none edit-step-link" data-step="1">Edit</button>
            </div>
            <div class="row g-2 mt-1">
              <div class="col-6"><strong>Name:</strong> ${applyData.personalInfo.name}</div>
              <div class="col-6"><strong>Email:</strong> ${applyData.personalInfo.email}</div>
              <div class="col-6"><strong>Phone:</strong> ${applyData.personalInfo.phone}</div>
              <div class="col-6"><strong>Age:</strong> ${applyData.personalInfo.age}</div>
              <div class="col-6"><strong>Location:</strong> ${applyData.personalInfo.city}</div>
            </div>
          </div>

          <div>
            <div class="d-flex justify-content-between align-items-center border-bottom pb-1">
              <h6 class="fw-bold text-muted text-uppercase mb-0" style="font-size:0.7rem;">Education</h6>
              <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none edit-step-link" data-step="2">Edit</button>
            </div>
            <div class="mt-1">
              <div><strong>Qualification:</strong> ${applyData.education.highestQualification} - ${applyData.education.degree} (${applyData.education.graduationYear})</div>
              <div><strong>Specialization:</strong> ${applyData.education.specialization}</div>
              <div><strong>College / University:</strong> ${applyData.education.college}</div>
              <div><strong>Grade/CGPA:</strong> ${applyData.education.gpa}</div>
            </div>
          </div>

          <div>
            <div class="d-flex justify-content-between align-items-center border-bottom pb-1">
              <h6 class="fw-bold text-muted text-uppercase mb-0" style="font-size:0.7rem;">Skills</h6>
              <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none edit-step-link" data-step="3">Edit</button>
            </div>
            <div class="mt-1">
              <div><strong>Technical:</strong> ${applyData.skills.technical || 'None'}</div>
              <div><strong>Soft Skills:</strong> ${applyData.skills.soft || 'None'}</div>
            </div>
          </div>

          <div>
            <div class="d-flex justify-content-between align-items-center border-bottom pb-1">
              <h6 class="fw-bold text-muted text-uppercase mb-0" style="font-size:0.7rem;">Experience</h6>
              <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none edit-step-link" data-step="4">Edit</button>
            </div>
            <div class="mt-1">${expStr}</div>
          </div>

          <div>
            <div class="d-flex justify-content-between align-items-center border-bottom pb-1">
              <h6 class="fw-bold text-muted text-uppercase mb-0" style="font-size:0.7rem;">Resume Attachments</h6>
              <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none edit-step-link" data-step="5">Edit</button>
            </div>
            <div class="mt-1"><i class="bi bi-file-earmark-pdf text-danger"></i> ${applyData.resumeName}</div>
          </div>

          <div>
            <div class="d-flex justify-content-between align-items-center border-bottom pb-1">
              <h6 class="fw-bold text-muted text-uppercase mb-0" style="font-size:0.7rem;">Cover Letter</h6>
              <button type="button" class="btn btn-link btn-sm p-0 text-decoration-none edit-step-link" data-step="6">Edit</button>
            </div>
            <p class="text-muted italic bg-white p-2 rounded border mb-0 mt-1">${applyData.coverLetter}</p>
          </div>
        </div>
      `;
    }

    // Action buttons footer
    const navigationFooter = `
      <div class="d-flex justify-content-between mt-4 pt-3 border-top">
        <div>
          ${currentStep > 1 ? `<button type="button" class="btn btn-outline-secondary btn-sm" id="btn-apply-prev"><i class="bi bi-arrow-left me-1"></i>Back</button>` : ''}
        </div>
        <div>
          ${currentStep < 7 ? `<button type="button" class="btn btn-primary-premium btn-sm" id="btn-apply-next">Next Step <i class="bi bi-arrow-right ms-1"></i></button>` : `
            <button type="button" class="btn btn-outline-primary btn-sm me-2" id="btn-apply-edit"><i class="bi bi-pencil me-1"></i>Edit Application</button>
            <button type="button" class="btn btn-success btn-sm" id="btn-apply-submit"><i class="bi bi-check-circle-fill me-1"></i>Submit Application</button>
          `}
        </div>
      </div>
    `;

    container.innerHTML = `
      <h3 class="fw-bold mb-1">Vacancy Application Form</h3>
      <p class="text-muted mb-4">Job Connect application workflow for: <strong class="text-dark">${job.title}</strong> at <strong class="text-dark">${job.companyName}</strong></p>
      
      ${stepperHeader}
      <form id="step-apply-form" novalidate>
        ${stepContent}
        ${navigationFooter}
      </form>
    `;

    // Bind Fresher/Experienced toggle radio listeners
    if (currentStep === 4) {
      document.querySelectorAll(".exp-radio").forEach(r => {
        r.addEventListener("change", (e) => {
          const panel = document.getElementById("exp-details-panel");
          if (e.target.value === 'fresher') {
            panel.classList.add("d-none");
          } else {
            panel.classList.remove("d-none");
          }
        });
      });
    }

    // Bind Resume file upload listeners in Step 5
    if (currentStep === 5) {
      const resumeUpload = document.getElementById("step-resume-upload");
      if (resumeUpload) {
        resumeUpload.addEventListener("change", (e) => {
          const file = e.target.files[0];
          if (file) {
            const validExtensions = [".pdf", ".doc", ".docx"];
            const lowerName = file.name.toLowerCase();
            const hasValidExt = validExtensions.some(ext => lowerName.endsWith(ext));
            const errorEl = document.getElementById("resume-error-msg");
            const labelEl = document.getElementById("apply-selected-resume-label");
            const badgeEl = document.getElementById("resume-status-badge");

            if (!hasValidExt) {
              resumeUpload.classList.add("is-invalid");
              if (errorEl) {
                errorEl.textContent = "Only PDF, DOC, or DOCX documents are accepted.";
                errorEl.style.display = "block";
              }
              resumeUpload.value = "";
            } else {
              resumeUpload.classList.remove("is-invalid");
              resumeUpload.classList.add("is-valid");
              if (errorEl) errorEl.style.display = "none";
              applyData.resumeName = file.name;
              if (labelEl) labelEl.textContent = file.name;
              if (badgeEl) badgeEl.textContent = "Attached and ready for submission";
              showToast(`Resume "${file.name}" uploaded.`, "success");
            }
          }
        });
      }
    }

    // Bind live typing and input listeners to remove .is-invalid as user fixes errors
    const formEl = document.getElementById("step-apply-form");
    if (formEl) {
      formEl.addEventListener("submit", (e) => {
        e.preventDefault();
        if (currentStep < 7) {
          const nextBtn = document.getElementById("btn-apply-next");
          if (nextBtn) nextBtn.click();
        } else {
          const submitBtn = document.getElementById("btn-apply-submit");
          if (submitBtn) submitBtn.click();
        }
      });

      formEl.querySelectorAll("input, textarea, select").forEach(input => {
        input.addEventListener("input", () => {
          if (input.classList.contains("is-invalid")) {
            if (input.value.trim().length > 0) {
              input.classList.remove("is-invalid");
              const feedback = input.parentElement.querySelector(".invalid-feedback") || input.nextElementSibling;
              if (feedback && feedback.classList.contains("invalid-feedback")) {
                feedback.style.display = "none";
              }
            }
          }

          if (input.id === "step-coverletter") {
            const counter = document.getElementById("coverletter-counter");
            const len = input.value.trim().length;
            if (counter) {
              counter.textContent = `${len} / 20 characters (minimum 20)`;
              if (len >= 20) {
                counter.className = "text-success fw-semibold";
                input.classList.remove("is-invalid");
                input.classList.add("is-valid");
                const feedback = input.parentElement.querySelector(".invalid-feedback");
                if (feedback) feedback.style.display = "none";
              } else {
                counter.className = "text-muted";
                input.classList.remove("is-valid");
              }
            }
          }
        });
      });
    }

    // Bind Stepper Header badge navigation with guard checks
    container.querySelectorAll(".stepper-step-badge").forEach(badge => {
      badge.addEventListener("click", () => {
        const targetStep = parseInt(badge.getAttribute("data-step"));
        if (isNaN(targetStep) || targetStep === currentStep) return;

        if (targetStep < currentStep) {
          saveCurrentStepDataSilently();
          currentStep = targetStep;
          renderStep(job);
          return;
        }

        // Trying to advance: validate current step first
        const currentValid = validateActiveStepDom(currentStep);
        if (!currentValid) {
          showToast("Please fill all required fields in the current step first.", "danger");
          return;
        }

        // Validate intermediate steps before targetStep
        for (let s = 1; s < targetStep; s++) {
          const check = checkStepValidity(s, applyData);
          if (!check.isValid) {
            showToast(`Please complete Step ${s} before proceeding to Step ${targetStep}.`, "warning");
            currentStep = s;
            renderStep(job);
            setTimeout(() => validateActiveStepDom(s), 50);
            return;
          }
        }

        currentStep = targetStep;
        renderStep(job);
      });
    });

    // Bind Step 7 inline edit links
    container.querySelectorAll(".edit-step-link").forEach(link => {
      link.addEventListener("click", () => {
        const stepToGo = parseInt(link.getAttribute("data-step"));
        if (!isNaN(stepToGo)) {
          currentStep = stepToGo;
          renderStep(job);
        }
      });
    });

    // Bind Actions
    const nextBtn = document.getElementById("btn-apply-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        const isValid = validateActiveStepDom(currentStep);
        if (!isValid) {
          showToast("Please fill all required fields in this step before proceeding.", "danger");
          return;
        }
        currentStep++;
        renderStep(job);
        window.scrollTo({ top: 100, behavior: "smooth" });
      });
    }

    const prevBtn = document.getElementById("btn-apply-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        saveCurrentStepDataSilently();
        currentStep--;
        renderStep(job);
      });
    }

    const editBtn = document.getElementById("btn-apply-edit");
    if (editBtn) {
      editBtn.addEventListener("click", () => {
        currentStep = 1;
        renderStep(job);
      });
    }

    const submitBtn = document.getElementById("btn-apply-submit");
    if (submitBtn) {
      submitBtn.addEventListener("click", () => {
        // Enforce full completeness check across all steps 1 to 6
        for (let s = 1; s <= 6; s++) {
          const check = checkStepValidity(s, applyData);
          if (!check.isValid) {
            const stepNames = ["Personal Information", "Education", "Skills", "Experience", "Resume", "Cover Letter"];
            showToast(`Application incomplete: Please complete Step ${s} (${stepNames[s - 1]}).`, "danger");
            currentStep = s;
            renderStep(job);
            setTimeout(() => {
              validateActiveStepDom(s);
            }, 60);
            return;
          }
        }

        // Proceed to submit when fully valid
        const success = JobConnectAPI.applyForJob(job.id, applyData.coverLetter, applyData.resumeName, applyData);
        if (success.success) {
          window.showAlert(`Application submitted successfully.<br>Application ID: <strong>${success.application.id}</strong>`, "success", () => {
            window.location.href = "./applications.html";
          });
        } else {
          showToast(success.message || "Submitting application failed.", "danger");
        }
      });
    }
  }

  // ==========================================
  // STUDENT APPLICATIONS HISTORY
  // ==========================================
  function initStudentApplicationsHistory() {
    const tbody = document.getElementById("seeker-apps-table-body");
    const apps = JobConnectAPI.getApplications();

    if (apps.length === 0) {
      tbody.innerHTML = '<tr><td colspan="5" class="text-center text-muted py-4">No submitted applications. <a href="./jobs.html">Search open vacancies</a></td></tr>';
      return;
    }

    tbody.innerHTML = apps.map(app => {
      const job = JobConnectAPI.getJob(app.jobId) || { title: "Deleted Position", companyName: "Unknown" };
      let badge = 'status-applied';
      if (app.status === 'Under Review') badge = 'status-under-review';
      if (app.status === 'Shortlisted') badge = 'status-shortlisted';
      if (app.status === 'Rejected') badge = 'status-rejected';
      if (app.status === 'Selected') badge = 'status-selected';

      const interview = JobConnectAPI.getInterviewByAppId(app.id);

      return `
        <tr class="${app.status === 'Shortlisted' ? 'table-success bg-opacity-25' : ''}">
          <td>
            <div class="fw-semibold text-dark">${job.title}</div>
            <small class="text-muted"><i class="bi bi-building"></i> ${job.companyName}</small>
            ${app.status === 'Shortlisted' ? '<div class="mt-1"><span class="badge bg-success small"><i class="bi bi-patch-check-fill"></i> Shortlisted Candidate</span></div>' : ''}
          </td>
          <td>${app.appliedDate}</td>
          <td>
            <span class="badge-status ${badge}">${app.status}</span>
            ${interview ? `
              <div class="mt-2 p-2 bg-light rounded border small">
                <div class="fw-bold text-primary"><i class="bi bi-camera-video-fill"></i> ${interview.roundTitle}</div>
                <div class="text-muted" style="font-size:0.75rem;"><i class="bi bi-calendar-event"></i> ${interview.date} at ${interview.time}</div>
                <div class="text-muted" style="font-size:0.75rem;"><i class="bi bi-key"></i> Code: <code>${interview.meetingLink}</code></div>
                <a href="../video-call.html?room=${interview.meetingLink}&appId=${app.id}" class="btn btn-sm btn-success text-white py-1 px-3 mt-1 w-100 fw-bold" style="font-size:0.78rem;">
                  <i class="bi bi-camera-video-fill me-1"></i> Join Video Call
                </a>
              </div>
            ` : ''}
          </td>
          <td>
            <button class="btn btn-sm btn-link p-0 text-decoration-none text-primary student-preview-resume-btn" data-app-id="${app.id}">
              <i class="bi bi-file-earmark-pdf text-danger"></i> <span class="small fw-semibold">${app.resumeName || 'Resume.pdf'}</span>
            </button>
          </td>
          <td>
            <div class="d-flex flex-wrap gap-1">
              <button class="btn btn-sm btn-outline-primary py-1 px-2 student-preview-resume-btn" data-app-id="${app.id}" title="Preview Resume"><i class="bi bi-file-earmark-person"></i> Resume</button>
              <a href="./job-details.html?id=${app.jobId}" class="btn btn-sm btn-outline-premium py-1 px-2"><i class="bi bi-eye"></i> Job</a>
              ${interview ? `<a href="../video-call.html?room=${interview.meetingLink}&appId=${app.id}" class="btn btn-sm btn-success text-white py-1 px-2" title="Join Video Call"><i class="bi bi-camera-video-fill"></i> Call</a>` : ''}
              <button class="btn btn-sm btn-outline-danger py-1 px-2 withdraw-btn" data-app-id="${app.id}" title="Withdraw Application"><i class="bi bi-trash"></i></button>
            </div>
          </td>
        </tr>
      `;
    }).join("");

    // Bind Resume Preview
    tbody.querySelectorAll(".student-preview-resume-btn").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const appId = btn.getAttribute("data-app-id");
        window.openResumeModal(appId);
      });
    });

    tbody.addEventListener("click", (e) => {
      const btn = e.target.closest(".withdraw-btn");
      if (btn) {
        const appId = btn.getAttribute("data-app-id");
        if (confirm("Are you sure you want to withdraw this application? This action cannot be undone.")) {
          JobConnectAPI.deleteApplication(appId);
          showToast("Application withdrawn successfully.");
          initStudentApplicationsHistory(); // refresh
        }
      }
    });
  }

  // ==========================================
  // STUDENT SAVED JOBS LIST
  // ==========================================
  function initStudentSavedJobs() {
    const grid = document.getElementById("seeker-saved-jobs-grid");
    const savedIds = JobConnectAPI.getSavedJobIds();

    if (savedIds.length === 0) {
      grid.innerHTML = '<div class="col-12 text-center text-muted py-4">No bookmarked vacancies. Bookmark jobs from search cards to review them here.</div>';
      return;
    }

    const savedJobs = savedIds.map(id => JobConnectAPI.getJob(id)).filter(j => j && j.active);

    grid.innerHTML = savedJobs.map(job => {
      const comp = JobConnectAPI.getCompany(job.companyId) || { name: job.companyName, logo: "🏢" };

      return `
        <div class="col-md-6 col-lg-4">
          <div class="card card-premium p-4 d-flex flex-column h-100 justify-content-between">
            <div>
              <div class="d-flex justify-content-between align-items-start mb-3">
                <span class="fs-1 bg-light p-2 rounded-3">${comp.logo}</span>
                <button class="btn btn-sm btn-link p-0 text-danger unsave-saved-btn" data-job-id="${job.id}">
                  <i class="bi bi-bookmark-dash-fill fs-5"></i>
                </button>
              </div>
              <h5 class="fw-bold mb-1"><a href="./job-details.html?id=${job.id}" class="text-dark hover-primary">${job.title}</a></h5>
              <p class="text-muted small mb-2">${comp.name} &bull; ${job.location}</p>
              <div class="d-flex flex-wrap gap-1 mb-2">
                <span class="badge bg-light text-dark border small">${job.type}</span>
                <span class="badge bg-light text-dark border small">${job.salary}</span>
              </div>
            </div>
            
            <div class="mt-4 pt-3 border-top d-flex gap-2">
              <a href="./job-details.html?id=${job.id}" class="btn btn-sm btn-outline-premium w-50">Details</a>
              <a href="./apply.html?id=${job.id}" class="btn btn-sm btn-primary-premium w-50">Apply Now</a>
            </div>
          </div>
        </div>
      `;
    }).join("");

    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".unsave-saved-btn");
      if (btn) {
        const jobId = btn.getAttribute("data-job-id");
        JobConnectAPI.toggleSaveJob(jobId);
        showToast("Bookmark removed.");
        initStudentSavedJobs();
      }
    });
  }

  // ==========================================
  // STUDENT PROFILE EDITOR
  // ==========================================
  function initStudentProfile() {
    const nameEl = document.getElementById("seeker-profile-name");
    if (nameEl) nameEl.innerText = currUser.name || currUser.username || "Student";

    const subEl = document.getElementById("seeker-profile-subtitle");
    if (subEl) subEl.innerText = currUser.title || "Student Seeker";

    const avEl = document.getElementById("seeker-profile-avatar");
    if (avEl) avEl.src = currUser.avatar;

    const resEl = document.getElementById("seeker-profile-resume-name");
    if (resEl) resEl.innerText = currUser.resume || "No resume uploaded";

    const nameInput = document.getElementById("input-sk-name");
    if (nameInput) nameInput.value = currUser.name || currUser.username || "";
    document.getElementById("input-sk-title").value = currUser.title || "";
    document.getElementById("input-sk-avatar").value = currUser.avatar || "";
    document.getElementById("input-sk-email").value = currUser.email;
    document.getElementById("input-sk-phone").value = currUser.phone || "";

    // Detailed profile fields
    const dobInput = document.getElementById("input-sk-dob");
    dobInput.value = currUser.dob || "";
    
    // Restrict Date of Birth to today or past dates only (2026-10-08)
    const todayStr = JobConnectAPI.getTodayDate ? JobConnectAPI.getTodayDate() : '2026-10-08';
    dobInput.max = todayStr;
    dobInput.addEventListener("change", () => {
      if (dobInput.value && dobInput.value > todayStr) {
        window.showAlert("Date of birth cannot be in the future. Please select a valid past date.", "warning");
        dobInput.value = todayStr;
      }
    });

    document.getElementById("input-sk-age").value = currUser.age || "";
    document.getElementById("input-sk-gender").value = currUser.gender || "Male";
    document.getElementById("input-sk-city").value = currUser.city || "";
    document.getElementById("input-sk-state").value = currUser.state || "";
    document.getElementById("input-sk-address").value = currUser.address || "";

    // Education subfields
    document.getElementById("input-sk-edu-hq").value = currUser.education?.highestQualification || "";
    document.getElementById("input-sk-edu-degree").value = currUser.education?.degree || "";
    document.getElementById("input-sk-edu-spec").value = currUser.education?.specialization || "";
    document.getElementById("input-sk-edu-college").value = currUser.education?.college || "";
    document.getElementById("input-sk-edu-year").value = currUser.education?.graduationYear || "";
    document.getElementById("input-sk-edu-gpa").value = currUser.education?.gpa || "";

    // Skills
    document.getElementById("input-sk-skills-tech").value = currUser.technicalSkills || "";
    document.getElementById("input-sk-skills-soft").value = currUser.softSkills || "";

    // Experience Info
    const isFresher = currUser.experience ? currUser.experience.isFresher : true;
    if (isFresher) {
      document.getElementById("profile-exp-fresher").checked = true;
      document.getElementById("profile-exp-details-panel").classList.add("d-none");
    } else {
      document.getElementById("profile-exp-experienced").checked = true;
      document.getElementById("profile-exp-details-panel").classList.remove("d-none");
    }

    document.getElementById("input-sk-exp-company").value = currUser.experience?.company || "";
    document.getElementById("input-sk-exp-role").value = currUser.experience?.role || "";
    document.getElementById("input-sk-exp-years").value = currUser.experience?.years || "";
    document.getElementById("input-sk-exp-desc").value = currUser.experience?.description || "";

    document.getElementById("profile-exp-fresher").addEventListener("change", () => {
      document.getElementById("profile-exp-details-panel").classList.add("d-none");
    });
    document.getElementById("profile-exp-experienced").addEventListener("change", () => {
      document.getElementById("profile-exp-details-panel").classList.remove("d-none");
    });

    const form = document.getElementById("seeker-profile-form");
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      let valid = true;
      const name = document.getElementById("input-sk-name");
      const title = document.getElementById("input-sk-title");
      const fileInput = document.getElementById("input-sk-resume");

      if (!name.value.trim()) { name.classList.add("is-invalid"); valid = false; } else name.classList.remove("is-invalid");
      if (!title.value.trim()) { title.classList.add("is-invalid"); valid = false; } else title.classList.remove("is-invalid");
      if (dobInput && dobInput.value && dobInput.value > todayStr) {
        dobInput.classList.add("is-invalid");
        window.showAlert("Date of birth cannot be in the future. Please select a valid birth date.", "danger");
        valid = false;
      } else if (dobInput) {
        dobInput.classList.remove("is-invalid");
      }

      if (!valid) return;

      const updatedResume = fileInput.files.length > 0 ? fileInput.files[0].name : currUser.resume;
      const isFresherChecked = document.getElementById("profile-exp-fresher").checked;

      const profile = {
        ...currUser,
        name: name.value.trim(),
        title: title.value.trim(),
        avatar: document.getElementById("input-sk-avatar").value.trim(),
        phone: document.getElementById("input-sk-phone").value.trim(),
        dob: document.getElementById("input-sk-dob").value,
        age: parseInt(document.getElementById("input-sk-age").value) || "",
        gender: document.getElementById("input-sk-gender").value,
        city: document.getElementById("input-sk-city").value.trim(),
        state: document.getElementById("input-sk-state").value.trim(),
        address: document.getElementById("input-sk-address").value.trim(),
        education: {
          highestQualification: document.getElementById("input-sk-edu-hq").value.trim(),
          degree: document.getElementById("input-sk-edu-degree").value.trim(),
          specialization: document.getElementById("input-sk-edu-spec").value.trim(),
          college: document.getElementById("input-sk-edu-college").value.trim(),
          graduationYear: document.getElementById("input-sk-edu-year").value.trim(),
          gpa: document.getElementById("input-sk-edu-gpa").value.trim()
        },
        technicalSkills: document.getElementById("input-sk-skills-tech").value.trim(),
        softSkills: document.getElementById("input-sk-skills-soft").value.trim(),
        experience: {
          isFresher: isFresherChecked,
          company: isFresherChecked ? "" : document.getElementById("input-sk-exp-company").value.trim(),
          role: isFresherChecked ? "" : document.getElementById("input-sk-exp-role").value.trim(),
          years: isFresherChecked ? "" : document.getElementById("input-sk-exp-years").value.trim(),
          description: isFresherChecked ? "" : document.getElementById("input-sk-exp-desc").value.trim()
        },
        resume: updatedResume
      };

      const success = JobConnectAPI.updateCurrentUser(profile);
      if (success) {
        alert("Student profile details updated successfully.");
        window.location.reload();
      } else {
        alert("Failed to update profile.");
      }
    });

    // Remove resume attachment trigger
    const removeResumeBtn = document.getElementById("btn-profile-remove-resume");
    if (removeResumeBtn) {
      removeResumeBtn.addEventListener("click", () => {
        if (confirm("Are you sure you want to remove your resume?")) {
          const profile = { ...currUser, resume: "" };
          JobConnectAPI.updateCurrentUser(profile);
          showToast("Resume removed.");
          window.location.reload();
        }
      });
    }
  }

})();
