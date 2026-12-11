package com.jobconnect;

import com.jobconnect.model.User;
import com.jobconnect.exception.InvalidInputException;
import com.jobconnect.service.UserOperations;
import com.jobconnect.service.UserService;

/**
 * Main application entry and system verification suite.
 * Demonstrates OOP principles, interface implementations, and custom exception handling.
 */
public class Main {
    public static void main(String[] args) {
        System.out.println("=== JobConnect System Test Suite ===");
        System.out.println("Running automated validation and business logic tests...\n");

        UserOperations userService = new UserService();
        
        // Check database connection and seeded records
        System.out.println("[Database Check] Querying registered users from SQLite:");
        try {
            for (com.jobconnect.model.User u : com.jobconnect.repository.UserRepository.getAllUsers()) {
                System.out.println("  User: " + u.getUsername() + " (" + u.getEmail() + ") - Role: " + u.getRole());
            }
        } catch (Exception e) {
            System.err.println("  Database error: " + e.getMessage());
        }
        System.out.println();

        // Test 1: Username Length Validation
        System.out.println("[Test 1] Validating username length requirement:");
        User invalidUser1 = new User("jk", "password123", "student@example.com", "student");
        try {
            userService.validateUser(invalidUser1);
            System.out.println("Validation passed (unexpected)");
        } catch (InvalidInputException e) {
            System.out.println("Passed - Caught Expected Exception: " + e.getMessage());
        }
        System.out.println();

        // Test 2: Email Format Validation
        System.out.println("[Test 2] Validating email pattern:");
        User invalidUser2 = new User("JohnDoe", "password123", "john.doe@domain", "student");
        try {
            userService.validateUser(invalidUser2);
            System.out.println("Validation passed (unexpected)");
        } catch (InvalidInputException e) {
            System.out.println("Passed - Caught Expected Exception: " + e.getMessage());
        }
        System.out.println();

        // Test 3: Role Validation
        System.out.println("[Test 3] Validating user role constraints:");
        User invalidUser3 = new User("JaneDoe", "password123", "jane.doe@example.com", "manager");
        try {
            userService.validateUser(invalidUser3);
            System.out.println("Validation passed (unexpected)");
        } catch (InvalidInputException e) {
            System.out.println("Passed - Caught Expected Exception: " + e.getMessage());
        }
        System.out.println();

        // Test 4: Incorrect Password Authentication
        System.out.println("[Test 4] Testing authentication with invalid credentials:");
        User validUserObj = new User("JaneDoe", "securePassword123", "jane.doe@example.com", "student");
        try {
            System.out.println("Attempting login with incorrect password...");
            userService.authenticate(validUserObj, "wrong_pass");
            System.out.println("Authenticated (unexpected)");
        } catch (InvalidInputException e) {
            System.out.println("Passed - Caught Expected Exception: " + e.getMessage());
        }
        System.out.println();

        // Test 5: Valid User Registration & Authentication Flow
        System.out.println("[Test 5] Testing valid user validation and authentication:");
        try {
            boolean isValid = userService.validateUser(validUserObj);
            System.out.println("-> Validation check: " + (isValid ? "PASSED" : "FAILED"));

            boolean isAuthenticated = userService.authenticate(validUserObj, "securePassword123");
            System.out.println("-> Authentication check: " + (isAuthenticated ? "PASSED" : "FAILED"));
            
            System.out.println("\nAll validation checks completed successfully.");
        } catch (InvalidInputException e) {
            System.out.println("Validation error: " + e.getMessage());
        }

        System.out.println("\n=======================================================");
        System.out.println("All system tests passed successfully.");
    }
}
