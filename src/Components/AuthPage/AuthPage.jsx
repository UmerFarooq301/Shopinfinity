// import React from "react";
// import { useSearchParams, Link } from "react-router-dom";
// import Login from "../Navbar/Login/Login";
// import SignUp from "../Navbar/SignUp/SignUp";

// export default function AuthPage() {
//   const [searchParams] = useSearchParams();
//   const mode = searchParams.get("mode") || "login";

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-600 
//         bg-[length:400%_400%] animate-gradient-flow shadow-2xl backdrop-blur-lg border-b border-white/10">
//       <div className="bg-white p-6 rounded-lg shadow-md w-96">
//         {mode === "login" ? (
//           <>
//             <Login />
//             <p className="mt-4 text-center">
//               Don’t have an account?{" "}
//               <Link to="/auth?mode=signup" className="text-blue-500 underline">
//                 Sign up
//               </Link>
//             </p>
//           </>
//         ) : (
//           <>
//             <SignUp />
//             <p className="mt-4 text-center">
//               Already have an account?{" "}
//               <Link to="/auth?mode=login" className="text-blue-500 underline">
//                 Login
//               </Link>
//             </p>
//           </>
//         )}
//       </div>
//     </div>
//   );
// }



import React from "react";
import { useSearchParams, Link } from "react-router-dom";
import Login from "../Navbar/Login/Login";
import SignUp from "../Navbar/SignUp/SignUp";
import { FaShoppingBag } from "react-icons/fa";

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const mode = searchParams.get("mode") || "login";

  return (
    <div className="flex flex-col items-center justify-center min-h-screen 
        bg-gradient-to-r from-fuchsia-600 via-purple-700 to-indigo-600 
        bg-[length:400%_400%] animate-gradient-flow 
        shadow-2xl backdrop-blur-lg border-b border-white/10
        overflow-hidden px-4">
      
      {/* Welcome Message */}
      <div className="text-center mb-8 animate-fadeIn">
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-wide mb-4">
          Welcome to <span className="text-yellow-300">Shopfinity</span>! 
        </h1>
        <p className="text-white/90 text-lg sm:text-xl animate-pulse">
          Your ultimate destination for amazing shopping 🛍️
        </p>
      </div>

      {/* Form Container */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl shadow-2xl w-full max-w-md
          transform transition-all duration-700 hover:scale-105">
        {mode === "login" ? (
          <>
            <Login />
            <p className="mt-4 text-center text-gray-700">
              Don’t have an account?{" "}
              <Link to="/auth?mode=signup" className="text-blue-500 underline hover:text-blue-600">
                Sign up
              </Link>
            </p>
          </>
        ) : (
          <>
            <SignUp />
            <p className="mt-4 text-center text-gray-700">
              Already have an account?{" "}
              <Link to="/auth?mode=login" className="text-blue-500 underline hover:text-blue-600">
                Login
              </Link>
            </p>
          </>
        )}
      </div>

      {/* Footer Message */}
      <div className="mt-8 text-center animate-fadeInUp">
        <p className="text-white/80 text-sm sm:text-base">
          <FaShoppingBag className="inline-block mr-2 text-yellow-300" /> 
          Start your journey with us and discover amazing products every day!
        </p>
      </div>
    </div>
  );
}
