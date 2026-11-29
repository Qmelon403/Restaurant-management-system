import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "./authstate";

export default function ProtectedRoute({ allowedRoles }) {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/" replace state={{ from: location }} />;
    }

    if (!allowedRoles.includes(user.status)) {
        return <Navigate to={user.status === "Admin" ? "/Dashboard" : "/employee"} replace />;
    }

    return <Outlet />;
}
