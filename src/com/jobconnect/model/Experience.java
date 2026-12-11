package com.jobconnect.model;

/**
 * Experience.java
 * Package: com.jobconnect.model
 * Represents professional experience details of a user.
 */
public class Experience {
    private boolean isFresher;
    private String company;
    private String role;
    private String years;
    private String description;

    // Default Constructor
    public Experience() {
        this.isFresher = true;
        this.company = "";
        this.role = "";
        this.years = "";
        this.description = "";
    }

    // Parameterized Constructor
    public Experience(boolean isFresher, String company, String role, String years, String description) {
        this.isFresher = isFresher;
        this.company = company;
        this.role = role;
        this.years = years;
        this.description = description;
    }

    // Getters and Setters
    public boolean getIsFresher() {
        return isFresher;
    }

    public void setIsFresher(boolean isFresher) {
        this.isFresher = isFresher;
    }

    public String getCompany() {
        return company;
    }

    public void setCompany(String company) {
        this.company = company;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getYears() {
        return years;
    }

    public void setYears(String years) {
        this.years = years;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    @Override
    public String toString() {
        return "Experience{" +
                "isFresher=" + isFresher +
                ", company='" + company + '\'' +
                ", role='" + role + '\'' +
                ", years='" + years + '\'' +
                ", description='" + description + '\'' +
                '}';
    }
}
