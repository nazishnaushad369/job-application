package com.jobconnect.model;

/**
 * Company.java
 * Package: com.jobconnect.model
 * Represents a Company entity in the JobConnect application.
 */
public class Company {
    private String id;
    private String name;
    private String logo;
    private String industry;
    private String size;
    private String location;
    private String website;
    private String description;

    // Default Constructor
    public Company() {
        this.id = "";
        this.name = "";
        this.logo = "";
        this.industry = "";
        this.size = "";
        this.location = "";
        this.website = "";
        this.description = "";
    }

    // Parameterized Constructor
    public Company(String id, String name, String logo, String industry, String size, String location, String website, String description) {
        this.id = id;
        this.name = name;
        this.logo = logo;
        this.industry = industry;
        this.size = size;
        this.location = location;
        this.website = website;
        this.description = description;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getLogo() {
        return logo;
    }

    public void setLogo(String logo) {
        this.logo = logo;
    }

    public String getIndustry() {
        return industry;
    }

    public void setIndustry(String industry) {
        this.industry = industry;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getWebsite() {
        return website;
    }

    public void setWebsite(String website) {
        this.website = website;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    @Override
    public String toString() {
        return "Company{" +
                "id='" + id + '\'' +
                ", name='" + name + '\'' +
                ", logo='" + logo + '\'' +
                ", industry='" + industry + '\'' +
                ", size='" + size + '\'' +
                ", location='" + location + '\'' +
                ", website='" + website + '\'' +
                ", description='" + description + '\'' +
                '}';
    }
}
