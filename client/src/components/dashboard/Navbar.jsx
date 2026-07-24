import { Search, User, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        const confirmLogout = window.confirm(
            "Are you sure you want to logout?"
        );

        if (!confirmLogout) return;

        localStorage.removeItem("token");
        navigate("/login");
    };

    return (
        <nav className="bg-white border-b border-slate-200">
            <div className="max-w-[1200px] mx-auto h-16 px-6 flex items-center">

                {/* Logo */}
                <Link
                    to="/dashboard"
                    className="flex items-center gap-2.5"
                >
                    <div className="bg-slate-900 rounded-lg p-2">
                        <Search className="w-5 h-5 text-white" />
                    </div>

                    <h1 className="text-lg font-semibold tracking-tight text-slate-900">
                        FindIt
                    </h1>
                </Link>

                {/* Menu */}
                <div className="ml-auto flex items-center gap-8">

                    <Link
                        to="/dashboard"
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        Dashboard
                    </Link>

                    <Link
                        to="/my-items"
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        My Items
                    </Link>

                    <Link
                        to="/my-requests"
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        My Requests
                    </Link>

                    <Link
                        to="/claims-on-my-items"
                        className="text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        Claims
                    </Link>

                    <Link
                        to="/profile"
                        className="flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900"
                    >
                        <User size={18} />
                        Profile
                    </Link>

                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 text-sm font-medium text-red-600 hover:text-red-700"
                    >
                        <LogOut size={18} />
                        Logout
                    </button>

                </div>

            </div>
        </nav>
    );
};

export default Navbar;