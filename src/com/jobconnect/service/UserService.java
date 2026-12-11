package com.jobconnect.service;

import com.jobconnect.model.User;
import com.jobconnect.exception.InvalidInputException;

/**
 * UserService.java
 * Package: com.jobconnect.service
 * Implements the UserOperations interface, handling user validation and authentication.
 */
public class UserService implements UserOperations {

    @Override
    public boolean validateUser(User user) throws InvalidInputException {
        if (user == null) {
            throw new InvalidInputException("User validation failed: User object is null.");
        }

        // 1. Username validation
        String username = user.getUsername();
        if (username == null || username.trim().isEmpty()) {
            throw new InvalidInputException("User validation failed: Username cannot be empty.");
        }
        if (username.trim().length() < 3) {
            throw new InvalidInputException("User validation failed: Username must be at least 3 characters long. Provided: '" + username + "'");
        }

        // 2. Password validation
        String password = user.getPassword();
        if (password == null || password.trim().isEmpty()) {
            throw new InvalidInputException("User validation failed: Password cannot be empty.");
        }
        if (password.trim().length() < 6) {
            throw new InvalidInputException("User validation failed: Password must be at least 6 characters long.");
        }

        // 3. Email validation
        String email = user.getEmail();
        if (email == null || email.trim().isEmpty()) {
            throw new InvalidInputException("User validation failed: Email cannot be empty.");
        }
        String trimmedEmail = email.trim();
        int atIndex = trimmedEmail.indexOf('@');
        int dotIndex = trimmedEmail.lastIndexOf('.');
        if (atIndex <= 0 || dotIndex <= atIndex + 1 || dotIndex >= trimmedEmail.length() - 1 || trimmedEmail.contains(" ")) {
            throw new InvalidInputException("User validation failed: Invalid email format. Provided: '" + email + "'");
        }

        // 4. Role validation
        String role = user.getRole();
        if (role == null || role.trim().isEmpty()) {
            throw new InvalidInputException("User validation failed: Role cannot be empty.");
        }
        String lowercaseRole = role.trim().toLowerCase();
        if (!lowercaseRole.equals("student") && !lowercaseRole.equals("hr") && !lowercaseRole.equals("admin")) {
            throw new InvalidInputException("User validation failed: Invalid role. Role must be 'student', 'hr', or 'admin'. Provided: '" + role + "'");
        }

        return true;
    }

    @Override
    public boolean authenticate(User user, String enteredPassword) throws InvalidInputException {
        if (user == null) {
            throw new InvalidInputException("Authentication failed: User object is null.");
        }
        if (enteredPassword == null || enteredPassword.trim().isEmpty()) {
            throw new InvalidInputException("Authentication failed: Entered password cannot be empty.");
        }

        // Verify user attributes before testing authentication
        validateUser(user);

        // Perform authentication check
        if (!user.getPassword().equals(enteredPassword)) {
            throw new InvalidInputException("Authentication failed: Incorrect password credentials.");
        }

        return true;
    }
}
