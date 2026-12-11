package com.jobconnect.repository;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * SavedJobRepository.java
 * Package: com.jobconnect.repository
 * Repository for managing student saved / bookmarked jobs in SQLite database.
 */
public class SavedJobRepository {

    public static synchronized List<Integer> getSavedJobIds(String email) {
        List<Integer> list = new ArrayList<>();
        if (email == null) return list;

        String sql = "SELECT job_id FROM saved_jobs WHERE LOWER(student_email) = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, email.toLowerCase().trim());
            try (ResultSet rs = pstmt.executeQuery()) {
                while (rs.next()) {
                    list.add(rs.getInt("job_id"));
                }
            }
        } catch (SQLException e) {
            System.err.println("[SavedJobRepository] Error getting saved job IDs: " + e.getMessage());
        }
        return list;
    }

    public static synchronized boolean isJobSaved(String email, int jobId) {
        if (email == null) return false;
        String sql = "SELECT 1 FROM saved_jobs WHERE LOWER(student_email) = ? AND job_id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, email.toLowerCase().trim());
            pstmt.setInt(2, jobId);
            try (ResultSet rs = pstmt.executeQuery()) {
                return rs.next();
            }
        } catch (SQLException e) {
            System.err.println("[SavedJobRepository] Error checking saved status: " + e.getMessage());
            return false;
        }
    }

    public static synchronized boolean toggleSaveJob(String email, int jobId) {
        if (email == null) return false;
        boolean currentlySaved = isJobSaved(email, jobId);
        String sql = currentlySaved ?
                "DELETE FROM saved_jobs WHERE LOWER(student_email) = ? AND job_id = ?;" :
                "INSERT OR IGNORE INTO saved_jobs (student_email, job_id) VALUES (?, ?);";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, email.toLowerCase().trim());
            pstmt.setInt(2, jobId);
            pstmt.executeUpdate();
            return !currentlySaved;
        } catch (SQLException e) {
            System.err.println("[SavedJobRepository] Error toggling saved job: " + e.getMessage());
            return currentlySaved;
        }
    }
}
