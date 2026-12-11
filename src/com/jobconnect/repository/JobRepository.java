package com.jobconnect.repository;

import com.jobconnect.model.Job;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * JobRepository.java
 * Package: com.jobconnect.repository
 * Repository for managing Job Openings in SQLite database.
 */
public class JobRepository {

    public static synchronized List<Job> getAllJobs() {
        List<Job> list = new ArrayList<>();
        String sql = "SELECT * FROM jobs ORDER BY id DESC;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {
            while (rs.next()) {
                list.add(mapJob(rs));
            }
        } catch (SQLException e) {
            System.err.println("[JobRepository] Error getting all jobs: " + e.getMessage());
        }
        return list;
    }

    public static synchronized Job getJobById(int id) {
        String sql = "SELECT * FROM jobs WHERE id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, id);
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return mapJob(rs);
                }
            }
        } catch (SQLException e) {
            System.err.println("[JobRepository] Error getting job by id: " + e.getMessage());
        }
        return null;
    }

    public static synchronized Job saveJob(Job job) {
        if (job == null) return null;

        if (job.getId() <= 0) {
            // Find max id
            int nextId = 1;
            String maxSql = "SELECT MAX(id) AS max_id FROM jobs;";
            try (Connection conn = DatabaseHelper.getConnection();
                 PreparedStatement pstmt = conn.prepareStatement(maxSql);
                 ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    nextId = rs.getInt("max_id") + 1;
                }
            } catch (SQLException e) {
                System.err.println("[JobRepository] Error generating job ID: " + e.getMessage());
            }
            job.setId(nextId);
        }

        String sql = "INSERT OR REPLACE INTO jobs (" +
                "id, title, company_id, company_name, location, salary, experience, type, posted_date, " +
                "description, requirements, responsibilities, preferred_qualifications, preferred_skills, " +
                "about_company, deadline, active) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {

            pstmt.setInt(1, job.getId());
            pstmt.setString(2, job.getTitle());
            pstmt.setString(3, job.getCompanyId());
            pstmt.setString(4, job.getCompanyName());
            pstmt.setString(5, job.getLocation());
            pstmt.setString(6, job.getSalary());
            pstmt.setString(7, job.getExperience());
            pstmt.setString(8, job.getType());
            pstmt.setString(9, job.getPostedDate());
            pstmt.setString(10, job.getDescription());
            pstmt.setString(11, job.getRequirements());
            pstmt.setString(12, job.getResponsibilities());
            pstmt.setString(13, job.getPreferredQualifications());
            pstmt.setString(14, job.getPreferredSkills());
            pstmt.setString(15, job.getAboutCompany());
            pstmt.setString(16, job.getDeadline());
            pstmt.setInt(17, job.getActive() ? 1 : 0);

            pstmt.executeUpdate();
            return job;
        } catch (SQLException e) {
            System.err.println("[JobRepository] Error saving job: " + e.getMessage());
            return null;
        }
    }

    public static synchronized boolean deleteJob(int id) {
        String sql = "DELETE FROM jobs WHERE id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, id);
            return pstmt.executeUpdate() > 0;
        } catch (SQLException e) {
            System.err.println("[JobRepository] Error deleting job: " + e.getMessage());
            return false;
        }
    }

    public static synchronized Boolean toggleJobActive(int id) {
        Job job = getJobById(id);
        if (job == null) return null;
        boolean newStatus = !job.getActive();

        String sql = "UPDATE jobs SET active = ? WHERE id = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setInt(1, newStatus ? 1 : 0);
            pstmt.setInt(2, id);
            pstmt.executeUpdate();
            return newStatus;
        } catch (SQLException e) {
            System.err.println("[JobRepository] Error toggling job active status: " + e.getMessage());
            return null;
        }
    }

    private static Job mapJob(ResultSet rs) throws SQLException {
        return new Job(
                rs.getInt("id"),
                rs.getString("title"),
                rs.getString("company_id"),
                rs.getString("company_name"),
                rs.getString("location"),
                rs.getString("salary"),
                rs.getString("experience"),
                rs.getString("type"),
                rs.getString("posted_date"),
                rs.getString("description"),
                rs.getString("requirements"),
                rs.getString("responsibilities"),
                rs.getString("preferred_qualifications"),
                rs.getString("preferred_skills"),
                rs.getString("about_company"),
                rs.getString("deadline"),
                rs.getInt("active") == 1
        );
    }
}
