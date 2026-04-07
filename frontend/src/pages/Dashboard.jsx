import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    navigate("/login", { replace: true });
  };

  // Generate initials for avatar
  const getInitials = (name) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  // Determine account type
  const accountType = user?.googleId ? "Google" : "Manual";
  const memberSince = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "N/A";

  return (
    <div className="min-h-screen auth-bg">
      {/* Navbar */}
      <nav className="border-b border-surface-700/40 glass-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/20">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              <span className="text-lg font-bold gradient-text">BizzUp</span>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-4">
              <div className="hidden sm:block text-right">
                <p className="text-sm font-medium text-surface-200">
                  {user?.name}
                </p>
                <p className="text-xs text-surface-500">{user?.email}</p>
              </div>
              <button
                onClick={handleLogout}
                id="logout-btn"
                className="flex items-center gap-2 px-4 py-2 bg-danger-500/10 hover:bg-danger-500/20 border border-danger-400/20 hover:border-danger-400/40 
                  text-danger-400 text-sm font-medium rounded-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Welcome Banner */}
        <div className="mb-8 animate-fade-in-up">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
            Welcome back,{" "}
            <span className="gradient-text">{user?.name?.split(" ")[0]}</span>
            ! 👋
          </h1>
          <p className="text-surface-400 text-lg">
            Here&apos;s your account overview
          </p>
        </div>

        {/* Profile Card */}
        <div
          className="glass-card rounded-2xl p-8 animate-fade-in-up animate-pulse-glow"
          style={{ animationDelay: "0.1s" }}
        >
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6">
            {/* Avatar */}
            <div className="relative">
              {user?.profilePicture ? (
                <img
                  src={user.profilePicture}
                  alt={user.name}
                  className="w-24 h-24 rounded-2xl object-cover border-2 border-primary-500/30 shadow-xl shadow-primary-500/10"
                  referrerPolicy="no-referrer"
                />
              ) : (
                <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-3xl font-bold text-white shadow-xl shadow-primary-500/20">
                  {getInitials(user?.name)}
                </div>
              )}
              {/* Online indicator */}
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-success-500 rounded-full border-4 border-surface-900"></div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h2 className="text-2xl font-bold text-white mb-1">
                {user?.name}
              </h2>
              <p className="text-surface-400 mb-4">{user?.email}</p>

              {/* Account Type Badge */}
              <div className="inline-flex items-center gap-2">
                {accountType === "Google" ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-blue-500/10 border border-blue-400/20 text-blue-400 text-xs font-semibold rounded-lg">
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
                      <path
                        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                        fill="#4285F4"
                      />
                      <path
                        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                        fill="#34A853"
                      />
                      <path
                        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                        fill="#FBBC05"
                      />
                      <path
                        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                        fill="#EA4335"
                      />
                    </svg>
                    Google Account
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-primary-500/10 border border-primary-400/20 text-primary-400 text-xs font-semibold rounded-lg">
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                    Email & Password
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Info Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          {/* Member Since */}
          <div className="glass-card rounded-xl p-5 hover:border-primary-500/20 transition-all duration-300 group">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-primary-500/10 flex items-center justify-center group-hover:bg-primary-500/20 transition-colors">
                <svg
                  className="w-5 h-5 text-primary-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <span className="text-xs text-surface-500 uppercase tracking-wider font-medium">
                Member Since
              </span>
            </div>
            <p className="text-surface-200 font-semibold text-sm pl-12">
              {memberSince}
            </p>
          </div>

          {/* Account Type */}
          <div className="glass-card rounded-xl p-5 hover:border-primary-500/20 transition-all duration-300 group">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-accent-500/10 flex items-center justify-center group-hover:bg-accent-500/20 transition-colors">
                <svg
                  className="w-5 h-5 text-accent-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                  />
                </svg>
              </div>
              <span className="text-xs text-surface-500 uppercase tracking-wider font-medium">
                Auth Method
              </span>
            </div>
            <p className="text-surface-200 font-semibold text-sm pl-12">
              {accountType}
            </p>
          </div>

          {/* Status */}
          <div className="glass-card rounded-xl p-5 hover:border-primary-500/20 transition-all duration-300 group">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-9 h-9 rounded-lg bg-success-400/10 flex items-center justify-center group-hover:bg-success-400/20 transition-colors">
                <svg
                  className="w-5 h-5 text-success-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <span className="text-xs text-surface-500 uppercase tracking-wider font-medium">
                Status
              </span>
            </div>
            <p className="text-success-400 font-semibold text-sm pl-12">
              Active
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div
          className="mt-6 glass-card rounded-xl p-6 animate-fade-in-up"
          style={{ animationDelay: "0.3s" }}
        >
          <h3 className="text-sm font-semibold text-surface-300 uppercase tracking-wider mb-4">
            Account Details
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between py-3 border-b border-surface-700/30">
              <span className="text-sm text-surface-400">Full Name</span>
              <span className="text-sm text-surface-200 font-medium">
                {user?.name}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-surface-700/30">
              <span className="text-sm text-surface-400">Email</span>
              <span className="text-sm text-surface-200 font-medium">
                {user?.email}
              </span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-surface-700/30">
              <span className="text-sm text-surface-400">Account Type</span>
              <span className="text-sm text-surface-200 font-medium">
                {accountType}
              </span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-sm text-surface-400">User ID</span>
              <span className="text-xs text-surface-500 font-mono">
                {user?.id}
              </span>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
