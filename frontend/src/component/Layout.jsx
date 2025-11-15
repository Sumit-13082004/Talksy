import React from 'react'
import Sidebar from './Sidebar.jsx'
import Navbar from './Navbar.jsx'

const Layout = ({ children, showSidebar = false }) => {
  return (
    <div className="flex h-screen">
      {/* Sidebar only shows on larger screens */}
      {showSidebar && (
        <div className="hidden lg:flex w-64 border-r border-base-300">
          <Sidebar />
        </div>
      )}

      {/* Main content always fills remaining space */}
      <div className="flex-1 flex flex-col">
        <Navbar />
        <main className="flex-1 overflow-y-auto">
          {children}
        </main>
      </div>
    </div>

  )
}

export default Layout