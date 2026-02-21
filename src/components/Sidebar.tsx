import { NavLink } from "react-router-dom";
import { FaComments, FaBrain, FaClipboardList, FaChartPie } from "react-icons/fa";

const Sidebar = () => {
    return (
        <div className="w-64 bg-cardbg p-6 flex flex-col">
            <h1 className="text-2xl font-bold mb-10 text-primary">AI Study</h1>

            <NavLink to="/chat" className="mb-4 hover:text-primary flex items-center gap-3">
                <FaComments /> Chat
            </NavLink>

            <NavLink to="/flashcards" className="mb-4 hover:text-primary flex items-center gap-3">
                <FaBrain /> Flashcards
            </NavLink>

            <NavLink to="/quiz" className="mb-4 hover:text-primary flex items-center gap-3">
                <FaClipboardList /> Quiz
            </NavLink>

            <NavLink to="/analytics" className="hover:text-primary flex items-center gap-3">
                <FaChartPie /> Analytics
            </NavLink>
        </div>
    );
};

export default Sidebar;
