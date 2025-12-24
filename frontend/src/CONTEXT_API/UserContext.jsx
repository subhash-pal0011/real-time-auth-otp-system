import React, { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export const UserContexts = ({ children }) => {
       const [user, setUser] = useState(
              JSON.parse(localStorage.getItem("userInfo")) || null
       );

       useEffect(() => {
              if (user) {
                     localStorage.setItem("userInfo", JSON.stringify(user));
              } else {
                     localStorage.removeItem("userInfo");
              }
       }, [user]);

       return (
              <UserContext.Provider value={{ user, setUser }}>
                     {children}
              </UserContext.Provider>
       );
};

export const useUser = () => useContext(UserContext);
