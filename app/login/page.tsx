'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function LoginPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        try {
            // In a real app, you'd call your API here
            // For MVP, we'll simulate authentication
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                // Store user data
                localStorage.setItem('asaan_rishta_user', JSON.stringify(data.user));
                localStorage.setItem('asaan_rishta_token', data.token);
                router.push('/chat');
            } else {
                setError(data.message || 'Login failed. Please check your credentials.');
            }
        } catch (error) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-pink-50 to-white flex items-center justify-center px-4 py-12">
            <Card className="w-full max-w-md">
                <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-[#E91E63] rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl font-bold">AR</span>
                    </div>
                    <CardTitle className="text-2xl font-bold text-[#E91E63]">
                        Login to Asaan Rishta
                    </CardTitle>
                    <CardDescription>
                        Access your AI-powered assistant
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                                Email Address
                            </label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="your.email@example.com"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                required
                                className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                            />
                        </div>
                        <div>
                            <label htmlFor="password" className="text-sm font-medium text-gray-700 mb-2 block">
                                Password
                            </label>
                            <Input
                                id="password"
                                type="password"
                                placeholder="Enter your password"
                                value={formData.password}
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                required
                                className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                            />
                        </div>
                        {error && (
                            <div className="text-red-600 text-sm bg-red-50 p-3 rounded">
                                {error}
                            </div>
                        )}
                        <Button
                            type="submit"
                            className="w-full bg-[#E91E63] hover:bg-[#D81A60] text-white"
                            disabled={isLoading}
                        >
                            {isLoading ? 'Logging in...' : 'Login'}
                        </Button>
                    </form>
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Don't have an account?{' '}
                            <Link href="/signup" className="text-[#E91E63] hover:underline font-medium">
                                Sign up here
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

