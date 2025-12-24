import { User } from "../models/userSchema.js";
import bcrypt from "bcryptjs";

export const login = async (req, res) => {
       try {
              const { email, password } = req.body;

              if (!email || !password) {
                     return res.status(400).json({
                            success: false,
                            message: "All fields are required"
                     });
              }

              const findUser = await User.findOne({ email });
              if (!findUser) {
                     return res.status(401).json({
                            success: false,
                            message: "Email not valid, try again"
                     });
              }

              const isMatch = await bcrypt.compare(password, findUser.password);
              if (!isMatch) {
                     return res.status(401).json({
                            success: false,
                            message: "Password not valid, try again"
                     });
              }

              if(findUser.isVerified !== true){
                     return res.status(403).json({
                            success:false,
                            message:"user not verified !"
                     })
              }

              findUser.isLogin = true; // ISKO IS LIYE TRUE KIYE HII KYUKI ISlOGIN SCHEMA MEA DEFULT FALSE HII TO ISE TRU BHI TO HUME KRNA PADEGA IS LIYE.
              await findUser.save();

              return res.status(200).json({
                     success: true,
                     message: `Login successful ${findUser.username}`,
                     user: findUser
              });

       } catch (error) {
              console.error(error);
              return res.status(500).json({
                     success: false,
                     message: "Server error"
              });
       }
};
