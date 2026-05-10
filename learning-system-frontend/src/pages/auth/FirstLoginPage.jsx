import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";  
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import authService from "../../services/authService";
import { setUser } from "../../redux/slices/authSlice";
import useAuth from "../../hooks/useAuth";
import style from "./FirstLoginPage.module.css";
import logo from "../../assets/images/logo.png";
import hero from "../../assets/images/hero.png";

const FirstLoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { user } = useAuth();
  const [searchParams] = useSearchParams();  

  const username = searchParams.get("username");  

  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [validation, setValidation] = useState({
    length: false,
    uppercase: false,
    lowercase: false,
    number: false,
    special: false,
    match: false
  });

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const newPassword = watch("newPassword");
  const confirmPasswordValue = watch("confirmPassword");

  useEffect(() => {
    if (newPassword) {
      setValidation({
        length: newPassword.length >= 8,
        uppercase: /[A-Z]/.test(newPassword),
        lowercase: /[a-z]/.test(newPassword),
        number: /[0-9]/.test(newPassword),
        special: /[@$!%*?&]/.test(newPassword),
        match: confirmPasswordValue ? newPassword === confirmPasswordValue : false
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
  }, [newPassword, confirmPasswordValue]);

  const onSubmit = async (data) => {
    try {
     
      await authService.firstLogin(username, {
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });
      
      dispatch(setUser({ ...user, isFirstLogin: false }));
      toast.success("Password changed successfully!");
      
      switch (user?.role) {
        case "ADMIN":   navigate("/admin/dashboard", { replace: true }); break;
        case "TEACHER": navigate("/teacher/dashboard", { replace: true }); break;
        case "STUDENT": navigate("/student/dashboard", { replace: true }); break;
        default: navigate("/login", { replace: true });
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to change password");
    }
  };

  const toggleNewPassword = () => setShowNewPassword(!showNewPassword);
  const toggleConfirmPassword = () => setShowConfirmPassword(!showConfirmPassword);

  return (
    <div className={style.wrapper}>
      {/* LEFT PANEL */}
      <div className={style.left}>
        <img src={hero} alt="CodeSecure Academy" className={style.heroImg} />
        <div className={style.overlay}>
          <img src={logo} alt="Logo" className={style.overlayLogo} />
          <h1 className={style.overlayTitle}>CodeSecure Academy</h1>
          <p className={style.overlayTagline}>
            Cybersecurity & Legendary Pixel Art Programs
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
            <h2 className={style.formTitle}>Set your password</h2>
            <p className={style.formSubtitle}>
              Hello <strong>{username || user?.username}</strong>, please set a strong password.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className={style.form}>
            {/* New Password Field */}
            <div className={style.formGroup}>
              <label className={style.label}>
                <i className="fa-solid fa-lock" style={{ marginRight: "8px" }}></i>
                New password
              </label>
              <div className={style.passwordWrapper}>
                <input
                  type={showNewPassword ? "text" : "password"}
                  placeholder="Min 8 chars, upper, lower, number, symbol"
                  className={`${style.input} ${errors.newPassword ? style.inputError : ""}`}
                  {...register("newPassword", {
                    required: "New password is required",
                  })}
                />
                <button type="button" className={style.eyeButton} onClick={toggleNewPassword}>
                  <i className={`fa-regular ${showNewPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
            </div>

            {/* Confirm Password Field */}
            <div className={style.formGroup}>
              <label className={style.label}>
                <i className="fa-solid fa-lock" style={{ marginRight: "8px" }}></i>
                Confirm password
              </label>
              <div className={style.passwordWrapper}>
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Re-enter your new password"
                  className={`${style.input} ${errors.confirmPassword ? style.inputError : ""}`}
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                  })}
                />
                <button type="button" className={style.eyeButton} onClick={toggleConfirmPassword}>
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
              {confirmPasswordValue && (
                <div className={style.ruleItem}>
                  <i className={`fa-solid ${validation.match ? 'fa-check-circle' : 'fa-circle'}`}
                     style={{ color: validation.match ? '#10b981' : '#94a3b8' }}></i>
                  <span style={{ color: validation.match ? '#0f172a' : '#64748b' }}>
                    Passwords match
                  </span>
                </div>
              )}
            </div>

            {errors.newPassword && (
              <span className={style.errorMsg}>
                <i className="fa-solid fa-circle-exclamation"></i>
                {errors.newPassword.message}
              </span>
            )}
            {errors.confirmPassword && (
              <span className={style.errorMsg}>
                <i className="fa-solid fa-circle-exclamation"></i>
                {errors.confirmPassword.message}
              </span>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !Object.values(validation).every(Boolean)}
              className={`${style.btn} ${isSubmitting || !Object.values(validation).every(Boolean) ? style.btnDisabled : ""}`}
            >
              {isSubmitting ? (
                <span className={style.btnContent}>
                  <span className={style.spinner} />
                  Saving...
                </span>
              ) : (
                <>
                  <i className="fa-solid fa-check" style={{ marginRight: "8px" }}></i>
                  Confirm & Continue
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FirstLoginPage;