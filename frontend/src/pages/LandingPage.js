import { Button } from "@/components/ui/button";
import { Leaf, TrendingUp, Users, FileText } from "lucide-react";

const LandingPage = () => {
  const handleLogin = () => {
    const redirectUrl = `${window.location.origin}/dashboard`;
    window.location.href = `https://auth.emergentagent.com/?redirect=${encodeURIComponent(redirectUrl)}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-mint-50">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl mb-8 shadow-lg">
            <Leaf className="w-10 h-10 text-white" />
          </div>
          
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-tight">
            Sistem Pendukung Keputusan
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-teal-600 mt-2">
              Penilaian Status Gizi Balita
            </span>
          </h1>
          
          <p className="text-lg sm:text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
            Aplikasi modern untuk menilai status gizi anak balita menggunakan metode TOPSIS dengan bobot otomatis berbasis Entropi
          </p>
          
          <Button 
            onClick={handleLogin}
            data-testid="login-button"
            size="lg"
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105"
          >
            Mulai Sekarang
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-5xl mx-auto">
          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-5">
              <TrendingUp className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Perhitungan Otomatis</h3>
            <p className="text-gray-600 leading-relaxed">Metode Entropi + TOPSIS untuk perhitungan akurat status gizi balita</p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-5">
              <Users className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Manajemen Data</h3>
            <p className="text-gray-600 leading-relaxed">Kelola data balita dengan mudah, termasuk input manual dan upload Excel</p>
          </div>

          <div className="bg-white/60 backdrop-blur-lg rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-emerald-100">
            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-5">
              <FileText className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">Visualisasi Data</h3>
            <p className="text-gray-600 leading-relaxed">Dashboard interaktif dengan grafik distribusi dan rata-rata indikator</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;