import { Outlet } from "react-router-dom";
import style from "./AuthLayout.module.css";

const AuthLayout = () => {
  return (
    <div className={style.container}>
      <Outlet />
    </div>
  );
};

export default AuthLayout;