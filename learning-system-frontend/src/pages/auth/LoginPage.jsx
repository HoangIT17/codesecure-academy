import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { loginThunk, clearError } from "../../redux/slices/authSlice";
import useAuth from "../../hooks/useAuth";
import style from "./LoginPage.module.css";
import logo from "../../assets/images/logo.png";
import hero from "../../assets/images/hero.png";


const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isAuthenticated, loading, error, role, isFirstLogin } = useAuth();
  
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  // useEffect(() => {
  //   if (isAuthenticated) {
  //     if (isFirstLogin) {
  //       navigate("/first-login", { replace: true });
  //       return;
  //     }
  //     switch (role) {
  //       case "ADMIN":   navigate("/admin/dashboard", { replace: true }); break;
  //       case "TEACHER": navigate("/teacher/dashboard", { replace: true }); break;
  //       case "STUDENT": navigate("/student/dashboard", { replace: true }); break;
  //     }
  //   }
  // }, [isAuthenticated, role, isFirstLogin, navigate]);

  useEffect(() => {
  if (isAuthenticated && role) {
    
    if (isFirstLogin) {
      navigate("/first-login", { replace: true });
      return;
    }

    const userRole = role.toUpperCase(); 

    switch (userRole) {
      case "ADMIN":
        navigate("/admin/dashboard", { replace: true });
        break;
      case "TEACHER":
        navigate("/teacher/dashboard", { replace: true });
        break;
      case "STUDENT":
        navigate("/student/dashboard", { replace: true });
        break;
      default:
        console.warn("Role không hợp lệ:", userRole);
        break;
    }
  }
}, [isAuthenticated, role, isFirstLogin, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const onSubmit = (data) => dispatch(loginThunk(data));

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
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
            <h2 className={style.formTitle}>Welcome back</h2>
            <p className={style.formSubtitle}>
              Sign in to your CodeSecure Academy account
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className={style.form}>
            {/* Username field */}
            <div className={style.formGroup}>
              <label className={style.label}>Username</label>
              <div className={style.inputWrapper}>
                <i className={`fa-solid fa-user ${style.inputIcon}`}></i>
                <input
                  type="text"
                  placeholder="Enter your username"
                  className={`${style.input} ${errors.username ? style.inputError : ""}`}
                  {...register("username", {
                    required: "Username is required",
                    minLength: {
                      value: 3,
                      message: "Username must be at least 3 characters",
                    },
                  })}
                />
              </div>
              {errors.username && (
                <span className={style.errorMsg}>{errors.username.message}</span>
              )}
            </div>

            {/* Password field */}
            <div className={style.formGroup}>
              <label className={style.label}>Password</label>
              <div className={style.passwordWrapper}>
                <i className={`fa-solid fa-lock ${style.inputIcon}`}></i>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  className={`${style.input} ${errors.password ? style.inputError : ""}`}
                  {...register("password", {
                    required: "Password is required",
                    minLength: {
                      value: 6,
                      message: "At least 6 characters",
                    },
                  })}
                />
                <button
                  type="button"
                  className={style.eyeButton}
                  onClick={togglePasswordVisibility}
                >
                  <i className={`fa-regular ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                </button>
              </div>
              {errors.password && (
                <span className={style.errorMsg}>{errors.password.message}</span>
              )}
              {/* Forgot password link */}
              <div className={style.forgotPassword}>
                <a href="/forgot-password" className={style.forgotLink}>
                  Forgot password?
                </a>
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
                  Signing in...
                </span>
              ) : (
                "Sign In"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;