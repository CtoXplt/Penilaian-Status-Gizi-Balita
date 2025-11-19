import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { User } from "lucide-react";
import Navbar from "@/components/Navbar";

const Settings = ({ user, setUser }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" data-testid="settings-page">
      <Navbar user={user} setUser={setUser} />
      
      <div className="container mx-auto px-6 py-8 max-w-3xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Pengaturan</h1>
          <p className="text-gray-600">Kelola profil dan preferensi Anda</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Profil Pengguna</h2>
          
          <div className="flex items-center gap-6 mb-8">
            <Avatar className="w-24 h-24 ring-4 ring-emerald-100">
              <AvatarImage src={user?.picture} alt={user?.name} />
              <AvatarFallback className="bg-gradient-to-br from-emerald-400 to-teal-500 text-white text-2xl">
                {user?.name?.charAt(0) || <User />}
              </AvatarFallback>
            </Avatar>
            
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{user?.name}</h3>
              <p className="text-gray-600">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-4 border-t border-emerald-100 pt-6">
            <div>
              <label className="text-sm font-semibold text-gray-700">Nama Lengkap</label>
              <p className="mt-1 text-lg text-gray-900">{user?.name}</p>
            </div>
            
            <div>
              <label className="text-sm font-semibold text-gray-700">Email</label>
              <p className="mt-1 text-lg text-gray-900">{user?.email}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;