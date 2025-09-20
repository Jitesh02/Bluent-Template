import { useState } from "react";
import { Home, Users, Briefcase, Settings, LogOut } from "lucide-react";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { X } from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }) => {
    const [isMobileOpen, setIsMobileOpen] = useState(false);

    const toggleSidebar = () => setIsOpen(!isOpen);
    const toggleMobileSidebar = () => setIsMobileOpen(!isMobileOpen);

    const navItems = [
        { name: "Menu 1", icon: Home },
        { name: "Menu 2", icon: Users },
        { name: "Menu 3", icon: Briefcase },
        { name: "Menu 4", icon: Settings },
    ];

    return (
        <>
            {/* Mobile Toggle Button (visible only when sidebar is closed on mobile) */}
            {!isMobileOpen && (
                <button
                    className="md:hidden fixed top-4 left-4 z-50 bg-blue-600 text-white p-2 rounded-md shadow"
                    onClick={toggleMobileSidebar}
                >
                    ☰
                </button>
            )}

            {/* Sidebar (group for hover detection) */}
            <div
                className={`group fixed top-0 left-0 h-full ${isOpen ? "w-48" : "w-16"
                    } bg-white border-r border-gray-200 shadow-sm transition-all duration-300 flex flex-col z-40
        ${isMobileOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
            >
                {/* Logo */}
                <div className="flex items-center justify-between p-4 border-b">
                    <div className="flex items-center">
                        <div className="bg-blue-600 text-white rounded-full px-2 text-lg font-bold">
                            P
                        </div>
                        {isOpen && (
                            <span className="ml-2 text-xl font-bold text-gray-700">
                                Project
                            </span>
                        )}
                    </div>
                    {/* Close button for mobile */}
                    <button
                        onClick={toggleMobileSidebar}
                        className="md:hidden text-gray-600 hover:text-red-600"
                    >
                        <X size={22} />
                    </button>
                </div>

                {/* Toggle button (desktop only, visible on hover) */}
                <button
                    onClick={toggleSidebar}
                    className="hidden md:block absolute -right-3 top-5 p-1 rounded-full hover:bg-blue-600 text-gray-600 hover:text-white bg-white shadow border opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                    {isOpen ? <IoIosArrowBack /> : <IoIosArrowForward />}
                </button>

                {/* Nav Items */}
                <nav className="mt-6 flex-1">
                    {navItems.map((item) => (
                        <div
                            key={item.name}
                            className="flex items-center gap-3 py-3 px-4 text-gray-600 hover:text-blue-600 cursor-pointer"
                        >
                            <item.icon size={20} />
                            {isOpen && <span>{item.name}</span>}
                        </div>
                    ))}
                </nav>

                {/* Logout Button */}
                <div className="mt-auto mb-4 border-t">
                    <div className="flex items-center gap-3 py-3 px-4 text-gray-600 hover:text-red-600 cursor-pointer">
                        <LogOut size={20} />
                        {isOpen && <span>Logout</span>}
                    </div>
                </div>
            </div>

            {/* Overlay for mobile */}
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-30 md:hidden"
                    onClick={toggleMobileSidebar}
                ></div>
            )}
        </>
    );
};

export default Sidebar;
