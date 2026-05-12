import AuthLayout from "../components/auth/AuthLayout";
import AuthForm from "../components/auth/AuthForm";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const AuthPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    const user = JSON.parse(
      localStorage.getItem("user")
    );

    if (token && user) {
      if (user.role === "traveler") {
        navigate("/home");
      } else {
        navigate("/dashboard");
      }
    }
  }, [navigate]);

  return (
    <AuthLayout>
      <AuthForm />
    </AuthLayout>
  );
};

export default AuthPage;