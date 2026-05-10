package com.hoang.lms.enums;

public enum Grade {
    DISTINCTION("Distinction"),
    MERIT("Merit"),
    PASS("Pass"),
    FAILED("Failed");

    private final String label;

    Grade(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}