export const logout = async (req, res) => {
       try {
              res.clearCookie("token", {
                     httpOnly: true,
                     secure: false,
                     sameSite: "lax",
              });

              return res.status(200).json({
                     success: true,
                     message: "Logout successful"
              });

       }
       catch (error) {
              console.error("Logout error:", error);
              return res.status(500).json({
                     success: false,
                     message: "Server error"
              });
       }
};
