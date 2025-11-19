import { useEffect, useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Pencil, Trash2, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const ManajemenData = ({ user, setUser }) => {
  const [balitaList, setBalitaList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [deleteId, setDeleteId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBalita();
  }, []);

  useEffect(() => {
    if (searchTerm) {
      const filtered = balitaList.filter(b => 
        b.nama.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredList(filtered);
    } else {
      setFilteredList(balitaList);
    }
  }, [searchTerm, balitaList]);

  const fetchBalita = async () => {
    try {
      const response = await axios.get(`${API}/balita`);
      setBalitaList(response.data);
      setFilteredList(response.data);
    } catch (error) {
      console.error("Error fetching balita:", error);
      toast.error("Gagal memuat data balita");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(`${API}/balita/${deleteId}`);
      toast.success("Data balita berhasil dihapus");
      setDeleteId(null);
      fetchBalita();
    } catch (error) {
      console.error("Error deleting balita:", error);
      toast.error("Gagal menghapus data balita");
    }
  };

  const exportCSV = () => {
    const headers = "Nama,Umur (bulan),Jenis Kelamin,BB/U,TB/U,BB/TB,MUAC,Konsumsi,Skor TOPSIS,Kategori\n";
    const rows = filteredList.map(b => 
      `${b.nama},${b.umur_bulan},${b.jenis_kelamin},${b.bb_u},${b.tb_u},${b.bb_tb},${b.muac},${b.konsumsi},${b.skor_topsis || ''},${b.kategori || ''}`
    ).join("\n");
    
    const csvContent = headers + rows;
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "data_balita.csv";
    a.click();
    toast.success("Data berhasil diekspor");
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" data-testid="manajemen-data-page">
      <Navbar user={user} setUser={setUser} />
      
      <div className="container mx-auto px-6 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Manajemen Data Balita</h1>
          <p className="text-gray-600">Kelola data balita dengan mudah</p>
        </div>

        {/* Search and Export */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-emerald-100 mb-6">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <Input
                type="text"
                placeholder="Cari nama balita..."
                data-testid="search-input"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 border-emerald-200 focus:border-emerald-500"
              />
            </div>
            <Button
              onClick={exportCSV}
              data-testid="export-button"
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg"
            >
              Export CSV
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg border border-emerald-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full" data-testid="balita-table">
              <thead className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white">
                <tr>
                  <th className="text-left py-4 px-6 font-semibold">Nama</th>
                  <th className="text-left py-4 px-6 font-semibold">Umur</th>
                  <th className="text-left py-4 px-6 font-semibold">Jenis Kelamin</th>
                  <th className="text-left py-4 px-6 font-semibold">BB/U</th>
                  <th className="text-left py-4 px-6 font-semibold">TB/U</th>
                  <th className="text-left py-4 px-6 font-semibold">BB/TB</th>
                  <th className="text-left py-4 px-6 font-semibold">MUAC</th>
                  <th className="text-left py-4 px-6 font-semibold">Kategori</th>
                  <th className="text-left py-4 px-6 font-semibold">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredList.map((balita) => (
                  <tr key={balita.id} className="border-b border-emerald-100 hover:bg-emerald-50/50 transition-colors">
                    <td className="py-4 px-6 font-medium">{balita.nama}</td>
                    <td className="py-4 px-6">{balita.umur_bulan} bulan</td>
                    <td className="py-4 px-6">{balita.jenis_kelamin}</td>
                    <td className="py-4 px-6">{balita.bb_u}</td>
                    <td className="py-4 px-6">{balita.tb_u}</td>
                    <td className="py-4 px-6">{balita.bb_tb}</td>
                    <td className="py-4 px-6">{balita.muac}</td>
                    <td className="py-4 px-6">
                      {balita.kategori ? (
                        <span className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                          balita.kategori === "Gizi Baik" ? "bg-green-100 text-green-700" :
                          balita.kategori === "Berisiko Kurang" ? "bg-yellow-100 text-yellow-700" :
                          balita.kategori === "Gizi Kurang" ? "bg-orange-100 text-orange-700" :
                          "bg-red-100 text-red-700"
                        }`}>
                          {balita.kategori}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-xs">Belum dihitung</span>
                      )}
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          data-testid={`delete-button-${balita.id}`}
                          onClick={() => setDeleteId(balita.id)}
                          className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {filteredList.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500">Tidak ada data ditemukan</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Konfirmasi Hapus</AlertDialogTitle>
            <AlertDialogDescription>
              Apakah Anda yakin ingin menghapus data balita ini? Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Batal</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-red-600 hover:bg-red-700">
              Hapus
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default ManajemenData;