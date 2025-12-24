import React, { useState } from "react";
import { FaRegFaceRollingEyes } from "react-icons/fa6";
import { useForm } from "react-hook-form";
import { IoIosEye } from "react-icons/io";
import axios from "axios"
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner"


const Signup = () => {
       const navigate = useNavigate()
       const {
              register,
              handleSubmit,
              watch,
              reset,
              formState: { errors, isSubmitting },
       } = useForm();

       const seen = watch("password")
       const [showPassword, setShowPassword] = useState(false);

       const submitedData = async (data) => {
              try {
                     const resData = await axios.post(
                            "http://localhost:8000/api/register", data,
                            {
                                   headers: {
                                          "Content-Type": "application/json",
                                   },
                            }
                     );

                     if (resData.data.success) {
                            // 🔥 DEKHO JLDI LOCAL STORAGE MEA DATA NHI RKHNA CHAHIYE DATA LIK HO SKTA HII BUT EMAIL AUR NAME BASIC CHIJ KR SKTE HO BS.
                            localStorage.setItem("verifyEmail", data.email); // hum is liye email ko local storage mea seve kr rhe hii kyuki controler mea email our otp dono req.body se hii to hum email ko localstorage mea rkh kr verify vale mea bhej denge jisse user ko email otp vale mea nhi likhna padega sirf otp hi likhna padega.
                            navigate("/verifyOtp");
                            toast.success(resData.data.message || "User signed up successfully!");
                            reset()
                     }
              } catch (error) {
                     console.log(`Signup error: ${error}`);
                     toast.error(error.response?.data?.message || "Signup failed!");
              }
       };

       return (
              <div className="w-full h-screen flex justify-center items-center bg-green-100">
                     <div className="w-[350px] p-6 bg-white shadow-xl rounded-xl border">
                            <h2 className="text-2xl font-bold text-center mb-4 font-serif text-blue-400">
                                   Signup Page
                            </h2>

                            <form onSubmit={handleSubmit(submitedData)} className="flex flex-col gap-6 ">
                                   <div>
                                          <label htmlFor="Email" className="text-gray-700 font-sm m-1 cursor-pointer">
                                                 Email
                                          </label>

                                          <input
                                                 id="Email"
                                                 type="email"
                                                 placeholder="Enter your email"
                                                 {...register("email", { required: true, validate: (vlaue) => vlaue.trim() !== "" })}
                                                 className="w-full p-2 rounded-md outline-none focus:ring-1 focus:ring-blue-400"
                                          />

                                          {errors.email && (
                                                 <p className="text-red-500 text-sm mt-1">Email is required</p>
                                          )}
                                   </div>

                                   <div>
                                          <label htmlFor="Username" className="text-gray-700 text-sm m-1 cursor-pointer">
                                                 Username
                                          </label>

                                          <input
                                                 id="Username"
                                                 type="text"
                                                 placeholder="Username"
                                                 {...register("username", {
                                                        required: true,
                                                        validate: (value) => value.trim() !== "",
                                                 })}
                                                 className="w-full p-2 rounded-md outline-none focus:ring-1 focus:ring-blue-400"
                                          />

                                          {errors.username && (
                                                 <p className="text-red-500 text-sm mt-1">Username is required</p>
                                          )}
                                   </div>

                                   <div>
                                          <div className="flex justify-between mb-1">
                                                 <label
                                                        htmlFor="Password"
                                                        className="text-gray-700 font-sm cursor-pointer"
                                                 >
                                                        Password
                                                 </label>
                                          </div>

                                          <div className="relative">
                                                 <input
                                                        id="Password"
                                                        type={showPassword ? "text" : "password"}
                                                        placeholder="Password"
                                                        {...register("password", { required: true, validate: (vlaue) => vlaue.trim() !== "" })}
                                                        className="w-full p-2 pr-10 rounded-md outline-none focus:ring-1 focus:ring-blue-400"
                                                 />

                                                 {seen &&
                                                        <button
                                                               onClick={() => setShowPassword(!showPassword)}
                                                               type="button"
                                                               className="absolute top-1/2 -translate-y-1/2 right-3 text-gray-600 cursor-pointer"
                                                        >
                                                               {showPassword ? (<IoIosEye size={20} />) : (<FaRegFaceRollingEyes size={20} />)}

                                                        </button>
                                                 }
                                          </div>

                                          {errors.password && (
                                                 <p className="text-red-500 text-sm mt-1">Password is required</p>
                                          )}
                                   </div>

                                   <button
                                          type="submit"
                                          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 cursor-pointer"
                                   >
                                          {isSubmitting ? "Please wait..." : "Signup"}
                                   </button>
                                   <p className="text-center">Already have an account ? <Link to="/login" className="text-blue-400 font-bold">Link</Link></p>
                            </form>
                     </div>
              </div>
       );
};
export default Signup;

