package com.jobconnect.model;

/**
 * Application.java
 * Package: com.jobconnect.model
 * Represents a Job Application submission in the JobConnect application.
 */
public class Application {
    private String id;
    private int jobId;
    private String companyId;
    private String studentEmail;
    private String studentName;
    private int studentAge;
    private String studentPhone;
    private String studentCity;
    private String status;
    private String appliedDate;
    private String resumeName;
    private String coverLetter;
    private Education education;
    private String technicalSkills;
    private String softSkills;
    private Experience experience;

    // Default Constructor
    public Application() {
        this.id = "";
        this.jobId = 0;
        this.companyId = "";
        this.studentEmail = "";
        this.studentName = "";
        this.studentAge = 0;
        this.studentPhone = "";
        this.studentCity = "";
        this.status = "";
        this.appliedDate = "";
        this.resumeName = "";
        this.coverLetter = "";
        this.education = new Education();
        this.technicalSkills = "";
        this.softSkills = "";
        this.experience = new Experience();
    }

    // Parameterized Constructor
    public Application(String id, int jobId, String companyId, String studentEmail, String studentName,
                       int studentAge, String studentPhone, String studentCity, String status,
                       String appliedDate, String resumeName, String coverLetter, Education education,
                       String technicalSkills, String softSkills, Experience experience) {
        this.id = id;
        this.jobId = jobId;
        this.companyId = companyId;
        this.studentEmail = studentEmail;
        this.studentName = studentName;
        this.studentAge = studentAge;
        this.studentPhone = studentPhone;
        this.studentCity = studentCity;
        this.status = status;
        this.appliedDate = appliedDate;
        this.resumeName = resumeName;
        this.coverLetter = coverLetter;
        this.education = education;
        this.technicalSkills = technicalSkills;
        this.softSkills = softSkills;
        this.experience = experience;
    }

    // Getters and Setters
    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public int getJobId() {
        return jobId;
    }

    public void setJobId(int jobId) {
        this.jobId = jobId;
    }

    public String getCompanyId() {
        return companyId;
    }

    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    public String getStudentEmail() {
        return studentEmail;
    }

    public void setStudentEmail(String studentEmail) {
        this.studentEmail = studentEmail;
    }

    public String getStudentName() {
        return studentName;
    }

    public void setStudentName(String studentName) {
        this.studentName = studentName;
    }

    public int getStudentAge() {
        return studentAge;
    }

    public void setStudentAge(int studentAge) {
        this.studentAge = studentAge;
    }

    public String getStudentPhone() {
        return studentPhone;
    }

    public void setStudentPhone(String studentPhone) {
        this.studentPhone = studentPhone;
    }

    public String getStudentCity() {
        return studentCity;
    }

    public void setStudentCity(String studentCity) {
        this.studentCity = studentCity;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getAppliedDate() {
        return appliedDate;
    }

    public void setAppliedDate(String appliedDate) {
        this.appliedDate = appliedDate;
    }

    public String getResumeName() {
        return resumeName;
    }

    public void setResumeName(String resumeName) {
        this.resumeName = resumeName;
    }

    public String getCoverLetter() {
        return coverLetter;
    }

    public void setCoverLetter(String coverLetter) {
        this.coverLetter = coverLetter;
    }

    public Education getEducation() {
        return education;
    }

    public void setEducation(Education education) {
        this.education = education;
    }

    public String getTechnicalSkills() {
        return technicalSkills;
    }

    public void setTechnicalSkills(String technicalSkills) {
        this.technicalSkills = technicalSkills;
    }

    public String getSoftSkills() {
        return softSkills;
    }

    public void setSoftSkills(String softSkills) {
        this.softSkills = softSkills;
    }

    public Experience getExperience() {
        return experience;
    }

    public void setExperience(Experience experience) {
        this.experience = experience;
    }

    @Override
    public String toString() {
        return "Application{" +
                "id='" + id + '\'' +
                ", studentName='" + studentName + '\'' +
                ", status='" + status + '\'' +
                ", appliedDate='" + appliedDate + '\'' +
                '}';
    }
}
