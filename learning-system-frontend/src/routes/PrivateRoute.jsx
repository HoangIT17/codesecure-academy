import { Navigate, Outlet } from "react-router-dom"; // Thêm Outlet
import useAuth from "../hooks/useAuth";

const PrivateRoute = () => {
  const { isAuthenticated } = useAuth();

  // Nếu đã login thì cho phép vào các Route con (Outlet)
  // Nếu chưa login thì đá về trang chủ/login
  return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default PrivateRoute;