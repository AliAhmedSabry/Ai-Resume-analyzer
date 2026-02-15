import {Link} from "react-router";

const Navbar = () => {
    return (
        <nav className="navbar backdrop-blur-xl bg-white/70 border border-gray-200/60 shadow-lg transition-all duration-500">

            <Link
                to="/"
                className="group transition-all duration-300"
            >
                <p className="text-2xl font-bold text-gradient tracking-tight group-hover:scale-105 transition-transform duration-300">
                    RESUMIND
                </p>
            </Link>

            <Link
                to="/upload"
                className="primary-button w-fit px-6 py-2 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
                Upload Resume
            </Link>

        </nav>
    );
};

export default Navbar;