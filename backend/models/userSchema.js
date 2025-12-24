import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
       {
              username: {
                     type: String,
                     required: true,
                     trim: true,
              },

              email: {
                     type: String,
                     required: true,
                     unique: true,
                     lowercase: true,
                     match: [/.+@.+\..+/, "Please enter a valid email address"],
              },

              password: {
                     type: String,
                     required: true,
              },

              isVerified: {
                     type: Boolean,
                     default: false,
              },

              isLogin: {
                     type: Boolean,
                     default: false,
              },

              otp: {
                     type: String,
                     default: null,
              },

              otpExpiry: {
                     type: Date,   
                     default: null,
              },
       },
       { timestamps: true }
);

export const User = mongoose.model("User", userSchema);
