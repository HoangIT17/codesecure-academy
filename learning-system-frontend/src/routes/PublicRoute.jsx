import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const PublicRoute = ({ children }) => {
  const { isAuthenticated, role, isFirstLogin } = useAuth();

  if (!isAuthenticated) return children;

  if (isFirstLogin) return <Navigate to="/first-login" replace />;

  switch (role) {
    case "ADMIN":   return <Navigate to="/admin/dashboard" replace />;
    case "TEACHER": return <Navigate to="/teacher/dashboard" replace />;
    case "STUDENT": return <Navigate to="/student/dashboard" replace />;
    default:        return <Navigate to="/login" replace />;
  }
};

export default PublicRoute;