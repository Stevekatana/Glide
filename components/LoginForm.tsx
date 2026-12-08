"use client"
import React from "react";
import { useState} from 'react'
import AlertBox from "@/components/AlertBox"
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export default function first({role = "client"}) {
    const navigate = useRouter()
    const supabase = createClient()
    const [errorMessage, setErrorMessage] = useState('');
    const [showAlert, setAlert] = useState(false);
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        email: '',
        password: ''
    });
    
    async function handleLogin(e:React.SubmitEvent){
        e.preventDefault()
        console.log(formData)
            
        try {
          const { data, error: authError } = await supabase.auth.signInWithPassword({
            email: formData.email,
            password: formData.password
          });

          // 1. Handle explicit backend validation rejections immediately
          if (authError) {
            setErrorMessage(authError.message);
            setAlert(true);
            return; // Halt route-navigation execution
          }

          // 2. Extra verification guard: double-check User Metadata roles if necessary
          if (data?.user) {
            if (role === 'client') {
              navigate.replace('/client/store');
            } else if (role === 'owner') {
              navigate.replace('/owner/dashboard');
            }
          }

        } catch (catchErr) {
          console.error("Runtime exception intercepted during login stream:", catchErr);
          setErrorMessage("An unexpected network anomaly occurred. Please verify your connection.");
          setAlert(true);
        } finally {
          setLoading(false);
        }
    }
    return (
    <div className="w-full">
      <AlertBox 
        title="Authentication Fault"
        message={errorMessage}
        visible={showAlert}
        onNo={() => setAlert(false)}
        onYes={() => { setAlert(false); }}
      />

      <form onSubmit={handleLogin} className="space-y-4 font-sans text-left">
        
        {/* Input Node: Email Communication Hub */}
        <div className="space-y-1">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
            Email
          </label>
          <input 
            type="email" 
            required
            placeholder="e.g. manager@turf-hub.com" 
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
          />
        </div>

        {/* Input Node: Cryptographic Access Key */}
        <div className="space-y-1">
          <label className="block text-[10px] font-mono uppercase tracking-wider text-[#9CA3AF]">
            Password
          </label>
          <input 
            type="password" 
            required
            placeholder="••••••••" 
            value={formData.password}
            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
            className="w-full bg-[#0B1220] border border-[#1E293B] text-[#F9FAFB] placeholder:text-[#9CA3AF]/30 font-mono text-sm rounded-lg p-3 focus:outline-none focus:border-[#00F5FF] transition-colors"
          />
        </div>
        
        {/* Submission Executive Switch Panel */}
        <div className="pt-2">
          <button 
            type="submit" 
            disabled={loading}
            className={`w-full inline-flex items-center justify-center font-black px-5 py-3 rounded-xl text-xs uppercase tracking-widest active:scale-[0.99] transition-all disabled:opacity-40 disabled:cursor-not-allowed shadow-lg ${
              role === 'owner' 
                ? 'bg-[#00F5FF] text-[#0B1220] hover:bg-[#00C2CC] shadow-[0_4px_15px_rgba(0,245,255,0.15)]' 
                : 'bg-[#A3FF12] text-[#0B1220] hover:bg-[#7DCC0F] shadow-[0_4px_15px_rgba(163,255,18,0.15)]'
            }`}
          >
            {loading ? 'Validating Token...' : `Login as ${role}`}
          </button>
        </div>
      </form>
    </div>
  );
}