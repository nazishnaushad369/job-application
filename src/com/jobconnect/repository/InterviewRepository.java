package com.jobconnect.repository;

import com.jobconnect.model.Interview;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * InterviewRepository.java
 * Package: com.jobconnect.repository
 * Repository for managing scheduled Interviews in SQLite database.
 */
public class InterviewRepository {

    public static synchronized List<Interview> getAllInterviews() {
        List<Interview> list = new ArrayList<>();
        String sql = "SELECT * FROM interviews ORDER BY date DESC;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {
            while (rs.next()) {
                list.add(mapInterview(rs));
            }
        } catch (SQLException e) {
            System.err.println("[InterviewRepository] Error getting interviews: " + e.getMessage());
        }
        return list;
    }

    public static synchronized Interview getInterviewById(String id) {
        if (id == null) return null;
        String sql = "SELECT * FROM interviews WHERE id = ? OR app_id = ? OR meeting_link = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, id);
            pstmt.setString(2, id);
            pstmt.setString(3, id);
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return mapInterview(rs);
                }
            }
        } catch (SQLException e) {
            System.err.println("[InterviewRepository] Error getting interview: " + e.getMessage());
        }
        return null;
    }

    public static synchronized boolean saveInterview(Interview i) {
        if (i == null || i.getId() == null) return false;

        String sql = "INSERT OR REPLACE INTO interviews (" +
                "id, app_id, job_id, company_id, company_name, job_title, student_email, student_name, " +
                "round_title, date, time, duration, interviewer_name, interviewer_email, meeting_link, " +
                "notes, status, feedback, created_at) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setString(1, i.getId());
            pstmt.setString(2, i.getAppId());
            pstmt.setInt(3, i.getJobId());
            pstmt.setString(4, i.getCompanyId());
            pstmt.setString(5, i.getCompanyName());
            pstmt.setString(6, i.getJobTitle());
            pstmt.setString(7, i.getStudentEmail());
            pstmt.setString(8, i.getStudentName());
            pstmt.setString(9, i.getRoundTitle());
            pstmt.setString(10, i.getDate());
            pstmt.setString(11, i.getTime());
            pstmt.setString(12, i.getDuration());
            pstmt.setString(13, i.getInterviewerName());
            pstmt.setString(14, i.getInterviewerEmail());
            pstmt.setString(15, i.getMeetingLink());
            pstmt.setString(16, i.getNotes());
            pstmt.setString(17, i.getStatus());
            pstmt.setString(18, i.getFeedback());
            pstmt.setString(19, i.getCreatedAt());

            pstmt.executeUpdate();
            return true;
        } catch (SQLException e) {
            System.err.println("[InterviewRepository] Error saving interview: " + e.getMessage());
            return false;
        }
    }

    public static synchronized boolean saveFeedback(String id, String feedback) {
        String sql = "UPDATE interviews SET feedback = ?, status = 'Completed' WHERE id = ? OR app_id = ? OR meeting_link = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, feedback);
            pstmt.setString(2, id);
            pstmt.setString(3, id);
            pstmt.setString(4, id);
            return pstmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("[InterviewRepository] Error saving feedback: " + e.getMessage());
            return false;
        }
    }

    private static Interview mapInterview(ResultSet rs) throws SQLException {
        return new Interview(
                rs.getString("id"),
                rs.getString("app_id"),
                rs.getInt("job_id"),
                rs.getString("company_id"),
                rs.getString("company_name"),
                rs.getString("job_title"),
                rs.getString("student_email"),
                rs.getString("student_name"),
                rs.getString("round_title"),
                rs.getString("date"),
                rs.getString("time"),
                rs.getString("duration"),
                rs.getString("interviewer_name"),
                rs.getString("interviewer_email"),
                rs.getString("meeting_link"),
                rs.getString("notes"),
                rs.getString("status"),
                rs.getString("feedback"),
                rs.getString("created_at")
        );
    }
}
