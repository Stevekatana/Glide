"use client"

import Link from "next/link"
import LoginForm from "@/components/LoginForm"

export default function ClientLogin() {
    return(
        <div className="min-h-screen bg-[#0B1220] text-[#F9FAFB] flex items-center justify-center p-4 relative overflow-hidden font-sans select-none">
            
            {/* Ambient Radial Mesh Highlights for Sporty Digital Depth */}
            <div className="absolute top-[-20%] left-[-10%] w-125 h-125 rounded-full bg-[#00F5FF]/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-[-20%] right-[-10%] w-125 h-125 rounded-full bg-[#A3FF12]/5 blur-[120px] pointer-events-none" />

            {/* Main Container Authentication Terminal Interface Card */}
            <div className="w-full max-w-md bg-[#111827] border border-[#1E293B] rounded-2xl p-6 sm:p-8 shadow-2xl relative z-10 space-y-6">
                
                {/* Branding Asset & Welcome Header Metadata */}
                <div className="text-center space-y-1">
                <h1 className="text-3xl font-black uppercase tracking-widest font-mono text-[#F9FAFB]">
                    Glide<span className="text-[#A3FF12]">.</span>
                </h1>
                <p className="text-xs font-mono tracking-wider text-[#9CA3AF] uppercase">
                    Player Login
                </p>
                </div>

                {/* Encapsulated Injection Form Component */}
                <div className="py-2">
                <LoginForm role="client" />
                </div>

                {/* System Routing Links & Account Context Shortcuts */}
                <div className="pt-4 border-t border-[#1E293B]/60 space-y-3 font-mono text-[11px] uppercase tracking-wider text-[#9CA3AF]">
                
                {/* Action Row: Account Creation Node */}
                <div className="flex items-center justify-between bg-[#0B1220] border border-[#1E293B] p-3 rounded-lg hover:border-[#9CA3AF]/40 transition-colors">
                    <span className="text-[#9CA3AF]/80">Don't have an acccount?</span>
                    <Link 
                    href="/client/register" 
                    className="font-bold text-[#A3FF12] hover:text-[#7DCC0F] hover:underline transition-colors"
                    >
                    Register Account
                    </Link>
                </div>

                {/* Action Row: Owner Gateway Routing Split */}
                <div className="flex items-center justify-between bg-[#0B1220] border border-[#1E293B] p-3 rounded-lg hover:border-[#9CA3AF]/40 transition-colors">
                    <span className="text-[#9CA3AF]/80">Do you own a turf?</span>
                    <Link 
                    href="/owner/login" 
                    className="font-bold text-[#00F5FF] hover:text-[#00C2CC] hover:underline transition-colors"
                    >
                    Owner Log in
                    </Link>
                </div>

                {/* Action Row: Password Recovery System Key */}
                <div className="text-center pt-1">
                    <Link 
                    href="/forgot" 
                    className="text-[#9CA3AF]/60 hover:text-[#F9FAFB] hover:underline transition-colors block text-[10px]"
                    >
                    Forgot your Credentials? Reset Password
                    </Link>
                </div>

                </div>

            </div>
        </div>
    )
}