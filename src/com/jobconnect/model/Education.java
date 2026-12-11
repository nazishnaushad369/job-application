package com.jobconnect.model;

/**
 * Education.java
 * Package: com.jobconnect.model
 * Represents educational qualifications of a user.
 */
public class Education {
    private String highestQualification;
    private String degree;
    private String specialization;
    private String college;
    private String graduationYear;
    private String gpa;

    // Default Constructor
    public Education() {
        this.highestQualification = "";
        this.degree = "";
        this.specialization = "";
        this.college = "";
        this.graduationYear = "";
        this.gpa = "";
    }

    // Parameterized Constructor
    public Education(String highestQualification, String degree, String specialization, String college, String graduationYear, String gpa) {
        this.highestQualification = highestQualification;
        this.degree = degree;
        this.specialization = specialization;
        this.college = college;
        this.graduationYear = graduationYear;
        this.gpa = gpa;
    }

    // Getters and Setters
    public String getHighestQualification() {
        return highestQualification;
    }

    public void setHighestQualification(String highestQualification) {
        this.highestQualification = highestQualification;
    }

    public String getDegree() {
        return degree;
    }

    public void setDegree(String degree) {
        this.degree = degree;
    }

    public String getSpecialization() {
        return specialization;
    }

    public void setSpecialization(String specialization) {
        this.specialization = specialization;
    }

    public String getCollege() {
        return college;
    }

    public void setCollege(String college) {
        this.college = college;
    }

    public String getGraduationYear() {
        return graduationYear;
    }

    public void setGraduationYear(String graduationYear) {
        this.graduationYear = graduationYear;
    }

    public String getGpa() {
        return gpa;
    }

    public void setGpa(String gpa) {
        this.gpa = gpa;
    }

    @Override
    public String toString() {
        return "Education{" +
                "highestQualification='" + highestQualification + '\'' +
                ", degree='" + degree + '\'' +
                ", specialization='" + specialization + '\'' +
                ", college='" + college + '\'' +
                ", graduationYear='" + graduationYear + '\'' +
                ", gpa='" + gpa + '\'' +
                '}';
    }
}
