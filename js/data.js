// JobConnect Central Mock Database State Management (js/data.js)

(function() {
  const INITIAL_COMPANIES = [
    {
      id: "stripe",
      name: "Stripe",
      logo: "💳",
      industry: "Fintech & Payments",
      size: "5,000 - 10,000",
      location: "San Francisco, CA",
      website: "https://stripe.com",
      description: "Stripe is a suite of APIs powering online payment processing and commerce solutions for internet businesses of all sizes."
    },
    {
      id: "google",
      name: "Google",
      logo: "🔍",
      industry: "Tech & Search",
      size: "100,000+",
      location: "Mountain View, CA",
      website: "https://google.com",
      description: "Google specializes in Internet-related services and products, which include online advertising technologies, search engine, cloud computing, software, and hardware."
    },
    {
      id: "canva",
      name: "Canva",
      logo: "🎨",
      industry: "Design & Creative",
      size: "2,000 - 5,000",
      location: "Sydney, Australia",
      website: "https://canva.com",
      description: "Canva is a graphic design platform used to create social media graphics, presentations, posters, documents and other visual content."
    },
    {
      id: "vercel",
      name: "Vercel",
      logo: "▲",
      industry: "Cloud Infrastructure",
      size: "500 - 1,000",
      location: "Remote (Global)",
      website: "https://vercel.com",
      description: "Vercel provides the developer experience and infrastructure to deploy web projects instantly and scale them automatically."
    },
    {
      id: "microsoft",
      name: "Microsoft",
      logo: "💻",
      industry: "Software & Enterprise",
      size: "150,000+",
      location: "Redmond, WA",
      website: "https://microsoft.com",
      description: "Microsoft is a leading developer of personal-computer software, systems, and applications, expanding globally into Azure cloud technologies."
    },
    {
      id: "netflix",
      name: "Netflix",
      logo: "🍿",
      industry: "Entertainment & Streaming",
      size: "10,000+",
      location: "Los Gatos, CA",
      website: "https://netflix.com",
      description: "Netflix is the world's leading streaming entertainment service with hundreds of millions of paid memberships in over 190 countries."
    },
    {
      id: "apple",
      name: "Apple",
      logo: "🍏",
      industry: "Consumer Electronics",
      size: "100,000+",
      location: "Cupertino, CA",
      website: "https://apple.com",
      description: "Apple designs consumer electronics, computer software, and online services. Famous for iPhone, Mac, iPad, and iOS software."
    },
    {
      id: "github",
      name: "GitHub",
      logo: "🐙",
      industry: "Software Development",
      size: "2,000 - 5,000",
      location: "San Francisco, CA",
      website: "https://github.com",
      description: "GitHub is the developer platform where millions of developers write code, manage deployments, and collaborate on open-source software."
    },
    {
      id: "meta",
      name: "Meta",
      logo: "♾️",
      industry: "Social Media & VR",
      size: "50,000 - 100,000",
      location: "Menlo Park, CA",
      website: "https://meta.com",
      description: "Meta builds technologies that help people connect, find communities, and grow businesses across Facebook, Instagram, and WhatsApp."
    }
  ];

  const INITIAL_JOBS = [
    {
      id: 1,
      title: "Senior React Engineer",
      companyId: "stripe",
      companyName: "Stripe",
      location: "San Francisco, CA",
      salary: "$140k - $165k",
      experience: "5+ Years",
      type: "Remote",
      postedDate: "2026-08-01",
      description: "We are seeking a React specialist to optimize and build components for the merchant dashboard. You will write robust codebase models, improve page performance, and ensure layout accessibility.",
      requirements: "React, TypeScript, CSS Grid/Flexbox, SPA architectures, testing libraries.",
      responsibilities: "Develop responsive merchant features, optimize web core vitals, implement accessible patterns.",
      preferredQualifications: "Bachelor's/Master's in CS, experience with fintech applications, UI engineering passion.",
      preferredSkills: "Next.js, Tailwind CSS, Jest, Cypress, Playwright.",
      aboutCompany: "Stripe powers payments and modern checkout UI for the web, handling billions of dollars in daily transactions.",
      deadline: "2026-09-15",
      active: true
    },
    {
      id: 2,
      title: "Junior Java Developer",
      companyId: "microsoft",
      companyName: "Microsoft",
      location: "Redmond, WA",
      salary: "$85k - $110k",
      experience: "1-2 Years",
      type: "Full Time",
      postedDate: "2026-08-03",
      description: "Join the Azure Developer SDK team. You will write clear object-oriented code in Java, help build JUnit test scripts, write API templates, and coordinate with senior developers.",
      requirements: "Java 17, Spring Boot fundamentals, REST APIs, Git, JUnit testing.",
      responsibilities: "Write REST controllers, support core testing modules, integrate maven/gradle configurations.",
      preferredQualifications: "MCA or BE/BTech in Computer Science/IT, basic understanding of cloud service architectures.",
      preferredSkills: "Spring Data JPA, Hibernate, MySQL, Docker, Kubernetes.",
      aboutCompany: "Microsoft Azure builds the tools of tomorrow's cloud infrastructure, supporting millions of services globally.",
      deadline: "2026-09-10",
      active: true
    },
    {
      id: 3,
      title: "UI/UX Design Intern",
      companyId: "canva",
      companyName: "Canva",
      location: "Sydney, Australia",
      salary: "$40k - $55k",
      experience: "Fresher",
      type: "Internship",
      postedDate: "2026-08-05",
      description: "We are seeking a graphic design intern eager to learn. You will assist in building templates, participate in prototyping iterations, and compile UI style guidelines in Figma.",
      requirements: "Figma experience, visual layout design sense, basic interaction principles.",
      responsibilities: "Prepare layout wireframes, design vector illustration presets, support styling templates compilation.",
      preferredQualifications: "Visual arts degree or certification, strong portfolio of interface mockups.",
      preferredSkills: "Figma, Adobe Illustrator, Photoshop, basic CSS layout understanding.",
      aboutCompany: "Canva makes visual graphics and digital templates creation open and accessible to everyone around the world.",
      deadline: "2026-09-05",
      active: true
    },
    {
      id: 4,
      title: "Python DevOps Specialist",
      companyId: "vercel",
      companyName: "Vercel",
      location: "Remote (Global)",
      salary: "$130k - $150k",
      experience: "3-5 Years",
      type: "Contract",
      postedDate: "2026-08-07",
      description: "Build deployment pipeline automations, monitor server nodes, and optimize containerization setups using Docker and Terraform scripts.",
      requirements: "Python, Docker, Terraform, CI/CD pipelines, AWS/GCP architecture.",
      responsibilities: "Configure deployment scripts, monitor production latency, optimize server resources.",
      preferredQualifications: "DevOps certifications, solid background in cloud automation, Linux scripting expertise.",
      preferredSkills: "GitHub Actions, AWS ECS, GCP Cloud Run, Prometheus, Grafana.",
      aboutCompany: "Vercel powers serverless hosting and developer deployment experiences for advanced web frameworks.",
      deadline: "2026-09-30",
      active: true
    },
    {
      id: 5,
      title: "Cloud Support Architect",
      companyId: "google",
      companyName: "Google",
      location: "Mountain View, CA",
      salary: "$120k - $140k",
      experience: "3-5 Years",
      type: "Hybrid",
      postedDate: "2026-08-09",
      description: "Coordinate with cloud enterprise clients to resolve deployment roadblocks, configure networking policies, and optimize resource billing structures.",
      requirements: "Networking protocols, Google Cloud Platform (GCP) or AWS credentials, Linux systems.",
      responsibilities: "Support client cloud architectures, resolve pipeline issues, optimize storage tiers.",
      preferredQualifications: "GCP Cloud Architect certification, excellent technical troubleshooting skills.",
      preferredSkills: "Kubernetes, Istio Service Mesh, BigQuery, Cloud Security protocols.",
      aboutCompany: "Google Cloud Platform provides secure, scalable data analytics and storage solutions globally.",
      deadline: "2026-09-20",
      active: true
    },
    {
      id: 6,
      title: "Senior Python Platform Engineer",
      companyId: "netflix",
      companyName: "Netflix",
      location: "Los Gatos, CA",
      salary: "$180k - $220k",
      experience: "5+ Years",
      type: "Full Time",
      postedDate: "2026-08-11",
      description: "Optimize streaming data pipeline pipelines, manage distributed cached structures, and scale microservices configurations.",
      requirements: "Python, Django/FastAPI, Apache Kafka, Redis, Distributed Systems.",
      responsibilities: "Develop real-time streaming tools, manage cloud data lakes, support performance reviews.",
      preferredQualifications: "BS/MS in Computer Science or similar with extensive platform experience.",
      preferredSkills: "AWS, Kubernetes, PySpark, Cassandra.",
      aboutCompany: "Netflix provides entertainment and videos to hundreds of millions of users simultaneously.",
      deadline: "2026-09-25",
      active: true
    },
    {
      id: 7,
      title: "iOS Product Developer",
      companyId: "apple",
      companyName: "Apple",
      location: "Cupertino, CA",
      salary: "$150k - $175k",
      experience: "3-5 Years",
      type: "Hybrid",
      postedDate: "2026-08-12",
      description: "Help build the next generation of visual interface components for core iOS system applications.",
      requirements: "Swift, SwiftUI, UIKit, CoreData, Apple Human Interface Guidelines.",
      responsibilities: "Code iOS core UI layouts, optimize animations performance, manage system APIs integrations.",
      preferredQualifications: "Experience launching consumer iOS applications in the App Store.",
      preferredSkills: "Combine, XCTest, Git, Objective-C.",
      aboutCompany: "Apple crafts consumer-focused hardware and software architectures that define modern mobility.",
      deadline: "2026-10-01",
      active: true
    },
    {
      id: 8,
      title: "Frontend Engineer - UI Library",
      companyId: "github",
      companyName: "GitHub",
      location: "San Francisco, CA",
      salary: "$130k - $155k",
      experience: "3-5 Years",
      type: "Remote",
      postedDate: "2026-08-14",
      description: "Maintain and improve the open-source Primer Design System components, documentation, and theme support.",
      requirements: "JavaScript/TypeScript, React, CSS-in-JS, Semantic HTML, Web Accessibility.",
      responsibilities: "Build accessible frontend packages, write guidelines, review team pull requests.",
      preferredQualifications: "History of open-source contributions and accessible UI system design.",
      preferredSkills: "Stitches, styled-components, Jest, Storybook.",
      aboutCompany: "GitHub provides software repository hosting, version controls, and developer workflows tools.",
      deadline: "2026-09-18",
      active: true
    },
    {
      id: 9,
      title: "Graduate Software Engineer",
      companyId: "microsoft",
      companyName: "Microsoft",
      location: "Bangalore, India",
      salary: "₹18L - ₹24L",
      experience: "Fresher",
      type: "Full Time",
      postedDate: "2026-08-15",
      description: "A vacancy for fresh computer science graduates. You will undergo rotation across cloud dev, web tools, and services security divisions.",
      requirements: "Java, C++, or C#, Data Structures, Algorithms, SQL database basics.",
      responsibilities: "Participate in coding review, write unit tests, complete scheduled deployment tasks.",
      preferredQualifications: "BE/BTech or MCA graduating in 2026/2027.",
      preferredSkills: "Azure Cloud, Git, Python, REST APIs.",
      aboutCompany: "Microsoft India Development Center works on key developer and enterprise components.",
      deadline: "2026-09-30",
      active: true
    },
    {
      id: 10,
      title: "Junior QA Engineer",
      companyId: "stripe",
      companyName: "Stripe",
      location: "Bangalore, India",
      salary: "₹12L - ₹16L",
      experience: "1-2 Years",
      type: "Full Time",
      postedDate: "2026-08-16",
      description: "Identify layout inconsistencies, test payment endpoints integrations, and write automation scripts using Selenium.",
      requirements: "JavaScript, Selenium WebDriver, Manual Testing practices, Bug tracking setups.",
      responsibilities: "Review bug tickets, run automated visual tests, report platform anomalies.",
      preferredQualifications: "BTech/MCA, passion for software quality and user interface precision.",
      preferredSkills: "Cypress, Postman, JIRA, Jenkins.",
      aboutCompany: "Stripe India develops regional financial configurations and dashboard merchant features.",
      deadline: "2026-09-28",
      active: true
    }
  ];

  const INITIAL_USERS = [
    {
      email: "student@example.com",
      password: "password",
      name: "Jane Doe",
      role: "student",
      phone: "+91 98765 43210",
      dob: "2003-05-15",
      age: 23,
      gender: "Female",
      city: "Bangalore",
      state: "Karnataka",
      address: "123 Tech Lane, Whitefield",
      title: "Junior Java & React Student",
      bio: "Graduating MCA student with hands-on experience building web application interfaces and coding simple Java pipelines.",
      technicalSkills: "Java, Python, SQL, HTML, CSS, JavaScript",
      softSkills: "Communication, Teamwork, Problem Solving",
      education: {
        highestQualification: "MCA",
        degree: "Master of Computer Applications",
        specialization: "Computer Science",
        college: "Kristu Jayanti College",
        graduationYear: "2026",
        gpa: "8.5 CGPA"
      },
      experience: {
        isFresher: true,
        company: "",
        role: "",
        years: "",
        description: ""
      },
      resume: "Jane_Doe_Resume_MCA.pdf",
      avatar: "",
      blocked: false
    },
    {
      email: "alice@example.com",
      password: "password",
      name: "Alice Smith",
      role: "student",
      phone: "+1 (555) 111-2222",
      dob: "2002-08-12",
      age: 24,
      gender: "Female",
      city: "San Francisco",
      state: "CA",
      address: "456 Market St",
      title: "React Specialist",
      bio: "Eager developer interested in single-page applications and responsive layouts.",
      technicalSkills: "React, HTML, CSS, JavaScript, Git",
      softSkills: "Teamwork, Problem Solving",
      education: {
        highestQualification: "BTech",
        degree: "Bachelor of Technology",
        specialization: "Information Technology",
        college: "SF State University",
        graduationYear: "2025",
        gpa: "3.8 GPA"
      },
      experience: {
        isFresher: true,
        company: "",
        role: "",
        years: "",
        description: ""
      },
      resume: "Alice_Resume.pdf",
      avatar: "",
      blocked: false
    },
    {
      email: "bob@example.com",
      password: "password",
      name: "Bob Johnson",
      role: "student",
      phone: "+1 (555) 333-4444",
      dob: "2001-11-20",
      age: 25,
      gender: "Male",
      city: "Redmond",
      state: "WA",
      address: "789 Forest Hills",
      title: "Java Backend Enthusiast",
      bio: "Fascinated by Spring Boot, REST APIs, and database structures.",
      technicalSkills: "Java, SQL, Spring Boot, MySQL",
      softSkills: "Logical Thinking, Collaboration",
      education: {
        highestQualification: "MCA",
        degree: "Master of Computer Applications",
        specialization: "Software Systems",
        college: "Seattle University",
        graduationYear: "2026",
        gpa: "8.2 CGPA"
      },
      experience: {
        isFresher: false,
        company: "ByteCorp",
        role: "Intern",
        years: "6 Months",
        description: "Assisted in maintaining legacy JDBC data extraction scripts."
      },
      resume: "Bob_Resume.pdf",
      avatar: "",
      blocked: false
    },
    {
      email: "charlie@example.com",
      password: "password",
      name: "Charlie Brown",
      role: "student",
      phone: "+91 99988 77766",
      dob: "2003-01-15",
      age: 23,
      gender: "Male",
      city: "Bangalore",
      state: "Karnataka",
      address: "Hebbal Outer Ring Rd",
      title: "Python DevOps Intern",
      bio: "Student interested in Docker containers, shell scripting, and deployment pipelines.",
      technicalSkills: "Python, Docker, Linux, Bash, Git",
      softSkills: "Self-motivation, Fast Learner",
      education: {
        highestQualification: "BCA",
        degree: "Bachelor of Computer Applications",
        specialization: "Computer Science",
        college: "Kristu Jayanti College",
        graduationYear: "2025",
        gpa: "8.9 CGPA"
      },
      experience: {
        isFresher: true,
        company: "",
        role: "",
        years: "",
        description: ""
      },
      resume: "Charlie_Resume.pdf",
      avatar: "",
      blocked: false
    },
    {
      email: "david@example.com",
      password: "password",
      name: "David Miller",
      role: "student",
      phone: "+1 (555) 777-8888",
      dob: "2000-04-30",
      age: 26,
      gender: "Male",
      city: "Los Gatos",
      state: "CA",
      address: "101 Redwood Dr",
      title: "Data Analyst Student",
      bio: "Enjoys parsing dataset matrices, coding clean scripts, and compiling visual reports.",
      technicalSkills: "Python, SQL, R, Excel, Tableau",
      softSkills: "Analytical Mindset, Communication",
      education: {
        highestQualification: "MSc",
        degree: "Master of Science",
        specialization: "Data Analytics",
        college: "Santa Clara University",
        graduationYear: "2026",
        gpa: "3.9 GPA"
      },
      experience: {
        isFresher: false,
        company: "StatsLab",
        role: "Research Assistant",
        years: "1 Year",
        description: "Wrote python algorithms to compile dataset summaries."
      },
      resume: "David_Resume.pdf",
      avatar: "",
      blocked: false
    },
    {
      email: "hr@abctech.com",
      password: "password",
      name: "John Smith",
      role: "hr",
      companyId: "stripe",
      phone: "+1 (555) 876-5432",
      title: "Hiring Manager at Stripe",
      bio: "Hiring engineering talent. Coordinates recruitment pipelines for UI development and core services.",
      avatar: "",
      blocked: false
    },
    {
      email: "admin@jobconnect.com",
      password: "password",
      name: "Super Admin",
      role: "admin",
      phone: "+1 (555) 000-0000",
      title: "JobConnect Portal Administrator",
      avatar: "",
      blocked: false
    }
  ];

  const INITIAL_APPLICATIONS = [
    {
      id: "APP-2026-00101",
      jobId: 2,
      companyId: "microsoft",
      studentEmail: "student@example.com",
      studentName: "Jane Doe",
      studentAge: 23,
      studentPhone: "+91 98765 43210",
      studentCity: "Bangalore",
      status: "Shortlisted",
      appliedDate: "2026-08-04",
      resumeName: "Jane_Doe_Resume_MCA.pdf",
      coverLetter: "I would be thrilled to work on the Azure SDK team. I have built Spring Boot templates and understand basic Java patterns.",
      education: {
        highestQualification: "MCA",
        degree: "Master of Computer Applications",
        specialization: "Computer Science",
        college: "Kristu Jayanti College",
        graduationYear: "2026",
        gpa: "8.5 CGPA"
      },
      technicalSkills: "Java, Python, SQL, HTML, CSS, JavaScript",
      softSkills: "Communication, Teamwork, Problem Solving",
      experience: {
        isFresher: true,
        company: "",
        role: "",
        years: "",
        description: ""
      }
    },
    {
      id: "APP-2026-00102",
      jobId: 1,
      companyId: "stripe",
      studentEmail: "student@example.com",
      studentName: "Jane Doe",
      studentAge: 23,
      studentPhone: "+1 (555) 234-5678",
      studentCity: "Bangalore",
      status: "Applied",
      appliedDate: "2026-08-08",
      resumeName: "Jane_Doe_Resume_MCA.pdf",
      coverLetter: "I have over a year of experience working on responsive React components and dashboard structures.",
      education: {
        highestQualification: "MCA",
        degree: "Master of Computer Applications",
        specialization: "Computer Science",
        college: "Kristu Jayanti College",
        graduationYear: "2026",
        gpa: "8.5 CGPA"
      },
      technicalSkills: "Java, Python, SQL, HTML, CSS, JavaScript",
      softSkills: "Communication, Teamwork, Problem Solving",
      experience: {
        isFresher: true,
        company: "",
        role: "",
        years: "",
        description: ""
      }
    }
  ];

  const INITIAL_INTERVIEWS = [
    {
      id: "INT-2026-001",
      appId: "APP-2026-00101",
      jobId: 2,
      companyId: "microsoft",
      companyName: "Microsoft",
      jobTitle: "Software Development Engineer",
      studentEmail: "student@example.com",
      studentName: "Jane Doe",
      roundTitle: "Technical Round 1: Core Java & Spring Boot",
      date: "2026-10-10",
      time: "11:00 AM",
      duration: "45 Minutes",
      interviewerName: "Satya Nadella / Microsoft HR Team",
      interviewerEmail: "hr@microsoft.com",
      meetingLink: "JC-ROOM-MSFT-101",
      notes: "Prepare discussion on Object-Oriented design, Spring Boot REST controllers, and live coding exercises.",
      status: "Scheduled",
      feedback: null
    }
  ];

  // Seeding method
  function checkAndSeed() {
    // Check and migration logic for old localStorage profiles
    const users = localStorage.getItem("jc_users");
    if ((users && users.includes("seeker@test.com")) || (users && users.includes("photo-1534528741775"))) {
      // Clear legacy storage to seed the correct role types and blank avatars
      localStorage.removeItem("jc_users");
      localStorage.removeItem("jc_jobs");
      localStorage.removeItem("jc_companies");
      localStorage.removeItem("jc_applications");
      localStorage.removeItem("jc_saved");
      localStorage.removeItem("jc_interviews");
      localStorage.removeItem("jc_curr_user");
    }

    if (!localStorage.getItem("jc_companies")) {
      localStorage.setItem("jc_companies", JSON.stringify(INITIAL_COMPANIES));
    }
    if (!localStorage.getItem("jc_jobs")) {
      localStorage.setItem("jc_jobs", JSON.stringify(INITIAL_JOBS));
    }
    if (!localStorage.getItem("jc_users")) {
      localStorage.setItem("jc_users", JSON.stringify(INITIAL_USERS));
    }
    if (!localStorage.getItem("jc_applications")) {
      localStorage.setItem("jc_applications", JSON.stringify(INITIAL_APPLICATIONS));
    }
    if (!localStorage.getItem("jc_interviews")) {
      localStorage.setItem("jc_interviews", JSON.stringify(INITIAL_INTERVIEWS));
    }
    if (!localStorage.getItem("jc_saved")) {
      localStorage.setItem("jc_saved", JSON.stringify([2])); // Saved job IDs for student
    }
    if (!localStorage.getItem("jc_curr_user")) {
      localStorage.setItem("jc_curr_user", JSON.stringify(null));
    }
  }

  // Seeding
  checkAndSeed();

  // Expose Global API namespace
  window.JobConnectAPI = {
    // Backend API Configuration & Asynchronous Sync
    BACKEND_URL: (window.location.port === "8080" || window.location.port === "8081") ? "/api" : "http://127.0.0.1:8080/api",
    isBackendOnline: false,

    async apiRequest(endpoint, method = 'GET', body = null) {
      try {
        const options = {
          method,
          headers: { 'Content-Type': 'application/json' }
        };
        if (body) {
          options.body = JSON.stringify(body);
        }
        const res = await fetch(`${this.BACKEND_URL}${endpoint}`, options);
        if (!res.ok) return null;
        return await res.json();
      } catch (e) {
        return null;
      }
    },

    async syncWithBackend() {
      try {
        const health = await this.apiRequest('/health');
        if (health && health.status === 'ok') {
          this.isBackendOnline = true;
          const [companies, jobs, users, applications, interviews] = await Promise.all([
            this.apiRequest('/companies'),
            this.apiRequest('/jobs'),
            this.apiRequest('/users'),
            this.apiRequest('/applications'),
            this.apiRequest('/interviews')
          ]);

          if (Array.isArray(companies) && companies.length > 0) {
            localStorage.setItem("jc_companies", JSON.stringify(companies));
          }
          if (Array.isArray(jobs) && jobs.length > 0) {
            localStorage.setItem("jc_jobs", JSON.stringify(jobs));
          }
          if (Array.isArray(users) && users.length > 0) {
            localStorage.setItem("jc_users", JSON.stringify(users));
          }
          if (Array.isArray(applications) && applications.length > 0) {
            localStorage.setItem("jc_applications", JSON.stringify(applications));
          }
          if (Array.isArray(interviews) && interviews.length > 0) {
            localStorage.setItem("jc_interviews", JSON.stringify(interviews));
          }

          const curr = this.getCurrentUser();
          if (curr && curr.email) {
            const saved = await this.apiRequest(`/saved?email=${encodeURIComponent(curr.email)}`);
            if (Array.isArray(saved)) {
              localStorage.setItem("jc_saved", JSON.stringify(saved));
            }
          }

          console.log('[JobConnect] Successfully synced with Java REST Backend & SQLite Database!');
          window.dispatchEvent(new CustomEvent('jc_backend_synced'));
          return true;
        }
      } catch (e) {
        console.warn('[JobConnect] Java backend not online, using local client cache.');
      }
      this.isBackendOnline = false;
      return false;
    },

    getTodayDate() {
      const d = new Date();
      const pad = (n) => String(n).padStart(2, '0');
      return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
    },

    getTomorrowDate() {
      const today = this.getTodayDate();
      const [y, m, d] = today.split('-').map(Number);
      const dt = new Date(y, m - 1, d);
      dt.setDate(dt.getDate() + 1);
      const pad = (n) => String(n).padStart(2, '0');
      return `${dt.getFullYear()}-${pad(dt.getMonth() + 1)}-${pad(dt.getDate())}`;
    },

    // Authentication Operations
    login(email, password) {
      const users = JSON.parse(localStorage.getItem("jc_users")) || [];
      const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (user) {
        if (user.blocked) {
          return { success: false, message: "This account has been suspended by an administrator." };
        }
        user.name = user.name || user.username || "User";
        user.username = user.username || user.name || "User";
        localStorage.setItem("jc_curr_user", JSON.stringify(user));
        // Sync with Java backend
        this.apiRequest('/auth/login', 'POST', { email, password }).then(res => {
          if (res && res.success && res.user) {
            const u = res.user;
            u.name = u.name || u.username || user.name;
            u.username = u.username || u.name || user.username;
            localStorage.setItem("jc_curr_user", JSON.stringify(u));
          }
        }).catch(() => {});
        return { success: true, user };
      }
      return { success: false, message: "Invalid email or password credentials." };
    },

    logout() {
      localStorage.setItem("jc_curr_user", JSON.stringify(null));
    },

    getCurrentUser() {
      const user = JSON.parse(localStorage.getItem("jc_curr_user"));
      if (user) {
        user.name = user.name || user.username || "User";
        user.username = user.username || user.name || "User";
      }
      return user;
    },

    updateCurrentUser(updatedProfile) {
      const users = JSON.parse(localStorage.getItem("jc_users")) || [];
      const index = users.findIndex(u => u.email.toLowerCase() === updatedProfile.email.toLowerCase());
      if (index !== -1) {
        users[index] = { ...users[index], ...updatedProfile };
        localStorage.setItem("jc_users", JSON.stringify(users));
        localStorage.setItem("jc_curr_user", JSON.stringify(users[index]));
        // Sync with Java backend SQLite repository
        this.apiRequest('/users/profile', 'PUT', users[index]).catch(() => {});
        return true;
      }
      return false;
    },

    register(user) {
      const users = JSON.parse(localStorage.getItem("jc_users")) || [];
      if (users.some(u => u.email.toLowerCase() === user.email.toLowerCase())) {
        return { success: false, message: "Email address already registered." };
      }
      users.push(user);
      localStorage.setItem("jc_users", JSON.stringify(users));
      // Persist to Java backend SQLite repository
      this.apiRequest('/auth/register', 'POST', user).catch(() => {});
      return { success: true };
    },

    getUsersByRole(role) {
      const users = JSON.parse(localStorage.getItem("jc_users")) || [];
      return users.filter(u => u.role === role);
    },

    toggleUserBlock(email) {
      const users = JSON.parse(localStorage.getItem("jc_users")) || [];
      const index = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
      if (index !== -1) {
        users[index].blocked = !users[index].blocked;
        localStorage.setItem("jc_users", JSON.stringify(users));
        this.apiRequest('/users/block', 'PUT', { email }).catch(() => {});
        
        // Log out immediately if suspended user is active
        const curr = this.getCurrentUser();
        if (curr && curr.email.toLowerCase() === email.toLowerCase() && users[index].blocked) {
          this.logout();
        }
        return true;
      }
      return false;
    },

    // Job Openings Operations
    getJobs() {
      return JSON.parse(localStorage.getItem("jc_jobs")) || [];
    },

    getJob(id) {
      const jobs = this.getJobs();
      return jobs.find(j => j.id === parseInt(id));
    },

    saveJob(job) {
      const jobs = this.getJobs();
      if (job.id) {
        const idx = jobs.findIndex(j => j.id === parseInt(job.id));
        if (idx !== -1) {
          jobs[idx] = { ...jobs[idx], ...job };
        }
      } else {
        job.id = jobs.length > 0 ? Math.max(...jobs.map(j => j.id)) + 1 : 1;
        job.postedDate = new Date().toISOString().split('T')[0];
        job.active = true;
        jobs.push(job);
      }
      localStorage.setItem("jc_jobs", JSON.stringify(jobs));
      // Persist to Java backend SQLite repository
      this.apiRequest('/jobs', 'POST', job).catch(() => {});
      return job;
    },

    deleteJob(id) {
      let jobs = this.getJobs();
      jobs = jobs.filter(j => j.id !== parseInt(id));
      localStorage.setItem("jc_jobs", JSON.stringify(jobs));
      this.apiRequest('/jobs/' + id, 'DELETE').catch(() => {});
    },

    toggleJobStatus(id) {
      const jobs = this.getJobs();
      const idx = jobs.findIndex(j => j.id === parseInt(id));
      if (idx !== -1) {
        jobs[idx].active = !jobs[idx].active;
        localStorage.setItem("jc_jobs", JSON.stringify(jobs));
        this.apiRequest('/jobs/' + id + '/toggle', 'PUT').catch(() => {});
        return jobs[idx].active;
      }
      return null;
    },

    // Saved Jobs / Bookmarks
    getSavedJobIds() {
      return JSON.parse(localStorage.getItem("jc_saved")) || [];
    },

    isJobSaved(jobId) {
      const saved = this.getSavedJobIds();
      return saved.includes(parseInt(jobId));
    },

    toggleSaveJob(jobId) {
      let saved = this.getSavedJobIds();
      jobId = parseInt(jobId);
      if (saved.includes(jobId)) {
        saved = saved.filter(id => id !== jobId);
      } else {
        saved.push(jobId);
      }
      localStorage.setItem("jc_saved", JSON.stringify(saved));
      const curr = this.getCurrentUser();
      if (curr && curr.email) {
        this.apiRequest('/saved', 'POST', { email: curr.email, jobId }).catch(() => {});
      }
      return saved.includes(jobId);
    },

    // Candidate Application Submissions Operations
    getApplications() {
      const allApps = JSON.parse(localStorage.getItem("jc_applications")) || [];
      const user = this.getCurrentUser();
      
      if (!user) return [];

      // Access rules mapping
      if (user.role === 'student') {
        // Students can ONLY see their own applications
        return allApps.filter(a => a.studentEmail === user.email);
      }
      if (user.role === 'hr') {
        // HR can see ONLY applications submitted to jobs belonging to their specific company
        return allApps.filter(a => a.companyId === user.companyId);
      }
      // Admins see all
      return allApps;
    },

    getApplication(id) {
      const apps = JSON.parse(localStorage.getItem("jc_applications")) || [];
      const app = apps.find(a => a.id === id);
      const user = this.getCurrentUser();

      if (!user || !app) return null;

      // Access rules protection
      if (user.role === 'student' && app.studentEmail !== user.email) {
        return null;
      }
      if (user.role === 'hr' && app.companyId !== user.companyId) {
        return null;
      }
      return app;
    },

    applyForJob(jobId, coverLetter, resumeName, formData) {
      const user = this.getCurrentUser();
      if (!user || user.role !== 'student') {
        return { success: false, message: "Only registered students can submit applications." };
      }

      const allApps = JSON.parse(localStorage.getItem("jc_applications")) || [];
      const alreadyApplied = allApps.some(a => a.jobId === parseInt(jobId) && a.studentEmail === user.email);
      if (alreadyApplied) {
        return { success: false, message: "You have already submitted an application for this vacancy." };
      }

      const targetJob = this.getJob(jobId);
      if (!targetJob) {
        return { success: false, message: "Selected job vacancy does not exist." };
      }

      // Generate a mock application ID APP-2026-XXXXX
      const appSeq = allApps.length > 0 ? (10100 + allApps.length) : 10101;
      const appId = `APP-2026-${appSeq}`;

      const newApp = {
        id: appId,
        jobId: parseInt(jobId),
        companyId: targetJob.companyId,
        studentEmail: user.email,
        studentName: formData.personalInfo.name,
        studentPhone: formData.personalInfo.phone,
        studentAge: formData.personalInfo.age,
        studentCity: formData.personalInfo.city,
        status: "Applied",
        appliedDate: new Date().toISOString().split('T')[0],
        resumeName: resumeName,
        coverLetter: coverLetter,
        education: formData.education,
        technicalSkills: formData.skills.technical,
        softSkills: formData.skills.soft,
        experience: formData.experience
      };

      allApps.push(newApp);
      localStorage.setItem("jc_applications", JSON.stringify(allApps));
      // Persist to Java backend SQLite repository
      this.apiRequest('/applications', 'POST', newApp).catch(() => {});
      return { success: true, application: newApp };
    },

    updateApplicationStatus(id, newStatus, extraData = {}) {
      const allApps = JSON.parse(localStorage.getItem("jc_applications")) || [];
      const idx = allApps.findIndex(a => a.id === id);
      if (idx !== -1) {
        // Access protection: HR can only update if it belongs to their company
        const user = this.getCurrentUser();
        if (user && user.role === 'hr' && allApps[idx].companyId !== user.companyId) {
          return false;
        }

        allApps[idx].status = newStatus;
        if (extraData && typeof extraData === 'object') {
          Object.assign(allApps[idx], extraData);
        }
        allApps[idx].lastUpdated = new Date().toISOString();
        localStorage.setItem("jc_applications", JSON.stringify(allApps));
        // Sync status to Java backend
        this.apiRequest('/applications/' + id + '/status', 'PUT', { status: newStatus, ...extraData }).catch(() => {});
        return true;
      }
      return false;
    },

    deleteApplication(id) {
      let allApps = JSON.parse(localStorage.getItem("jc_applications")) || [];
      const app = allApps.find(a => a.id === id);
      const user = this.getCurrentUser();

      if (user && app) {
        // Seeker can withdraw their own; Admin can delete all
        if (user.role === 'student' && app.studentEmail !== user.email) return;
        allApps = allApps.filter(a => a.id !== id);
        localStorage.setItem("jc_applications", JSON.stringify(allApps));
        this.apiRequest('/applications/' + id, 'DELETE').catch(() => {});
      }
    },

    // Interview Scheduling & Video Conference Operations
    getInterviews() {
      const interviews = JSON.parse(localStorage.getItem("jc_interviews")) || [];
      const user = this.getCurrentUser();
      if (!user) return [];
      if (user.role === 'student') {
        return interviews.filter(i => i.studentEmail.toLowerCase() === user.email.toLowerCase());
      }
      if (user.role === 'hr') {
        return interviews.filter(i => i.companyId === user.companyId);
      }
      return interviews;
    },

    getInterview(id) {
      const interviews = JSON.parse(localStorage.getItem("jc_interviews")) || [];
      return interviews.find(i => i.id === id || i.meetingLink === id || i.appId === id);
    },

    getInterviewByAppId(appId) {
      const interviews = JSON.parse(localStorage.getItem("jc_interviews")) || [];
      return interviews.find(i => i.appId === appId && i.status !== 'Cancelled');
    },

    scheduleInterview(interviewData) {
      const interviews = JSON.parse(localStorage.getItem("jc_interviews")) || [];
      const id = `INT-2026-${(100 + interviews.length + 1)}`;
      const randomCode = Math.random().toString(36).substring(2, 6).toUpperCase();
      const roomCode = interviewData.meetingLink || `JC-ROOM-${randomCode}`;
      
      const minDate = this.getTodayDate();
      const validDate = (interviewData.date && interviewData.date >= minDate) ? interviewData.date : minDate;

      const newInterview = {
        id,
        appId: interviewData.appId,
        jobId: parseInt(interviewData.jobId),
        companyId: interviewData.companyId,
        companyName: interviewData.companyName || "Company",
        jobTitle: interviewData.jobTitle || "Job Position",
        studentEmail: interviewData.studentEmail,
        studentName: interviewData.studentName,
        roundTitle: interviewData.roundTitle || "Technical & HR Discussion",
        date: validDate,
        time: interviewData.time,
        duration: interviewData.duration || "45 Minutes",
        interviewerName: interviewData.interviewerName || "Hiring Manager",
        interviewerEmail: interviewData.interviewerEmail || "hr@company.com",
        meetingLink: roomCode,
        notes: interviewData.notes || "Join promptly with camera and microphone enabled.",
        status: "Scheduled",
        createdAt: new Date().toISOString(),
        feedback: null
      };
      
      const existingIdx = interviews.findIndex(i => i.appId === interviewData.appId);
      if (existingIdx !== -1) {
        interviews[existingIdx] = { ...interviews[existingIdx], ...newInterview };
      } else {
        interviews.push(newInterview);
      }
      localStorage.setItem("jc_interviews", JSON.stringify(interviews));
      
      // Also update application status if not selected yet
      const app = this.getApplication(interviewData.appId);
      if (app && app.status !== 'Selected') {
        this.updateApplicationStatus(interviewData.appId, "Shortlisted", { interviewId: id, meetingLink: roomCode });
      }

      // Persist to Java backend SQLite repository
      this.apiRequest('/interviews', 'POST', newInterview).catch(() => {});
      
      return newInterview;
    },

    saveInterviewFeedback(interviewId, feedbackData) {
      const interviews = JSON.parse(localStorage.getItem("jc_interviews")) || [];
      const idx = interviews.findIndex(i => i.id === interviewId || i.meetingLink === interviewId || i.appId === interviewId);
      if (idx !== -1) {
        interviews[idx].feedback = feedbackData;
        interviews[idx].status = "Completed";
        localStorage.setItem("jc_interviews", JSON.stringify(interviews));
        this.apiRequest('/interviews/' + interviewId + '/feedback', 'PUT', { feedback: feedbackData }).catch(() => {});
        return interviews[idx];
      }
      return null;
    },

    getStudentByEmail(email) {
      const users = JSON.parse(localStorage.getItem("jc_users")) || [];
      return users.find(u => u.email.toLowerCase() === email.toLowerCase());
    },

    // Companies Operations
    getCompanies() {
      return JSON.parse(localStorage.getItem("jc_companies")) || [];
    },

    getCompany(id) {
      return this.getCompanies().find(c => c.id === id);
    },

    saveCompany(company) {
      const companies = this.getCompanies();
      const idx = companies.findIndex(c => c.id === company.id);
      if (idx !== -1) {
        companies[idx] = { ...companies[idx], ...company };
      } else {
        companies.push(company);
      }
      localStorage.setItem("jc_companies", JSON.stringify(companies));
      this.apiRequest('/companies', 'POST', company).catch(() => {});
      return company;
    },

    resetDatabase() {
      localStorage.removeItem("jc_companies");
      localStorage.removeItem("jc_jobs");
      localStorage.removeItem("jc_users");
      localStorage.removeItem("jc_applications");
      localStorage.removeItem("jc_saved");
      localStorage.removeItem("jc_interviews");
      localStorage.removeItem("jc_curr_user");
      checkAndSeed();
      this.apiRequest('/reset', 'POST').catch(() => {});
      return true;
    }
  };

  // Auto-sync with Java backend
  if (typeof window !== "undefined") {
    setTimeout(() => {
      if (window.JobConnectAPI && typeof window.JobConnectAPI.syncWithBackend === 'function') {
        window.JobConnectAPI.syncWithBackend();
      }
    }, 50);
  }
})();
