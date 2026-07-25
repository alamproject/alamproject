import { useState, useEffect } from 'react';
import { Address, FilterOptions, AddressType, GenderType } from '../types';
import { generateSingleAddress } from '../services/addressGenerator';
import { INDONESIA_REGIONS } from '../data/indonesiaData';
import InteractiveMap from './InteractiveMap';
import CopyOverlayModal from './CopyOverlayModal';
import CopyToastNotification from './CopyToastNotification';
import { 
  Shuffle, 
  Copy, 
  Check, 
  Bookmark, 
  Tag, 
  Phone, 
  SlidersHorizontal,
  Layers,
  MapPin
} from 'lucide-react';

interface SingleAddressViewProps {
  onSaveAddress: (address: Address) => void;
  isSaved: (id: string) => boolean;
  onOpenShippingLabel: (address: Address) => void;
}

export default function SingleAddressView({
  onSaveAddress,
  isSaved,
  onOpenShippingLabel,
}: SingleAddressViewProps) {
  const [addressType, setAddressType] = useState<AddressType | 'all'>('all');
  const [gender, setGender] = useState<GenderType>('all');
  const [selectedProvince, setSelectedProvince] = useState<string>('');
  const [currentAddress, setCurrentAddress] = useState<Address | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [activeFormat, setActiveFormat] = useState<'addressOnly' | 'shipping' | 'singleLine' | 'json'>('addressOnly');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isCopyModalOpen, setIsCopyModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Generate initial address on mount
  useEffect(() => {
    handleGenerate();
  }, []);

  const handleGenerate = () => {
    setIsGenerating(true);
    const filter: FilterOptions = {
      countryCode: 'ID',
      addressType,
      gender,
      province: selectedProvince || undefined,
    };
    
    setTimeout(() => {
      const addr = generateSingleAddress(filter);
      setCurrentAddress(addr);
      setIsGenerating(false);
    }, 150);
  };

  const copyToClipboard = (text: string, fieldName: string, label?: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setToastMessage(label || 'Tersalin ke clipboard');
    setTimeout(() => {
      setCopiedField(null);
      setToastMessage(null);
    }, 2200);
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Filters Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-3.5 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1.5 text-xs font-bold text-slate-700 dark:text-slate-300">
            <SlidersHorizontal className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>Filter Generator (Indonesia 🇮🇩)</span>
          </div>
          <span className="text-[11px] text-slate-500 font-medium">Auto Random</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {/* Address Type */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Jenis Lokasi
            </label>
            <select
              value={addressType}
              onChange={(e) => setAddressType(e.target.value as any)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="all">🎲 Acak Semua</option>
              <option value="residential">🏡 Perumahan / Rumah</option>
              <option value="office">🏢 Perkantoran / Gedung</option>
              <option value="shop">🏪 Toko / Ruko</option>
              <option value="apartment">🏙️ Apartemen / Condo</option>
              <option value="village">🌾 Pedesaan / Dusun</option>
            </select>
          </div>

          {/* Gender */}
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Gender Nama
            </label>
            <select
              value={gender}
              onChange={(e) => setGender(e.target.value as any)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="all">🚻 Laki / Perempuan</option>
              <option value="male">👨 Laki-Laki</option>
              <option value="female">👩 Perempuan</option>
            </select>
          </div>

          {/* Province */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">
              Provinsi Target
            </label>
            <select
              value={selectedProvince}
              onChange={(e) => setSelectedProvince(e.target.value)}
              className="w-full text-xs bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl px-2.5 py-1.5 text-slate-800 dark:text-slate-200 font-medium focus:ring-2 focus:ring-indigo-500 outline-none"
            >
              <option value="">🗺️ Semua Provinsi</option>
              {INDONESIA_REGIONS.map((r) => (
                <option key={r.province} value={r.province}>
                  {r.province}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Generate Button */}
      <button
        onClick={handleGenerate}
        disabled={isGenerating}
        className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-indigo-600 via-indigo-500 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-bold text-sm shadow-md shadow-indigo-500/25 active:scale-[0.98] transition-all flex items-center justify-center space-x-2 disabled:opacity-70"
      >
        <Shuffle className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
        <span>{isGenerating ? 'MENGACAK ALAMAT...' : 'GENERATE ALAMAT BARU'}</span>
      </button>

      {/* Generated Address Result Card */}
      {currentAddress && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm space-y-4">
          {/* Identity Header */}
          <div className="flex items-start justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3">
            <div className="flex items-center space-x-3">
              <div className="w-11 h-11 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-200/60 dark:border-indigo-800/60 flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-bold text-lg shadow-xs">
                {currentAddress.gender === 'female' ? '👩' : '👨'}
              </div>
              <div>
                <div className="flex items-center space-x-2">
                  <h2 className="font-extrabold text-base text-slate-900 dark:text-white">
                    {currentAddress.name}
                  </h2>
                  <button
                    onClick={() => copyToClipboard(currentAddress.name, 'name')}
                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"
                    title="Salin Nama"
                  >
                    {copiedField === 'name' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>

                <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span className="font-mono font-medium text-slate-700 dark:text-slate-300">
                    {currentAddress.phone}
                  </span>
                  <button
                    onClick={() => copyToClipboard(currentAddress.phone, 'phone')}
                    className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-400 hover:text-indigo-600 transition-colors"
                    title="Salin No HP"
                  >
                    {copiedField === 'phone' ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-col items-end space-y-1">
              <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                🇮🇩 Indonesia
              </span>
              <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50 capitalize">
                {currentAddress.addressType}
              </span>
            </div>
          </div>

          {/* Grid Address Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            {/* Street */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Jalan / Gedung
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 block">
                {currentAddress.street}
              </span>
            </div>

            {/* RT/RW for Indonesia */}
            {currentAddress.rtRw && (
              <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  RT / RW
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 block font-mono">
                  {currentAddress.rtRw}
                </span>
              </div>
            )}

            {/* Kelurahan & Kecamatan */}
            {currentAddress.kelurahan && (
              <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Kelurahan / Kecamatan
                </span>
                <span className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 block">
                  Kel. {currentAddress.kelurahan}, Kec. {currentAddress.kecamatan}
                </span>
              </div>
            )}

            {/* City & Province */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Kota & Provinsi
              </span>
              <span className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5 block">
                {currentAddress.city}, {currentAddress.province}
              </span>
            </div>

            {/* Postal Code */}
            <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                Kode Pos
              </span>
              <span className="font-extrabold text-indigo-600 dark:text-indigo-400 mt-0.5 block font-mono text-sm">
                {currentAddress.postalCode}
              </span>
            </div>

            {/* Landmark */}
            {currentAddress.landmark && (
              <div className="bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 sm:col-span-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                  Patokan Lokasi
                </span>
                <span className="font-medium text-slate-700 dark:text-slate-300 mt-0.5 block italic">
                  "{currentAddress.landmark}"
                </span>
              </div>
            )}
          </div>

          {/* Toast Notification */}
          <CopyToastNotification
            message={toastMessage}
            onClose={() => setToastMessage(null)}
          />

          {/* Modal Overlay for Copy Formats */}
          <CopyOverlayModal
            address={currentAddress}
            isOpen={isCopyModalOpen}
            onClose={() => setIsCopyModalOpen(false)}
            onCopySuccess={(fmtTitle) => {
              setToastMessage(`Format "${fmtTitle}" disalin!`);
              setTimeout(() => setToastMessage(null), 2500);
            }}
          />

          {/* Quick Copy Format Switcher */}
          <div className="space-y-2 pt-1 border-t border-slate-100 dark:border-slate-800">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center space-x-1">
                <span className="font-bold text-slate-700 dark:text-slate-300">Format Salin:</span>
                <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-extrabold">
                  Tanpa Kota & Prov Available
                </span>
              </div>

              {/* Format Tabs */}
              <div className="flex items-center space-x-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl overflow-x-auto">
                <button
                  onClick={() => setActiveFormat('addressOnly')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                    activeFormat === 'addressOnly'
                      ? 'bg-emerald-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  📍 Alamat Saja
                </button>
                <button
                  onClick={() => setActiveFormat('shipping')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                    activeFormat === 'shipping'
                      ? 'bg-indigo-600 text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900'
                  }`}
                >
                  📦 Paket Olshop
                </button>
                <button
                  onClick={() => setActiveFormat('singleLine')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                    activeFormat === 'singleLine'
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  1 Baris
                </button>
                <button
                  onClick={() => setActiveFormat('json')}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition-all ${
                    activeFormat === 'json'
                      ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-2xs'
                      : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                  }`}
                >
                  JSON
                </button>
              </div>
            </div>

            {/* Text Box Display */}
            <div className="relative bg-slate-900 text-slate-200 p-3 rounded-2xl font-mono text-xs overflow-x-auto border border-slate-800 group shadow-inner">
              {activeFormat === 'addressOnly' && (
                <div className="text-[10px] text-emerald-400 font-sans font-bold mb-1 flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  Format Alamat Saja (Tanpa Kota & Provinsi):
                </div>
              )}
              <pre className="whitespace-pre-wrap leading-relaxed select-all">
                {activeFormat === 'addressOnly' && (currentAddress.addressOnly || `${currentAddress.street}, ${currentAddress.rtRw}, Kel. ${currentAddress.kelurahan}, Kec. ${currentAddress.kecamatan}${currentAddress.landmark ? ` (Patokan: ${currentAddress.landmark})` : ''}`)}
                {activeFormat === 'shipping' && currentAddress.shippingFormat}
                {activeFormat === 'singleLine' && currentAddress.fullAddress}
                {activeFormat === 'json' && JSON.stringify(currentAddress, null, 2)}
              </pre>

              <button
                onClick={() => {
                  let text = '';
                  let nameLabel = '';
                  if (activeFormat === 'addressOnly') {
                    text = currentAddress.addressOnly || `${currentAddress.street}, ${currentAddress.rtRw}, Kel. ${currentAddress.kelurahan}, Kec. ${currentAddress.kecamatan}${currentAddress.landmark ? ` (Patokan: ${currentAddress.landmark})` : ''}`;
                    nameLabel = 'Alamat saja (tanpa kota & provinsi)';
                  } else if (activeFormat === 'shipping') {
                    text = currentAddress.shippingFormat;
                    nameLabel = 'Format paket olshop';
                  } else if (activeFormat === 'singleLine') {
                    text = currentAddress.fullAddress;
                    nameLabel = 'Alamat 1 baris';
                  } else {
                    text = JSON.stringify(currentAddress, null, 2);
                    nameLabel = 'JSON Alamat';
                  }
                  copyToClipboard(text, 'box', `Salin ${nameLabel}`);
                }}
                className="absolute top-2.5 right-2.5 flex items-center space-x-1.5 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-bold px-3 py-1.5 rounded-xl shadow-md transition-all active:scale-95"
              >
                {copiedField === 'box' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-200" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Salin Teks Ini</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action Row Buttons with Overlay Choice */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
            <button
              onClick={() => setIsCopyModalOpen(true)}
              className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-extrabold flex items-center justify-center space-x-1.5 shadow-md shadow-emerald-500/20 active:scale-95 transition-all"
            >
              <Layers className="w-4 h-4" />
              <span>Salin via Overlay</span>
            </button>

            <button
              onClick={() => onSaveAddress(currentAddress)}
              className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center space-x-1.5 border transition-all ${
                isSaved(currentAddress.id)
                  ? 'bg-amber-50 dark:bg-amber-950/60 border-amber-300 dark:border-amber-800 text-amber-700 dark:text-amber-300'
                  : 'bg-slate-100 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved(currentAddress.id) ? 'fill-current' : ''}`} />
              <span>{isSaved(currentAddress.id) ? 'Tersimpan' : 'Simpan Alamat'}</span>
            </button>

            <button
              onClick={() => onOpenShippingLabel(currentAddress)}
              className="py-2.5 px-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 hover:bg-indigo-100 dark:hover:bg-indigo-900 border border-indigo-200 dark:border-indigo-800 text-indigo-600 dark:text-indigo-300 text-xs font-bold flex items-center justify-center space-x-1.5 transition-all"
            >
              <Tag className="w-3.5 h-3.5" />
              <span>Buat Label Paket</span>
            </button>
          </div>

          {/* Map Section */}
          <InteractiveMap
            latitude={currentAddress.latitude}
            longitude={currentAddress.longitude}
            locationName={`${currentAddress.name} - ${currentAddress.city}`}
          />
        </div>
      )}
    </div>
  );
}
