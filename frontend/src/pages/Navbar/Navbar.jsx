// import { useState, useEffect } from "react";
// import { GraduationCap } from "lucide-react";
// import LoginForm2 from "../Login/LoginForm2";
// import AdminRegistrationForm from "../../components/AdminDashboardComponents/AdminRegistrationForm";
// import { useLocation, useNavigate } from "react-router-dom";

// const Navbar = () => {
//     const [showLogin, setShowLogin] = useState(false);
//     const [showRegister, setShowRegister] = useState(false);
//     const location = useLocation();
//     const navigate = useNavigate();

//     // ✅ Jab user browser ka Back button dabaye — popup band ho jaye aur home par le aaye
//     useEffect(() => {
//         const handlePopState = () => {
//             setShowLogin(false);
//             setShowRegister(false);
//             navigate("/"); // ensure page same rahe (no new page load)
//         };
//         window.addEventListener("popstate", handlePopState);
//         return () => window.removeEventListener("popstate", handlePopState);
//     }, [navigate]);

//     // ✅ Home ke alawa popup hide kar do
//     useEffect(() => {
//         if (location.pathname !== "/") {
//             setShowLogin(false);
//             setShowRegister(false);
//         }
//     }, [location.pathname]);

//     // ✅ Background click pe close aur home par le aao
//     const handleBackgroundClick = () => {
//         setShowLogin(false);
//         setShowRegister(false);
//         navigate("/");
//     };

//     // ✅ Popup open karne par sirf URL badle, reload na ho
//     const openLogin = () => {
//         setShowLogin(true);
//         setShowRegister(false);
//         window.history.pushState(null, "", "/login");
//     };

//     const openRegister = () => {
//         setShowRegister(true);
//         setShowLogin(false);
//         window.history.pushState(null, "", "/register");
//     };

//     return (
//         <div>
//             {/* Navbar */}
//             <div className="flex justify-between border py-4 px-6 bg-white shadow-sm fixed top-0 left-0 w-full z-50 h-20">
//                 {/* Logo */}
//                 <div className="flex items-center">
//                     <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded">
//                         <GraduationCap color="white" />
//                     </div>
//                     <div className="text-xl text-purple-700 pt-1 font-bold ml-2">
//                         UniPortal
//                     </div>
//                 </div>

//                 {/* Nav Links */}
//                 <div className="flex items-center gap-2">
//                     <button
//                         className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
//                         onClick={() => navigate("/")}
//                     >
//                         Home
//                     </button>
//                     <button
//                         className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
//                         onClick={() => navigate("/about")}
//                     >
//                         About Us
//                     </button>

//                     {location.pathname === "/" && (
//                         <>
//                             <button
//                                 onClick={openRegister}
//                                 className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
//                             >
//                                 Register As Admin
//                             </button>
//                             <button
//                                 onClick={openLogin}
//                                 className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
//                             >
//                                 Login
//                             </button>
//                         </>
//                     )}
//                 </div>
//             </div>

//             {/* ✅ Popup Modals */}
//             {showLogin && (
//                 <div
//                     className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
//                     onClick={handleBackgroundClick}
//                 >
//                     <div
//                         className="w-full max-w-lg mx-auto"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <LoginForm2 />
//                     </div>
//                 </div>
//             )}

//             {showRegister && (
//                 <div
//                     className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
//                     onClick={handleBackgroundClick}
//                 >
//                     <div
//                         className="w-full max-w-lg mx-auto"
//                         onClick={(e) => e.stopPropagation()}
//                     >
//                         <AdminRegistrationForm />
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// export default Navbar;



import { useState, useEffect } from "react";
import { GraduationCap, Menu, X } from "lucide-react";
import LoginForm2 from "../Login/LoginForm2";
import AdminRegistrationForm from "../../components/AdminDashboardComponents/AdminRegistrationForm";
import { useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
    const [showLogin, setShowLogin] = useState(false);
    const [showRegister, setShowRegister] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();

    // Back button handling
    useEffect(() => {
        const handlePopState = () => {
            setShowLogin(false);
            setShowRegister(false);
            navigate("/");
        };
        window.addEventListener("popstate", handlePopState);
        return () => window.removeEventListener("popstate", handlePopState);
    }, [navigate]);

    // Hide popup if not on home
    useEffect(() => {
        if (location.pathname !== "/") {
            setShowLogin(false);
            setShowRegister(false);
        }
    }, [location.pathname]);

    const handleBackgroundClick = () => {
        setShowLogin(false);
        setShowRegister(false);
        navigate("/");
    };

    const openLogin = () => {
        setShowLogin(true);
        setShowRegister(false);
        window.history.pushState(null, "", "/login");
    };

    const openRegister = () => {
        setShowRegister(true);
        setShowLogin(false);
        window.history.pushState(null, "", "/register");
    };

    return (
        <div>
            {/* ✅ Navbar */}
            <div className="flex justify-between items-center border py-4 px-6 bg-white shadow-sm fixed top-0 left-0 w-full z-50 h-20">
                {/* Logo */}
                <div className="flex items-center">
                    <div className="p-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded">
                        <GraduationCap color="white" />
                    </div>
                    <div className="text-xl text-purple-700 pt-1 font-bold ml-2">
                        EduManagePro
                    </div>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-2">
                    <button
                        className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
                        onClick={() => navigate("/")}
                    >
                        Home
                    </button>
                    <button
                        className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
                        onClick={() => navigate("/about")}
                    >
                        About Us
                    </button>

                    {location.pathname === "/" && (
                        <>
                            <button
                                onClick={openRegister}
                                className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
                            >
                                Register As Admin
                            </button>
                            <button
                                onClick={openLogin}
                                className="p-2 px-3 hover:bg-purple-700 hover:text-white rounded text-lg"
                            >
                                Login
                            </button>
                        </>
                    )}
                </div>

                {/* ✅ Mobile Menu Button */}
                <div className="md:hidden">
                    <button onClick={() => setMenuOpen(!menuOpen)}>
                        {menuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>
            </div>

            {/* ✅ Mobile Dropdown Menu */}
            {menuOpen && (
                <div className="md:hidden fixed top-20 left-0 w-full bg-white shadow-lg z-40 flex flex-col items-center py-4 space-y-2 border-t">
                    <button
                        className="p-2 w-11/12 text-left hover:bg-purple-700 hover:text-white rounded text-lg"
                        onClick={() => {
                            navigate("/");
                            setMenuOpen(false);
                        }}
                    >
                        Home
                    </button>
                    <button
                        className="p-2 w-11/12 text-left hover:bg-purple-700 hover:text-white rounded text-lg"
                        onClick={() => {
                            navigate("/about");
                            setMenuOpen(false);
                        }}
                    >
                        About Us
                    </button>

                    {location.pathname === "/" && (
                        <>
                            <button
                                onClick={() => {
                                    openRegister();
                                    setMenuOpen(false);
                                }}
                                className="p-2 w-11/12 text-left hover:bg-purple-700 hover:text-white rounded text-lg"
                            >
                                Register As Admin
                            </button>
                            <button
                                onClick={() => {
                                    openLogin();
                                    setMenuOpen(false);
                                }}
                                className="p-2 w-11/12 text-left hover:bg-purple-700 hover:text-white rounded text-lg"
                            >
                                Login
                            </button>
                        </>
                    )}
                </div>
            )}

            {/* ✅ Popup Modals */}
            {showLogin && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
                    onClick={handleBackgroundClick}
                >
                    <div
                        className="w-full max-w-lg mx-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <LoginForm2 />
                    </div>
                </div>
            )}

            {showRegister && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
                    onClick={handleBackgroundClick}
                >
                    <div
                        className="w-full max-w-lg mx-auto"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <AdminRegistrationForm />
                    </div>
                </div>
            )}
        </div>
    );
};

export default Navbar;
