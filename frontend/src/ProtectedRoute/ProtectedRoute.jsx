import { Navigate } from "react-router-dom";
import { useUser } from "../CONTEXT_API/UserContext";

const ProtectedRoute = ({ children }) => {
       const { user } = useUser();


       if (!user) {
              return <Navigate to="/signup" replace />;
       }

       return children;
};

export default ProtectedRoute;
