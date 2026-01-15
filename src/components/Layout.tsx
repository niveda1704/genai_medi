import { Outlet, Link, useLocation } from "react-router-dom";
import { Button } from "./ui/button";
import { Activity, History, User, Menu, X, Heart } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function Layout() {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();
    const isLanding = location.pathname === "/";

    const navItems = [
        { name: "Dashboard", path: "/dashboard", icon: Activity },
        { name: "History", path: "/history", icon: History },
        { name: "Profile", path: "/profile", icon: User },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-medical-light to-blue-50/50 text-slate-800 font-sans selection:bg-medical-primary selection:text-white">
            {/* Navigation */}
            <nav className={`fixed w-full z-50 top-0 start-0 border-b transition-all duration-300 ${isLanding ? 'border-transparent bg-transparent' : 'border-slate-200/50 bg-white/70 backdrop-blur-lg'}`}>
                <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between px-4 py-4">
                    <Link to="/" className="flex items-center space-x-2 rtl:space-x-reverse group">
                        <div className="bg-medical-primary p-2 rounded-xl text-white shadow-lg shadow-medical-primary/20 group-hover:scale-110 transition-transform">
                            <Heart fill="currentColor" className="w-6 h-6" />
                        </div>
                        <span className="self-center text-2xl font-bold whitespace-nowrap text-slate-800">Medi<span className="text-medical-primary">Simple</span></span>
                    </Link>

                    <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                        {!isLanding && (
                            <div className="hidden md:flex gap-2">
                                <Button variant="ghost" className="text-slate-600">Help</Button>
                                <Link to="/">
                                    <Button variant="outline" className="border-medical-primary text-medical-primary hover:bg-medical-primary hover:text-white">Logout</Button>
                                </Link>
                            </div>
                        )}
                        {isLanding && (
                            <div className="hidden md:flex gap-2">
                                <Link to="/login">
                                    <Button variant="ghost">Login</Button>
                                </Link>
                                <Link to="/register">
                                    <Button className="bg-medical-primary hover:bg-medical-primary/90 text-white shadow-lg shadow-medical-primary/30">Get Started</Button>
                                </Link>
                            </div>
                        )}

                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            data-collapse-toggle="navbar-sticky" type="button" className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-slate-500 rounded-lg md:hidden hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-200" aria-controls="navbar-sticky" aria-expanded="false">
                            <span className="sr-only">Open main menu</span>
                            {isOpen ? <X /> : <Menu />}
                        </button>
                    </div>

                    <div className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isOpen ? 'block' : 'hidden'}`} id="navbar-sticky">
                        {!isLanding && (
                            <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-slate-100 rounded-lg bg-white/80 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent backdrop-blur-md md:backdrop-blur-none">
                                {navItems.map((item) => {
                                    const isActive = location.pathname === item.path;
                                    return (
                                        <li key={item.path}>
                                            <Link to={item.path}
                                                onClick={() => setIsOpen(false)}
                                                className={`block py-2 px-3 rounded-xl md:p-0 transition-colors flex items-center gap-2 ${isActive ? 'text-medical-primary font-bold bg-medical-primary/10 md:bg-transparent' : 'text-slate-600 hover:text-medical-primary'}`}>
                                                <item.icon className="w-5 h-5" />
                                                {item.name}
                                            </Link>
                                        </li>
                                    )
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            </nav>

            <main className={`pt-24 px-4 mx-auto pb-10 ${isLanding ? 'pt-0' : ''}`}>
                <AnimatePresence mode="wait">
                    <motion.div
                        key={location.pathname}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                    >
                        <Outlet />
                    </motion.div>
                </AnimatePresence>
            </main>
        </div>
    );
}
