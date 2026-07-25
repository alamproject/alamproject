import { useState } from 'react';
import { Address } from '../types';
import CopyOverlayModal from './CopyOverlayModal';
import CopyToastNotification from './CopyToastNotification';
import { Bookmark, Search, Trash2, Copy, Check, Download, Plus, MapPin, Layers } from 'lucide-react';

interface SavedAddressesViewProps {
  savedAddresses: Address[];
  onRemoveAddress: (id: string) => void;
  onClearAll: () => void;
  onGoToGenerator: () => void;
}

export default function SavedAddressesView({
  savedAddresses,
  onRemoveAddress,
  onClearAll,
  onGoToGenerator,
}: SavedAddressesViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [selectedAddrForOverlay, setSelectedAddrForOverlay] = useState<Address | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const filtered = savedAddresses.filter(
    (a) =>
      a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.postalCode.includes(searchQuery) ||
      a.fullAddress.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const copyText = (text: string, id: string, label?: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setToastMessage(label || 'Tersalin ke clipboard');
    setTimeout(() => {
      setCopiedId(null);
      setToastMessage(null);
    }, 2000);
  };

  const exportSavedJSON = () => {
    if (!savedAddresses.length) return;
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(savedAddresses, null, 2));
    const link = document.createElement('a');
    link.setAttribute('href', dataStr);
    link.setAttribute('download', `alamatku_tersimpan_${Date.now()}.json`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Toast Notification */}
      <CopyToastNotification
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Copy Overlay Format Modal */}
      <CopyOverlayModal
        address={selectedAddrForOverlay}
        isOpen={Boolean(selectedAddrForOverlay)}
        onClose={() => setSelectedAddrForOverlay(null)}
        onCopySuccess={(fmtTitle) => {
          setToastMessage(`Format "${fmtTitle}" disalin!`);
          setTimeout(() => setToastMessage(null), 2200);
        }}
      />

      {/* Top Header Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200">
            <Bookmark className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>Alamat Tersimpan ({savedAddresses.length})</span>
          </div>

          {savedAddresses.length > 0 && (
            <div className="flex items-center space-x-2">
              <button
                onClick={exportSavedJSON}
                className="flex items-center space-x-1 text-xs bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 px-2.5 py-1 rounded-xl font-semibold hover:bg-indigo-100 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Export JSON</span>
              </button>

              <button
                onClick={onClearAll}
                className="flex items-center space-x-1 text-xs bg-rose-50 dark:bg-rose-950/60 text-rose-600 dark:text-rose-400 px-2.5 py-1 rounded-xl font-semibold hover:bg-rose-100 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Semua</span>
              </button>
            </div>
          )}
        </div>

        {/* Search */}
        {savedAddresses.length > 0 && (
          <div className="relative">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari dalam daftar tersimpan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 pl-8 pr-3 py-1.5 rounded-xl text-slate-800 dark:text-slate-200 outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        )}
      </div>

      {/* Empty State */}
      {savedAddresses.length === 0 ? (
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-8 border border-slate-200 dark:border-slate-800 text-center space-y-3">
          <div className="w-12 h-12 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 rounded-2xl flex items-center justify-center mx-auto">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">
              Belum Ada Alamat Tersimpan
            </h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1">
              Simpan alamat favorit Anda saat melakukan pengacakan untuk diakses dengan mudah di sini.
            </p>
          </div>
          <button
            onClick={onGoToGenerator}
            className="inline-flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-md transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Acak Alamat Sekarang</span>
          </button>
        </div>
      ) : (
        /* Saved Items List */
        <div className="space-y-2.5">
          {filtered.map((addr) => (
            <div
              key={addr.id}
              className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-2"
            >
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-bold text-slate-900 dark:text-white text-xs">
                      {addr.name}
                    </span>
                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full text-slate-600 dark:text-slate-300 font-mono">
                      {addr.phone}
                    </span>
                  </div>
                  <p className="text-slate-600 dark:text-slate-300 text-xs mt-1 leading-relaxed">
                    {addr.fullAddress}
                  </p>
                </div>

                <button
                  onClick={() => onRemoveAddress(addr.id)}
                  className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/60 rounded-lg transition-colors"
                  title="Hapus"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                <span className="text-[10px] text-slate-400">
                  Kode Pos: {addr.postalCode} • {addr.city}
                </span>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => {
                      const text = addr.addressOnly || `${addr.street}, ${addr.rtRw}, Kel. ${addr.kelurahan}, Kec. ${addr.kecamatan}${addr.landmark ? ` (Patokan: ${addr.landmark})` : ''}`;
                      copyText(text, addr.id + '_addr', 'Alamat Saja (Tanpa Kota & Prov)');
                    }}
                    className="flex items-center space-x-1 text-xs bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-2.5 py-1 rounded-lg transition-all active:scale-95 shadow-xs"
                    title="Salin Alamat Saja Tanpa Kota & Provinsi"
                  >
                    {copiedId === addr.id + '_addr' ? (
                      <>
                        <Check className="w-3 h-3 text-emerald-200" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <MapPin className="w-3 h-3" />
                        <span>Alamat Saja</span>
                      </>
                    )}
                  </button>

                  <button
                    onClick={() => setSelectedAddrForOverlay(addr)}
                    className="flex items-center space-x-1 text-xs bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold px-2.5 py-1 rounded-lg transition-all active:scale-95"
                    title="Buka Menu Overlay Format Salin"
                  >
                    <Layers className="w-3 h-3" />
                    <span>Overlay</span>
                  </button>

                  <button
                    onClick={() => copyText(addr.shippingFormat, addr.id + '_ship', 'Format Paket Pengiriman')}
                    className="flex items-center space-x-1 text-xs bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-2.5 py-1 rounded-lg transition-colors"
                  >
                    {copiedId === addr.id + '_ship' ? (
                      <>
                        <Check className="w-3 h-3 text-indigo-200" />
                        <span>Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3 h-3" />
                        <span>Format Paket</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
