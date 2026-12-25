import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
// eslint-disable-next-line no-unused-vars
import { motion } from 'framer-motion';
import { logout } from '../app/features/authSlice';
import { Hexagon, Power } from 'lucide-react';

const Navbar = () => {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const logoutUser = () => {
        dispatch(logout());
        navigate("/");
    };

    return (
        <nav className="sticky top-0 z-100 w-full border-b border-slate-800 bg-[#070b14]/95 backdrop-blur-xl">
            <div className="flex items-center justify-between max-w-7xl mx-auto px-8 py-5">

                { }
                <Link to="/" className="flex items-center gap-4 group">
                    <div className="relative flex items-center justify-center">
                        <Hexagon
                            size={32}
                            strokeWidth={2}
                            className="text-purple-500 transition-transform duration-700 group-hover:rotate-90"
                        />
                        { }
                        <span className="absolute text-[14px] font-black text-white group-hover:scale-110 transition-transform">
                            C
                        </span>
                        { }
                        <div className="absolute inset-0 bg-purple-500 blur-2xl opacity-10 group-hover:opacity-30 transition-opacity" />
                    </div>

                    <span className="text-2xl font-black tracking-[0.2em] text-white uppercase italic">
                        Cvora
                    </span>
                </Link>

                { }
                <div className="flex items-center gap-10">
                    {user && (
                        <div className="hidden sm:flex flex-col items-end">
                            <span className="text-[9px] font-bold uppercase tracking-[0.25em] text-slate-500 mb-0.5">User</span>
                            <span className="text-sm font-black text-slate-100 uppercase tracking-tight">
                                {user?.name || "Verified_User"}
                            </span>
                        </div>
                    )}

                    { }
                    <motion.button
                        whileHover={{ y: -2 }}
                        whileTap={{ y: 0 }}
                        onClick={logoutUser}
                        className="group flex items-center gap-3 px-6 py-2 border border-slate-700 bg-transparent hover:bg-white hover:border-white transition-all duration-300 rounded-lg"
                    >
                        <span className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400 group-hover:text-black">
                            Logout
                        </span>
                        <Power size={14} className="text-slate-600 group-hover:text-black transition-colors" />
                    </motion.button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;