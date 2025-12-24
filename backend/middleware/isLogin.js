import jwt from "jsonwebtoken";

export const isLogin = (req, res, next) => {
       try {
              const token = req.cookies.token;  // PAHLE HUM TOKEN GET KR LENGE KYUKI COOKIES KE UNDER TOKEN HII ISLIYE cookies.token
              if (!token) {
                     return res.status(401).json({ message: "User not authenticated", success: false });
              }

              const verify = jwt.verify(token, process.env.SECRET_KEY);
              req.userId = verify.id;
              next();
       } catch (error) {
              console.error("isLogin error:", error);
              return res.status(401).json({ message: "Invalid token", success: false });
       }
};
