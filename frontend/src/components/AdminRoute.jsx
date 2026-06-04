import { Navigate } from "react-router-dom";

export default function AdminRoute({
  children
}) {

  const token =
    localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" />;
  }

  try {

    const user = JSON.parse(
      atob(token.split(".")[1])
    );

    if (user.role !== "ADMIN") {
      return <Navigate to="/" />;
    }

    return children;

  } catch {

    return <Navigate to="/login" />;
  }
}