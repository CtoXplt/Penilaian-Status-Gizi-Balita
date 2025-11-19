import { useState, useEffect } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Calculator, TrendingUp } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Perhitungan = ({ user, setUser }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [balitaList, setBalitaList] = useState([]);

  useEffect(() => {
    fetchBalita();
  }, []);

  const fetchBalita = async () => {
    try {
      const response = await axios.get(`${API}/balita`);
      setBalitaList(response.data);
    } catch (error) {
      console.error("Error fetching balita:", error);
    }
  };

  const handleCalculate = async () => {
    setLoading(true);
    try {
      const response = await axios.post(`${API}/hitung`);
      setResult(response.data);
      toast.success("Perhitungan berhasil!");
      await fetchBalita();
    } catch (error) {
      console.error("Error calculating:", error);
      toast.error("Gagal melakukan perhitungan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" data-testid="perhitungan-page">
      <Navbar user={user} setUser={setUser} />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Perhitungan TOPSIS</h1>
          <p className="text-gray-600">Jalankan perhitungan Entropi + TOPSIS untuk menilai status gizi balita</p>
        </div>

        {/* Calculate Button */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100 mb-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto mb-6">
            <Calculator className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Hitung Otomatis</h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Sistem akan menghitung bobot kriteria menggunakan metode Entropi, kemudian melakukan ranking dengan metode TOPSIS untuk menentukan status gizi setiap balita.
          </p>
          <Button
            onClick={handleCalculate}
            data-testid="calculate-button"
            disabled={loading || balitaList.length === 0}
            size="lg"
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            {loading ? "Menghitung..." : "Jalankan Perhitungan"}
          </Button>
        </div>

        {/* Results */}
        {result && (
          <div className="space-y-6">
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Hasil Perhitungan</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-4 bg-emerald-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Total Data Dihitung</p>
                  <p className="text-3xl font-bold text-emerald-600">{result.count}</p>
                </div>
                <div className="p-4 bg-teal-50 rounded-xl">
                  <p className="text-sm text-gray-600 mb-1">Status</p>
                  <p className="text-lg font-semibold text-teal-600">Berhasil</p>
                </div>
              </div>
            </div>

            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Bobot Kriteria (Entropi)</h3>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {["BB/U", "TB/U", "BB/TB", "MUAC", "Konsumsi"].map((name, idx) => (
                  <div key={idx} className="p-4 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl text-center">
                    <p className="text-sm text-gray-600 mb-2">{name}</p>
                    <p className="text-lg font-bold text-emerald-600">{result.weights[idx].toFixed(4)}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Balita Results */}
            <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Hasil Ranking Balita</h3>
              <div className="overflow-x-auto">
                <table className="w-full" data-testid="result-table">
                  <thead>
                    <tr className="border-b border-emerald-200">
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Nama</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Skor TOPSIS</th>
                      <th className="text-left py-3 px-4 font-semibold text-gray-700">Kategori</th>
                    </tr>
                  </thead>
                  <tbody>
                    {balitaList
                      .filter(b => b.skor_topsis !== null)
                      .sort((a, b) => (b.skor_topsis || 0) - (a.skor_topsis || 0))
                      .map((balita, idx) => (
                        <tr key={balita.id} className="border-b border-emerald-100 hover:bg-emerald-50/50 transition-colors">
                          <td className="py-3 px-4">{balita.nama}</td>
                          <td className="py-3 px-4 font-semibold">{balita.skor_topsis?.toFixed(4)}</td>
                          <td className="py-3 px-4">
                            <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold ${
                              balita.kategori === "Gizi Baik" ? "bg-green-100 text-green-700" :
                              balita.kategori === "Berisiko Kurang" ? "bg-yellow-100 text-yellow-700" :
                              balita.kategori === "Gizi Kurang" ? "bg-orange-100 text-orange-700" :
                              "bg-red-100 text-red-700"
                            }`}>
                              {balita.kategori}
                            </span>
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {balitaList.length === 0 && (
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100 text-center">
            <TrendingUp className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Belum ada data balita. Tambahkan data terlebih dahulu untuk melakukan perhitungan.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Perhitungan;