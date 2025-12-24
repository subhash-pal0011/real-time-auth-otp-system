import nodemailer from "nodemailer"; // E PACKEGE HII JISKE  THRUGH HUM CHEK KRTE HI KI EMAIL VERIFIED HII KI NHI.

export const sendVerificationMail = async (email, otp , otpExp) => {
       try {
              const transporter = nodemailer.createTransport({
                     service: "gmail",
                     auth: {
                            user: process.env.MAIL_USER, // O MAIL JISKA PASSWORD APP SE LIKHEHOGE  MAIL_PASS ISME
                            pass: process.env.MAIL_PASS,  // MAIL_PASS ISME O PASSWORD LIKHNA JO MAIL APP SE PASSWORD CREATE HUA HO.
                     },
              });

              const mailOptions = {
                     from: process.env.MAIL_USER,
                     to: email,
                     subject: "Your OTP Code",
                     html: `
                       <div>
                            <h2>Email Verification</h2>
                           <p>Your OTP is : <b>${otp}</b></p>
                           <p>Valid for <b>5</b> minutes.</p>
                       </div>
                     `,
              }
              await transporter.sendMail(mailOptions);
       }
       catch(err){
              console.log("Email error:", err);
       }
};
