import { useState } from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Upload, Download } from "lucide-react";
import Navbar from "@/components/Navbar";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const InputData = ({ user, setUser }) => {
  const [formData, setFormData] = useState({
    nama: "",
    umur_bulan: "",
    jenis_kelamin: "",
    bb_u: "",
    tb_u: "",
    bb_tb: "",
    muac: "",
    konsumsi: ""
  });
  const [loading, setLoading] = useState(false);
  const [file, setFile] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await axios.post(`${API}/balita`, {
        ...formData,
        umur_bulan: parseInt(formData.umur_bulan),
        bb_u: parseFloat(formData.bb_u),
        tb_u: parseFloat(formData.tb_u),
        bb_tb: parseFloat(formData.bb_tb),
        muac: parseFloat(formData.muac),
        konsumsi: parseFloat(formData.konsumsi)
      });

      toast.success("Data balita berhasil ditambahkan");
      setFormData({
        nama: "",
        umur_bulan: "",
        jenis_kelamin: "",
        bb_u: "",
        tb_u: "",
        bb_tb: "",
        muac: "",
        konsumsi: ""
      });
    } catch (error) {
      console.error("Error adding balita:", error);
      toast.error("Gagal menambahkan data balita");
    } finally {
      setLoading(false);
    }
  };

  const handleFileUpload = async () => {
    if (!file) {
      toast.error("Pilih file terlebih dahulu");
      return;
    }

    const formDataObj = new FormData();
    formDataObj.append("file", file);

    setLoading(true);
    try {
      const response = await axios.post(`${API}/balita/upload-excel`, formDataObj, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      toast.success(`Upload berhasil! ${response.data.success} data berhasil, ${response.data.failed} gagal`);
      setFile(null);
      document.getElementById("file-input").value = "";
    } catch (error) {
      console.error("Error uploading file:", error);
      toast.error("Gagal upload file Excel");
    } finally {
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    const csvContent = "nama,umur_bulan,jenis_kelamin,bb_u,tb_u,bb_tb,muac,konsumsi\nContoh Anak,24,Laki-laki,-1.5,-0.8,-1.2,13.5,3\n";
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "template_balita.csv";
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50" data-testid="input-data-page">
      <Navbar user={user} setUser={setUser} />
      
      <div className="container mx-auto px-6 py-8 max-w-4xl">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Input Data Balita</h1>
          <p className="text-gray-600">Tambahkan data balita secara manual atau upload file Excel</p>
        </div>

        {/* Manual Input Form */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Input Manual</h2>
          <form onSubmit={handleSubmit} data-testid="input-form">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nama">Nama Balita</Label>
                <Input
                  id="nama"
                  name="nama"
                  data-testid="input-nama"
                  value={formData.nama}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="umur_bulan">Umur (bulan)</Label>
                <Input
                  id="umur_bulan"
                  name="umur_bulan"
                  data-testid="input-umur"
                  type="number"
                  value={formData.umur_bulan}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="jenis_kelamin">Jenis Kelamin</Label>
                <Select onValueChange={(value) => setFormData({ ...formData, jenis_kelamin: value })} value={formData.jenis_kelamin}>
                  <SelectTrigger data-testid="select-jenis-kelamin" className="border-emerald-200 focus:border-emerald-500">
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Laki-laki">Laki-laki</SelectItem>
                    <SelectItem value="Perempuan">Perempuan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bb_u">BB/U (Z-score)</Label>
                <Input
                  id="bb_u"
                  name="bb_u"
                  data-testid="input-bb-u"
                  type="number"
                  step="0.1"
                  value={formData.bb_u}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="tb_u">TB/U (Z-score)</Label>
                <Input
                  id="tb_u"
                  name="tb_u"
                  data-testid="input-tb-u"
                  type="number"
                  step="0.1"
                  value={formData.tb_u}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bb_tb">BB/TB (Z-score)</Label>
                <Input
                  id="bb_tb"
                  name="bb_tb"
                  data-testid="input-bb-tb"
                  type="number"
                  step="0.1"
                  value={formData.bb_tb}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="muac">MUAC (cm)</Label>
                <Input
                  id="muac"
                  name="muac"
                  data-testid="input-muac"
                  type="number"
                  step="0.1"
                  value={formData.muac}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="konsumsi">Frekuensi Konsumsi</Label>
                <Input
                  id="konsumsi"
                  name="konsumsi"
                  data-testid="input-konsumsi"
                  type="number"
                  step="0.1"
                  value={formData.konsumsi}
                  onChange={handleChange}
                  required
                  className="border-emerald-200 focus:border-emerald-500"
                />
              </div>
            </div>

            <Button
              type="submit"
              data-testid="submit-button"
              disabled={loading}
              className="mt-6 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-8 py-6 rounded-full shadow-lg"
            >
              {loading ? "Menyimpan..." : "Simpan Data"}
            </Button>
          </form>
        </div>

        {/* Excel Upload */}
        <div className="bg-white/70 backdrop-blur-lg rounded-2xl p-8 shadow-lg border border-emerald-100">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Upload Excel</h2>
          
          <div className="space-y-4">
            <div>
              <Label htmlFor="file-input">Pilih File Excel (.xlsx)</Label>
              <Input
                id="file-input"
                data-testid="file-input"
                type="file"
                accept=".xlsx"
                onChange={(e) => setFile(e.target.files[0])}
                className="mt-2 border-emerald-200 focus:border-emerald-500"
              />
            </div>

            <div className="flex gap-4">
              <Button
                onClick={handleFileUpload}
                data-testid="upload-button"
                disabled={loading || !file}
                className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold px-6 py-3 rounded-full shadow-lg"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload File
              </Button>

              <Button
                onClick={downloadTemplate}
                data-testid="download-template-button"
                variant="outline"
                className="border-emerald-500 text-emerald-600 hover:bg-emerald-50 font-semibold px-6 py-3 rounded-full"
              >
                <Download className="w-4 h-4 mr-2" />
                Download Template
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputData;