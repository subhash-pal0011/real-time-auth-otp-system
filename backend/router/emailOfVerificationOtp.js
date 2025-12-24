import express from 'express'
import { verifyOtp } from '../controler/verifyOtp.js'

export const otpVerify = express.Router()
otpVerify.post("/" , verifyOtp )
