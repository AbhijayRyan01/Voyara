import { useState } from "react";
import axios from "axios";

import { useNavigate } from "react-router-dom";

import {
  FaGoogle,
  FaFacebookF,
  FaApple,
} from "react-icons/fa";

import {
  HiOutlineMail,
  HiOutlineLockClosed,
  HiOutlineUser,
} from "react-icons/hi";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import SocialButton from "./SocialButton";

const AuthForm = () => {

  const navigate = useNavigate();

  // STATES
  const [mode, setMode] = useState("login");

  const [role, setRole] = useState("traveler");

  const [name, setName] = useState("");

  const [email, setEmail] = useState("");

  const [password, setPassword] = useState("");



  // HANDLE SUBMIT
  const handleSubmit = async () => {

    try {

      // SIGNUP
      if (mode === "signup") {

        const response = await axios.post(
          "http://localhost:5000/api/auth/signup",
          {
            name,
            email,
            password,
            role,
          }
        );

        // SAVE TOKEN
        localStorage.setItem(
          "token",
          response.data.token
        );

        // SAVE USER
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        alert("Signup Successful");

        // REDIRECT
        if (response.data.user.role === "traveler") {

          navigate("/home");

        } else {

          navigate("/dashboard");

        }

      }

      // LOGIN
      else {

        const response = await axios.post(
          "http://localhost:5000/api/auth/login",
          {
            email,
            password,
          }
        );

        // SAVE TOKEN
        localStorage.setItem(
          "token",
          response.data.token
        );

        // SAVE USER
        localStorage.setItem(
          "user",
          JSON.stringify(response.data.user)
        );

        alert("Login Successful");

        // REDIRECT
        if (response.data.user.role === "traveler") {

          navigate("/home");

        } else {

          navigate("/dashboard");

        }

      }

    } catch (error) {

      console.log(error);

      alert(
        error?.response?.data?.message ||
        "Something went wrong"
      );

    }

  };



  return (
    <div className="w-full max-w-md">

      {/* ROLE SWITCH */}
      <div className="relative flex bg-gray-200 rounded-2xl p-1 mb-8 overflow-hidden">

        {/* SLIDER */}
        <motion.div
          layout
          transition={{
            type: "spring",
            stiffness: 500,
            damping: 35,
          }}
          className={`absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-xl ${
            role === "traveler"
              ? "left-1 bg-sky-500"
              : "left-[calc(50%)] bg-sky-700"
          }`}
        />

        {/* TRAVELER */}
        <button
          onClick={() => setRole("traveler")}
          className={`relative z-10 flex-1 py-3 rounded-xl cursor-pointer font-medium transition-colors duration-300 ${
            role === "traveler"
              ? "text-white"
              : "text-gray-600"
          }`}
        >
          Traveler
        </button>

        {/* AGENT */}
        <button
          onClick={() => setRole("agent")}
          className={`relative z-10 flex-1 py-3 rounded-xl cursor-pointer font-medium transition-colors duration-300 ${
            role === "agent"
              ? "text-white"
              : "text-gray-600"
          }`}
        >
          Travel Agent
        </button>

      </div>



      {/* TITLE */}
      <div className="text-center mb-10">

        <motion.h1
          key={mode}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-6xl font-bold text-sky-500"
        >
          {mode === "login"
            ? "Welcome"
            : "Create Account"}
        </motion.h1>

        <p className="text-gray-500 mt-3">
          {mode === "login"
            ? "Login with Email"
            : "Signup to continue"}
        </p>

      </div>



      {/* FORM */}
      <AnimatePresence mode="wait">

        <motion.div
          key={mode + role}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{
            opacity: 0,
            y: -10,
            scale: 0.98,
          }}
          transition={{
            duration: 0.35,
            ease: "easeInOut",
          }}
          className="space-y-5"
        >

          {/* NAME */}
          {mode === "signup" && (
            <div className="relative">

              <HiOutlineUser className="absolute left-4 top-4 text-xl text-gray-500" />

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="w-full h-14 rounded-xl border border-sky-400 pl-12 pr-4 outline-none bg-white"
              />

            </div>
          )}



          {/* EMAIL */}
          <div className="relative">

            <HiOutlineMail className="absolute left-4 top-4 text-xl text-gray-500" />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="w-full h-14 rounded-xl border border-sky-400 pl-12 pr-4 outline-none bg-white"
            />

          </div>



          {/* PASSWORD */}
          <div className="relative">

            <HiOutlineLockClosed className="absolute left-4 top-4 text-xl text-gray-500" />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              className="w-full h-14 rounded-xl border border-sky-400 pl-12 pr-4 outline-none bg-white"
            />

          </div>



          {/* FORGOT PASSWORD */}
          {mode === "login" && (
            <div className="text-right text-sm text-gray-500 cursor-pointer hover:text-sky-500 transition">
              Forgot your password?
            </div>
          )}



          {/* SUBMIT BUTTON */}
          <button
            onClick={handleSubmit}
            className={`w-full h-14 rounded-xl text-white font-semibold text-lg transition ${
              role === "traveler"
                ? "bg-sky-500 hover:bg-sky-600"
                : "bg-sky-700 hover:bg-sky-900"
            }`}
          >
            {mode === "login"
              ? "LOGIN"
              : "SIGN UP"}
          </button>

        </motion.div>

      </AnimatePresence>



      {/* DIVIDER */}
      <div className="flex items-center gap-4 my-8">

        <div className="flex-1 h-px bg-gray-300" />

        <span className="text-gray-500 text-sm">
          OR
        </span>

        <div className="flex-1 h-px bg-gray-300" />

      </div>



      {/* SOCIAL BUTTONS */}
      <div className="flex justify-center gap-4">

        <SocialButton>
          <FaGoogle className="text-red-500 text-xl" />
        </SocialButton>

        <SocialButton>
          <FaFacebookF className="text-blue-500 text-xl" />
        </SocialButton>

        <SocialButton>
          <FaApple className="text-black text-xl" />
        </SocialButton>

      </div>



      {/* TOGGLE */}
      <div className="text-center mt-8">

        <button
          onClick={() =>
            setMode(
              mode === "login"
                ? "signup"
                : "login"
            )
          }
          className="text-gray-700 font-medium hover:text-sky-500 transition"
        >
          {mode === "login"
            ? "Don't have an account? Register Now"
            : "Already have an account? Login"}
        </button>

      </div>

    </div>
  );
};

export default AuthForm;