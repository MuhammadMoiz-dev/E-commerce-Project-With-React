import React, { useEffect, useState } from 'react'
import { getAuth, onAuthStateChanged, signOut } from "firebase/auth";
import { Link, useNavigate } from 'react-router-dom'
import Footer from "./Footer";

export default function Navbar({ children }) {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate()
    let [user, setUser] = useState(null);
    const auth = getAuth();
    useEffect(() => {

        onAuthStateChanged(auth, (user) => {
            if (user) {
                const uid = user.uid;
                setUser(uid);
            } else {
                console.log('plz signup now');

            }
        });
    })
    function logout() {
        const auth = getAuth();
        signOut(auth).then(() => {
            alert('LogOut Successfull')
            navigate('/')
        }).catch((error) => {
            alert(error)
        });
    }

    return (
        <>
            {/* Navbar */}
            <div className="w-full bg-blue-600 text-white">
                <div className="max-w-7xl mx-auto flex items-center justify-between px-4 h-[10vh]">
                    {/* Logo / Brand */}
                    <Link to="/Home" className="text-2xl font-bold">
                        MyShop
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-6 text-lg">
                        <Link to="/Home" className="hover:text-gray-200">
                            Home
                        </Link>
                        <Link to="/about" className="hover:text-gray-200">
                            About
                        </Link>
                        <Link to="/contact" className="hover:text-gray-200">
                            Contact
                        </Link>



                        {user ? (<>
                            {/* Cart Button */}
                            <Link
                                to="/cart"
                                className="relative flex items-center gap-1 border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                            >
                                {/* Cart Icon */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="2"
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M2.25 2.25h1.386a.75.75 0 0 1 .737.605L4.89 6.75h14.97a.75.75 0 0 1 .725.943l-1.5 6a.75.75 0 0 1-.725.557H6.136m0 0L5.25 21.75m.886-15L7.5 21.75m-2.25-15h15"
                                    />
                                </svg>
                                Cart

                                {/* Item Count Badge */}
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    {0}
                                </span>
                            </Link>

                            <button
                                onClick={logout}
                                className="border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                            >
                                LogOut
                            </button>
                        </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    className="border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                                >
                                    SignUp
                                </Link>
                            </>
                        )}
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden text-3xl"
                        onClick={() => setOpen(!open)}
                    >
                        ☰
                    </button>
                </div>

                {/* Mobile Menu */}
                {open && (
                    <div className="md:hidden flex flex-col items-start px-4 pb-4 gap-3 text-lg bg-blue-700">
                        <Link to="/Home" onClick={() => setOpen(false)}>
                            Home
                        </Link>
                        <Link to="/about" onClick={() => setOpen(false)}>
                            About
                        </Link>
                        <Link to="/contact" onClick={() => setOpen(false)}>
                            Contact
                        </Link>



                        {user ? (<>
                            {/* Cart Button */}
                            <Link
                                to="/cart"
                                className="relative flex items-center gap-1 border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                            >
                                {/* Cart Icon */}
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    strokeWidth="2"
                                    stroke="currentColor"
                                    className="w-5 h-5"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M2.25 2.25h1.386a.75.75 0 0 1 .737.605L4.89 6.75h14.97a.75.75 0 0 1 .725.943l-1.5 6a.75.75 0 0 1-.725.557H6.136m0 0L5.25 21.75m.886-15L7.5 21.75m-2.25-15h15"
                                    />
                                </svg>
                                Cart

                                {/* Item Count Badge */}
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                                    {0}
                                </span>
                            </Link>

                            <button
                                onClick={() => {
                                    logout();
                                    setOpen(false);
                                }}
                                className="border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                            >
                                LogOut
                            </button>
                        </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={() => setOpen(false)}
                                    className="border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    onClick={() => setOpen(false)}
                                    className="border-2 border-white px-3 py-1 rounded-full hover:bg-white hover:text-blue-600 transition"
                                >
                                    SignUp
                                </Link>
                            </>
                        )}
                    </div>
                )}
            </div>

            {/* Page Content */}
            {children}
            <Footer />
        </>
    );
}
