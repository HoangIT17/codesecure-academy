package com.hoang.lms.enums;

public enum Slot {
    SLOT_1("07:30 - 09:30"),
    SLOT_2("09:45 - 11:45"),
    SLOT_3("12:30 - 14:30"),
    SLOT_4("14:45 - 16:45"),
    SLOT_5("19:30 - 21:30");

    private final String timeRange;

    Slot(String timeRange) {
        this.timeRange = timeRange;
    }

    public String getTimeRange() {
        return timeRange;
    }
}
