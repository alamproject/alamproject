import { useState } from 'react';
import { Address, AddressType, GenderType, FilterOptions } from '../types';
import { generateBatchAddresses } from '../services/addressGenerator';
import { 
  Layers, 
  Download, 
  Copy, 
  Check, 
  Search, 
  FileSpreadsheet, 
  FileText, 
  Code, 
  Filter,
  Bookmark
} from 'lucide-react';

interface BatchGeneratorViewProps {
  onSaveAddress: (address: Address) => void;
}

export default function BatchGeneratorView({ onSaveAddress }: BatchGeneratorViewProps) {
  const [count, setCount] = useState<number>(10);
  const [addressType, setAddressType] = useState<AddressType | 'all'>('all');
  const [gender, setGender] = useState<GenderType>('all');
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAll, setCopiedAll] = useState(false);

  const handleGenerateBatch = () => {
    const filter: FilterOptions = {
      countryCode: 'ID',
      addressType,
      gender,
    };
    const batch = generateBatchAddresses(count, filter);
    setAddresses(batch);
  };

  const filteredAddresses = addresses.filter(addr => 
    addr.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    addr.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
    addr.postalCode.includes(searchQuery) ||
    addr.fullAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyAddressText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 1500);
  };

  const copyAllAddresses = () => {
    const allText = addresses.map((a, i) => `--- Alamat #${i + 1} ---
${a.shippingFormat}`).join('\n\n');
    navigator.clipboard.writeText(allText);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  const exportCSV = () => {
    if (!addresses.length) return;
    const headers = ['Nama', 'Gender', 'No HP', 'Jalan', 'RT/RW', 'Kelurahan', 'Kecamatan', 'Kota', 'Provinsi', 'Kode Pos', 'Negara', 'Latitude', 'Longitude'];
    const rows = addresses.map(a => [
      `"${a.name}"`,
      `"${a.gender}"`,
      `"${a.phone}"`,
      `"${a.street}"`,
      `"${a.rtRw || ''}"`,
      `"${a.kelurahan || ''}"`,
      `"${a.kecamatan || ''}"`,
      `"${a.city}"`,
      `"${a.province}"`,
      `"${a.postalCode}"`,
      `"${a.country}"`,
      a.latitude,
      a.longitude
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `lam_project_batch_ID_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportJSON = () => {
    if (!addresses.length) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(addresses, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `lam_project_batch_ID_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const exportTXT = () => {
    if (!addresses.length) return;
    const txt = addresses.map((a, i) => `ALAMAT #${i + 1}
${a.shippingFormat}
----------------------------------------`).join('\n\n');
    const dataStr = 'data:text/plain;charset=utf-8,' + encodeURIComponent(txt);
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `lam_project_batch_ID_${Date.now()}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Batch Setup Controls */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <Layers className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Generator Alamat Masal (🇮🇩 Indonesia)</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {/* Jumlah */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Jumlah Alamat
            </label>
            <select
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-2 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value={5}>5 Alamat</option>
              <option value={10}>10 Alamat</option>
              <option value={20}>20 Alamat</option>
              <option value={50}>50 Alamat</option>
              <option value={100}>100 Alamat</option>
            </select>
          </div>

          {/* Jenis Location */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Jenis Lokasi
            </label>
            <select
              value={addressType}
              onChange={(e) => setAddressType(e.target.value as any)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-2 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="all">🎲 Acak Semua</option>
              <option value="residential">🏡 Perumahan</option>
              <option value="office">🏢 Perkantoran</option>
              <option value="shop">🏪 Ruko / Toko</option>
              <option value="apartment">🏙️ Apartemen</option>
            </select>
          </div>

          {/* Gender */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Gender Nama
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as any)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-2 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="all">Acak Campur</option>
              <option value="male">Laki-Laki</option>
              <option value="female">Perempuan</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleGenerateBatch}
          className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-md shadow-indigo-500/20 active:scale-[0.98] transition-all flex items-center justify-center space-x-2"
        >
          <Layers className="w-4 h-4" />
          <span>GENERATE {count} ALAMAT SEKALIGUS</span>
        </button>
      </div>

      {/* Results Section */}
      {addresses.length > 0 && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-3.5 space-y-3 shadow-xs">
          {/* Top Actions & Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-2 border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="relative flex-1">
              <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
              <input
                type="text"
                placeholder="Cari nama, kota, atau kode pos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs bg-slate-100 dark:bg-slate-800 pl-8 pr-3 py-1.5 rounded-xl text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            <div className="flex items-center space-x-1.5 overflow-x-auto">
              <button
                onClick={copyAllAddresses}
                className="flex items-center space-x-1 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-2.5 py-1.5 rounded-xl font-medium transition-colors"
              >
                {copiedAll ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>Salin Semua</span>
              </button>

              <button
                onClick={exportCSV}
                className="flex items-center space-x-1 text-xs bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200/50 dark:border-emerald-800/50 px-2.5 py-1.5 rounded-xl font-medium transition-colors"
                title="Download CSV Excel"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" />
                <span>CSV</span>
              </button>

              <button
                onClick={exportJSON}
                className="flex items-center space-x-1 text-xs bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200/50 dark:border-indigo-800/50 px-2.5 py-1.5 rounded-xl font-medium transition-colors"
                title="Download JSON"
              >
                <Code className="w-3.5 h-3.5" />
                <span>JSON</span>
              </button>

              <button
                onClick={exportTXT}
                className="flex items-center space-x-1 text-xs bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 px-2.5 py-1.5 rounded-xl font-medium transition-colors"
                title="Download TXT"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>TXT</span>
              </button>
            </div>
          </div>

          {/* List of Batch Generated Items */}
          <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
            {filteredAddresses.map((addr, idx) => (
              <div
                key={addr.id}
                className="p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200/80 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-slate-100/80 dark:hover:bg-slate-800 transition-colors"
              >
                <div className="space-y-0.5 text-xs">
                  <div className="flex items-center space-x-2">
                    <span className="font-extrabold text-indigo-600 dark:text-indigo-400">
                      #{idx + 1}
                    </span>
                    <span className="font-bold text-slate-900 dark:text-white">
                      {addr.name}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">
                      ({addr.phone})
                    </span>
                  </div>

                  <p className="text-slate-600 dark:text-slate-300 text-[11px] leading-relaxed">
                    {addr.fullAddress}
                  </p>

                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 font-medium">
                    <span>Kode Pos: {addr.postalCode}</span>
                    <span>•</span>
                    <span className="capitalize">{addr.addressType}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-1 self-end sm:self-center">
                  <button
                    onClick={() => onSaveAddress(addr)}
                    className="p-1.5 bg-white dark:bg-slate-700 hover:bg-slate-100 dark:hover:bg-slate-600 border border-slate-200 dark:border-slate-600 text-slate-600 dark:text-slate-300 rounded-lg text-xs transition-colors"
                    title="Simpan ke Favorit"
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => copyAddressText(addr.shippingFormat, idx)}
                    className="flex items-center space-x-1 px-2.5 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold transition-colors"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-300" />
                        <span>Salin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
