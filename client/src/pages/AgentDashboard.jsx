import { useNavigate } from "react-router-dom";

const AgentDashboard = () => {

  const navigate = useNavigate();

  // LOGOUT FUNCTION
  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

  };



  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6">

      <h1 className="text-5xl font-bold">
        Agent Dashboard
      </h1>

      <button
        onClick={logout}
        className="px-6 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition"
      >
        Logout
      </button>

    </div>
  );
};

export default AgentDashboard;