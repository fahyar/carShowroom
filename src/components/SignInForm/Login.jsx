import React, { useState } from "react";
import { useForm } from "react-hook-form";
import Modal from "../atoms/Modal";
import "./login.css";
import { Eye, EyeOff } from "lucide-react";
import ButtonPrimary from "../atoms/ButtonPrimary";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    const userData = JSON.parse(localStorage.getItem(data.email));
    if (userData) {
      if (userData.password === data.password) {
        alert("Login Successful");
        console.log(userData.name + "has logged in.");
      } else {
        alert("Incorrect password or email. Please try again.");
        console.log("Incorrect password or email");
      }
    }
  };

  const handleClose = () => {
    reset();
    setShowPassword(false);
    onClose();
  };

  return (
    <div>
      {/*Template component modal */}
      <Modal title="Sign In to Your Account">
        {/*Form input email & password - Modal Content */}
        <form
          className="flex flex-col space-y-2 mt-4"
          onSubmit={handleSubmit(onSubmit)}>
          <label className="font-semibold text-md" for="email">
            Email or Username
          </label>
          <div className="relative">
            {errors.email && (
              <span className="text-white font-bold text-sm">
                {errors.email.message}
              </span>
            )}
            <input
              name="email"
              id="email"
              type="email"
              className="flex items-center h-12 px-4 w-full bg-gray-400 rounded focus:outline-none focus:ring-2"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Invalid email address",
                },
              })}
              required
            />
          </div>
          <label className="font-semibold text-md" for="password">
            Password
          </label>
          <div className="relative">
            {errors.password && (
              <span className="text-red-900 font-bold text-sm">
                {errors.password.message}
              </span>
            )}
            <input
              name="password"
              id="password"
              type={showPassword ? "text" : "password"}
              className="flex items-center h-12 px-4 w-full bg-gray-400 rounded focus:outline-none focus:ring-2"
              {...register("password", {
                required: true,
                minLength: 6,
                message: "Password must be at least 6 characters",
              })}
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center">
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-white" />
              ) : (
                <Eye className="h-5 w-5 text-white" />
              )}
            </button>
          </div>
          <ButtonPrimary
            className="h-12 font-bold cursor-pointer mt-2 bg-black/60 text-white hover:bg-orange-300 "
            type="submit">
            Sign In
          </ButtonPrimary>
        </form>

        {/*Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-500 "></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-primary text-gray-900 font-bold">
              Or continue with
            </span>
          </div>
        </div>

        {/* Social Login Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={``}
            className="flex items justify-center px-4 py-3 border-gray-300 bg-white rounded-lg hover:bg-gray-100 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            <span className="ml-2 text-sm font-medium text-gray-700">
              Google
            </span>
          </button>
          <button
            onClick=""
            className="flex items justify-center px-4 py-3 border-gray-300 bg-white rounded-lg hover:bg-gray-100 transition-colors">
            <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            <span className="ml-2 text-sm font-medium text-gray-700">
              Facebook
            </span>
          </button>
        </div>

        {/* Sign Up Link */}
        <p className="mt-6 text-center text-sm text-gray-700">
          Dont have an account?{""}
          <button
            onClick={() => alert("Sign Up feature")}
            className="text-blue-600 hover:text-blue-700 font-semibold ml-0.5">
            Sign Up
          </button>
        </p>
      </Modal>
    </div>
  );
};

export default Login;
