import express from "express"
import { changePassword } from "../controler/changePassword.js"
export const changePasswordRouter = express.Router()
changePasswordRouter.post("/", changePassword)