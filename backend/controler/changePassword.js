import { User } from "../models/userSchema.js";
import bcrypt from "bcryptjs";

export const changePassword = async (req, res) => {
       try {
              const { email, newPassword, conformPassword } = req.body;

              if (!email || !newPassword || !conformPassword) {
                     return res.status(400).json({
                            success: false,
                            message: "All fields are required!"
                     });
              }

              if (newPassword !== conformPassword) {
                     return res.status(400).json({
                            success: false,
                            message: "Passwords do not match!"
                     });
              }

              const findUser = await User.findOne({ email });
              if (!findUser) {
                     return res.status(400).json({
                            success: false,
                            message: "User not found!"
                     });
              }

              // Hash password
              const hashPassword = await bcrypt.hash(newPassword, 10);

              findUser.password = hashPassword;
              findUser.otp = null;
              findUser.otpExpiry = null;

              await findUser.save();

              return res.status(200).json({
                     success: true,
                     message: "Password reset successfully!"
              });

       } catch (error) {
              return res.status(500).json({
                     success: false,
                     message: "Server error!"
              });
       }
};
