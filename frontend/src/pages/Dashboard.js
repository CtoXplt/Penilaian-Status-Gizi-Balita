import { useEffect, useState } from "react";
import axios from "axios";
import { BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { Activity, TrendingUp, Users, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Dashboard = ({ user, setUser }) => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/stats`);
      setStats(response.data);
    } catch (error) {
      console.error("Error fetching stats:", error);
      toast.error("Gagal memuat statistik");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
        <Navbar user={user} setUser={setUser} />
        <div className="flex items-center justify-center h-[80vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-emerald-500 mx-auto mb-4"></div>
            <p className="text-lg text-emerald-700">Memuat data...</p>
          </div>
        </div>
      </div>
    );
  }

  const pieData = stats ? [
    { name: "Gizi Baik", value: stats.kategoris["Gizi Baik"], color: "#10b981" },
    { name: "Berisiko Kurang", value: stats.kategoris["Berisiko Kurang"], color: "#f59e0b" },
    { name: "Gizi Kurang", value: stats.kategoris["Gizi Kurang"], color: "#f97316" },
    { name: "Gizi Buruk", value: stats.kategoris["Gizi Buruk"], color: "#ef4444" }
  ] : [];

  const avgData = stats ? [
    { name: "BB/U", value: stats.averages.bb_u },
    { name: "TB/U", value: stats.averages.tb_u },
    { name: "BB/TB", value: stats.averages.bb_tb },
    { name: "MUAC", value: stats.averages.muac },
    { name: "Konsumsi", value: stats.averages.konsumsi }
  ] : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" data-testid="dashboard">
      <Navbar user={user} setUser={setUser} />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Dashboard</h1>
          <p className="text-gray-600">Selamat datang, {user?.name}</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-emerald-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center">
                <Users className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-gray-900">{stats?.total || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Total Balita</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-green-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center">
                <Activity className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-green-600">{stats?.kategoris["Gizi Baik"] || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Gizi Baik</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-orange-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-orange-600">{stats?.kategoris["Berisiko Kurang"] || 0}</span>
            </div>
            <p className="text-gray-600 font-medium">Berisiko Kurang</p>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-red-100">
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-red-400 to-rose-500 rounded-xl flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
              <span className="text-3xl font-bold text-red-600">{(stats?.kategoris["Gizi Kurang"] || 0) + (stats?.kategoris["Gizi Buruk"] || 0)}</span>
            </div>
            <p className="text-gray-600 font-medium">Perlu Perhatian</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-emerald-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Distribusi Status Gizi</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(entry) => `${entry.name}: ${entry.value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-emerald-100">
            <h3 className="text-xl font-bold text-gray-900 mb-6">Rata-rata Indikator</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={avgData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#d1fae5" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Bar dataKey="value" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.9} />
                    <stop offset="100%" stopColor="#14b8a6" stopOpacity={0.7} />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Action Button */}
        <div className="text-center">
          <Button
            onClick={() => navigate("/input")}
            data-testid="goto-input-button"
            size="lg"
            className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-8 py-6 text-lg rounded-full shadow-xl hover:shadow-2xl transition-all duration-300"
          >
            Tambah Data Balita
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;