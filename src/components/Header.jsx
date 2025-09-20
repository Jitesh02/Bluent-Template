import { useEffect, useState } from 'react';
import { FaRegBell, FaRegUserCircle } from 'react-icons/fa'

const Header = () => {
    const token = localStorage.getItem('token')

    return (
        <header className="bg-[#359F39] text-white shadow-md w-full px-4 sticky top-0 z-10">
            <div className="flex items-center justify-between py-2 mx-auto">
                <div className="flex items-center gap-2">
                    <h1 className="text-white font-semibold tracking-wide">Hi, Jon Snow</h1>
                </div>
                <div className="flex items-center gap-3">
                    <FaRegBell size={20} />
                    <hr className="bg-white w-[1px] h-6" />

                    <div
                        className="rounded-full border-2"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-user-icon lucide-user"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
                    </div>
                    {/* )} */}

                </div>
            </div>
        </header>
    )
}

export default Header




