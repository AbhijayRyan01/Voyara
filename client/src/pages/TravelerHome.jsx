import { useNavigate } from "react-router-dom";

import Navbar from "../components/layout/Navbar";

import HeroSection from "../components/home/HeroSection";

const TravelerHome = () => {

  const navigate = useNavigate();



  // LOGOUT FUNCTION
  const logout = () => {

    localStorage.removeItem("token");

    localStorage.removeItem("user");

    navigate("/");

  };



  return (
    <div className="bg-[#F8F7F4] min-h-screen overflow-x-hidden">

      {/* NAVBAR */}
      <Navbar logout={logout} />



      {/* HERO SECTION */}
      <HeroSection />

    </div>
  );
};

export default TravelerHome;