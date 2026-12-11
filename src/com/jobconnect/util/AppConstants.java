package com.jobconnect.util;

/**
 * AppConstants.java
 * Package: com.jobconnect.util
 * Centralized application constants and configuration parameters for JobConnect.
 * Demonstrates clean architecture and avoidance of magic strings across the system.
 */
public final class AppConstants {

    private AppConstants() {
        // Prevent instantiation
    }

    // System Information
    public static final String APP_NAME = "JobConnect Portal";
    public static final String APP_VERSION = "2.0.0";
    public static final int DEFAULT_PORT = 8080;
    public static final String DATABASE_URL = "jdbc:sqlite:jobconnect.db";

    // User Roles
    public static final String ROLE_STUDENT = "student";
    public static final String ROLE_HR = "hr";
    public static final String ROLE_ADMIN = "admin";

    // Application Statuses
    public static final String STATUS_APPLIED = "Applied";
    public static final String STATUS_SHORTLISTED = "Shortlisted";
    public static final String STATUS_SELECTED = "Selected";
    public static final String STATUS_REJECTED = "Rejected";

    // Interview Statuses
    public static final String INTERVIEW_SCHEDULED = "Scheduled";
    public static final String INTERVIEW_COMPLETED = "Completed";
    public static final String INTERVIEW_CANCELLED = "Cancelled";

    // Validation Constraints
    public static final int MIN_USERNAME_LENGTH = 3;
    public static final int MIN_PASSWORD_LENGTH = 6;
}
