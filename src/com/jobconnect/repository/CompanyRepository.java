package com.jobconnect.repository;

import com.jobconnect.model.Company;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * CompanyRepository.java
 * Package: com.jobconnect.repository
 * Repository for managing Company records in SQLite database.
 */
public class CompanyRepository {

    public static synchronized List<Company> getAllCompanies() {
        List<Company> list = new ArrayList<>();
        String sql = "SELECT * FROM companies;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql);
             ResultSet rs = pstmt.executeQuery()) {
            while (rs.next()) {
                list.add(mapCompany(rs));
            }
        } catch (SQLException e) {
            System.err.println("[CompanyRepository] Error fetching companies: " + e.getMessage());
        }
        return list;
    }

    public static synchronized Company getCompanyById(String id) {
        if (id == null) return null;
        String sql = "SELECT * FROM companies WHERE LOWER(id) = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, id.toLowerCase().trim());
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return mapCompany(rs);
                }
            }
        } catch (SQLException e) {
            System.err.println("[CompanyRepository] Error finding company: " + e.getMessage());
        }
        return null;
    }

    public static synchronized void saveCompany(Company c) {
        if (c == null || c.getId() == null) return;
        String sql = "INSERT OR REPLACE INTO companies (id, name, logo, industry, size, location, website, description) " +
                     "VALUES (?, ?, ?, ?, ?, ?, ?, ?);";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(sql)) {
            pstmt.setString(1, c.getId());
            pstmt.setString(2, c.getName());
            pstmt.setString(3, c.getLogo());
            pstmt.setString(4, c.getIndustry());
            pstmt.setString(5, c.getSize());
            pstmt.setString(6, c.getLocation());
            pstmt.setString(7, c.getWebsite());
            pstmt.setString(8, c.getDescription());
            pstmt.executeUpdate();
        } catch (SQLException e) {
            System.err.println("[CompanyRepository] Error saving company: " + e.getMessage());
        }
    }

    private static Company mapCompany(ResultSet rs) throws SQLException {
        return new Company(
                rs.getString("id"),
                rs.getString("name"),
                rs.getString("logo"),
                rs.getString("industry"),
                rs.getString("size"),
                rs.getString("location"),
                rs.getString("website"),
                rs.getString("description")
        );
    }
}
