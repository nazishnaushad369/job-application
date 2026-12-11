package com.jobconnect.model;

/**
 * User.java
 * Package: com.jobconnect.model
 * Represents the User entity bean with constructors and accessors.
 */
public class User {
    private String username;
    private String name;
    private String password;
    private String email;
    private String role; // student, hr, admin
    private String phone;
    private String dob;
    private int age;
    private String gender;
    private String city;
    private String state;
    private String address;
    private String title;
    private String bio;
    private String technicalSkills;
    private String softSkills;
    private Education education;
    private Experience experience;
    private String resume;
    private String avatar;
    private String companyId;
    private boolean blocked;

    // Default Constructor
    public User() {
        this.username = "";
        this.name = "";
        this.password = "";
        this.email = "";
        this.role = "";
        this.phone = "";
        this.dob = "";
        this.age = 0;
        this.gender = "";
        this.city = "";
        this.state = "";
        this.address = "";
        this.title = "";
        this.bio = "";
        this.technicalSkills = "";
        this.softSkills = "";
        this.education = new Education();
        this.experience = new Experience();
        this.resume = "";
        this.avatar = "";
        this.companyId = "";
        this.blocked = false;
    }

    // Parameterized Constructor (Standard)
    public User(String username, String password, String email, String role) {
        this();
        this.username = username;
        this.name = username;
        this.password = password;
        this.email = email;
        this.role = role;
    }

    // Parameterized Constructor (Full)
    public User(String username, String password, String email, String role, String phone, String dob, int age,
                String gender, String city, String state, String address, String title, String bio,
                String technicalSkills, String softSkills, Education education, Experience experience,
                String resume, String avatar, boolean blocked) {
        this();
        this.username = username;
        this.name = (username != null && !username.trim().isEmpty()) ? username : "User";
        this.password = password;
        this.email = email;
        this.role = role;
        this.phone = phone;
        this.dob = dob;
        this.age = age;
        this.gender = gender;
        this.city = city;
        this.state = state;
        this.address = address;
        this.title = title;
        this.bio = bio;
        this.technicalSkills = technicalSkills;
        this.softSkills = softSkills;
        this.education = education;
        this.experience = experience;
        this.resume = resume;
        this.avatar = avatar;
        this.blocked = blocked;
    }

    // Getters and Setters
    public String getUsername() {
        if (username != null && !username.trim().isEmpty()) {
            return username;
        }
        return (name != null && !name.trim().isEmpty()) ? name : "User";
    }

    public void setUsername(String username) {
        this.username = username;
        if (this.name == null || this.name.trim().isEmpty()) {
            this.name = username;
        }
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDob() {
        return dob;
    }

    public void setDob(String dob) {
        this.dob = dob;
    }

    public int getAge() {
        return age;
    }

    public void setAge(int age) {
        this.age = age;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getCity() {
        return city;
    }

    public void setCity(String city) {
        this.city = city;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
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

    public Education getEducation() {
        return education;
    }

    public void setEducation(Education education) {
        this.education = education;
    }

    public Experience getExperience() {
        return experience;
    }

    public void setExperience(Experience experience) {
        this.experience = experience;
    }

    public String getResume() {
        return resume;
    }

    public void setResume(String resume) {
        this.resume = resume;
    }

    public String getAvatar() {
        return avatar;
    }

    public void setAvatar(String avatar) {
        this.avatar = avatar;
    }

    public boolean getBlocked() {
        return blocked;
    }

    public void setBlocked(boolean blocked) {
        this.blocked = blocked;
    }

    public String getName() {
        if (name != null && !name.trim().isEmpty()) {
            return name;
        }
        return (username != null && !username.trim().isEmpty()) ? username : "User";
    }

    public void setName(String name) {
        this.name = name;
        if (this.username == null || this.username.trim().isEmpty()) {
            this.username = name;
        }
    }

    public String getCompanyId() {
        return companyId;
    }

    public void setCompanyId(String companyId) {
        this.companyId = companyId;
    }

    @Override
    public String toString() {
        return "User{" +
                "username='" + username + '\'' +
                ", email='" + email + '\'' +
                ", role='" + role + '\'' +
                ", title='" + title + '\'' +
                ", blocked=" + blocked +
                '}';
    }
}
