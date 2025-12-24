import express from "express"
import { forgetPasswordOtp } from "../controler/forgetPasswordVerifyOtp.js"
export const otpPasswordRouter = express.Router()
otpPasswordRouter.post("/" , forgetPasswordOtp)