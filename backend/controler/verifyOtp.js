import { User } from "../models/userSchema.js";

export const verifyOtp = async (req, res) => {
       try {
              const { email, otp } = req.body;

              if (!email || !otp) {
                     return res.status(400).json({
                            success: false,
                            message: "Email and OTP are required"
                     });
              }

              const user = await User.findOne({ email });
              if (!user) {
                     return res.status(400).json({
                            success: false,
                            message: "User not found"
                     });
              }

              if (user.otp !== otp) {
                     return res.status(400).json({
                            success: false,
                            message: "Invalid OTP"
                     });
              }

              if (Date.now() > user.otpExpiry) {
                     return res.status(400).json({
                            success: false,
                            message: "OTP expired"
                     });
              }

              //   isVerified SCHEMA KA HII.
              user.isVerified = true; // ISVERIFIED DEFULT FALSE HII NA JB OTP MIL JAYE TO isVerified KO TRUE KR DO.
              user.otp = null; // OTP KO FIR SE NULL KR DO
              user.otpExpiry = null;  // otpExpiry KO FIR SE NULL KR DO.

              await user.save();

              return res.status(200).json({
                     success: true,
                     message: "Email verified successfully!",

                     user: {
                            id: user._id,
                            email: user.email,
                            isVerified: true
                     }
              });

       }
       catch (err) {
              console.error(err);
              res.status(500).json({
                     success: false,
                     message: "Server error"
              });
       }
};
