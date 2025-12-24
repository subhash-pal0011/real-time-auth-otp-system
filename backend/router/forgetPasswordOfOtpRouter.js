import express from "express"
import { forgetPassword } from "../controler/forgetPasswordOfOtp.js";

export const forgetPasswordOfOtpRouter = express.Router();

forgetPasswordOfOtpRouter.post("/" , forgetPassword)