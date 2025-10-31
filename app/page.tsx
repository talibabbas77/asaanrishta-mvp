import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-pink-50 to-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-[#E91E63] mb-4">
            Welcome to Asaan Rishta
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Find Your Perfect Match Easily, Spend Life Happily
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-8 rounded-lg shadow-md border border-pink-100">
            <div className="w-16 h-16 bg-[#E91E63] rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl">🤖</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              AI-Powered Assistant
            </h3>
            <p className="text-gray-600">
              Intelligent chatbot helps you search and find your perfect match using advanced AI technology.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border border-pink-100">
            <div className="w-16 h-16 bg-[#E91E63] rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl">💑</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              Verified Profiles
            </h3>
            <p className="text-gray-600">
              All profiles are verified and authentic. Find genuine people looking for meaningful connections.
            </p>
          </div>

          <div className="bg-white p-8 rounded-lg shadow-md border border-pink-100">
            <div className="w-16 h-16 bg-[#E91E63] rounded-full flex items-center justify-center mb-4">
              <span className="text-white text-2xl">🔒</span>
            </div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">
              Secure & Private
            </h3>
            <p className="text-gray-600">
              Your data is protected with advanced security measures. Privacy is our priority.
            </p>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-white p-12 rounded-lg shadow-lg border border-pink-100">
          <h2 className="text-3xl font-bold text-[#E91E63] mb-4">
            Ready to Find Your Match?
          </h2>
          <p className="text-lg text-gray-600 mb-8">
            Join thousands of people who found their perfect match through Asaan Rishta
          </p>
          <div className="flex gap-4 justify-center">
            <Button asChild size="lg" className="bg-[#E91E63] hover:bg-[#D81A60] text-white">
              <Link href="/signup">Get Started Free</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-[#E91E63] text-[#E91E63]">
              <Link href="/login">Login</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
