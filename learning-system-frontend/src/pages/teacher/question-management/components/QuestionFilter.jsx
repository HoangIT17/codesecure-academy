import React, { useState, useEffect } from 'react';
import { QUESTION_TYPE_OPTIONS } from "../../../../constants/questionTypes";
// 🌟 Import CSS Module
import styles from './QuestionFilter.module.css';

const QuestionFilter = ({ onFilterChange }) => {
    const [searchTerm, setSearchTerm] = useState('');

    // 🌟 LOGIC DEBOUNCE: Đợi 500ms sau khi ngừng gõ mới gọi API
    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            onFilterChange('keyword', searchTerm);
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    const handleKeywordChange = (e) => {
        setSearchTerm(e.target.value);
    };

    const handleTypeChange = (e) => {
        onFilterChange('type', e.target.value);
    };

    return (
        <div className={styles.filterCard}>
            <div className="row g-3 align-items-center">
                
                {/* Search Box */}
                <div className="col-md-7">
                    <div className={`input-group ${styles.inputGroupCustom}`}>
                        <span className={`input-group-text ${styles.inputIcon}`}>
                            <i className="fa-solid fa-magnifying-glass"></i>
                        </span>
                        <input 
                            type="text" 
                            className={`form-control ${styles.searchInput}`} 
                            placeholder="Search questions by content..." 
                            value={searchTerm}
                            onChange={handleKeywordChange}
                        />
                    </div>
                </div>

                {/* Type Filter */}
                <div className="col-md-5">
                    <div className="d-flex align-items-center gap-2">
                        <i className={`fa-solid fa-filter ${styles.filterLabelIcon}`}></i>
                        <select 
                            className={`form-select ${styles.selectFilter}`} 
                            onChange={handleTypeChange}
                        >
                            <option value="">All Question Types</option>
                            {QUESTION_TYPE_OPTIONS.map((type) => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default QuestionFilter;