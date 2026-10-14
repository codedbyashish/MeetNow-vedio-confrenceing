
import React from "react";
import { SignIn, SignUp, useUser } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

const Login = ({ mode = "login" }) => {
  const isRegister = mode === "register";
  const { isLoaded, isSignedIn } = useUser();

  if (!isLoaded) {
    return null;
  }

  if (isSignedIn) {
    return <Navigate to="/dashboard" replace />;
  }

  return (
    <div className="min-h-screen w-full bg-[url('/login_bg.png')] bg-cover bg-center bg-no-repeat text-slate-800 p-4 md:p-4 lg:p-8 flex items-center justify-center font-sans">
      <div className="w-full max-w-md bg-transparent rounded-2xl border border-white/20 p-8 shadow-2xl">
        {isRegister ? (
          <SignUp
            path="/register"
            routing="path"
            signInUrl="/login"
            forceRedirectUrl="/dashboard"
          />
        ) : (
          <SignIn
            path="/login"
            routing="path"
            signUpUrl="/register"
            forceRedirectUrl="/dashboard"
          />
        )}
      </div>
    </div>
  );
};

export default Login;
