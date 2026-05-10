// src/pages/auth/ForgotPasswordPage.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authService';
import style from "./ForgotPasswordPage.module.css";
import logo from "../../assets/images/logo.png";
import hero from "../../assets/images/hero.png";

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSendOTP = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await authService.forgotPassword({ email });
            alert("OTP has been sent to your email. Please check it!");
            navigate('/reset-password', { state: { email } }); 
        } catch (error) {
            alert(error.response?.data?.message || "Email not found!");
        } finally {
            setLoading(false);
        }
    };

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
                        <h2 className={style.formTitle}>Forgot Password</h2>
                        <p className={style.formSubtitle}>
                            Enter your email to receive an OTP code
                        </p>
                    </div>

                    <form onSubmit={handleSendOTP} className={style.form}>
                        <div className={style.formGroup}>
                            <label className={style.label}>Email address</label>
                            <div className={style.inputWrapper}>
                                <i className={`fa-solid fa-envelope ${style.inputIcon}`}></i>
                                <input
                                    type="email"
                                    placeholder="Enter your email to recover password"
                                    className={style.input}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className={`${style.btn} ${loading ? style.btnDisabled : ""}`}
                        >
                            {loading ? (
                                <span className={style.btnContent}>
                                    <span className={style.spinner} />
                                    Sending...
                                </span>
                            ) : (
                                "Send OTP Code"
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

export default ForgotPasswordPage;