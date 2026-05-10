// src/pages/auth/ResetPasswordPage.jsx
import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import style from "./ResetPasswordPage.module.css";
import logo from "../../assets/images/logo.png";
import hero from "../../assets/images/hero.png";

const ResetPasswordPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    
    // State cho validation realtime
    const [validation, setValidation] = useState({
        length: false,
        uppercase: false,
        lowercase: false,
        number: false,
        special: false,
        match: false
    });
    
    const [formData, setFormData] = useState({
        email: location.state?.email || '',
        otp: '',
        newPassword: '',
        confirmPassword: ''
    });

    // Real-time validation
    useEffect(() => {
        const newPassword = formData.newPassword;
        const confirmPassword = formData.confirmPassword;
        
        if (newPassword) {
            setValidation({
                length: newPassword.length >= 8,
                uppercase: /[A-Z]/.test(newPassword),
                lowercase: /[a-z]/.test(newPassword),
                number: /[0-9]/.test(newPassword),
                special: /[@$!%*?&]/.test(newPassword),
                match: confirmPassword ? newPassword === confirmPassword : false
            });
        } else {
            setValidation({
                length: false,
                uppercase: false,
                lowercase: false,
                number: false,
                special: false,
                match: false
            });
        }
    }, [formData.newPassword, formData.confirmPassword]);

    const handleReset = async (e) => {
        e.preventDefault();
        
        // Kiểm tra validation trước khi gửi
        const isValid = Object.values(validation).every(Boolean);
        if (!isValid) {
            alert("Please meet all password requirements!");
            return;
        }
        
        if (formData.newPassword !== formData.confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        setLoading(true);
        try {
            await authService.resetPassword(formData);
            alert("Password reset successfully! Please login.");
            navigate('/login');
        } catch (error) {
            alert(error.response?.data?.message || "Invalid OTP or Expired!");
        } finally {
            setLoading(false);
        }
    };

    const toggleNewPassword = () => setShowNewPassword(!showNewPassword);
    const toggleConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);

    // Kiểm tra tất cả validation đã đạt chưa
    const isFormValid = validation.length && validation.uppercase && validation.lowercase && 
                        validation.number && validation.special && validation.match;

    return (
        <div className={style.wrapper}>
            {/* LEFT PANEL */}
            <div className={style.left}>
                <img src={hero} alt="CodeSecure Academy" className={style.heroImg} />
                <div className={style.overlay}>
                    <img src={logo} alt="Logo" className={style.overlayLogo} />
                    <p className={style.overlayTagline}>
                        Cybersecurity E-Learning for IT Professionals
                    </p>
                    <div className={style.badges}>
                        <span className={style.badge}>Spring Security</span>
                        <span className={style.badge}>JWT</span>
                        <span className={style.badge}>AES-256</span>
                        <span className={style.badge}>RSA</span>
                    </div>
                </div>
            </div>

            {/* RIGHT PANEL */}
            <div className={style.right}>
                <div className={style.formBox}>
                    <div className={style.formHeader}>
                        <h2 className={style.formTitle}>Reset Password</h2>
                        <p className={style.formSubtitle}>
                            Enter the OTP sent to your email and your new password
                        </p>
                    </div>

                    <form onSubmit={handleReset} className={style.form}>
                        {/* Email field - disabled */}
                        <div className={style.formGroup}>
                            <label className={style.label}>Email address</label>
                            <div className={style.inputWrapper}>
                                <i className={`fa-solid fa-envelope ${style.inputIcon}`}></i>
                                <input
                                    type="email"
                                    value={formData.email}
                                    disabled
                                    className={`${style.input} ${style.inputDisabled}`}
                                />
                            </div>
                        </div>

                        {/* OTP field */}
                        <div className={style.formGroup}>
                            <label className={style.label}>OTP Code</label>
                            <div className={style.inputWrapper}>
                                <i className={`fa-solid fa-key ${style.inputIcon}`}></i>
                                <input
                                    type="text"
                                    placeholder="Enter the 6-digit code sent to your email"
                                    className={style.input}
                                    value={formData.otp}
                                    onChange={(e) => setFormData({...formData, otp: e.target.value})}
                                    required
                                />
                            </div>
                        </div>

                        {/* New Password field */}
                        <div className={style.formGroup}>
                            <label className={style.label}>New Password</label>
                            <div className={style.passwordWrapper}>
                                <i className={`fa-solid fa-lock ${style.inputIcon}`}></i>
                                <input
                                    type={showNewPassword ? "text" : "password"}
                                    placeholder="Enter your new password"
                                    className={style.input}
                                    value={formData.newPassword}
                                    onChange={(e) => setFormData({...formData, newPassword: e.target.value})}
                                    required
                                />
                                <button
                                    type="button"
                                    className={style.eyeButton}
                                    onClick={toggleNewPassword}
                                >
                                    <i className={`fa-regular ${showNewPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                </button>
                            </div>
                        </div>

                        {/* Confirm Password field */}
                        <div className={style.formGroup}>
                            <label className={style.label}>Confirm New Password</label>
                            <div className={style.passwordWrapper}>
                                <i className={`fa-solid fa-lock ${style.inputIcon}`}></i>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirm your new password"
                                    className={style.input}
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                                    required
                                />
                                <button
                                    type="button"
                                    className={style.eyeButton}
                                    onClick={toggleConfirmPassword}
                                >
                                    <i className={`fa-regular ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                                </button>
                            </div>
                        </div>

                        {/* Validation Rules */}
                        <div className={style.rules}>
                            <div className={style.ruleItem}>
                                <i className={`fa-solid ${validation.length ? 'fa-check-circle' : 'fa-circle'}`}
                                   style={{ color: validation.length ? '#10b981' : '#94a3b8' }}></i>
                                <span style={{ color: validation.length ? '#0f172a' : '#64748b' }}>
                                    At least 8 characters
                                </span>
                            </div>
                            <div className={style.ruleItem}>
                                <i className={`fa-solid ${validation.uppercase && validation.lowercase ? 'fa-check-circle' : 'fa-circle'}`}
                                   style={{ color: validation.uppercase && validation.lowercase ? '#10b981' : '#94a3b8' }}></i>
                                <span style={{ color: validation.uppercase && validation.lowercase ? '#0f172a' : '#64748b' }}>
                                    One uppercase & one lowercase letter
                                </span>
                            </div>
                            <div className={style.ruleItem}>
                                <i className={`fa-solid ${validation.number && validation.special ? 'fa-check-circle' : 'fa-circle'}`}
                                   style={{ color: validation.number && validation.special ? '#10b981' : '#94a3b8' }}></i>
                                <span style={{ color: validation.number && validation.special ? '#0f172a' : '#64748b' }}>
                                    One number and one special character (@$!%*?&)
                                </span>
                            </div>
                            {formData.confirmPassword && (
                                <div className={style.ruleItem}>
                                    <i className={`fa-solid ${validation.match ? 'fa-check-circle' : 'fa-circle'}`}
                                       style={{ color: validation.match ? '#10b981' : '#94a3b8' }}></i>
                                    <span style={{ color: validation.match ? '#0f172a' : '#64748b' }}>
                                        Passwords match
                                    </span>
                                </div>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={loading || !isFormValid}
                            className={`${style.btn} ${loading || !isFormValid ? style.btnDisabled : ""}`}
                        >
                            {loading ? (
                                <span className={style.btnContent}>
                                    <span className={style.spinner} />
                                    Updating...
                                </span>
                            ) : (
                                "Update Password"
                            )}
                        </button>

                        <div className={style.backToLogin}>
                            <button onClick={() => navigate('/login')} className={style.backLink}>
                                <i className="fa-solid fa-arrow-left"></i> Back to Login
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ResetPasswordPage;