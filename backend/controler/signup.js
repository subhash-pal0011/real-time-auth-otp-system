import { User } from "../models/userSchema.js";
import bcrypt from "bcryptjs";
import { sendVerificationMail } from "../verifyMail/sendVerificationMail.js";
import jwt from 'jsonwebtoken'

export const signup = async (req, res) => {
       try {
              const { username, email, password } = req.body;

              if (!username || !email || !password) {
                     return res.status(400).json({
                            success: false,
                            message: "All fields required",
                     });
              }

              const exists = await User.findOne({ email });
              if (exists) {
                     return res.status(400).json({
                            success: false,
                            message: "Email already exists",
                     });
              }

              const hashPassword = await bcrypt.hash(password, 10);
              // Generate 6 digit OTP (STRING)
              const otp = Math.floor(100000 + Math.random() * 900000).toString();

              const otpExp = Date.now() + 5 * 60 * 1000 // 5 min


              const userCreated = await User.create({
                     username,
                     email,
                     password: hashPassword,
                     otp,
                     otpExpiry: otpExp
              });

              // Send Email
              await sendVerificationMail(email, otp, otpExp);


              // Auto Login Token
              const token = jwt.sign({ id: userCreated._id }, process.env.SECRET_KEY, { expiresIn: "7d" })

              res.cookie("token", token, {
                     httpOnly: true,
                     secure: false,
                     sameSite: "lax", 
              });

              return res.status(201).json({
                     success: true,
                     message: "OTP sent to your email",
                     userId: userCreated._id,  // hum iske nathrugh fund krenge ki user exist kr rha hii ki nhi.
                     data: userCreated
              });

       } catch (err) {
              console.log(err);
              res.status(500).json({ success: false, message: "Server Error" });
       }
};
