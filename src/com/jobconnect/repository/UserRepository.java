package com.jobconnect.repository;

import com.jobconnect.model.User;
import com.jobconnect.model.Education;
import com.jobconnect.model.Experience;

import java.sql.Connection;
import java.sql.PreparedStatement;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;

/**
 * UserRepository.java
 * Package: com.jobconnect.repository
 * Database repository class managing User data queries and commands using SQLite via JDBC.
 */
public class UserRepository {

    // Static block to trigger database table initialization
    static {
        try {
            Class.forName("com.jobconnect.repository.DatabaseHelper");
        } catch (ClassNotFoundException e) {
            System.err.println("[UserRepository] DatabaseHelper initializer failed to load: " + e.getMessage());
        }
    }

    /**
     * Registers a new user inside the SQLite database.
     */
    public static synchronized void addUser(User user) {
        if (user == null) return;

        String query = "INSERT OR REPLACE INTO users (" +
                "email, username, password, role, company_id, phone, dob, age, gender, city, state, address, " +
                "title, bio, technical_skills, soft_skills, " +
                "highest_qualification, degree, specialization, college, graduation_year, gpa, " +
                "is_fresher, experience_company, experience_role, experience_years, experience_description, " +
                "resume, avatar, blocked" +
                ") VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?);";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(query)) {

            pstmt.setString(1, user.getEmail());
            pstmt.setString(2, user.getUsername() != null && !user.getUsername().isEmpty() ? user.getUsername() : user.getName());
            pstmt.setString(3, user.getPassword());
            pstmt.setString(4, user.getRole());
            pstmt.setString(5, user.getCompanyId());
            pstmt.setString(6, user.getPhone());
            pstmt.setString(7, user.getDob());
            pstmt.setInt(8, user.getAge());
            pstmt.setString(9, user.getGender());
            pstmt.setString(10, user.getCity());
            pstmt.setString(11, user.getState());
            pstmt.setString(12, user.getAddress());
            pstmt.setString(13, user.getTitle());
            pstmt.setString(14, user.getBio());
            pstmt.setString(15, user.getTechnicalSkills());
            pstmt.setString(16, user.getSoftSkills());

            Education edu = user.getEducation();
            if (edu == null) edu = new Education();
            pstmt.setString(17, edu.getHighestQualification());
            pstmt.setString(18, edu.getDegree());
            pstmt.setString(19, edu.getSpecialization());
            pstmt.setString(20, edu.getCollege());
            pstmt.setString(21, edu.getGraduationYear());
            pstmt.setString(22, edu.getGpa());

            Experience exp = user.getExperience();
            if (exp == null) exp = new Experience();
            pstmt.setInt(23, exp.getIsFresher() ? 1 : 0);
            pstmt.setString(24, exp.getCompany());
            pstmt.setString(25, exp.getRole());
            pstmt.setString(26, exp.getYears());
            pstmt.setString(27, exp.getDescription());

            pstmt.setString(28, user.getResume());
            pstmt.setString(29, user.getAvatar());
            pstmt.setInt(30, user.getBlocked() ? 1 : 0);

            pstmt.executeUpdate();

        } catch (SQLException e) {
            System.err.println("[UserRepository] Error registering new user: " + e.getMessage());
        }
    }

    /**
     * Updates an existing user's details.
     */
    public static synchronized boolean updateUser(User user) {
        if (user == null || user.getEmail() == null) return false;

        String query = "UPDATE users SET " +
                "username = ?, phone = ?, dob = ?, age = ?, gender = ?, city = ?, state = ?, address = ?, " +
                "title = ?, bio = ?, technical_skills = ?, soft_skills = ?, " +
                "highest_qualification = ?, degree = ?, specialization = ?, college = ?, graduation_year = ?, gpa = ?, " +
                "is_fresher = ?, experience_company = ?, experience_role = ?, experience_years = ?, experience_description = ?, " +
                "resume = ?, avatar = ?, company_id = ?, blocked = ? " +
                "WHERE LOWER(email) = ?;";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(query)) {

            pstmt.setString(1, user.getUsername() != null && !user.getUsername().isEmpty() ? user.getUsername() : user.getName());
            pstmt.setString(2, user.getPhone());
            pstmt.setString(3, user.getDob());
            pstmt.setInt(4, user.getAge());
            pstmt.setString(5, user.getGender());
            pstmt.setString(6, user.getCity());
            pstmt.setString(7, user.getState());
            pstmt.setString(8, user.getAddress());
            pstmt.setString(9, user.getTitle());
            pstmt.setString(10, user.getBio());
            pstmt.setString(11, user.getTechnicalSkills());
            pstmt.setString(12, user.getSoftSkills());

            Education edu = user.getEducation();
            if (edu == null) edu = new Education();
            pstmt.setString(13, edu.getHighestQualification());
            pstmt.setString(14, edu.getDegree());
            pstmt.setString(15, edu.getSpecialization());
            pstmt.setString(16, edu.getCollege());
            pstmt.setString(17, edu.getGraduationYear());
            pstmt.setString(18, edu.getGpa());

            Experience exp = user.getExperience();
            if (exp == null) exp = new Experience();
            pstmt.setInt(19, exp.getIsFresher() ? 1 : 0);
            pstmt.setString(20, exp.getCompany());
            pstmt.setString(21, exp.getRole());
            pstmt.setString(22, exp.getYears());
            pstmt.setString(23, exp.getDescription());

            pstmt.setString(24, user.getResume());
            pstmt.setString(25, user.getAvatar());
            pstmt.setString(26, user.getCompanyId());
            pstmt.setInt(27, user.getBlocked() ? 1 : 0);
            pstmt.setString(28, user.getEmail().toLowerCase().trim());

            return pstmt.executeUpdate() > 0;

        } catch (SQLException e) {
            System.err.println("[UserRepository] Error updating user: " + e.getMessage());
            return false;
        }
    }

    /**
     * Toggles a user's blocked status.
     */
    public static synchronized boolean toggleBlockUser(String email) {
        User u = getUserByEmail(email);
        if (u == null) return false;
        boolean newBlocked = !u.getBlocked();

        String query = "UPDATE users SET blocked = ? WHERE LOWER(email) = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(query)) {
            pstmt.setInt(1, newBlocked ? 1 : 0);
            pstmt.setString(2, email.toLowerCase().trim());
            pstmt.executeUpdate();
            return newBlocked;
        } catch (SQLException e) {
            System.err.println("[UserRepository] Error toggling user block: " + e.getMessage());
            return false;
        }
    }

    /**
     * Finds a user by email address (case-insensitive).
     */
    public static synchronized User getUserByEmail(String email) {
        if (email == null) return null;

        String query = "SELECT * FROM users WHERE LOWER(email) = ?;";
        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(query)) {

            pstmt.setString(1, email.toLowerCase().trim());
            try (ResultSet rs = pstmt.executeQuery()) {
                if (rs.next()) {
                    return mapUser(rs);
                }
            }
        } catch (SQLException e) {
            System.err.println("[UserRepository] Error searching user by email: " + e.getMessage());
        }
        return null;
    }

    /**
     * Checks if a user already exists with this email.
     */
    public static synchronized boolean userExists(String email) {
        return getUserByEmail(email) != null;
    }

    /**
     * Lists all registered users.
     */
    public static synchronized List<User> getAllUsers() {
        List<User> userList = new ArrayList<>();
        String query = "SELECT * FROM users;";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(query);
             ResultSet rs = pstmt.executeQuery()) {

            while (rs.next()) {
                userList.add(mapUser(rs));
            }

        } catch (SQLException e) {
            System.err.println("[UserRepository] Error listing all users: " + e.getMessage());
        }
        return userList;
    }

    /**
     * Lists users filtered by role.
     */
    public static synchronized List<User> getUsersByRole(String role) {
        List<User> userList = new ArrayList<>();
        String query = "SELECT * FROM users WHERE LOWER(role) = ?;";

        try (Connection conn = DatabaseHelper.getConnection();
             PreparedStatement pstmt = conn.prepareStatement(query)) {

            pstmt.setString(1, role.toLowerCase().trim());
            try (ResultSet rs = pstmt.executeQuery()) {
                while (rs.next()) {
                    userList.add(mapUser(rs));
                }
            }

        } catch (SQLException e) {
            System.err.println("[UserRepository] Error filtering users by role: " + e.getMessage());
        }
        return userList;
    }

    /**
     * ResultSet mapper helper to parse database columns into User entity bean.
     */
    private static User mapUser(ResultSet rs) throws SQLException {
        User user = new User();
        user.setEmail(rs.getString("email"));
        user.setUsername(rs.getString("username"));
        user.setPassword(rs.getString("password"));
        user.setRole(rs.getString("role"));
        user.setCompanyId(rs.getString("company_id") != null ? rs.getString("company_id") : "");
        user.setPhone(rs.getString("phone"));
        user.setDob(rs.getString("dob"));
        user.setAge(rs.getInt("age"));
        user.setGender(rs.getString("gender"));
        user.setCity(rs.getString("city"));
        user.setState(rs.getString("state"));
        user.setAddress(rs.getString("address"));
        user.setTitle(rs.getString("title"));
        user.setBio(rs.getString("bio"));
        user.setTechnicalSkills(rs.getString("technical_skills"));
        user.setSoftSkills(rs.getString("soft_skills"));

        Education edu = new Education(
                rs.getString("highest_qualification"),
                rs.getString("degree"),
                rs.getString("specialization"),
                rs.getString("college"),
                rs.getString("graduation_year"),
                rs.getString("gpa")
        );
        user.setEducation(edu);

        Experience exp = new Experience(
                rs.getInt("is_fresher") == 1,
                rs.getString("experience_company"),
                rs.getString("experience_role"),
                rs.getString("experience_years"),
                rs.getString("experience_description")
        );
        user.setExperience(exp);

        user.setResume(rs.getString("resume"));
        user.setAvatar(rs.getString("avatar"));
        user.setBlocked(rs.getInt("blocked") == 1);

        return user;
    }
}
