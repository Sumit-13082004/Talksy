import React, { useState } from 'react'
import { FaBell, FaSignOutAlt } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { useAuthUser } from '../hooks/useAuthUser.js'
import { useLogout } from '../hooks/useLogout.js'
import toast from "react-hot-toast"
import { useQueryClient } from '@tanstack/react-query';
import Themes from './Themes.jsx'

const Navbar = () => {
  const { data } = useAuthUser()
  const authUser = data?.user
  const navigate = useNavigate()
  const { mutate: logout, isPending } = useLogout();


  // It's a good practice to invalidate the 'authUser' query after logout,
  // so that components relying on authentication state are updated immediately,
  // even though the cookie is cleared and most queries will fail naturally.
  // This is especially true for client-side state; invalidation causes refetch and UI update.
  // We'll use useQueryClient from react-query to do this.

  // ... (rest of imports above)

  const queryClient = useQueryClient();

  const handleLogout = () => {
    logout(undefined, {
      onSuccess: async () => {
        // Invalidate the authUser query to ensure all consumers update
        await queryClient.invalidateQueries({ queryKey: ["authUser"] });
        toast.success("Logged out successfully");
        navigate('/login');
      },
      onError: () => {
        toast.error("Logout failed");
      }
    });
  };

  return (
    <header className="w-full flex items-center justify-end gap-3 px-6 py-3 border-b bg-base-100">
      {/* Notification Icon */}
      <button
        className="btn btn-ghost btn-circle"
        title="Notifications"
        onClick={() => navigate('/notifications')}
      >
        <FaBell size={22} />
      </button>
      {/* Theme Icon & Dropdown */}

      <Themes />

      {/* Profile picture */}
      {authUser?.profilePic && (
        <img
          src={authUser.profilePic}
          alt={authUser.fullName || authUser.email}
          className="w-9 h-9 rounded-full object-cover border border-base-300"
        />
      )}
      {/* Logout Icon */}
      <button
        className="btn btn-ghost btn-circle"
        title="Log out"
        onClick={handleLogout}
        disabled={isPending}
      >
        <FaSignOutAlt size={22} />
      </button>


    </header>
  )
}

export default Navbar