import axios from "axios";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FaRegEye, FaRegEyeSlash } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const ChangePassword = () => {
       const navigate = useNavigate()
       const {
              register,
              handleSubmit,
              watch,
              reset,
              formState: { errors, isSubmitting },
       } = useForm();

       const [showPassword, setShowPassword] = useState(false);
       const [showConfirm, setShowConfirm] = useState(false);
       const seen = watch("password")
       const email = localStorage.getItem("verificationOtpMailPassword")

       const submitData = async (data) => {
              try {
                     const res = await axios.post(
                            "http://localhost:8000/api/changePassword",
                            {
                                   email:email,
                                  newPassword: data.password,
                                   // confirmPassword: data.confirmPassword
                                   conformPassword : data.confirmPassword
                            },
                            { withCredentials: true }
                     );

                     if (res.data.success) {
                            localStorage.removeItem("verificationOtpMailPassword")
                            toast.success(res.data.message);
                            reset();
                            navigate("/login");
                     }
              }
              catch (error) {
                     toast.error(error.response?.data?.message || "Something went wrong");
              }
       };

       return (
              <div className="w-full h-screen bg-green-100 flex items-center justify-center p-4">
                     <div className="w-sm bg-white p-6 rounded-lg shadow-md">

                            <div className="flex flex-col items-center gap-1 mb-4">
                                   <b className="text-xl text-blue-500">Change Password</b>
                                   <p className="text-gray-600">Set a new password for your account : <b>{email}</b></p>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit(submitData)} className="flex flex-col gap-4">

                                   <div className="flex flex-col relative">
                                          <label className="font-semibold text-blue-500">New Password</label>

                                          <input
                                                 type={showPassword ? "text" : "password"}
                                                 placeholder="Enter new password"
                                                 className="p-2 rounded-md outline-none focus:ring-1 focus:ring-blue-400"
                                                 {...register("password", {
                                                        required: "Password is required",

                                                        //🔥 SPACE NOT ALLOWED — pehle validate hoga
                                                        validate: {
                                                               noSpace: (value) =>
                                                                      !/\s/.test(value) || "Password cannot contain spaces",
                                                        },

                                                        minLength: {
                                                               value: 8,
                                                               message: "At least 8 characters required",
                                                        },

                                                        //ISSE HUM USER KO KAHENGE KI KOI STRONG PASSWORD SELECT KRE.
                                                        pattern: {
                                                               value:
                                                                      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
                                                               message: "Must include upper, lower, number & special character",
                                                        },
                                                 })}
                                          />

                                          {seen &&
                                                 <button
                                                        type="button"
                                                        onClick={() => setShowPassword((prev) => !prev)}
                                                        className="absolute right-3 top-9 text-xl text-gray-600"
                                                 >
                                                        {showPassword ? <FaRegEyeSlash /> : <FaRegEye />}
                                                 </button>
                                          }

                                          {errors.password && (
                                                 <span className="text-red-500 text-sm">{errors.password.message}</span>
                                          )}
                                   </div>

                                   <div className="flex flex-col relative">
                                          <label className="font-semibold text-blue-500">Confirm Password</label>

                                          <input
                                                 type={showConfirm ? "text" : "password"}
                                                 placeholder="Re-enter password"
                                                 className="p-2 rounded-md outline-none focus:ring-1 focus:ring-blue-400"
                                                 {...register("confirmPassword", {
                                                        required: "Confirm password is required",
                                                        validate: (value) =>
                                                               value === watch("password") || "Passwords do not match",
                                                 })}
                                          />

                                          {seen &&
                                                 <button
                                                        type="button"
                                                        onClick={() => setShowConfirm((prev) => !prev)}
                                                        className="absolute right-3 top-9 text-xl text-gray-600"
                                                 >
                                                        {showConfirm ? <FaRegEyeSlash /> : <FaRegEye />}
                                                 </button>
                                          }

                                          {errors.confirmPassword && (
                                                 <span className="text-red-500 text-sm">{errors.confirmPassword.message}</span>
                                          )}
                                   </div>

                                   <button
                                          type="submit"
                                          disabled={isSubmitting}
                                          className="bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 disabled:opacity-60"
                                   >
                                          {isSubmitting ? "Updating..." : "Change Password"}
                                   </button>
                            </form>
                     </div>
              </div>
       );
};

export default ChangePassword;



