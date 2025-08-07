import { Navigate } from "react-router-dom";
import { useAuth } from "../Context/AuthContext";

export default function PrivateRoutes({ children, permittedRoles }) {
    const { user } = useAuth()
    // Check if user is still loading
    if(!user && localStorage.getItem("token")) {
        return <p>Loading...</p>
    }

    // If no user and no token, redirect to home
    if(!user && !localStorage.getItem("token")) {
        return <Navigate to="/" replace />
    }

    if(!permittedRoles.includes(user?.userType)) {
        return <Navigate to="/unauthorized" replace />
    }

    return children
}