import React, { useState } from 'react'
import { useThemeStore } from '../store/useThemeStore';
import { IoIosColorPalette } from "react-icons/io";

const themes = [
    { name: "light", color: "bg-white border" },
    { name: "dark", color: "bg-gray-800" },
    { name: "cupcake", color: "bg-pink-200" },
    { name: "bumblebee", color: "bg-yellow-400" },
    { name: "emerald", color: "bg-green-500" },
    { name: "corporate", color: "bg-blue-500" },
    { name: "synthwave", color: "bg-purple-600" },
    { name: "retro", color: "bg-orange-400" },
    { name: "cyberpunk", color: "bg-yellow-300" },
    { name: "valentine", color: "bg-red-300" },
    { name: "garden", color: "bg-green-300" },
    { name: "forest", color: "bg-green-700" },
    { name: "aqua", color: "bg-cyan-400" },
    { name: "lofi", color: "bg-gray-400" },
    { name: "pastel", color: "bg-pink-100" },
    { name: "fantasy", color: "bg-indigo-400" },
    { name: "wireframe", color: "bg-gray-200 border" },
    { name: "black", color: "bg-black" },
    { name: "luxury", color: "bg-gray-900" },
    { name: "dracula", color: "bg-purple-900" },
    { name: "cmyk", color: "bg-blue-400" },
    { name: "autumn", color: "bg-orange-600" },
    { name: "business", color: "bg-gray-700" },
    { name: "acid", color: "bg-lime-400" },
    { name: "lemonade", color: "bg-yellow-200" },
    { name: "night", color: "bg-gray-900" },
    { name: "coffee", color: "bg-amber-900" },
    { name: "winter", color: "bg-blue-200" },
    { name: "dim", color: "bg-gray-600" },
    { name: "nord", color: "bg-blue-900" },
    { name: "sunset", color: "bg-orange-500" },
    { name: "halloween", color: "bg-orange-700" },
];

const Themes = () => {
    const { theme, setTheme } = useThemeStore();

    const handleThemeChange = (themeName) => {
        setTheme(themeName);
        document.documentElement.setAttribute("data-theme", themeName);
    };

    return (
        <div className="dropdown">
            <label tabIndex={0} className="btn btn-ghost btn-circle">
                <IoIosColorPalette className='size-5' />
            </label>
            <ul
                tabIndex={0}
                className="dropdown-content mt-2 p-1 shadow-2xl bg-base-200 backdrop-blur-lg rounded-2xl w-56 border border-base-content/10 max-h-80 overflow-y-auto"
            >
                {themes.map((t) => (
                    <li key={t.name}>
                        <button
                            onClick={() => handleThemeChange(t.name)}
                            className="flex items-center gap-2"
                        >
                            <span className={`w-4 h-4 rounded ${t.color}`}></span>
                            {t.name.charAt(0).toUpperCase() + t.name.slice(1)}
                            {theme === t.name && <span className="ml-auto text-xs text-success">✓</span>}
                        </button>
                    </li>
                ))}
            </ul>
        </div>
    );

}

export default Themes