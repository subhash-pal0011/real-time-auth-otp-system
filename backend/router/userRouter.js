import express from 'express'
import { signup } from '../controler/signup.js'
export const userRouter = express.Router()
userRouter.post("/" , signup)