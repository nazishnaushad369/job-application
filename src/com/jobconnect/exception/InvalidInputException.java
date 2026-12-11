package com.jobconnect.exception;

/**
 * InvalidInputException.java
 * Package: com.jobconnect.exception
 * Custom exception class for validation errors in user properties.
 */
public class InvalidInputException extends Exception {
    
    // Default constructor
    public InvalidInputException() {
        super("Invalid input provided.");
    }

    // Constructor with message
    public InvalidInputException(String message) {
        super(message);
    }

    // Constructor with message and cause
    public InvalidInputException(String message, Throwable cause) {
        super(message, cause);
    }
}
