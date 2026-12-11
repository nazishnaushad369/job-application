package com.jobconnect.model;

/**
 * Job.java
 * Package: com.jobconnect.model
 * Represents a Job Opening entity in the JobConnect application.
 */
public class Job {
    private int id;
    private String title;
    private String companyId;
    private String companyName;
    private String location;
    private String salary;
    private String experience;
    private String type;
    private String postedDate;
    private String description;
    private String requirements;
    private String responsibilities;
    private String preferredQualifications;
    private String preferredSkills;
    private String aboutCompany;
    private String deadline;
    private boolean active;

    // Default Constructor
    public Job() {
        this.id = 0;
        this.title = "";
        this.companyId = "";
        this.companyName = "";
        this.location = "";
        this.salary = "";
        this.experience = "";
        this.type = "";
        this.postedDate = "";
        this.description = "";
        this.requirements = "";
        this.responsibilities = "";
        this.preferredQualifications = "";
        this.preferredSkills = "";
        this.aboutCompany = "";
        this.deadline = "";
        this.active = false;
    }

    // Parameterized Constructor
    public Job(int id, String title, String companyId, String companyName, String location, String salary,
               String experience, String type, String postedDate, String description, String requirements,
               String responsibilities, String preferredQualifications, String preferredSkills,
               String aboutCompany, String deadline, boolean active) {
        this.id = id;
        this.title = title;
        this.companyId = companyId;
        this.companyName = companyName;
        this.location = location;
        this.salary = salary;
        this.experience = experience;
        this.type = type;
        this.postedDate = postedDate;
        this.description = description;
        this.requirements = requirements;
        this.responsibilities = responsibilities;
        this.preferredQualifications = preferredQualifications;
        this.preferredSkills = preferredSkills;
        this.aboutCompany = aboutCompany;
        this.deadline = deadline;
        this.active = active;
    }

    // Getters and Setters
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getCompanyId() {
        return companyId;
    }

    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    public String getCompanyName() {
        return companyName;
    }

    public void setCompanyName(String companyName) {
        this.companyName = companyName;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getSalary() {
        return salary;
    }

    public void setSalary(String salary) {
        this.salary = salary;
    }

    public String getExperience() {
        return experience;
    }

    public void setExperience(String experience) {
        this.experience = experience;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getPostedDate() {
        return postedDate;
    }

    public void setPostedDate(String postedDate) {
        this.postedDate = postedDate;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
    }

    public String getResponsibilities() {
        return responsibilities;
    }

    public void setResponsibilities(String responsibilities) {
        this.responsibilities = responsibilities;
    }

    public String getPreferredQualifications() {
        return preferredQualifications;
    }

    public void setPreferredQualifications(String preferredQualifications) {
        this.preferredQualifications = preferredQualifications;
    }

    public String getPreferredSkills() {
        return preferredSkills;
    }

    public void setPreferredSkills(String preferredSkills) {
        this.preferredSkills = preferredSkills;
    }

    public String getAboutCompany() {
        return aboutCompany;
    }

    public void setAboutCompany(String aboutCompany) {
        this.aboutCompany = aboutCompany;
    }

    public String getDeadline() {
        return deadline;
    }

    public void setDeadline(String deadline) {
        this.deadline = deadline;
    }

    public boolean getActive() {
        return active;
    }

    public void setActive(boolean active) {
        this.active = active;
    }

    @Override
    public String toString() {
        return "Job{" +
                "id=" + id +
                ", title='" + title + '\'' +
                ", companyName='" + companyName + '\'' +
                ", location='" + location + '\'' +
                ", salary='" + salary + '\'' +
                ", active=" + active +
                '}';
    }
}
