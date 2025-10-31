'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

export function Navbar() {
    const router = useRouter();
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [userName, setUserName] = useState('');

    useEffect(() => {
        // Check if user is logged in
        const user = localStorage.getItem('asaan_rishta_user');
        if (user) {
            const userData = JSON.parse(user);
            setIsLoggedIn(true);
            setUserName(userData.first_name || 'User');
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('asaan_rishta_user');
        localStorage.removeItem('asaan_rishta_token');
        setIsLoggedIn(false);
        router.push('/');
    };

    return (
        <>
            {/* Top Bar - Hot Pink */}
            <div className="bg-[#E91E63] px-4 py-2">
                <div className="max-w-7xl mx-auto flex justify-end">
                    <div className="flex gap-6">
                        {isLoggedIn ? (
                            <>
                                <span className="text-white text-sm">Welcome, {userName}</span>
                                <button
                                    onClick={handleLogout}
                                    className="text-white hover:text-gray-200 transition-colors text-sm font-medium"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-white hover:text-gray-200 transition-colors text-sm font-medium"
                                >
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    className="text-white hover:text-gray-200 transition-colors text-sm font-medium"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>

            {/* Main Header - White */}
            <div className="bg-white border-b">
                <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
                    {/* Logo Section */}
                    <Link href="/" className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-[#E91E63] rounded-lg flex items-center justify-center">
                            <span className="text-white text-xl font-bold">AR</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-2xl font-bold text-[#E91E63] uppercase tracking-wide">
                                ASAAN RISHTA
                            </h1>
                            <p className="text-xs text-[#E91E63] uppercase tracking-wide">
                                Find Match Easily, Spend Life Happily
                            </p>
                        </div>
                    </Link>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-800 hover:text-[#E91E63] transition-colors font-medium">
                            Home
                        </Link>
                        <Link href="/about" className="text-gray-800 hover:text-[#E91E63] transition-colors font-medium">
                            About Us
                        </Link>
                        <Link href="/rishtay" className="text-gray-800 hover:text-[#E91E63] transition-colors font-medium">
                            Rishtay
                        </Link>
                        <Link href="/featured" className="text-gray-800 hover:text-[#E91E63] transition-colors font-medium">
                            Featured Rishtay
                        </Link>
                        <Link href="/pricing" className="text-gray-800 hover:text-[#E91E63] transition-colors font-medium">
                            Pricing
                        </Link>
                        <Link href="/contact" className="text-gray-800 hover:text-[#E91E63] transition-colors font-medium">
                            Contact Us
                        </Link>
                    </nav>
                </div>
            </div>
        </>
    );
}

