'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Link from 'next/link';

export default function SignupPage() {
    const router = useRouter();
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        password: '',
        confirmPassword: '',
        gender: '',
        mobile_no: '',
        date_of_birth: '',
        religion: '',
        marital_status: '',
        cast: '',
        height: '',
        education: '',
        occupation: '',
    });
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                // Auto login after signup
                localStorage.setItem('asaan_rishta_user', JSON.stringify(data.user));
                localStorage.setItem('asaan_rishta_token', data.token);
                router.push('/chat');
            } else {
                setError(data.message || 'Signup failed. Please try again.');
            }
        } catch (error) {
            setError('Something went wrong. Please try again.');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-linear-to-br from-pink-50 to-white flex items-center justify-center px-4 py-12">
            <Card className="w-full max-w-2xl">
                <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-[#E91E63] rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-white text-2xl font-bold">AR</span>
                    </div>
                    <CardTitle className="text-2xl font-bold text-[#E91E63]">
                        Create Your Asaan Rishta Account
                    </CardTitle>
                    <CardDescription>
                        Join thousands finding their perfect match
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="first_name" className="text-sm font-medium text-gray-700 mb-2 block">
                                    First Name *
                                </label>
                                <Input
                                    id="first_name"
                                    type="text"
                                    placeholder="John"
                                    value={formData.first_name}
                                    onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
                                    required
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                            <div>
                                <label htmlFor="last_name" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Last Name
                                </label>
                                <Input
                                    id="last_name"
                                    type="text"
                                    placeholder="Doe"
                                    value={formData.last_name}
                                    onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="email" className="text-sm font-medium text-gray-700 mb-2 block">
                                Email Address *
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

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="gender" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Gender *
                                </label>
                                <select
                                    id="gender"
                                    value={formData.gender}
                                    onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                                    required
                                    className="w-full h-9 px-3 rounded-md border border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                >
                                    <option value="">Select gender</option>
                                    <option value="Male">Male</option>
                                    <option value="Female">Female</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="mobile_no" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Mobile Number *
                                </label>
                                <Input
                                    id="mobile_no"
                                    type="tel"
                                    placeholder="03001234567"
                                    value={formData.mobile_no}
                                    onChange={(e) => setFormData({ ...formData, mobile_no: e.target.value })}
                                    required
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="date_of_birth" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Date of Birth
                                </label>
                                <Input
                                    id="date_of_birth"
                                    type="date"
                                    value={formData.date_of_birth}
                                    onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                            <div>
                                <label htmlFor="marital_status" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Marital Status
                                </label>
                                <select
                                    id="marital_status"
                                    value={formData.marital_status}
                                    onChange={(e) => setFormData({ ...formData, marital_status: e.target.value })}
                                    className="w-full h-9 px-3 rounded-md border border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                >
                                    <option value="">Select status</option>
                                    <option value="Single">Single</option>
                                    <option value="Divorced">Divorced</option>
                                    <option value="Widowed">Widowed</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="religion" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Religion
                                </label>
                                <select
                                    id="religion"
                                    value={formData.religion}
                                    onChange={(e) => setFormData({ ...formData, religion: e.target.value })}
                                    className="w-full h-9 px-3 rounded-md border border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                >
                                    <option value="">Select religion</option>
                                    <option value="Islam">Islam</option>
                                    <option value="Christian">Christian</option>
                                    <option value="Hindu">Hindu</option>
                                    <option value="Other">Other</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="cast" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Cast
                                </label>
                                <Input
                                    id="cast"
                                    type="text"
                                    placeholder="e.g., Mughal, Rajput"
                                    value={formData.cast}
                                    onChange={(e) => setFormData({ ...formData, cast: e.target.value })}
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="education" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Education
                                </label>
                                <select
                                    id="education"
                                    value={formData.education}
                                    onChange={(e) => setFormData({ ...formData, education: e.target.value })}
                                    className="w-full h-9 px-3 rounded-md border border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                >
                                    <option value="">Select education</option>
                                    <option value="Matric">Matric</option>
                                    <option value="Intermediate">Intermediate</option>
                                    <option value="Bachelor">Bachelor</option>
                                    <option value="Master">Master</option>
                                    <option value="PhD">PhD</option>
                                </select>
                            </div>
                            <div>
                                <label htmlFor="occupation" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Occupation
                                </label>
                                <Input
                                    id="occupation"
                                    type="text"
                                    placeholder="e.g., Software Engineer"
                                    value={formData.occupation}
                                    onChange={(e) => setFormData({ ...formData, occupation: e.target.value })}
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="height" className="text-sm font-medium text-gray-700 mb-2 block">
                                Height
                            </label>
                            <Input
                                id="height"
                                type="text"
                                placeholder="e.g., 5'9&quot;"
                                value={formData.height}
                                onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                                className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                            />
                        </div>

                        <div className="grid md:grid-cols-2 gap-4">
                            <div>
                                <label htmlFor="password" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Password *
                                </label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="Min 6 characters"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    required
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
                            <div>
                                <label htmlFor="confirmPassword" className="text-sm font-medium text-gray-700 mb-2 block">
                                    Confirm Password *
                                </label>
                                <Input
                                    id="confirmPassword"
                                    type="password"
                                    placeholder="Confirm your password"
                                    value={formData.confirmPassword}
                                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                    required
                                    className="border-gray-300 focus:border-[#E91E63] focus:ring-[#E91E63]"
                                />
                            </div>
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
                            {isLoading ? 'Creating Account...' : 'Sign Up'}
                        </Button>
                    </form>
                    <div className="mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            Already have an account?{' '}
                            <Link href="/login" className="text-[#E91E63] hover:underline font-medium">
                                Login here
                            </Link>
                        </p>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}

