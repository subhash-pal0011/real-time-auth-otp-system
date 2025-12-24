import { User } from "../models/userSchema.js";
import { forgrtPaswordOtp } from "../verifyMail/forgrtPaswordSendOtp.js";

export const forgetPassword = async (req, res) => {
       try {
              const {email} = req.body;
              const findUser = await User.findOne({email})
              if (!findUser){
                     return res.status(404).json({
                            success: false,
                            message: "user not exists !"
                     })
              }
              const otp = Math.floor(100000 + Math.random() * 900000);

              const expOtp = new Date(Date.now() + 5 * 60 * 1000)

              findUser.otp = otp
             findUser.otpExpiry = expOtp;

              await findUser.save()
              forgrtPaswordOtp(email , otp)

              return res.status(200).json({
                     success: true,
                     message: "OTP sent successfully!"
              })
       }
       catch (error) {
              console.log("Error:", error);
              return res.status(500).json({ success: false, message: "Server error" });
       }
}

