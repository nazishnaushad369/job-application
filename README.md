# 🚀 JobConnect — Online Job Application & Recruitment Portal

> **Full-Stack Web Application** built using **Java (RESTful API & Server)**, **SQLite Database (JDBC)**, and **Modern Vanilla HTML5 / CSS3 / JavaScript (ES6+)**.

---

## 📌 Project Overview
**JobConnect** is an enterprise-grade recruitment and career management platform designed to connect **Job Seekers (Students)**, **Corporate Recruiters (HR)**, and **System Administrators** in a unified, modern web ecosystem.

The system features:
- **Role-Based Authentication & Authorization** (`Student`, `HR / Recruiter`, `Admin`).
- **Dynamic Job Board** with search, filters (Type, Location, Salary, Experience), and bookmarking.
- **Multi-Step Application Submission** with resume tracking and qualification profiles.
- **Recruitment Pipeline Management** (Shortlisting, Interview Scheduling, Hiring, Rejections).
- **Interactive Video Interview Simulator** with simulated camera feed, audio waveforms, and evaluation scoring.
- **Admin Management Portal** with user blocking/suspension, audit trail, and registration statistics.

---

## 🏗️ System Architecture

```mermaid
graph TD
    Client["Frontend Presentation Layer (HTML5, Vanilla CSS3, JavaScript ES6)"]
    API["JobConnectServer (Java HTTP REST API - com.sun.net.httpserver)"]
    Service["Service & Validation Layer (UserService, UserOperations, InvalidInputException)"]
    DAO["Repository / DAO Layer (UserRepository, JobRepository, ApplicationRepository, etc.)"]
    DB[("Persistence Layer (SQLite Database: jobconnect.db via JDBC)")]

    Client <-->|JSON over HTTP / Fetch API| API
    API <--> Service
    Service <--> DAO
    DAO <-->|SQL Queries & PreparedStatements| DB
```

---

## 💡 Object-Oriented Programming (OOP) Concepts Applied

This project strictly adheres to core Java OOP principles and software engineering design patterns:

| OOP Concept | Project Implementation | File Reference |
| :--- | :--- | :--- |
| **Encapsulation** | Private data fields with public accessors and mutators across all domain models. Input sanity checks inside setters. | `src/com/jobconnect/model/*.java` (`User`, `Job`, `Application`, `Company`, `Interview`) |
| **Abstraction** | Separation of business contract from implementation details using clean interfaces. | `src/com/jobconnect/service/UserOperations.java` |
| **Inheritance & Interfaces** | `UserService` implements the `UserOperations` interface, fulfilling all contractual methods. | `src/com/jobconnect/service/UserService.java` |
| **Polymorphism** | Dynamic method dispatch and interface polymorphism during authentication and validation. | `src/com/jobconnect/Main.java` |
| **Custom Exception Handling** | Custom checked exception class `InvalidInputException` enforcing domain validation rules. | `src/com/jobconnect/exception/InvalidInputException.java` |
| **DAO Pattern** | Data Access Object (DAO) pattern separating SQL queries and JDBC operations from REST controllers. | `src/com/jobconnect/repository/*.java` |
| **Zero-Dependency Architecture** | Lightweight embedded HTTP server and custom recursive JSON parser without heavyweight external frameworks. | `src/com/jobconnect/server/JobConnectServer.java`<br>`src/com/jobconnect/util/JsonUtil.java` |

---

## 🗄️ Database Schema (`jobconnect.db`)

The SQLite database contains 6 relational tables managed via [`DatabaseHelper.java`](src/com/jobconnect/repository/DatabaseHelper.java):

1. **`users`**: Stores user credentials, contact details, education history, and account status (`student`, `hr`, `admin`).
2. **`companies`**: Company profiles, logos, industry, size, and corporate information.
3. **`jobs`**: Job postings, salary ranges, requirements, deadlines, and active flags.
4. **`applications`**: Submitted student job applications linked with job IDs, student email, qualifications, and status (`Applied`, `Shortlisted`, `Selected`, `Rejected`).
5. **`interviews`**: Scheduled interview rounds, dates, meeting rooms, interviewers, and feedback.
6. **`saved_jobs`**: Bookmarked job listings per student email.

---

## 🔑 Default Demo Credentials

| Role | Email Address | Password | Description |
| :--- | :--- | :--- | :--- |
| **Student** | `student@example.com` | `password` | Student / Job Seeker account with existing applications & bookmark |
| **Company HR** | `hr@abctech.com` | `password` | Recruiter account for Stripe with job management & applicants |
| **Admin** | `admin@jobconnect.com` | `password` | Super Admin with access to user suspension and portal audit logs |

---

## 🚀 How to Run the Project

### Option 1: Full-Stack Launch (Recommended)
Double-click [`run.bat`](run.bat) in the project root:
- Automatically compiles all Java backend files into `bin/`.
- Starts the SQLite REST API server on `http://localhost:8080`.
- Opens `http://localhost:8080/index.html` in your default browser.

### Option 2: Running Backend & Frontend Separately
- **Backend Server**: Double-click [`run_backend.bat`](run_backend.bat). (Starts REST API on port `8080`).
- **Frontend Portal**: Double-click [`run_frontend.bat`](run_frontend.bat). (Opens web portal in browser).

### Option 3: Automated Validation Test Suite
Double-click [`run_tests.bat`](run_tests.bat) to execute the automated verification test suite verifying username constraints, email formatting, role validation, and database queries.

---

## 📁 Project Directory Structure

```
job application/
│
├── src/                          # Java Backend Source Code
│   └── com/jobconnect/
│       ├── Main.java             # System Automated Test Suite
│       ├── exception/            # Custom Exceptions (InvalidInputException)
│       ├── model/                # OOP Domain Entities (User, Job, Application, etc.)
│       ├── repository/           # DAO Layer & SQLite JDBC (DatabaseHelper, etc.)
│       ├── server/               # REST API & Static File Server (JobConnectServer)
│       ├── service/              # Business Logic & UserOperations Interface
│       └── util/                 # JsonUtil & AppConstants
│
├── bin/                          # Clean Compiled Java Bytecode (.class files)
├── lib/                          # SQLite JDBC Driver & Servlet APIs
│
├── student/                      # Student Portal Pages (Profile, Applications, Saved Jobs)
├── hr/                           # Recruiter Portal Pages (Post Job, Applicants, Profile)
├── admin/                        # Admin Portal Pages (Users, Jobs, Reports)
│
├── css/                          # Modern Design System & Responsive Stylesheets
├── js/                           # Frontend Controller Scripts & API State Sync
│   ├── common.js                 # Global Navigation, Header, Auth Guard & Modals
│   ├── data.js                   # Client Database & Bi-directional REST API Sync
│   ├── student.js                # Student Dashboard & Application Controller
│   ├── hr.js                     # HR Dashboard & Applicant Management Controller
│   └── admin.js                  # Admin Audit Trail & User Management Controller
│
├── index.html                    # Homepage & Hero Landing Page
├── jobs.html                     # Public Job Directory & Advanced Search
├── job-details.html              # Individual Job Description & Apply Entry
├── login.html                    # Universal Role Authentication Login
├── register.html                 # Student & HR Registration Form
├── video-call.html               # Live Video Interview Simulator
│
├── jobconnect.db                 # SQLite Relational Database
├── run.bat                       # Master Full-Stack Launcher
├── run_backend.bat               # Dedicated Backend Server Launcher
├── run_frontend.bat              # Dedicated Frontend Launcher
├── run_tests.bat                 # Automated OOP Validation Test Runner
└── README.md                     # Project Documentation & Architecture
```
