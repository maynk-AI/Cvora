import React, { useState, useEffect } from "react";
import {
  Lock,
  Mail,
  User2Icon,
  Hexagon,
  Loader2,
} from "lucide-react";
import api from "../configs/api";
import { useDispatch } from "react-redux";
import { login } from "../app/features/authSlice";
// eslint-disable-next-line no-unused-vars
import { motion, AnimatePresence } from "framer-motion";
import toast from "react-hot-toast";

const Login = () => {
  const dispatch = useDispatch();
  const query = new URLSearchParams(window.location.search);
  const urlState = query.get("state");

  const [state, setState] = useState(urlState || "login");
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });


  useEffect(() => {
    const inputs = document.querySelectorAll("input");

    inputs.forEach((input) => {
      input.addEventListener("animationstart", (e) => {
        if (e.animationName === "onAutoFillStart") {
          const { name, value } = input;
          setFormData((prev) => ({ ...prev, [name]: value }));
        }
      });
    });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { data } = await api.post(`/api/users/${state}`, formData);
      dispatch(login({ token: data.token, user: data.user }))
      localStorage.setItem("token", data.token);
      toast.success(data.message);
    } catch (error) {
      toast.error(error?.response?.data?.message || error.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="min-h-screen bg-[#070b14] flex items-center justify-center p-6 relative overflow-hidden">

      { }
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <svg width="100%" height="100%" viewBox="0 0 800 800">
          <motion.path
            d="M50 400C150 350 300 300 400 500C500 700 700 600 750 400"
            stroke="url(#grad)"
            strokeWidth="2"
            strokeLinecap="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 5, repeat: Infinity, repeatType: "reverse" }}
            style={{ filter: "drop-shadow(0 0 12px rgba(139,92,246,0.6))" }}
          />
          <motion.path
            d="M100 450C200 300 350 350 450 550C550 750 650 500 780 350"
            stroke="url(#grad)"
            strokeWidth="1.2"
            strokeLinecap="round"
            initial={{ pathLength: 1 }}
            animate={{ pathLength: 0 }}
            transition={{ duration: 7, repeat: Infinity, repeatType: "reverse" }}
          />
          <defs>
            <linearGradient id="grad">
              <stop offset="0%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#6366f1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-100 relative z-10"
      >
        <form
          onSubmit={handleSubmit}
          autoComplete="on"
          className="bg-[#0f172a]/90 backdrop-blur-xl border border-slate-800 rounded-3xl p-10 shadow-2xl space-y-6"
        >

          { }
          <div className="text-center">
            <div className="flex justify-center mb-6">
              <div className="relative flex items-center justify-center">
                <Hexagon size={40} className="text-purple-500" />
                <span className="absolute text-sm text-white">C</span>
              </div>
            </div>

            <h1 className="text-white text-2xl font-semibold">
              {state === "login" ? "Welcome back" : "Create your account"}
            </h1>

            <p className="text-slate-400 text-sm mt-2">
              {state === "login"
                ? "Access your dashboard securely"
                : "Set up your account to get started"}
            </p>
          </div>

          { }
          <div className="space-y-4">

            { }
            <AnimatePresence>
              {state !== "login" && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex items-center w-full bg-black/20 border border-slate-800 rounded-xl overflow-hidden"
                >
                  <div className="pl-4 text-slate-500">
                    <User2Icon size={16} />
                  </div>
                  <input
                    type="text"
                    name="name"
                    autoComplete="name"
                    placeholder="Full name"
                    className="w-full min-w-0 bg-transparent py-3 px-4 text-white text-sm placeholder:text-slate-600 focus:outline-none"
                    value={formData.name}
                    onChange={handleChange}
                    onInput={handleChange}
                  />
                </motion.div>
              )}
            </AnimatePresence>

            { }
            <div className="flex items-center w-full bg-black/20 border border-slate-800 rounded-xl overflow-hidden">
              <div className="pl-4 text-slate-500">
                <Mail size={14} />
              </div>
              <input
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Email address"
                className="w-full min-w-0 bg-transparent py-3 px-4 text-white text-sm placeholder:text-slate-600 focus:outline-none"
                value={formData.email}
                onChange={handleChange}
                onInput={handleChange}
                required
              />
            </div>

            { }
            <div className="flex items-center w-full bg-black/20 border border-slate-800 rounded-xl overflow-hidden">
              <div className="pl-4 text-slate-500">
                <Lock size={16} />
              </div>
              <input
                type="password"
                name="password"
                autoComplete={
                  state === "login" ? "current-password" : "new-password"
                }
                placeholder="Enter your password"
                className="w-full min-w-0 bg-transparent py-3 px-4 text-white text-sm placeholder:text-slate-600 focus:outline-none"
                value={formData.password}
                onChange={handleChange}
                onInput={handleChange}
                required
              />
            </div>
          </div>

          { }
          <button type="button" className="text-xs text-purple-400">
            Forgot password?
          </button>

          { }
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-12 rounded-xl bg-purple-600 hover:bg-purple-700 text-white flex items-center justify-center"
          >
            {isLoading ? (
              <Loader2 className="animate-spin size-4" />
            ) : state === "login" ? (
              "Sign in"
            ) : (
              "Create account"
            )}
          </button>

          { }
          <p
            onClick={() =>
              setState((prev) =>
                prev === "login" ? "register" : "login"
              )
            }
            className="text-slate-500 text-sm text-center cursor-pointer"
          >
            {state === "login" ? "New here?" : "Already registered?"}{" "}
            <span className="text-purple-400 hover:underline">
              {state === "login" ? "Create an account" : "Sign in"}
            </span>
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export default Login;