import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";

const AuthCallback = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [error, setError] = useState("");

  useEffect(() => {
    const handleCallback = async () => {
      const token = searchParams.get("token");

      if (!token) {
        setError("No authentication token received.");
        setTimeout(() => navigate("/login", { replace: true }), 2000);
        return;
      }

      try {
        // Validate the token by calling /me
        axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
        const response = await axios.get("/api/auth/me");

        if (response.data.success) {
          login(token, response.data.data.user);
          navigate("/dashboard", { replace: true });
        } else {
          setError("Authentication failed.");
          setTimeout(() => navigate("/login", { replace: true }), 2000);
        }
      } catch (err) {
        setError("Authentication verification failed.");
        setTimeout(() => navigate("/login", { replace: true }), 2000);
      }
    };

    handleCallback();
  }, [searchParams, login, navigate]);

  return (
    <div className="min-h-screen auth-bg flex items-center justify-center">
      <div className="text-center animate-fade-in-up">
        {error ? (
          <>
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-danger-500/10 flex items-center justify-center">
              <svg
                className="w-8 h-8 text-danger-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <p className="text-danger-400 font-medium">{error}</p>
            <p className="text-surface-500 text-sm mt-2">
              Redirecting to login...
            </p>
          </>
        ) : (
          <>
            <div className="relative mb-4 mx-auto w-16 h-16">
              <div className="w-16 h-16 rounded-full border-2 border-surface-700"></div>
              <div className="absolute top-0 left-0 w-16 h-16 rounded-full border-2 border-transparent border-t-primary-500 animate-spin"></div>
            </div>
            <p className="text-surface-300 font-medium">
              Completing sign in...
            </p>
            <p className="text-surface-500 text-sm mt-1">
              Please wait while we verify your account
            </p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthCallback;
