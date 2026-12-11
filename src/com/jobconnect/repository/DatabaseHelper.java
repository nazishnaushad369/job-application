package com.jobconnect.repository;

import java.sql.Connection;
import java.sql.DriverManager;
import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.sql.Statement;

/**
 * DatabaseHelper.java
 * Package: com.jobconnect.repository
 * Handles SQLite database connection establishment and initial schema seeding.
 */
public class DatabaseHelper {
    private static final String DB_URL = "jdbc:sqlite:jobconnect.db";

    static {
        try {
            // Force load SQLite JDBC Driver
            Class.forName("org.sqlite.JDBC");
            initializeDatabase();
        } catch (ClassNotFoundException e) {
            System.err.println("[DatabaseHelper] SQLite JDBC Driver not found on classpath: " + e.getMessage());
        }
    }

    /**
     * Obtains a Connection to the SQLite Database.
     */
    public static Connection getConnection() throws SQLException {
        return DriverManager.getConnection(DB_URL);
    }

    /**
     * Initializes database tables and default seed data.
     */
    public static void initializeDatabase() {
        try (Connection conn = getConnection(); Statement stmt = conn.createStatement()) {

            // 1. Users Table
            stmt.execute("CREATE TABLE IF NOT EXISTS users (" +
                    "email TEXT PRIMARY KEY," +
                    "username TEXT NOT NULL," +
                    "password TEXT NOT NULL," +
                    "role TEXT NOT NULL," +
                    "company_id TEXT," +
                    "phone TEXT," +
                    "dob TEXT," +
                    "age INTEGER," +
                    "gender TEXT," +
                    "city TEXT," +
                    "state TEXT," +
                    "address TEXT," +
                    "title TEXT," +
                    "bio TEXT," +
                    "technical_skills TEXT," +
                    "soft_skills TEXT," +
                    "highest_qualification TEXT," +
                    "degree TEXT," +
                    "specialization TEXT," +
                    "college TEXT," +
                    "graduation_year TEXT," +
                    "gpa TEXT," +
                    "is_fresher INTEGER DEFAULT 1," +
                    "experience_company TEXT," +
                    "experience_role TEXT," +
                    "experience_years TEXT," +
                    "experience_description TEXT," +
                    "resume TEXT," +
                    "avatar TEXT," +
                    "blocked INTEGER DEFAULT 0" +
                    ");");

            // Migration: Add company_id if upgrading legacy users table
            try {
                stmt.execute("ALTER TABLE users ADD COLUMN company_id TEXT;");
            } catch (SQLException ignored) {
                // Column already exists
            }

            // 2. Companies Table
            stmt.execute("CREATE TABLE IF NOT EXISTS companies (" +
                    "id TEXT PRIMARY KEY," +
                    "name TEXT NOT NULL," +
                    "logo TEXT," +
                    "industry TEXT," +
                    "size TEXT," +
                    "location TEXT," +
                    "website TEXT," +
                    "description TEXT" +
                    ");");

            // 3. Jobs Table
            stmt.execute("CREATE TABLE IF NOT EXISTS jobs (" +
                    "id INTEGER PRIMARY KEY," +
                    "title TEXT NOT NULL," +
                    "company_id TEXT," +
                    "company_name TEXT," +
                    "location TEXT," +
                    "salary TEXT," +
                    "experience TEXT," +
                    "type TEXT," +
                    "posted_date TEXT," +
                    "description TEXT," +
                    "requirements TEXT," +
                    "responsibilities TEXT," +
                    "preferred_qualifications TEXT," +
                    "preferred_skills TEXT," +
                    "about_company TEXT," +
                    "deadline TEXT," +
                    "active INTEGER DEFAULT 1" +
                    ");");

            // 4. Applications Table
            stmt.execute("CREATE TABLE IF NOT EXISTS applications (" +
                    "id TEXT PRIMARY KEY," +
                    "job_id INTEGER," +
                    "company_id TEXT," +
                    "student_email TEXT," +
                    "student_name TEXT," +
                    "student_age INTEGER," +
                    "student_phone TEXT," +
                    "student_city TEXT," +
                    "status TEXT," +
                    "applied_date TEXT," +
                    "resume_name TEXT," +
                    "cover_letter TEXT," +
                    "highest_qualification TEXT," +
                    "degree TEXT," +
                    "specialization TEXT," +
                    "college TEXT," +
                    "graduation_year TEXT," +
                    "gpa TEXT," +
                    "technical_skills TEXT," +
                    "soft_skills TEXT," +
                    "is_fresher INTEGER DEFAULT 1," +
                    "experience_company TEXT," +
                    "experience_role TEXT," +
                    "experience_years TEXT," +
                    "experience_description TEXT" +
                    ");");

            // 5. Interviews Table
            stmt.execute("CREATE TABLE IF NOT EXISTS interviews (" +
                    "id TEXT PRIMARY KEY," +
                    "app_id TEXT," +
                    "job_id INTEGER," +
                    "company_id TEXT," +
                    "company_name TEXT," +
                    "job_title TEXT," +
                    "student_email TEXT," +
                    "student_name TEXT," +
                    "round_title TEXT," +
                    "date TEXT," +
                    "time TEXT," +
                    "duration TEXT," +
                    "interviewer_name TEXT," +
                    "interviewer_email TEXT," +
                    "meeting_link TEXT," +
                    "notes TEXT," +
                    "status TEXT," +
                    "feedback TEXT," +
                    "created_at TEXT" +
                    ");");

            // 6. Saved Jobs Table
            stmt.execute("CREATE TABLE IF NOT EXISTS saved_jobs (" +
                    "student_email TEXT," +
                    "job_id INTEGER," +
                    "PRIMARY KEY (student_email, job_id)" +
                    ");");

            seedInitialData(conn);

            System.out.println("[Database] Database initialized successfully.");

        } catch (SQLException e) {
            System.err.println("[DatabaseHelper] Failed to initialize database: " + e.getMessage());
        }
    }

    private static void seedInitialData(Connection conn) {
        try (Statement stmt = conn.createStatement()) {

            // Seed Users
            stmt.execute("INSERT OR IGNORE INTO users (" +
                    "email, username, password, role, company_id, blocked, phone, title, bio, technical_skills, soft_skills, " +
                    "highest_qualification, degree, specialization, college, graduation_year, gpa, is_fresher" +
                    ") VALUES (" +
                    "'student@example.com', 'Jane Doe', 'password', 'student', '', 0, '+91 98765 43210', " +
                    "'Junior Java & React Student', " +
                    "'Graduating MCA student with hands-on experience building web application interfaces and coding simple Java pipelines.', " +
                    "'Java, Python, SQL, HTML, CSS, JavaScript', 'Communication, Teamwork, Problem Solving', " +
                    "'MCA', 'Master of Computer Applications', 'Computer Science', " +
                    "'Kristu Jayanti College', '2026', '8.5 CGPA', 1" +
                    ");");

            stmt.execute("INSERT OR IGNORE INTO users (" +
                    "email, username, password, role, company_id, blocked, phone, title, bio, technical_skills, soft_skills, " +
                    "highest_qualification, degree, specialization, college, graduation_year, gpa, is_fresher" +
                    ") VALUES (" +
                    "'alice@example.com', 'Alice Smith', 'password', 'student', '', 0, '+1 (555) 111-2222', " +
                    "'React Specialist', 'Eager developer interested in single-page applications and responsive layouts.', " +
                    "'React, HTML, CSS, JavaScript, Git', 'Teamwork, Problem Solving', " +
                    "'BTech', 'Bachelor of Technology', 'Information Technology', 'SF State University', '2025', '3.8 GPA', 1" +
                    ");");

            stmt.execute("INSERT OR IGNORE INTO users (" +
                    "email, username, password, role, company_id, blocked, phone, title, bio, technical_skills, soft_skills, " +
                    "highest_qualification, degree, specialization, college, graduation_year, gpa, is_fresher, experience_company, experience_role, experience_years" +
                    ") VALUES (" +
                    "'bob@example.com', 'Bob Johnson', 'password', 'student', '', 0, '+1 (555) 333-4444', " +
                    "'Java Backend Enthusiast', 'Fascinated by Spring Boot, REST APIs, and database structures.', " +
                    "'Java, SQL, Spring Boot, MySQL', 'Logical Thinking, Collaboration', " +
                    "'MCA', 'Master of Computer Applications', 'Software Systems', 'Seattle University', '2026', '8.2 CGPA', 0, 'ByteCorp', 'Intern', '6 Months'" +
                    ");");

            stmt.execute("INSERT OR IGNORE INTO users (" +
                    "email, username, password, role, company_id, blocked, phone, title, bio" +
                    ") VALUES (" +
                    "'hr@abctech.com', 'John Smith', 'password', 'hr', 'stripe', 0, '+1 (555) 876-5432', " +
                    "'Hiring Manager at Stripe', " +
                    "'Hiring engineering talent. Coordinates recruitment pipelines for UI development and core services.'" +
                    ");");

            stmt.execute("INSERT OR IGNORE INTO users (" +
                    "email, username, password, role, company_id, blocked, phone, title" +
                    ") VALUES (" +
                    "'admin@jobconnect.com', 'Super Admin', 'password', 'admin', '', 0, '+1 (555) 000-0000', " +
                    "'JobConnect Portal Administrator'" +
                    ");");

            // Seed Companies
            String[][] companies = {
                {"stripe", "Stripe", "💳", "Fintech & Payments", "5,000 - 10,000", "San Francisco, CA", "https://stripe.com", "Stripe is a suite of APIs powering online payment processing and commerce solutions."},
                {"google", "Google", "🔍", "Tech & Search", "100,000+", "Mountain View, CA", "https://google.com", "Google specializes in Internet-related services, search, cloud computing, software, and hardware."},
                {"canva", "Canva", "🎨", "Design & Creative", "2,000 - 5,000", "Sydney, Australia", "https://canva.com", "Canva is a graphic design platform used to create presentations, posters, and visual content."},
                {"vercel", "Vercel", "▲", "Cloud Infrastructure", "500 - 1,000", "Remote (Global)", "https://vercel.com", "Vercel provides developer experience and infrastructure to deploy web projects instantly."},
                {"microsoft", "Microsoft", "💻", "Software & Enterprise", "150,000+", "Redmond, WA", "https://microsoft.com", "Microsoft develops personal-computer software, systems, and Azure cloud technologies."},
                {"netflix", "Netflix", "🍿", "Entertainment & Streaming", "10,000+", "Los Gatos, CA", "https://netflix.com", "Netflix is the world's leading streaming entertainment service with hundreds of millions of members."},
                {"apple", "Apple", "🍏", "Consumer Electronics", "100,000+", "Cupertino, CA", "https://apple.com", "Apple designs consumer electronics, computer software, and online services."},
                {"github", "GitHub", "🐙", "Software Development", "2,000 - 5,000", "San Francisco, CA", "https://github.com", "GitHub is the developer platform where millions of developers write code and collaborate."},
                {"meta", "Meta", "♾️", "Social Media & VR", "50,000 - 100,000", "Menlo Park, CA", "https://meta.com", "Meta builds technologies that help people connect across Facebook, Instagram, and WhatsApp."}
            };

            String compSql = "INSERT OR IGNORE INTO companies (id, name, logo, industry, size, location, website, description) VALUES (?, ?, ?, ?, ?, ?, ?, ?);";
            try (PreparedStatement pstmt = conn.prepareStatement(compSql)) {
                for (String[] c : companies) {
                    for (int i = 0; i < 8; i++) pstmt.setString(i + 1, c[i]);
                    pstmt.executeUpdate();
                }
            }

            // Seed Jobs
            Object[][] jobs = {
                {1, "Senior React Engineer", "stripe", "Stripe", "San Francisco, CA", "$140k - $165k", "5+ Years", "Remote", "2026-08-01",
                 "We are seeking a React specialist to optimize and build components for the merchant dashboard.",
                 "React, TypeScript, CSS Grid/Flexbox, SPA architectures, testing libraries.",
                 "Develop responsive merchant features, optimize web core vitals, implement accessible patterns.",
                 "Bachelor's/Master's in CS, experience with fintech applications.", "Next.js, Tailwind CSS, Jest, Cypress.",
                 "Stripe powers payments and modern checkout UI for the web.", "2026-09-15", 1},
                {2, "Junior Java Developer", "microsoft", "Microsoft", "Redmond, WA", "$85k - $110k", "1-2 Years", "Full Time", "2026-08-03",
                 "Join the Azure Developer SDK team. You will write clear object-oriented code in Java and build JUnit test scripts.",
                 "Java 17, Spring Boot fundamentals, REST APIs, Git, JUnit testing.",
                 "Write REST controllers, support core testing modules, integrate maven/gradle configurations.",
                 "MCA or BE/BTech in Computer Science/IT.", "Spring Data JPA, Hibernate, MySQL, Docker.",
                 "Microsoft Azure builds the tools of tomorrow's cloud infrastructure.", "2026-09-10", 1},
                {3, "UI/UX Design Intern", "canva", "Canva", "Sydney, Australia", "$40k - $55k", "Fresher", "Internship", "2026-08-05",
                 "We are seeking a graphic design intern eager to learn. You will assist in building templates and wireframes.",
                 "Figma experience, visual layout design sense, basic interaction principles.",
                 "Prepare layout wireframes, design vector illustration presets.",
                 "Visual arts degree or certification.", "Figma, Adobe Illustrator, Photoshop.",
                 "Canva makes visual graphics creation open and accessible to everyone.", "2026-09-05", 1},
                {4, "Python DevOps Specialist", "vercel", "Vercel", "Remote (Global)", "$130k - $150k", "3-5 Years", "Contract", "2026-08-07",
                 "Build deployment pipeline automations and optimize containerization setups using Docker.",
                 "Python, Docker, Terraform, CI/CD pipelines, AWS/GCP architecture.",
                 "Configure deployment scripts, monitor production latency.",
                 "DevOps certifications, solid background in cloud automation.", "GitHub Actions, AWS ECS, GCP Cloud Run.",
                 "Vercel powers serverless hosting and developer deployment experiences.", "2026-09-30", 1},
                {5, "Cloud Support Architect", "google", "Google", "Mountain View, CA", "$120k - $140k", "3-5 Years", "Hybrid", "2026-08-09",
                 "Coordinate with cloud enterprise clients to resolve deployment roadblocks.",
                 "Networking protocols, Google Cloud Platform (GCP) or AWS credentials.",
                 "Support client cloud architectures, resolve pipeline issues.",
                 "GCP Cloud Architect certification.", "Kubernetes, Istio Service Mesh, BigQuery.",
                 "Google Cloud Platform provides secure, scalable data analytics.", "2026-09-20", 1},
                {6, "Senior Python Platform Engineer", "netflix", "Netflix", "Los Gatos, CA", "$180k - $220k", "5+ Years", "Full Time", "2026-08-11",
                 "Optimize streaming data pipeline pipelines and manage distributed cached structures.",
                 "Python, Django/FastAPI, Apache Kafka, Redis, Distributed Systems.",
                 "Develop real-time streaming tools, manage cloud data lakes.",
                 "BS/MS in Computer Science with extensive platform experience.", "AWS, Kubernetes, PySpark.",
                 "Netflix provides entertainment and videos to hundreds of millions of users.", "2026-09-25", 1},
                {7, "iOS Product Developer", "apple", "Apple", "Cupertino, CA", "$150k - $175k", "3-5 Years", "Hybrid", "2026-08-12",
                 "Help build the next generation of visual interface components for core iOS system applications.",
                 "Swift, SwiftUI, UIKit, CoreData, Apple Human Interface Guidelines.",
                 "Code iOS core UI layouts, optimize animations performance.",
                 "Experience launching consumer iOS applications in the App Store.", "Combine, XCTest, Git.",
                 "Apple crafts consumer-focused hardware and software architectures.", "2026-10-01", 1},
                {8, "Frontend Engineer - UI Library", "github", "GitHub", "San Francisco, CA", "$130k - $155k", "3-5 Years", "Remote", "2026-08-14",
                 "Maintain and improve the open-source Primer Design System components and documentation.",
                 "JavaScript/TypeScript, React, CSS-in-JS, Semantic HTML, Web Accessibility.",
                 "Build accessible frontend packages, write guidelines.",
                 "History of open-source contributions and accessible UI system design.", "Stitches, styled-components, Jest.",
                 "GitHub provides software repository hosting and developer workflow tools.", "2026-09-18", 1},
                {9, "Graduate Software Engineer", "microsoft", "Microsoft", "Bangalore, India", "₹18L - ₹24L", "Fresher", "Full Time", "2026-08-15",
                 "A vacancy for fresh computer science graduates across cloud and web divisions.",
                 "Java, C++, or C#, Data Structures, Algorithms, SQL database basics.",
                 "Participate in coding review, write unit tests.",
                 "BE/BTech or MCA graduating in 2026/2027.", "Azure Cloud, Git, Python, REST APIs.",
                 "Microsoft India Development Center works on key enterprise components.", "2026-09-30", 1},
                {10, "Junior QA Engineer", "stripe", "Stripe", "Bangalore, India", "₹12L - ₹16L", "1-2 Years", "Full Time", "2026-08-16",
                 "Identify layout inconsistencies and test payment endpoints integrations.",
                 "JavaScript, Selenium WebDriver, Manual Testing practices.",
                 "Review bug tickets, run automated visual tests.",
                 "BTech/MCA, passion for software quality and UI precision.", "Cypress, Postman, JIRA, Jenkins.",
                 "Stripe India develops regional financial configurations and merchant features.", "2026-09-28", 1}
            };

            String jobSql = "INSERT OR IGNORE INTO jobs (" +
                    "id, title, company_id, company_name, location, salary, experience, type, posted_date, " +
                    "description, requirements, responsibilities, preferred_qualifications, preferred_skills, " +
                    "about_company, deadline, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";
            try (PreparedStatement pstmt = conn.prepareStatement(jobSql)) {
                for (Object[] j : jobs) {
                    pstmt.setInt(1, (Integer) j[0]);
                    for (int i = 1; i <= 15; i++) {
                        pstmt.setString(i + 1, (String) j[i]);
                    }
                    pstmt.setInt(17, (Integer) j[16]);
                    pstmt.executeUpdate();
                }
            }

            // Seed Applications
            stmt.execute("INSERT OR IGNORE INTO applications (" +
                    "id, job_id, company_id, student_email, student_name, student_age, student_phone, student_city, " +
                    "status, applied_date, resume_name, cover_letter, highest_qualification, degree, specialization, " +
                    "college, graduation_year, gpa, technical_skills, soft_skills, is_fresher" +
                    ") VALUES (" +
                    "'APP-2026-00101', 2, 'microsoft', 'student@example.com', 'Jane Doe', 23, '+91 98765 43210', 'Bangalore', " +
                    "'Shortlisted', '2026-08-04', 'Jane_Doe_Resume_MCA.pdf', " +
                    "'I would be thrilled to work on the Azure SDK team. I have built Spring Boot templates and understand basic Java patterns.', " +
                    "'MCA', 'Master of Computer Applications', 'Computer Science', 'Kristu Jayanti College', '2026', '8.5 CGPA', " +
                    "'Java, Python, SQL, HTML, CSS, JavaScript', 'Communication, Teamwork, Problem Solving', 1" +
                    ");");

            stmt.execute("INSERT OR IGNORE INTO applications (" +
                    "id, job_id, company_id, student_email, student_name, student_age, student_phone, student_city, " +
                    "status, applied_date, resume_name, cover_letter, highest_qualification, degree, specialization, " +
                    "college, graduation_year, gpa, technical_skills, soft_skills, is_fresher" +
                    ") VALUES (" +
                    "'APP-2026-00102', 1, 'stripe', 'student@example.com', 'Jane Doe', 23, '+1 (555) 234-5678', 'Bangalore', " +
                    "'Applied', '2026-08-08', 'Jane_Doe_Resume_MCA.pdf', " +
                    "'I have over a year of experience working on responsive React components and dashboard structures.', " +
                    "'MCA', 'Master of Computer Applications', 'Computer Science', 'Kristu Jayanti College', '2026', '8.5 CGPA', " +
                    "'Java, Python, SQL, HTML, CSS, JavaScript', 'Communication, Teamwork, Problem Solving', 1" +
                    ");");

            // Seed Interviews
            stmt.execute("INSERT OR IGNORE INTO interviews (" +
                    "id, app_id, job_id, company_id, company_name, job_title, student_email, student_name, " +
                    "round_title, date, time, duration, interviewer_name, interviewer_email, meeting_link, " +
                    "notes, status, feedback, created_at" +
                    ") VALUES (" +
                    "'INT-2026-001', 'APP-2026-00101', 2, 'microsoft', 'Microsoft', 'Junior Java Developer', " +
                    "'student@example.com', 'Jane Doe', 'Technical Round 1: Core Java & Spring Boot', " +
                    "'2026-10-10', '11:00 AM', '45 Minutes', 'Satya Nadella / Microsoft HR Team', 'hr@microsoft.com', " +
                    "'JC-ROOM-MSFT-101', 'Prepare discussion on Object-Oriented design, Spring Boot REST controllers, and live coding.', " +
                    "'Scheduled', '', '2026-08-10'" +
                    ");");

            // Seed Saved Jobs
            stmt.execute("INSERT OR IGNORE INTO saved_jobs (student_email, job_id) VALUES ('student@example.com', 2);");

        } catch (SQLException e) {
            System.err.println("[DatabaseHelper] Error seeding initial records: " + e.getMessage());
        }
    }
}
