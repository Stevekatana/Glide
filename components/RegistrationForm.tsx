"use client"
import { createClient } from '@/lib/supabase/client';
import React, { useState } from 'react'
import AlertBox from "@/components/AlertBox"

export default function RegForm({role = "client"}) {
    const supabase = createClient()

    const [cpass, setCpass] = useState('');
    const [showAlert, setAlert] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setData] = useState({
        fullName: '',
        email: '',
        phone: '',
        password: '',
    });

    const passMismatch = "Passwords Do not match"

    async function handleRegistration(e:React.SubmitEvent){
        e.preventDefault()
        if(formData.password != cpass){
            alert(passMismatch)
            return
        }
        
        setLoading(true)

        try{
            console.log(formData)
            const redirectUrl = role === 'owner'
                ? `${window.location.origin}/owner/dashboard`
                : `${window.location.origin}/client/store`;

            const { data, error } = await supabase.auth.signUp({
                // Dynamic fallback redirection system routing rule 
                email: formData.email,
                password: formData.password,
                options: {
                    data: {
                        full_name: formData.fullName,
                        email: formData.email,
                        phone: formData.phone,
                        role: role
                    },
                    emailRedirectTo: redirectUrl
                }
            })

            if (error) {
                console.error("Supabase engine auth rejection:", error.message);
                alert(`Registration failed: ${error.message}`);
            } else {
                alert('Registration initialization complete! Check your email inbox for verification links.');
                // Reset state upon successful deployment configuration
                setData({ fullName: '', email: '', phone: '', password: '' });
                setCpass('');
            }
        } catch (err) {
            console.error("Unexpected runtime onboarding fault:", err);
        } finally {
        setLoading(false); // Guarantees execution lock is released in all outcomes
        }
    }

    return (
    <div className="w-full">
        <AlertBox 
            title="Security Alert"
            message="The confirmation password entries do not match. Verify your inputs and try again."
            visible={showAlert}
            onNo={() => setAlert(false)}
            onYes={() => { setAlert(false); setLoading(false); }}
        />

        <form onSubmit={handleRegistration} className="space-y-4 font-sans text-left">
            
            {/* Input Node: Full Name */}
            <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                Name
            </label>
            <input 
                type="text" 
                required
                placeholder="e.g. Marcus Rashford" 
                value={formData.fullName}
                onChange={(e) => setData({ ...formData, fullName: e.target.value })}
                className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
            />
            </div>

            {/* Input Node: Email Communication Hub */}
            <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                Email Address
            </label>
            <input 
                type="email" 
                required
                placeholder="e.g. marcus@arena-hub.com" 
                value={formData.email}
                onChange={(e) => setData({ ...formData, email: e.target.value })}
                className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
            />
            </div>

            {/* Input Node: Contact Digits */}
            <div className="space-y-1">
            <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                Phone Number
            </label>
            <input 
                type="tel" 
                required
                placeholder="e.g. +254 700 000000" 
                value={formData.phone}
                onChange={(e) => setData({ ...formData, phone: e.target.value })}
                className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 font-mono text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
            />
            </div>

            {/* Dual Array Password Verification Layer Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            
            {/* Key Creation Field */}
            <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                Password
                </label>
                <input 
                type="password" 
                required
                placeholder="••••••••" 
                value={formData.password}
                onChange={(e) => setData({ ...formData, password: e.target.value })}
                className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 font-mono text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
                />
            </div>

            {/* Key Double-Check Field */}
            <div className="space-y-1">
                <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
                Confirm Password
                </label>
                <input 
                type="password" 
                required
                placeholder="••••••••" 
                value={cpass}
                onChange={(e) => setCpass(e.target.value)}
                className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 font-mono text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
                />
            </div>

            </div>
            
            {/* Submission Executive Switch Panel */}
            <div className="pt-3">
            <button 
                type="submit" 
                disabled={loading}
                className={`w-full inline-flex items-center justify-center font-black px-5 py-3 rounded-xl text-xs uppercase tracking-widest active:scale-[0.99] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg ${
                role === 'owner' 
                    ? 'bg-[#00F5FF] text-[#0B1220] hover:bg-[#00C2CC] shadow-[0_4px_15px_rgba(0,245,255,0.15)]' 
                    : 'bg-[#A3FF12] text-[#0B1220] hover:bg-[#7DCC0F] shadow-[0_4px_15px_rgba(163,255,18,0.15)]'
                }`}
            >
                {loading ? 'Initializing Verification...' : `Register ${role}`}
            </button>
            </div>

        </form>
        </div>
  );
}