import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaHome, FaUserFriends, FaBell } from 'react-icons/fa'
import { useAuthUser } from '../hooks/useAuthUser.js'
import { ShipWheelIcon } from 'lucide-react'

const Sidebar = () => {
    const { data } = useAuthUser();
    const authUser = data?.user;
    const location = useLocation();

    const navLinks = [
        { to: '/', label: 'Home', icon: <FaHome size={20} /> },
        { to: '/friends', label: 'Friends', icon: <FaUserFriends size={20} /> },
        { to: '/notifications', label: 'Notifications', icon: <FaBell size={20} /> },
    ];

    return (
        <aside className="w-60 h-screen hidden lg:flex flex-col justify-between py-6">
            {/* Top Navigation */}
            <nav>
                <div className='p-5 mb-2'>
                    <Link to='/' className='flex items-center gap-2.5'>
                        <ShipWheelIcon className='size-9 text-primary' />
                        <span className='text-3xl font-bold font-mono bg-clip-text text-transparent bg-linear-to-r from-primary to-secondary tracking-wider'>
                            Talksy
                        </span>
                    </Link>
                </div>
                <ul className="space-y-2 px-4">
                    {navLinks.map(({ to, label, icon }) => (
                        <li key={to}>
                            <Link
                                to={to}
                                className={`flex items-center gap-3 p-2 rounded-md transition-colors hover:bg-base-200 ${location.pathname === to ? 'bg-base-200 font-semibold' : ''}`}
                            >
                                {icon}
                                <span>{label}</span>
                            </Link>
                        </li>
                    ))}
                </ul>
            </nav>

            {/* Bottom User Section */}
            {authUser && (
                <div className='flex flex-col'>
                    <div className="flex items-center gap-3 px-4 py-4">
                        {authUser.profilePic && (
                            <img
                                src={authUser.profilePic}
                                alt={authUser.fullName || authUser.email}
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        )}
                        <span className="font-medium">{authUser.fullName || authUser.email}</span>
                    </div>
                    <p className='flex gap-2 items-center justify-center text-success text-center'>
                        <span className='size-2 rounded-full bg-success inline-block text-4xl' />
                        <span>Online</span>
                    </p>
                </div>
            )}
        </aside>
    );
}

export default Sidebar