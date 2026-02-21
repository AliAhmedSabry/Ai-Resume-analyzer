import Sidebar from '../components/Sidebar.tsx';
import { ReactNode } from "react";

interface Props {
    children: ReactNode;
}

const DashboardLayout = ({ children }: Props) => {
    return (
        <div className="flex h-screen">
            <Sidebar />
            <main className="flex-1 p-8 overflow-y-auto">{children}</main>
        </div>
    );
};

export default DashboardLayout;
