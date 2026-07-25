import { useState } from 'react';
import { Address } from '../types';
import { 
  X, 
  Copy, 
  Check, 
  MapPin, 
  Package, 
  User, 
  FileText, 
  Sparkles, 
  Layers, 
  Building2, 
  ShieldCheck,
  Smartphone
} from 'lucide-react';

interface CopyOverlayModalProps {
  address: Address | null;
  isOpen: boolean;
  onClose: () => void;
  onCopySuccess?: (formatName: string) => void;
}

export default function CopyOverlayModal({
  address,
  isOpen,
  onClose,
  onCopySuccess
}: CopyOverlayModalProps) {
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);

  if (!isOpen || !address) return null;

  // Build the "Alamat Saja" format explicitly without city and province
  const addressOnlyText = address.addressOnly || 
    `${address.street}${address.rtRw ? `, ${address.rtRw}` : ''}${address.kelurahan ? `, Kel. ${address.kelurahan}` : ''}${address.kecamatan ? `, Kec. ${address.kecamatan}` : ''}${address.landmark ? ` (Patokan: ${address.landmark})` : ''}`;

  const copyFormats = [
    {
      id: 'address_only',
      title: 'Alamat Saja (Tanpa Kota & Provinsi)',
      badge: 'Rekomendasi Form Olshop',
      icon: MapPin,
      color: 'bg-emerald-500',
      textColor: 'text-emerald-700 dark:text-emerald-300',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/50',
      borderColor: 'border-emerald-200 dark:border-emerald-800',
      text: addressOnlyText,
      description: 'Khusus untuk di-paste pada kolom "Alamat Jalan" di Shopee, Tokopedia, TikTok Shop, dll.'
    },
    {
      id: 'full_shipping',
      title: 'Format Lengkap Paket Pengiriman',
      badge: 'Resi / Chat Olshop',
      icon: Package,
      color: 'bg-indigo-500',
      textColor: 'text-indigo-700 dark:text-indigo-300',
      bgColor: 'bg-indigo-50 dark:bg-indigo-950/50',
      borderColor: 'border-indigo-200 dark:border-indigo-800',
      text: address.shippingFormat,
      description: 'Lengkap dengan nama penerima, nomor telepon, alamat saja, kota, provinsi, dan kode pos.'
    },
    {
      id: 'recipient_info',
      title: 'Nama Penerima & No HP',
      badge: 'Kontak',
      icon: User,
      color: 'bg-blue-500',
      textColor: 'text-blue-700 dark:text-blue-300',
      bgColor: 'bg-blue-50 dark:bg-blue-950/50',
      borderColor: 'border-blue-200 dark:border-blue-800',
      text: `${address.name} (${address.phone})`,
      description: 'Hanya informasi kontak penerima.'
    },
    {
      id: 'single_line',
      title: 'Satu Baris Lengkap',
      badge: 'Standard 1-Line',
      icon: FileText,
      color: 'bg-purple-500',
      textColor: 'text-purple-700 dark:text-purple-300',
      bgColor: 'bg-purple-50 dark:bg-purple-950/50',
      borderColor: 'border-purple-200 dark:border-purple-800',
      text: address.fullAddress,
      description: 'Format alamat memanjang 1 baris beserta kota & kode pos.'
    },
    {
      id: 'city_prov_pos',
      title: 'Kota, Provinsi & Kode Pos',
      badge: 'Dropdown Auto',
      icon: Building2,
      color: 'bg-amber-500',
      textColor: 'text-amber-700 dark:text-amber-300',
      bgColor: 'bg-amber-50 dark:bg-amber-950/50',
      borderColor: 'border-amber-200 dark:border-amber-800',
      text: `${address.city}, ${address.province} ${address.postalCode}`,
      description: 'Khusus bagian wilayah administratif.'
    }
  ];

  const handleCopy = (text: string, formatId: string, formatTitle: string) => {
    navigator.clipboard.writeText(text);
    setCopiedFormat(formatId);
    if (onCopySuccess) {
      onCopySuccess(formatTitle);
    }
    setTimeout(() => {
      setCopiedFormat(null);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-lg max-h-[90vh] bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden animate-scale-up">
        {/* Modal Header */}
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 p-4 text-white flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="w-9 h-9 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
              <Layers className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-extrabold text-sm sm:text-base flex items-center gap-1.5">
                Pilih Format Salin Alamat
                <span className="text-[10px] bg-white/20 px-2 py-0.5 rounded-full font-mono">
                  OVERLAY
                </span>
              </h3>
              <p className="text-xs text-emerald-100 opacity-90">
                Penerima: <span className="font-bold">{address.name}</span>
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 bg-white/10 hover:bg-white/20 rounded-xl transition-colors text-white"
            title="Tutup Modal Format Salin"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 overflow-y-auto space-y-3">
          <div className="bg-amber-50 dark:bg-amber-950/40 p-3 rounded-2xl border border-amber-200 dark:border-amber-800 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Tips Form Toko Online / Olshop:</p>
              <p className="text-[11px] opacity-90 mt-0.5">
                Pilih <strong className="underline">Alamat Saja (Tanpa Kota & Provinsi)</strong> jika aplikasi marketplace Anda sudah menyediakan dropdown Pilihan Kota dan Provinsi secara terpisah.
              </p>
            </div>
          </div>

          {copyFormats.map((fmt) => {
            const Icon = fmt.icon;
            const isCopied = copiedFormat === fmt.id;

            return (
              <div
                key={fmt.id}
                className={`p-3.5 rounded-2xl border transition-all ${fmt.bgColor} ${fmt.borderColor} hover:shadow-md`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center space-x-2">
                    <div className={`p-1.5 rounded-lg ${fmt.color} text-white`}>
                      <Icon className="w-3.5 h-3.5" />
                    </div>
                    <span className={`font-extrabold text-xs sm:text-sm ${fmt.textColor}`}>
                      {fmt.title}
                    </span>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300">
                    {fmt.badge}
                  </span>
                </div>

                <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-2 leading-tight">
                  {fmt.description}
                </p>

                {/* Text Box */}
                <div className="bg-white dark:bg-slate-900 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-800 dark:text-slate-200 whitespace-pre-wrap break-words leading-relaxed">
                  {fmt.text}
                </div>

                {/* Copy Button */}
                <div className="mt-2.5 flex justify-end">
                  <button
                    onClick={() => handleCopy(fmt.text, fmt.id, fmt.title)}
                    className={`py-2 px-4 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all shadow-xs ${
                      isCopied
                        ? 'bg-emerald-600 text-white'
                        : 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-white'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="w-4 h-4 text-emerald-200" />
                        <span>Format Tersalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Salin Format Ini</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Footer */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="text-[11px]">🇮🇩 Khusus Format Alamat Indonesia</span>
          <button
            onClick={onClose}
            className="px-3 py-1.5 bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 rounded-xl font-bold text-slate-700 dark:text-slate-200 transition-colors"
          >
            Selesai
          </button>
        </div>
      </div>
    </div>
  );
}
