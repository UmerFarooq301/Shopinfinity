// import React from "react";
// import { Navigate, useLocation } from "react-router-dom";
// import { useSelector } from "react-redux";

// function ProtectedRoute({ children }) {
//   const { isAuthenticated } = useSelector((s) => s.auth);
//   const location = useLocation();

//   if (!isAuthenticated) {
//     return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
//   }

//   return children;
// }

// export default ProtectedRoute;


import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useSelector((s) => s.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
  }

  return children;
}

export default ProtectedRoute;
