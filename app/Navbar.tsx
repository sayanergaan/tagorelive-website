"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <nav className="bg-white/80 backdrop-blur-md border-b border-gray-200 sticky top-0 z-50">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-14 items-center">

                    {/* Logo */}
                    <Link href="/" className="text-xl font-semibold tracking-tight text-black">
                        TagoreLive.
                    </Link>

                    {/* Desktop Menu (Hidden on mobile) */}
                    <div className="hidden md:flex space-x-8 text-sm font-medium">
                        <Link href="/" className="text-gray-500 hover:text-black transition-colors">Archive</Link>
                        <Link href="/about" className="text-gray-500 hover:text-black transition-colors">About</Link>
                        <Link href="/learn" className="text-gray-500 hover:text-black transition-colors">Learn</Link>
                        <Link href="/studio" className="text-gray-500 hover:text-black transition-colors">Studio</Link>
                        <Link href="/contact" className="text-gray-500 hover:text-black transition-colors">Contact</Link>
                    </div>

                    {/* Mobile Menu Button (Hidden on desktop) */}
                    <div className="md:hidden flex items-center">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-gray-500 hover:text-black focus:outline-none"
                        >
                            {isOpen ? (
                                /* The "X" Icon */
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            ) : (
                                /* The Hamburger Icon */
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            )}
                        </button>
                    </div>

                </div>
            </div>

            {/* Mobile Menu Dropdown (Only shows if isOpen is true) */}
            {isOpen && (
                <div className="md:hidden bg-white border-b border-gray-200 absolute w-full shadow-lg">
                    <div className="px-4 pt-2 pb-6 space-y-2 flex flex-col">
                        <Link href="/" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-colors">Archive</Link>
                        <Link href="/about" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-colors">About</Link>
                        <Link href="/learn" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-colors">Learn</Link>
                        <Link href="/studio" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-colors">Studio</Link>
                        <Link href="/contact" onClick={() => setIsOpen(false)} className="block px-3 py-3 text-base font-medium text-gray-600 hover:text-black hover:bg-gray-50 rounded-xl transition-colors">Contact</Link>
                    </div>
                </div>
            )}
        </nav>
    );
}