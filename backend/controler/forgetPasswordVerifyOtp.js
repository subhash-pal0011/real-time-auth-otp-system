import { User } from "../models/userSchema.js";

export const forgetPasswordOtp = async (req, res) => {
       try {
              const { email, otp } = req.body;

              if (!email || !otp) {
                     return res.status(400).json({
                            success: false,
                            message: "Required all fields"
                     });
              }

              const findUser = await User.findOne({ email });
              if (!findUser) {
                     return res.status(400).json({
                            success: false,
                            message: "User does not exist, please try again!"
                     });
              }

              // Check OTP match
              if (otp !== findUser.otp) {
                     return res.status(401).json({
                            success: false,
                            message: "OTP is not valid"
                     });
              }

              // Check OTP expiry
              if (findUser.otpExpiry < Date.now()) {
                     return res.status(400).json({
                            success: false,
                            message: "OTP time expired, please try again!"
                     });
              }

              // JB sara kam HO JAYE TO OTP & OTPEXPIRY KO FIR SE NULL KR DO
              findUser.otp = null;
              findUser.otpExpiry = null;
              await findUser.save();

              return res.status(200).json({
                     success: true,
                     message: "OTP verified successfully! Now you can reset your password."
              });

       } catch (error) {
              console.log("OTP Verify Error:", error);
              return res.status(500).json({
                     success: false,
                     message: "Server error!"
              });
       }
};

