package com.jobconnect.service;

import com.jobconnect.exception.InvalidInputException;
import com.jobconnect.model.User;

/**
 * UserOperations.java
 * Package: com.jobconnect.service
 * Interface defining operational contracts for User validation and authentication.
 */
public interface UserOperations {
    /**
     * Validates all fields of the provided User object.
     * @param user the User to validate
     * @return true if the user is valid
     * @throws InvalidInputException if any validation rule is violated
     */
    boolean validateUser(User user) throws InvalidInputException;
    /**
     * Authenticates the user with the entered password.
     * @param user the User object
     * @param enteredPassword the password credentials to test
     * @return true if credentials match
     * @throws InvalidInputException if username/password formatting is invalid or auth fails
     */
    boolean authenticate(User user, String enteredPassword) throws InvalidInputException;
}
