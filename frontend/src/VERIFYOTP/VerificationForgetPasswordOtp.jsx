import axios from "axios";
import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const VerificationForgetPasswordOtp = () => {
       const navigate = useNavigate()
       const {
              register,
              handleSubmit,
              reset,
              formState: { errors, isSubmitting },
       } = useForm();

       const email = localStorage.getItem("verificationOtpMailPassword")

       const submitOtp = async (data) => {
              try {
                     const res = await axios.post("http://localhost:8000/api/forgetPassOtp" , {
                            email:email,
                            otp:data.otp
                     })
                     if(res.data.success){
                            toast.success(res.data.message)
                            // localStorage.removeItem("verificationOtpMailPassword")
                            navigate("/changePassword")
                            reset()
                     }
              }
              catch (error) {
                     toast.error(error.response?.data?.message)
                     console.log("OTP Verification Error:", error);
              }
       };


       return (
              <div className="w-full h-screen bg-green-100 flex flex-col items-center justify-center p-4">
                     {/* Header */}
                     <div className="text-center mb-4">
                            <b className="text-xl text-blue-500">Verify Your Email</b>
                            <p className="text-gray-700">
                                   We've sent a 6-digit verification code to your email.
                            </p>
                     </div>

                     {/* OTP Box */}
                     <div className="border-2 w-sm bg-white p-5 rounded-lg shadow-md text-center">
                            <b className="text-md text-blue-500">Enter Verification Code</b>
                            <p className="text-gray-600 mb-4">
                                  Send OTP : <b className="text-blue-400">{`${email}`}</b>
                            </p>

                            <form onSubmit={handleSubmit(submitOtp)} className="flex flex-col gap-3">
                                   <label htmlFor="otp" className="text-left font-semibold text-blue-500">
                                          OTP
                                   </label>

                                   <input
                                          id="otp"
                                          type="text"
                                          maxLength="6"
                                          placeholder="Enter 6-digit code"
                                          className="p-2 rounded-md outline-none focus:ring-1 focus:ring-blue-400 text-center tracking-widest text-md"
                                          {...register("otp", {
                                                 required: "OTP is required",
                                                 minLength: { value: 6, message: "OTP must be 6 digits" },
                                                 maxLength: { value: 6, message: "OTP must be 6 digits" },
                                                 validate: (v) =>
                                                        /^\d+$/.test(v) || "OTP must contain only numbers", // jb hume kevl nuber chahiye hota hii rect mea use /^\d+$/
                                          })}
                                   />

                                   {errors.otp && (
                                          <span className="text-red-500 text-sm">{errors.otp.message}</span>
                                   )}

                                   <button
                                          type="submit"
                                          disabled={isSubmitting}
                                          className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 disabled:opacity-60"
                                   >
                                          {isSubmitting ? "Verifying..." : "Verify OTP"}
                                   </button>
                            </form>
                     </div>
              </div>
       );
};

export default VerificationForgetPasswordOtp;

