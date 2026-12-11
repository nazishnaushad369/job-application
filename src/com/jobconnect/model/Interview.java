package com.jobconnect.model;

/**
 * Interview.java
 * Package: com.jobconnect.model
 * Represents an Interview schedule entity in the JobConnect application.
 */
public class Interview {
    private String id;
    private String appId;
    private int jobId;
    private String companyId;
    private String companyName;
    private String jobTitle;
    private String studentEmail;
    private String studentName;
    private String roundTitle;
    private String date;
    private String time;
    private String duration;
    private String interviewerName;
    private String interviewerEmail;
    private String meetingLink;
    private String notes;
    private String status;
    private String feedback;
    private String createdAt;

    // Default Constructor
    public Interview() {
        this.id = "";
        this.appId = "";
        this.jobId = 0;
        this.companyId = "";
        this.companyName = "";
        this.jobTitle = "";
        this.studentEmail = "";
        this.studentName = "";
        this.roundTitle = "Technical & HR Discussion";
        this.date = "";
        this.time = "";
        this.duration = "45 Minutes";
        this.interviewerName = "";
        this.interviewerEmail = "";
        this.meetingLink = "";
        this.notes = "";
        this.status = "Scheduled";
        this.feedback = "";
        this.createdAt = "";
    }

    // Parameterized Constructor
    public Interview(String id, String appId, int jobId, String companyId, String companyName,
                     String jobTitle, String studentEmail, String studentName, String roundTitle,
                     String date, String time, String duration, String interviewerName,
                     String interviewerEmail, String meetingLink, String notes, String status,
                     String feedback, String createdAt) {
        this.id = id;
        this.appId = appId;
        this.jobId = jobId;
        this.companyId = companyId;
        this.companyName = companyName;
        this.jobTitle = jobTitle;
        this.studentEmail = studentEmail;
        this.studentName = studentName;
        this.roundTitle = roundTitle;
        this.date = date;
        this.time = time;
        this.duration = duration;
        this.interviewerName = interviewerName;
        this.interviewerEmail = interviewerEmail;
        this.meetingLink = meetingLink;
        this.notes = notes;
        this.status = status;
        this.feedback = feedback;
        this.createdAt = createdAt;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }

    public String getAppId() { return appId; }
    public void setAppId(String appId) { this.appId = appId; }

    public int getJobId() { return jobId; }
    public void setJobId(int jobId) { this.jobId = jobId; }

    public String getCompanyId() { return companyId; }
    public void setCompanyId(String companyId) { this.companyId = companyId; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public String getStudentEmail() { return studentEmail; }
    public void setStudentEmail(String studentEmail) { this.studentEmail = studentEmail; }

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }

    public String getRoundTitle() { return roundTitle; }
    public void setRoundTitle(String roundTitle) { this.roundTitle = roundTitle; }

    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getDuration() { return duration; }
    public void setDuration(String duration) { this.duration = duration; }

    public String getInterviewerName() { return interviewerName; }
    public void setInterviewerName(String interviewerName) { this.interviewerName = interviewerName; }

    public String getInterviewerEmail() { return interviewerEmail; }
    public void setInterviewerEmail(String interviewerEmail) { this.interviewerEmail = interviewerEmail; }

    public String getMeetingLink() { return meetingLink; }
    public void setMeetingLink(String meetingLink) { this.meetingLink = meetingLink; }

    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }

    public String getCreatedAt() { return createdAt; }
    public void setCreatedAt(String createdAt) { this.createdAt = createdAt; }

    @Override
    public String toString() {
        return "Interview{" +
                "id='" + id + '\'' +
                ", appId='" + appId + '\'' +
                ", companyName='" + companyName + '\'' +
                ", jobTitle='" + jobTitle + '\'' +
                ", studentName='" + studentName + '\'' +
                ", date='" + date + '\'' +
                ", status='" + status + '\'' +
                '}';
    }
}
