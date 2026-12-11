# 🎓 JobConnect — Academic Project Report & Viva-Voce Guide

---

## 1. Abstract
JobConnect is a full-stack career matchmaking and recruitment management web application. It bridges the gap between graduating students seeking technological employment and corporate talent recruiters actively seeking qualified candidates. 

Unlike traditional mock-only prototypes, this application is backed by a custom, lightweight **Java RESTful API server** and an embedded **SQLite relational database** via JDBC, eliminating bulky third-party enterprise dependencies while strictly adhering to core **Object-Oriented Programming (OOP)** principles.

---

## 2. Problem Statement & Motivation
Existing recruitment platforms often suffer from:
1. Fragmented user experiences across separate candidate and recruiter portals.
2. Heavy framework overheads that make deployment cumbersome for localized testing.
3. Lack of integrated interview simulation and candidate evaluation pipelines.

JobConnect addresses these issues with a cohesive 3-tier architecture, role-based dashboards, and synchronized live interview evaluation capabilities.

---

## 3. System Architecture & Methodology

### 3-Tier Layered Architecture:
1. **Presentation Layer (Frontend)**:
   - Built with semantic **HTML5**, responsive **Vanilla CSS3**, and **Bootstrap 5 UI Grid**.
   - Modular client-side controllers (`student.js`, `hr.js`, `admin.js`, `common.js`).
   - Offline-capable state management with automatic background synchronization via [`data.js`](js/data.js).

2. **Business Logic & Service Layer (Backend)**:
   - Implemented in **Java SE 17+**.
   - Interface-driven design using `UserOperations` and `UserService`.
   - Input validation enforcing constraints on credentials, email patterns, and role authorizations.
   - Custom exception propagation using `InvalidInputException`.

3. **Data Access & Persistence Layer (Database)**:
   - Embedded **SQLite 3** (`jobconnect.db`).
   - Accessed using Java Database Connectivity (JDBC) with `PreparedStatement` queries to prevent SQL Injection attacks.
   - Layered DAO classes (`UserRepository`, `JobRepository`, `ApplicationRepository`, `CompanyRepository`, `InterviewRepository`, `SavedJobRepository`).

---

## 4. Key Modules & Functional Specifications

### 4.1 Student / Job Seeker Module
- **Registration & Authentication**: Student signup with qualification fields (Degree, College, GPA, Experience).
- **Job Discovery & Search**: Keyword matching across titles, skills, and locations with salary and experience filters.
- **Application Submission**: One-click application tracking with custom cover letters and resume association.
- **Saved / Bookmarked Jobs**: Persistent bookmarking mechanism synchronized with backend SQLite storage.
- **Interview Portal**: Access scheduled video interview links, status tracking, and hiring decisions.

### 4.2 Recruiter / Company HR Module
- **Vacancy Management**: Create, edit, activate/deactivate, and delete corporate job postings.
- **Applicant Screening**: Review candidate profiles, resumes, and academic qualifications.
- **Status Updates**: Advance applicants through states: `Applied` &rarr; `Shortlisted` &rarr; `Selected` &rarr; `Rejected`.
- **Interview Scheduling**: Set up rounds with dates, times, durations, and auto-generated meeting room codes.

### 4.3 Administrator Module
- **System Dashboard**: High-level statistical summaries and graphical charts of active students, HR accounts, and listings.
- **Account Moderation**: Real-time user suspension and account unblocking.
- **Audit Logs**: Simulated activity trail of critical platform actions.

### 4.4 Live Video Interview Simulation
- Responsive video conference interface with simulated camera/microphone controls, dynamic audio waveforms, and HR candidate evaluation grading.

---

## 5. Object-Oriented Programming (OOP) Mapping

Examiners frequently ask how academic coursework relates to project implementation:

1. **Encapsulation**:
   - Every domain entity in `com.jobconnect.model` (`User`, `Job`, `Application`, etc.) encapsulates private state.
   - Attributes are manipulated exclusively through public getters and setters with validation rules.

2. **Abstraction & Interfaces**:
   - The contract [`UserOperations.java`](src/com/jobconnect/service/UserOperations.java) specifies required behavior (`validateUser()`, `authenticate()`) without exposing underlying implementation logic.

3. **Polymorphism**:
   - Dynamic binding occurs through the `UserOperations` reference type pointing to instances of `UserService` at runtime.

4. **Exception Handling**:
   - Custom checked exception [`InvalidInputException.java`](src/com/jobconnect/exception/InvalidInputException.java) ensures robust error recovery without application termination.

5. **Clean Architecture & Separation of Concerns**:
   - Clear segregation between Model, Service, DAO, and Controller layers prevents tight coupling.

---

## 6. Viva-Voce Questions & Model Answers

**Q1: Why did you use SQLite and JDBC instead of an in-memory or heavy MySQL server?**
> *Answer*: SQLite is an embedded, serverless, zero-configuration ACID-compliant SQL database. By using SQLite via JDBC, the entire database resides in a single portable file (`jobconnect.db`), allowing the application to be evaluated on any system without requiring the external setup of MySQL or PostgreSQL services.

**Q2: How does the Java backend handle HTTP requests without Spring Boot or Tomcat?**
> *Answer*: Java provides the native `com.sun.net.httpserver.HttpServer` package. We constructed a high-performance HTTP server in [`JobConnectServer.java`](src/com/jobconnect/server/JobConnectServer.java) using a cached thread pool executor to process concurrent requests, handle CORS headers, parse JSON payloads via a custom parser [`JsonUtil.java`](src/com/jobconnect/util/JsonUtil.java), and serve both REST API responses and static assets.

**Q3: How are SQL injection attacks prevented in your repository layer?**
> *Answer*: Every repository query utilizes parameterized `PreparedStatement` objects rather than raw string concatenation. Input parameters are strongly typed and sanitized by the JDBC driver before execution.

**Q4: How does the frontend handle backend unavailability?**
> *Answer*: The client application implements an offline-first caching mechanism via `localStorage` in [`data.js`](js/data.js). On page load, it queries the backend `/api/health` endpoint; if the Java server is online, it synchronizes bi-directionally; otherwise, it degrades gracefully to local client state.
