import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import Loader from "./Loader";

function ProtectedRoute() {
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return <Loader text="authentaicating"/>
  }
  if (!isSignedIn) return <Navigate to="/login" replace />;

  return <Outlet />;
}

export default ProtectedRoute;