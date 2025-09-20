import { useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import bluent_man from "../assets/bluent_man.svg"

const Layout = () => {
    const [isOpen, setIsOpen] = useState(true);

    return (
        <div className="flex w-full bg-gray-100 min-h-screen">
            <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />
            <div
                className={`flex-1 flex flex-col transition-all duration-300 ${isOpen ? "md:ml-48" : "md:ml-16"
                    } ml-0`}
            >
                <Header />
                <main className="flex-1 overflow-y-auto p-4">
                    <div>
                        <img src={bluent_man} alt="" className="m-auto"/>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
