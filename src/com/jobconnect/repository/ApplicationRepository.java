package com.jobconnect.repository;

import com.jobconnect.model.Application;
import com.jobconnect.model.Education;
import com.jobconnect.model.Experience;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * ApplicationRepository.java
 * Package: com.jobconnect.repository
 * Repository for managing Application submissions in SQLite database.
 */
public class ApplicationRepository {

    public static synchronized List<Application> getAllApplications() {
        List<Application> list = new ArrayList<>();
        String sql = "SELECT * FROM applications ORDER BY applied_date DESC;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {
            while (rs.next()) {
                list.add(mapApplication(rs));
            }
        } catch (SQLException e) {
            System.err.println("[ApplicationRepository] Error getting applications: " + e.getMessage());
        }
        return list;
    }

    public static synchronized Application getApplicationById(String id) {
        if (id == null) return null;
        String sql = "SELECT * FROM applications WHERE id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, id);
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return mapApplication(rs);
                }
            }
        } catch (SQLException e) {
            System.err.println("[ApplicationRepository] Error finding application: " + e.getMessage());
        }
        return null;
    }

    public static synchronized boolean saveApplication(Application app) {
        if (app == null || app.getId() == null) return false;

        String sql = "INSERT OR REPLACE INTO applications (" +
                "id, job_id, company_id, student_email, student_name, student_age, student_phone, student_city, " +
                "status, applied_date, resume_name, cover_letter, highest_qualification, degree, specialization, " +
                "college, graduation_year, gpa, technical_skills, soft_skills, is_fresher, " +
                "experience_company, experience_role, experience_years, experience_description" +
                ") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, app.getId());
            pstmt.setInt(2, app.getJobId());
            pstmt.setString(3, app.getCompanyId());
            pstmt.setString(4, app.getStudentEmail());
            pstmt.setString(5, app.getStudentName());
            pstmt.setInt(6, app.getStudentAge());
            pstmt.setString(7, app.getStudentPhone());
            pstmt.setString(8, app.getStudentCity());
            pstmt.setString(9, app.getStatus());
            pstmt.setString(10, app.getAppliedDate());
            pstmt.setString(11, app.getResumeName());
            pstmt.setString(12, app.getCoverLetter());

            Education edu = app.getEducation();
            if (edu == null) edu = new Education();
            pstmt.setString(13, edu.getHighestQualification());
            pstmt.setString(14, edu.getDegree());
            pstmt.setString(15, edu.getSpecialization());
            pstmt.setString(16, edu.getCollege());
            pstmt.setString(17, edu.getGraduationYear());
            pstmt.setString(18, edu.getGpa());

            pstmt.setString(19, app.getTechnicalSkills());
            pstmt.setString(20, app.getSoftSkills());

            Experience exp = app.getExperience();
            if (exp == null) exp = new Experience();
            pstmt.setInt(21, exp.getIsFresher() ? 1 : 0);
            pstmt.setString(22, exp.getCompany());
            pstmt.setString(23, exp.getRole());
            pstmt.setString(24, exp.getYears());
            pstmt.setString(25, exp.getDescription());

            pstmt.executeUpdate();
            return true;
        } catch (SQLException e) {
            System.err.println("[ApplicationRepository] Error saving application: " + e.getMessage());
            return false;
        }
    }

    public static synchronized boolean updateApplicationStatus(String id, String status) {
        String sql = "UPDATE applications SET status = ? WHERE id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, status);
            pstmt.setString(2, id);
            return pstmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("[ApplicationRepository] Error updating application status: " + e.getMessage());
            return false;
        }
    }

    public static synchronized boolean deleteApplication(String id) {
        String sql = "DELETE FROM applications WHERE id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, id);
            return pstmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("[ApplicationRepository] Error deleting application: " + e.getMessage());
            return false;
        }
    }

    private static Application mapApplication(ResultSet rs) throws SQLException {
        Education edu = new Education(
                rs.getString("highest_qualification"),
                rs.getString("degree"),
                rs.getString("specialization"),
                rs.getString("college"),
                rs.getString("graduation_year"),
                rs.getString("gpa")
        );

        Experience exp = new Experience(
                rs.getInt("is_fresher") == 1,
                rs.getString("experience_company"),
                rs.getString("experience_role"),
                rs.getString("experience_years"),
                rs.getString("experience_description")
        );

        return new Application(
                rs.getString("id"),
                rs.getInt("job_id"),
                rs.getString("company_id"),
                rs.getString("student_email"),
                rs.getString("student_name"),
                rs.getInt("student_age"),
                rs.getString("student_phone"),
                rs.getString("student_city"),
                rs.getString("status"),
                rs.getString("applied_date"),
                rs.getString("resume_name"),
                rs.getString("cover_letter"),
                edu,
                rs.getString("technical_skills"),
                rs.getString("soft_skills"),
                exp
        );
    }
}
