import axios from 'axios';
import React, { useState } from 'react'
import { useForm } from "react-hook-form"
import { FaRegFaceRollingEyes } from "react-icons/fa6";
import { IoIosEye } from "react-icons/io";
import { toast } from 'sonner';
import { Link, useNavigate } from 'react-router-dom';


const Login = () => {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm()

  const navigate = useNavigate()
  const seen = watch("password")

  const submitedData = async (data) => {
    try {
      const res = await axios.post("http://localhost:8000/api/login", data, { headers: { "Content-Type": "application/json" } })

      if (res.data.success) {
        toast.success(res.data.message)
        navigate("/")
        reset()
      }
    }
    catch (error) {
      toast.error(error.response?.data?.message);
      console.log(`login error : ${error}`)
    }
  }

  const [showPassword, setShowPassword] = useState(false)
  return (
    <div className="w-full h-screen flex justify-center items-center bg-green-100">
      <div className="w-[350px] p-6 bg-white shadow-xl rounded-xl border">
        <h2 className="text-2xl font-bold text-center mb-4 font-serif text-blue-400">
          Login Page
        </h2>

        <form onSubmit={handleSubmit(submitedData)} className="flex flex-col gap-6">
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
            <div className="flex justify-between mb-1">
              <label
                htmlFor="Password"
                className="text-gray-700 font-sm cursor-pointer"
              >
                Password
              </label>

              <Link to={"/forgetPasswordOtp"} className="text-gray-600 font-medium cursor-pointer hover:underline hover:decoration-blue-600">
                Forget Password ?
              </Link>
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
            {isSubmitting ? "Please wait..." : "Login"}
          </button>

          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/signup" className="text-blue-500 font-semibold hover:underline">
              Sign up
            </Link>
          </p>

        </form>
      </div>
    </div>
  )
}

export default Login
