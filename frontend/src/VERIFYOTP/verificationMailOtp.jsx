import React from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { toast } from "sonner"
import { useNavigate } from "react-router-dom";

const Verify = () => {
       const navigate = useNavigate();

       const {
              register,
              handleSubmit,
              formState: { errors, isSubmitting },
       } = useForm();

       const email = localStorage.getItem("verifyEmail");  // Email from signup page

       const onSubmit = async (data) => {
              try {
                     const res = await axios.post("http://localhost:8000/api/verifyOtp", {
                            email: email,
                            otp: data.otp // HUM BATA DENGE KI OTP TUMHARA OTP DATA.OTP HI OTP HII HII
                     });

                     if (res.data.success) {
                            toast.success(res.data.message);

                            localStorage.removeItem("verifyEmail");
                           // localStorage.removeItem("verifyEmail"); // secure ke liye jb otp verify ho jye to delet kr de rhe hii local item se email.
                            navigate("/");
                     }

                     if (res.data.isVerified) {
                            return (
                                   <div className="text-center mt-20 text-xl ">
                                          Email missing. Please Signup again.
                                   </div>
                            )
                     }
              }
              catch (error) {
                     toast.error(error.response?.data?.message || "OTP verification failed");
              }
       };

       if (!email) {
              return (
                     <div className="text-center  text-xl flex justify-center items-center bg-green-100 w-full h-screen">
                            {/* Email missing. Please Signup again. */}
                            sucessfully verification
                     </div>
              )
       }

       return (
              <div className="w-full h-screen bg-green-100 flex justify-center items-center">
                     <div className="border p-5 w-[350px] bg-white rounded-md shadow">
                            <h2 className="text-xl font-bold text-center font-sans text-blue-400">Verify OTP</h2>
                            <p className="text-center mt-2">
                                   OTP sent to: <b className="font-sans text-blue-400">{email}</b>
                            </p>

                            <form onSubmit={handleSubmit(onSubmit)} className="mt-4 space-y-4">
                                   <input
                                          type="text"
                                          placeholder="Enter OTP"
                                          {...register("otp", { required: "OTP is required" })}
                                          className="p-2 w-full rounded-md border outline-none focus:ring-1 focus:ring-blue-400"
                                   />
                                   {errors.otp && (
                                          <p className="text-red-500 text-sm">{errors.otp.message}</p>
                                   )}

                                   <button
                                          disabled={isSubmitting}
                                          className="w-full bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition"
                                   >
                                          {isSubmitting ? "Verifying..." : "Submit"}
                                   </button>
                            </form>
                     </div>
              </div>
       );
};
export default Verify;

