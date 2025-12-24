import express from 'express';
import dotenv from 'dotenv'
import mongoose from 'mongoose';
import cookieParser from "cookie-parser";
import cors from 'cors';
import { userRouter } from './router/userRouter.js';
import { otpVerify } from './router/emailOfVerificationOtp.js';
import { loginRouter } from './router/loginRouter.js';
import { logoutRouter } from './router/logoutRouter.js';
import { forgetPasswordOfOtpRouter } from './router/forgetPasswordOfOtpRouter.js';
import { otpPasswordRouter } from './router/forgetPasswordOtpMetch.js';
import { changePasswordRouter } from './router/changePassword.js';



dotenv.config();
const PORT = process.env.PORT || 3000

const app = express()
app.use(cookieParser());
app.use(express.urlencoded({extended:true}))
app.use(express.json())
app.use(cors({
       origin: "http://localhost:5173",
       credentials:true
}))

app.use("/api/register" , userRouter)
app.use("/api/verifyOtp" , otpVerify)
app.use("/api/login" , loginRouter)
app.use("/api/logout" , logoutRouter)
app.use("/api/forgetPassword" , forgetPasswordOfOtpRouter)
app.use("/api/forgetPassOtp" , otpPasswordRouter)
app.use("/api/changePassword" , changePasswordRouter)

mongoose.connect(process.env.MONGO_URL)
.then(()=>console.log("mongoDb connected✅"))
.catch((err) => console.error("MongoDB connection error:", err.message));
app.listen(PORT , ()=>{
       console.log(`server is running port number : ${PORT}`)
})

