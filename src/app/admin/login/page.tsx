'use client';

import { useState } from 'react';
import { useFormStatus } from 'react-dom';
import { login } from './actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Hammer, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      className="w-full h-12 text-base font-semibold rounded-xl mt-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all group"
      disabled={pending}
    >
      {pending ? (
        "Signing in..."
      ) : (
        <span className="flex items-center gap-2">
          Sign in to Dashboard
          <ArrowRight size={18} className="transform group-hover:translate-x-1 transition-transform" />
        </span>
      )}
    </Button>
  );
}

export default function LoginPage() {
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(formData: FormData) {
    setError(null);
    const result = await login(formData);
    if (result?.error) {
      setError(result.error);
    }
  }

  return (
    <div className="min-h-screen w-full flex bg-white">
      
      {/* Left Side - Image/Brand Area */}
      <div className="hidden lg:flex w-1/2 relative bg-[#0A2D4D] overflow-hidden flex-col justify-between p-12">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=2071&auto=format&fit=crop"
            alt="Construction background"
            fill
            className="object-cover opacity-20"
            priority
            sizes="50vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A2D4D] via-[#0A2D4D]/80 to-transparent" />
        </div>
        
        <div className="relative z-10 flex items-center gap-3 text-white">
          <div className="bg-accent p-2 rounded-xl">
            <Hammer size={24} className="text-white" />
          </div>
          <span className="font-heading font-bold text-2xl tracking-tight">Maintructioncompany</span>
        </div>

        <div className="relative z-10 text-white max-w-md">
          <h1 className="text-4xl md:text-5xl font-heading font-bold leading-tight mb-6">
            Manage your digital presence with ease.
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            Access your secure dashboard to manage projects, services, and incoming client inquiries all in one place.
          </p>
          <div className="flex items-center gap-2 text-sm font-medium text-accent">
            <ShieldCheck size={18} />
            Secure Admin Portal
          </div>
        </div>
      </div>

      {/* Right Side - Login Form Area */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 lg:p-24 bg-[#F8FAFC] lg:bg-white relative">
        {/* Mobile Logo */}
        <Link href="/" className="absolute top-8 left-8 lg:hidden flex items-center gap-2 text-foreground hover:opacity-80 transition-opacity">
          <Image
            src="/logo.png"
            alt="Maintructioncompany Logo"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover border-2 border-slate-200"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              target.nextElementSibling?.classList.remove('hidden');
            }}
          />
          <div className="hidden bg-primary p-2 rounded-lg text-white">
            <Hammer size={24} />
          </div>
          <span className="font-heading font-bold text-xl text-foreground">Maintructioncompany</span>
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md"
        >
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-3xl font-bold font-heading text-foreground mb-3">Welcome Back</h2>
            <p className="text-muted-foreground text-lg">Enter your credentials to access the admin dashboard.</p>
          </div>

          <form action={handleSubmit} className="space-y-6">
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-red-50 text-red-600 text-sm rounded-xl font-medium border border-red-100 flex items-center gap-2 shadow-sm"
              >
                <div className="bg-red-100 p-1 rounded-full text-red-600 shrink-0">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
                </div>
                {error}
              </motion.div>
            )}

            <div className="space-y-5">
              <div className="space-y-2.5">
                <label className="text-sm font-semibold text-foreground" htmlFor="email">
                  Email Address
                </label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="admin@maintruction.com"
                  className="h-12 px-4 bg-white border-gray-200 focus-visible:ring-primary/20 rounded-xl shadow-sm text-base"
                  required
                />
              </div>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-semibold text-foreground" htmlFor="password">
                    Password
                  </label>
                </div>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  className="h-12 px-4 bg-white border-gray-200 focus-visible:ring-primary/20 rounded-xl shadow-sm text-base"
                  required
                />
              </div>
            </div>

            <SubmitButton />
          </form>
          
        </motion.div>
      </div>
      
    </div>
  );
}
