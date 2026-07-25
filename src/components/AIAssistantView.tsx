import { useState } from 'react';
import { Address } from '../types';
import { generateAIAddress } from '../services/addressGenerator';
import CopyOverlayModal from './CopyOverlayModal';
import CopyToastNotification from './CopyToastNotification';
import { 
  Sparkles, 
  Send, 
  Copy, 
  Check, 
  Bookmark, 
  MapPin, 
  Layers,
  Bot,
  RefreshCw
} from 'lucide-react';

interface AIAssistantViewProps {
  onSaveAddress: (address: Address) => void;
  isSaved: (id: string) => boolean;
}

export default function AIAssistantView({ onSaveAddress, isSaved }: AIAssistantViewProps) {
  const [promptText, setPromptText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [generatedAddress, setGeneratedAddress] = useState<Address | null>(null);
  const [copied, setCopied] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isOverlayOpen, setIsOverlayOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const samplePrompts = [
    'Buatkan alamat perkantoran di SCBD Jakarta dekat MRT',
    'Buatkan alamat villa di Seminyak Bali',
    'Buatkan alamat rumah di kawasan Malioboro Yogyakarta',
    'Buatkan alamat ruko toko di Surabaya Barat',
    'Buatkan alamat perumahan di Dago Bandung',
  ];

  const handleGenerateAI = async (textToUse?: string) => {
    const query = textToUse || promptText;
    if (!query.trim()) return;

    setIsLoading(true);
    setErrorMessage(null);

    try {
      const result = await generateAIAddress(query, 'ID');
      setGeneratedAddress(result);
    } catch (err: any) {
      setErrorMessage('Gagal memproses prompt AI. Menggunakan generator offline.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyFullAddress = () => {
    if (!generatedAddress) return;
    navigator.clipboard.writeText(generatedAddress.shippingFormat);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4 pb-4">
      {/* AI Card Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-4 shadow-md border border-indigo-800/50 space-y-3">
        <div className="flex items-center space-x-2.5">
          <div className="w-10 h-10 rounded-xl bg-indigo-600/80 border border-indigo-400/40 flex items-center justify-center text-amber-300 shadow-inner">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-extrabold text-sm flex items-center space-x-1.5">
              <span>Gemini AI Smart Address Prompter</span>
              <span className="bg-amber-400 text-slate-950 text-[9px] font-black px-1.5 py-0.5 rounded-full">
                AI Powered
              </span>
            </h2>
            <p className="text-xs text-indigo-200">
              Ketikkan spesifikasi alamat apa saja secara bebas dalam Bahasa Indonesia / Inggris
            </p>
          </div>
        </div>

        {/* Input Box */}
        <div className="space-y-2">
          <div className="relative">
            <textarea
              rows={2}
              placeholder="Contoh: Buatkan alamat kantor fiktif di Jakarta Selatan yang dekat dengan stasiun kereta..."
              value={promptText}
              onChange={(e) => setPromptText(e.target.value)}
              className="w-full bg-slate-800/90 border border-indigo-700/60 rounded-xl p-3 text-xs text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button
              onClick={() => handleGenerateAI()}
              disabled={isLoading || !promptText.trim()}
              className="absolute right-2.5 bottom-3 p-2 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-50 text-slate-950 font-bold text-xs transition-all flex items-center space-x-1 shadow-sm"
            >
              {isLoading ? (
                <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
              ) : (
                <>
                  <span>Proses</span>
                  <Send className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {/* Quick Sample Chips */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-indigo-300 uppercase tracking-wider block">
              Contoh Prompt Cepat:
            </span>
            <div className="flex items-center space-x-1.5 overflow-x-auto no-scrollbar py-0.5">
              {samplePrompts.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setPromptText(p);
                    handleGenerateAI(p);
                  }}
                  className="bg-indigo-900/80 hover:bg-indigo-800 border border-indigo-700/60 text-indigo-200 hover:text-white px-2.5 py-1 rounded-xl text-[11px] whitespace-nowrap transition-colors"
                >
                  ⚡ {p}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {errorMessage && (
        <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200 text-xs">
          {errorMessage}
        </div>
      )}

      {/* Toast Notification */}
      <CopyToastNotification
        message={toastMessage}
        onClose={() => setToastMessage(null)}
      />

      {/* Copy Overlay Format Modal */}
      <CopyOverlayModal
        address={generatedAddress}
        isOpen={isOverlayOpen}
        onClose={() => setIsOverlayOpen(false)}
        onCopySuccess={(fmtTitle) => {
          setToastMessage(`Format "${fmtTitle}" disalin!`);
          setTimeout(() => setToastMessage(null), 2200);
        }}
      />

      {/* Generated Result Card */}
      {generatedAddress && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 space-y-3 shadow-xs animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2.5">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400 flex items-center space-x-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Hasil Alamat AI (Indonesia 🇮🇩)</span>
              </span>
            </div>
            <div className="flex items-center space-x-1">
              <button
                onClick={() => onSaveAddress(generatedAddress)}
                className={`p-1.5 rounded-lg text-xs font-semibold flex items-center space-x-1 ${
                  isSaved(generatedAddress.id)
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{isSaved(generatedAddress.id) ? 'Tersimpan' : 'Simpan'}</span>
              </button>
            </div>
          </div>

          <div className="space-y-1.5 text-xs">
            <div className="font-extrabold text-slate-900 dark:text-white text-sm">
              {generatedAddress.name} ({generatedAddress.phone})
            </div>
            <div className="text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
              {generatedAddress.fullAddress}
            </div>
            {generatedAddress.landmark && (
              <div className="text-slate-500 dark:text-slate-400 text-[11px] italic">
                Patokan: {generatedAddress.landmark}
              </div>
            )}
          </div>

          {/* Dedicated Alamat Saja Button */}
          <div className="flex items-center gap-2 pt-1">
            <button
              onClick={() => {
                const text = generatedAddress.addressOnly || `${generatedAddress.street}, ${generatedAddress.rtRw}, Kel. ${generatedAddress.kelurahan}, Kec. ${generatedAddress.kecamatan}${generatedAddress.landmark ? ` (Patokan: ${generatedAddress.landmark})` : ''}`;
                navigator.clipboard.writeText(text);
                setToastMessage('Alamat saja (tanpa kota & provinsi) disalin!');
                setTimeout(() => setToastMessage(null), 2200);
              }}
              className="flex-1 py-2 px-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm transition-all active:scale-95"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>Salin Alamat Saja (Tanpa Kota/Prov)</span>
            </button>

            <button
              onClick={() => setIsOverlayOpen(true)}
              className="py-2 px-3 bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95"
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Overlay Format</span>
            </button>
          </div>

          <div className="bg-slate-900 text-slate-200 p-3 rounded-xl font-mono text-xs relative">
            <pre className="whitespace-pre-wrap">{generatedAddress.shippingFormat}</pre>
            <button
              onClick={copyFullAddress}
              className="absolute top-2 right-2 bg-indigo-600 hover:bg-indigo-500 text-white px-2.5 py-1 rounded-lg text-[10px] font-bold flex items-center space-x-1"
            >
              {copied ? <Check className="w-3 h-3 text-emerald-300" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Tersalin' : 'Salin Paket'}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
