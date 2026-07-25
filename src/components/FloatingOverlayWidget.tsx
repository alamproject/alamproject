import { useState, FormEvent } from 'react';
import { Address, SavedAddress } from '../types';
import { generateSingleAddress, generateAIAddress } from '../services/addressGenerator';
import CopyOverlayModal from './CopyOverlayModal';
import CopyToastNotification from './CopyToastNotification';
import { 
  X, 
  Minus, 
  Copy, 
  Check, 
  RefreshCw, 
  Sparkles, 
  Maximize2, 
  Bookmark, 
  MapPin, 
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface FloatingOverlayWidgetProps {
  isOpen: boolean;
  onClose: () => void;
  savedAddresses: SavedAddress[];
  onSaveAddress: (addr: Address) => void;
  onSelectAddressForLabel?: (addr: Address) => void;
}

export default function FloatingOverlayWidget({
  isOpen,
  onClose,
  savedAddresses,
  onSaveAddress,
  onSelectAddressForLabel
}: FloatingOverlayWidgetProps) {
  const [isMinimized, setIsMinimized] = useState(false);
  const [currentAddress, setCurrentAddress] = useState<Address>(() => generateSingleAddress({ addressType: 'all', gender: 'all' }));
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [widgetTab, setWidgetTab] = useState<'quick' | 'saved' | 'ai'>('quick');
  const [opacity, setOpacity] = useState(95);
  const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleCopy = (text: string, fieldName: string, label?: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setToastMessage(label || 'Tersalin ke clipboard');
    setTimeout(() => {
      setCopiedField(null);
      setToastMessage(null);
    }, 2000);
  };

  const handleGenerateNew = () => {
    const newAddr = generateSingleAddress({ addressType: 'all', gender: 'all' });
    setCurrentAddress(newAddr);
  };

  const handleAiGenerate = async (e: FormEvent) => {
    e.preventDefault();
    if (!aiPrompt.trim()) return;
    setIsAiLoading(true);
    try {
      const res = await generateAIAddress(aiPrompt, 'ID');
      setCurrentAddress(res);
      setAiPrompt('');
      setWidgetTab('quick');
    } catch {
      // Fallback already handled inside generateAIAddress
    } finally {
      setIsAiLoading(false);
    }
  };

  // Floating Bubble Minimized State
  if (isMinimized) {
    return (
      <div className="fixed bottom-20 right-4 z-50 flex items-center space-x-2 animate-bounce-slow">
        <button
          onClick={() => setIsMinimized(false)}
          className="group relative flex items-center space-x-2 bg-slate-900/95 dark:bg-emerald-950/95 text-white p-3 rounded-full shadow-2xl border-2 border-emerald-500 hover:scale-105 active:scale-95 transition-all backdrop-blur-md"
          title="Buka Overlay AlamatKu (Jendela Melayang)"
        >
          <span className="text-xl">🇮🇩</span>
          <span className="font-extrabold text-xs tracking-tight pr-1 text-emerald-400">
            AlamatKu Float
          </span>
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <Maximize2 className="w-3.5 h-3.5 text-slate-400 group-hover:text-white transition-colors" />
        </button>
      </div>
    );
  }

  return (
    <div 
      className="fixed bottom-12 right-4 z-50 w-[340px] sm:w-[380px] max-h-[85vh] flex flex-col rounded-2xl bg-white/95 dark:bg-slate-900/95 border border-slate-200/90 dark:border-slate-800 shadow-2xl backdrop-blur-md overflow-hidden transition-all duration-200"
      style={{ opacity: opacity / 100 }}
    >
      {/* Widget Header (Titlebar) */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 text-white p-3 flex items-center justify-between cursor-move select-none">
        <div className="flex items-center space-x-2">
          <span className="text-lg">🇮🇩</span>
          <div>
            <h3 className="font-extrabold text-xs tracking-wide flex items-center gap-1.5">
              @LAM Project Overlay
              <span className="text-[9px] bg-white/20 px-1.5 py-0.2 rounded font-mono">FLOATING</span>
            </h3>
            <p className="text-[10px] text-emerald-100 opacity-90">Auto-Fill & Copy Cepat Indonesia</p>
          </div>
        </div>

        <div className="flex items-center space-x-1">
          {/* Opacity slider */}
          <input
            type="range"
            min="50"
            max="100"
            value={opacity}
            onChange={(e) => setOpacity(Number(e.target.value))}
            className="w-12 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-white"
            title={`Transparansi Widget: ${opacity}%`}
          />
          
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors text-white/90"
            title="Kecilkan ke Gelembung Melayang"
          >
            <Minus className="w-4 h-4" />
          </button>
          <button
            onClick={onClose}
            className="p-1 hover:bg-white/20 rounded-lg transition-colors text-white/90"
            title="Tutup Widget Overlay"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-1">
        <button
          onClick={() => setWidgetTab('quick')}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-all ${
            widgetTab === 'quick'
              ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-xs'
              : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Cepat
        </button>
        <button
          onClick={() => setWidgetTab('saved')}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-all ${
            widgetTab === 'saved'
              ? 'bg-white dark:bg-slate-800 text-emerald-600 dark:text-emerald-400 shadow-xs'
              : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          Tersimpan ({savedAddresses.length})
        </button>
        <button
          onClick={() => setWidgetTab('ai')}
          className={`flex-1 py-1.5 text-center text-xs font-bold rounded-lg transition-all flex items-center justify-center gap-1 ${
            widgetTab === 'ai'
              ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-xs'
              : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
          }`}
        >
          <Sparkles className="w-3 h-3 text-amber-500" />
          AI Prompt
        </button>
      </div>

      {/* Toast Notification */}
      <CopyToastNotification
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Copy Overlay Format Modal */}
      <CopyOverlayModal
        address={currentAddress}
        isOpen={isCopyModalOpen}
        onClose={() => setIsCopyModalOpen(false)}
        onCopySuccess={(fmtTitle) => {
          setToastMessage(`Format "${fmtTitle}" disalin!`);
          setTimeout(() => setToastMessage(null), 2200);
        }}
      />

      {/* Widget Content Body */}
      <div className="p-3 overflow-y-auto max-h-[60vh] space-y-3">
        {widgetTab === 'quick' && (
          <div className="space-y-3">
            {/* Primary Alamat Saja Banner (Tanpa Kota & Prov) */}
            <div className="bg-emerald-50 dark:bg-emerald-950/60 p-2.5 rounded-xl border-2 border-emerald-500/80 space-y-1.5 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-300 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-emerald-600" />
                  Alamat Saja (Tanpa Kota & Prov)
                </span>
                <span className="text-[9px] bg-emerald-600 text-white font-bold px-1.5 py-0.5 rounded-md">
                  Rekomendasi Olshop
                </span>
              </div>

              <p className="text-xs font-mono font-medium text-slate-800 dark:text-slate-100 leading-snug line-clamp-2">
                {currentAddress.addressOnly || `${currentAddress.street}, ${currentAddress.rtRw}, Kel. ${currentAddress.kelurahan}, Kec. ${currentAddress.kecamatan}`}
              </p>

              <div className="flex items-center space-x-1.5 pt-1">
                <button
                  onClick={() => {
                    const text = currentAddress.addressOnly || `${currentAddress.street}, ${currentAddress.rtRw}, Kel. ${currentAddress.kelurahan}, Kec. ${currentAddress.kecamatan}${currentAddress.landmark ? ` (Patokan: ${currentAddress.landmark})` : ''}`;
                    handleCopy(text, 'address_only_quick', 'Alamat saja (tanpa kota & prov)');
                  }}
                  className="flex-1 py-1.5 px-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-xs font-bold flex items-center justify-center gap-1 shadow-xs transition-all active:scale-95"
                >
                  {copiedField === 'address_only_quick' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-200" />
                      <span>Tersalin!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Salin Alamat Saja</span>
                    </>
                  )}
                </button>

                <button
                  onClick={() => setIsCopyModalOpen(true)}
                  className="py-1.5 px-2 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-lg text-xs font-bold flex items-center gap-1 hover:opacity-90 transition-all active:scale-95"
                  title="Buka Menu Overlay Pilihan Format"
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>Overlay</span>
                </button>

                <button
                  onClick={handleGenerateNew}
                  className="p-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs transition-colors shrink-0"
                  title="Acak Alamat Baru"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Quick Copy Field Buttons Grid (Designed for Auto-filling Olshop forms) */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">
                Klik Untuk Salin Per Field (Form Shopee / Tokped)
              </span>

              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {/* Nama */}
                <button
                  onClick={() => handleCopy(currentAddress.name, 'name')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">Nama Penerima</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.name}
                    </span>
                  </div>
                  {copiedField === 'name' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* No HP */}
                <button
                  onClick={() => handleCopy(currentAddress.phone, 'phone')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">No. Telepon / WA</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.phone}
                    </span>
                  </div>
                  {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* Jalan & No */}
                <button
                  onClick={() => handleCopy(currentAddress.street, 'street')}
                  className="col-span-2 p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate pr-2">
                    <span className="text-[10px] block text-slate-400 font-medium">Nama Jalan & No. Rumah</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.street}
                    </span>
                  </div>
                  {copiedField === 'street' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* RT/RW */}
                <button
                  onClick={() => handleCopy(currentAddress.rtRw || '', 'rtRw')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">RT / RW</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.rtRw}
                    </span>
                  </div>
                  {copiedField === 'rtRw' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* Kelurahan */}
                <button
                  onClick={() => handleCopy(currentAddress.kelurahan || '', 'kelurahan')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">Kelurahan / Desa</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.kelurahan}
                    </span>
                  </div>
                  {copiedField === 'kelurahan' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* Kecamatan */}
                <button
                  onClick={() => handleCopy(currentAddress.kecamatan || '', 'kecamatan')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">Kecamatan</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.kecamatan}
                    </span>
                  </div>
                  {copiedField === 'kecamatan' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* Kota / Kab */}
                <button
                  onClick={() => handleCopy(currentAddress.city, 'city')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">Kota / Kabupaten</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.city}
                    </span>
                  </div>
                  {copiedField === 'city' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* Provinsi */}
                <button
                  onClick={() => handleCopy(currentAddress.province, 'province')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">Provinsi</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.province}
                    </span>
                  </div>
                  {copiedField === 'province' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>

                {/* Kode Pos */}
                <button
                  onClick={() => handleCopy(currentAddress.postalCode, 'postalCode')}
                  className="p-2 bg-slate-50 dark:bg-slate-800/70 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 rounded-xl border border-slate-200 dark:border-slate-800 text-left transition-colors flex items-center justify-between group"
                >
                  <div className="truncate">
                    <span className="text-[10px] block text-slate-400 font-medium">Kode Pos</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 truncate block">
                      {currentAddress.postalCode}
                    </span>
                  </div>
                  {copiedField === 'postalCode' ? <Check className="w-3.5 h-3.5 text-emerald-500 shrink-0" /> : <Copy className="w-3 h-3 text-slate-400 group-hover:text-emerald-500 shrink-0" />}
                </button>
              </div>
            </div>

            {/* Save to Favorites Quick Button */}
            <div className="pt-1 flex items-center justify-between gap-2">
              <button
                onClick={() => onSaveAddress(currentAddress)}
                className="flex-1 py-2 px-3 bg-indigo-50 dark:bg-indigo-950/40 hover:bg-indigo-100 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 rounded-xl text-xs font-bold border border-indigo-200 dark:border-indigo-800 flex items-center justify-center gap-1.5 transition-colors"
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>Simpan Alamat Ini</span>
              </button>

              {onSelectAddressForLabel && (
                <button
                  onClick={() => onSelectAddressForLabel(currentAddress)}
                  className="py-2 px-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 transition-colors"
                  title="Cetak Label Resi Pengiriman"
                >
                  <ArrowUpRight className="w-3.5 h-3.5" />
                  <span>Resi</span>
                </button>
              )}
            </div>
          </div>
        )}

        {widgetTab === 'saved' && (
          <div className="space-y-2">
            <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider block">
              Pilih Alamat Tersimpan
            </span>
            {savedAddresses.length === 0 ? (
              <div className="text-center py-6 text-slate-400 text-xs">
                Belum ada alamat tersimpan.
              </div>
            ) : (
              savedAddresses.map((saved) => (
                <div
                  key={saved.id}
                  onClick={() => {
                    setCurrentAddress(saved);
                    setWidgetTab('quick');
                  }}
                  className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 hover:border-emerald-500 cursor-pointer transition-all flex items-center justify-between"
                >
                  <div className="truncate pr-2">
                    <p className="font-bold text-xs text-slate-800 dark:text-slate-100 truncate">
                      {saved.name} ({saved.city})
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                      {saved.street}, {saved.kecamatan}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCopy(saved.shippingFormat, `saved_${saved.id}`);
                    }}
                    className="p-1.5 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 text-xs shrink-0"
                    title="Salin Alamat Kirim"
                  >
                    {copiedField === `saved_${saved.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ))
            )}
          </div>
        )}

        {widgetTab === 'ai' && (
          <div className="space-y-2.5">
            <span className="text-[10px] font-extrabold uppercase text-indigo-500 tracking-wider block">
              Minta AI Buatkan Alamat Spesifik
            </span>

            <form onSubmit={handleAiGenerate} className="space-y-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder="misal: Ruko toko HP di Surabaya Barat..."
                className="w-full text-xs px-3 py-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="submit"
                disabled={isAiLoading || !aiPrompt.trim()}
                className="w-full py-2 px-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-md disabled:opacity-50 transition-all"
              >
                {isAiLoading ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Gemini AI Sedang Mengolah...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Generate Dengan AI</span>
                  </>
                )}
              </button>
            </form>
          </div>
        )}
      </div>

      {/* Widget Bottom Status Bar */}
      <div className="bg-slate-100 dark:bg-slate-950 p-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400 font-medium">
        <span>Wilayah: Indonesia (ID)</span>
        <button
          onClick={handleGenerateNew}
          className="text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
        >
          Acak Baru
        </button>
      </div>
    </div>
  );
}
