import { useState, useRef } from 'react';
import { Address, ShippingLabelData } from '../types';
import { Tag, Printer, Download, Sparkles, Check, Truck, AlertTriangle, PackageCheck } from 'lucide-react';

interface ShippingLabelViewProps {
  initialRecipient: Address | null;
}

export default function ShippingLabelView({ initialRecipient }: ShippingLabelViewProps) {
  const [senderName, setSenderName] = useState('Toko Serba Ada Official');
  const [senderPhone, setSenderPhone] = useState('0812-9988-7766');
  const [senderCity, setSenderCity] = useState('Jakarta Selatan');

  const [courier, setCourier] = useState<'JNE' | 'J&T' | 'SiCepat' | 'Shopee Xpress' | 'Pos Indonesia' | 'FedEx' | 'DHL'>('J&T');
  const [serviceType, setServiceType] = useState<'REG' | 'YES/Express' | 'Cargo' | 'Hemat' | 'Same Day'>('REG');
  const [isFragile, setIsFragile] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'NONTUNAI'>('COD');
  const [codAmount, setCodAmount] = useState('145.000');
  const [notes, setNotes] = useState('Mohon titip di satpam jika rumah kosong, barang pecah belah.');

  const recipient = initialRecipient || {
    name: 'Budi Santoso',
    phone: '0812-3456-7890',
    street: 'Jl. Mangga Dua Raya No. 45B',
    rtRw: 'RT 004 / RW 002',
    kelurahan: 'Mangga Dua Selatan',
    kecamatan: 'Sawah Besar',
    city: 'Jakarta Pusat',
    province: 'D.K.I. Jakarta',
    postalCode: '10730',
    country: 'Indonesia',
    landmark: 'Samping Indomaret',
  };

  const labelRef = useRef<HTMLDivElement>(null);

  const trackingNo = `${courier.substring(0, 3).toUpperCase()}${Math.floor(1000000000 + Math.random() * 9000000000)}`;
  const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4 pb-4">
      {/* Settings Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200 dark:border-slate-800 shadow-xs space-y-3">
        <div className="flex items-center space-x-2 text-xs font-bold text-slate-800 dark:text-slate-200">
          <Tag className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
          <span>Pengaturan Label Pengiriman Paket</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {/* Sender */}
          <div className="space-y-2 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700">
            <span className="font-bold text-slate-700 dark:text-slate-300 block">Data Pengirim (Seller)</span>
            <input
              type="text"
              placeholder="Nama Toko / Pengirim"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full bg-white dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
            />
            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                placeholder="No HP Pengirim"
                value={senderPhone}
                onChange={(e) => setSenderPhone(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
              />
              <input
                type="text"
                placeholder="Kota Pengirim"
                value={senderCity}
                onChange={(e) => setSenderCity(e.target.value)}
                className="w-full bg-white dark:bg-slate-800 px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
              />
            </div>
          </div>

          {/* Courier & Options */}
          <div className="space-y-2 bg-slate-50 dark:bg-slate-800/50 p-2.5 rounded-xl border border-slate-200/80 dark:border-slate-700">
            <span className="font-bold text-slate-700 dark:text-slate-300 block">Ekspedisi & Metode</span>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Kurir</label>
                <select
                  value={courier}
                  onChange={(e) => setCourier(e.target.value as any)}
                  className="w-full bg-white dark:bg-slate-800 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
                >
                  <option value="J&T">J&T Express</option>
                  <option value="JNE">JNE Express</option>
                  <option value="SiCepat">SiCepat Ekspres</option>
                  <option value="Shopee Xpress">Shopee Xpress</option>
                  <option value="Pos Indonesia">Pos Indonesia</option>
                  <option value="FedEx">FedEx</option>
                  <option value="DHL">DHL Express</option>
                </select>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-bold block mb-0.5">Layanan</label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value as any)}
                  className="w-full bg-white dark:bg-slate-800 px-2 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 outline-none"
                >
                  <option value="REG">REG (Reguler)</option>
                  <option value="YES/Express">YES / Next Day</option>
                  <option value="Hemat">Hemat / Economy</option>
                  <option value="Same Day">Same Day</option>
                  <option value="Cargo">Cargo</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={isFragile}
                  onChange={(e) => setIsFragile(e.target.checked)}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">Pecah Belah ⚠️</span>
              </label>

              <label className="flex items-center space-x-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.checked ? 'COD' : 'NONTUNAI')}
                  className="rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">Sistem COD 💵</span>
              </label>
            </div>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="w-full py-2.5 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition-all flex items-center justify-center space-x-2"
        >
          <Printer className="w-4 h-4" />
          <span>CETAK / SIMPAN LABEL PAKET (PDF)</span>
        </button>
      </div>

      {/* Visual Shipping Label Card (Print Target) */}
      <div
        ref={labelRef}
        className="bg-white text-slate-900 border-2 border-slate-900 rounded-xl p-4 space-y-3 font-sans shadow-md max-w-md mx-auto select-none print:m-0 print:shadow-none print:border-black"
      >
        {/* Header Courier */}
        <div className="flex items-center justify-between border-b-2 border-slate-900 pb-2.5">
          <div className="flex items-center space-x-2">
            <div className="bg-slate-900 text-white font-black text-lg px-2.5 py-1 rounded tracking-wider">
              {courier}
            </div>
            <div className="text-xs font-extrabold uppercase bg-slate-100 px-2 py-0.5 rounded border border-slate-300">
              {serviceType}
            </div>
          </div>

          <div className="text-right">
            <div className="text-[10px] font-mono text-slate-500">ORDER ID:</div>
            <div className="text-xs font-bold font-mono">{orderId}</div>
          </div>
        </div>

        {/* Barcode Graphic Simulation */}
        <div className="flex flex-col items-center justify-center bg-slate-50 p-2 rounded border border-slate-200">
          <div className="h-10 flex items-center space-x-1">
            {[3,1,2,4,1,3,2,1,4,2,1,3,1,2,3,1,4,2,1,3,2,4,1,3,1,2,3,1,2,4,1].map((w, i) => (
              <div key={i} className={`h-full bg-slate-900 ${w === 1 ? 'w-0.5' : w === 2 ? 'w-1' : w === 3 ? 'w-1.5' : 'w-2'}`} />
            ))}
          </div>
          <div className="text-[11px] font-mono font-bold tracking-widest mt-1 text-slate-800">
            {trackingNo}
          </div>
        </div>

        {/* Sender & Recipient Columns */}
        <div className="grid grid-cols-2 gap-3 text-xs border-y-2 border-slate-900 py-2.5">
          {/* Recipient */}
          <div className="space-y-1">
            <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-0.5">
              PENERIMA (RECIPIENT):
            </div>
            <div className="font-extrabold text-sm">{recipient.name}</div>
            <div className="font-mono font-bold text-slate-800">{recipient.phone}</div>
            <div className="text-[11px] leading-tight font-medium text-slate-800 mt-1">
              {recipient.street}
              {recipient.rtRw && `, ${recipient.rtRw}`}
              {recipient.kelurahan && `, Kel. ${recipient.kelurahan}`}
              {recipient.kecamatan && `, Kec. ${recipient.kecamatan}`}
              , {recipient.city}, {recipient.province}
            </div>
            <div className="font-mono font-black text-xs text-indigo-700 mt-1">
              KODE POS: {recipient.postalCode}
            </div>
          </div>

          {/* Sender */}
          <div className="space-y-1 border-l border-slate-300 pl-3">
            <div className="text-[10px] font-black uppercase tracking-wider text-slate-500 border-b border-slate-200 pb-0.5">
              PENGIRIM (SENDER):
            </div>
            <div className="font-bold">{senderName}</div>
            <div className="font-mono text-slate-700">{senderPhone}</div>
            <div className="text-[11px] text-slate-700">{senderCity}</div>

            {/* Badges */}
            <div className="pt-2 flex flex-col space-y-1">
              {paymentMethod === 'COD' && (
                <div className="bg-red-600 text-white font-black text-xs px-2 py-0.5 rounded text-center tracking-wider">
                  COD: Rp {codAmount}
                </div>
              )}

              {isFragile && (
                <div className="bg-amber-100 text-amber-900 border border-amber-400 font-bold text-[10px] px-1.5 py-0.5 rounded flex items-center justify-center space-x-1">
                  <AlertTriangle className="w-3 h-3 text-amber-600" />
                  <span>BARANG PECAH BELAH</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Notes */}
        <div className="text-[10px] text-slate-600 italic bg-slate-50 p-2 rounded border border-slate-200">
          <span className="font-bold not-italic">Catatan:</span> {notes}
        </div>
      </div>
    </div>
  );
}
