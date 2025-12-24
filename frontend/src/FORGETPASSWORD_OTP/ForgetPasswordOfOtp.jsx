import React from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const ForgetPasswordOfOtp = () => {
  const navigate = useNavigate()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();


  const submitedData = async (data) => {
    try {
      const res = await axios.post("http://localhost:8000/api/forgetPassword",{ email: data.email} , { withCredentials: true })
      if (res.data.success) {
        localStorage.setItem("verificationOtpMailPassword" , data.email)
        toast.success(res.data.message)
        navigate("/forgetPasswordOtpVerification")
        reset()
      }
    } catch (error) {
      toast.error(error.response?.data?.message)
      console.log(`error forget Password Send Otp : ${error}`)
    }
  };

  return (
    <div className="w-full h-screen bg-green-100 flex items-center justify-center flex-col p-4">
      <div className="w-md text-center mb-4">
        <b className="text-xl text-blue-400">Reset Your Password</b>
        <p className="text-gray-700">
          Enter your Email address and we'll send you a link to reset your password.
        </p>
      </div>

      <div className="border-2 w-sm bg-white p-4 rounded-lg shadow-md text-center">
        <b className="text-md text-blue-400">Forgot Password</b>
        <p className="text-gray-600 mb-4">
          Enter your email address to receive a password reset link.
        </p>

        <form onSubmit={handleSubmit(submitedData)} className="flex flex-col gap-2">
          <label htmlFor="email" className="text-left font-semibold text-blue-400">
            Email
          </label>

          <input
            id="email"
            type="email"
            placeholder="Enter your email"
            className="p-2 rounded-md outline-none focus:ring-1 focus:ring-blue-400"
            {...register("email", {
              required: "Email is required",
              validate: (value) =>
                value.trim() !== " ",
            })}
          />

          {errors.email && (
            <span className="text-red-500 text-sm">{errors.email.message}</span>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600"
          >
            {isSubmitting ? "Sending..." : "Send reset link"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPasswordOfOtp;


