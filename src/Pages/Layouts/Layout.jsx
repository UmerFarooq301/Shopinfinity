// import React from 'react'
// import { Outlet, Navigate } from 'react-router-dom' 
// import Navbar from '../../Components/Navbar/Navbar'
// import Footer from '../../Components/Footer/Footer'
// import { useSelector } from "react-redux";

// function layout() {
//   const { isAuthenticated } = useSelector((s) => s.auth);
//    if (!isAuthenticated) {
//     return <Navigate to="/auth" replace />;
//    }

//   return (
    
//     <div>
      
//       <Navbar />
//       <Outlet />
//       <Footer />
//     </div>
//   )
// }

// export default layout

// import React from "react";
// import { Outlet, Navigate, useLocation } from "react-router-dom";
// import Navbar from "../../Components/Navbar/Navbar";
// import Footer from "../../Components/Footer/Footer";
// import { useSelector } from "react-redux";

// function Layout() {
//   const { isAuthenticated } = useSelector((s) => s.auth);
//   const location = useLocation();

//   if (!isAuthenticated) {
//     return <Navigate to="/auth?mode=login" state={{ from: location }} replace />;
//   }

//   return (
//     <div>
//       <Navbar />
//       <Outlet />
//       <Footer />
//     </div>
//   );
// }

// export default Layout;

// Layout.jsx
import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Navbar from "../../Components/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";

function Layout() {
  const location = useLocation();
  const hideLayout = location.pathname.startsWith("/auth");

  return (
    <div>
      {!hideLayout && <Navbar />}
      <Outlet />
      {!hideLayout && <Footer />}
    </div>
  );
}

export default Layout;

