import { Navigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

const RoleRoute = ({ children, allowedRoles }) => {
  const { role } = useAuth();
  return allowedRoles.includes(role)
    ? children
    : <Navigate to="/login" replace />;
};

export default RoleRoute;