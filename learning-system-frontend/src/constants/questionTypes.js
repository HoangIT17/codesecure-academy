export const QUESTION_TYPES = {
    MULTIPLE_CHOICE: {
        value: 'MULTIPLE_CHOICE',
        label: 'Multiple Choice',
        badgeClass: 'bg-success',
        icon: 'fa-list-check'
    },
    ESSAY: {
        value: 'ESSAY',
        label: 'Essay',
        badgeClass: 'bg-info',
        icon: 'fa-pen-to-square'
    }
};

// Chuyển thành mảng để dễ dàng dùng vòng lặp .map() trong Select/Option
export const QUESTION_TYPE_OPTIONS = Object.values(QUESTION_TYPES);