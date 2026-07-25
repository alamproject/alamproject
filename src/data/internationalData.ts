import { CountryCode } from '../types';

export interface CountryMeta {
  code: CountryCode;
  name: string;
  nativeName: string;
  flag: string;
  phonePrefix: string;
  provinces: string[];
  cities: string[];
  streets: string[];
  firstNamesMale: string[];
  firstNamesFemale: string[];
  lastNames: string[];
  postalFormat: string;
  latRange: [number, number];
  lngRange: [number, number];
}

export const COUNTRIES_DATA: Record<CountryCode, CountryMeta> = {
  ID: {
    code: 'ID',
    name: 'Indonesia',
    nativeName: 'Indonesia',
    flag: '🇮🇩',
    phonePrefix: '+62',
    provinces: [
      'D.K.I. Jakarta',
      'Jawa Barat',
      'Jawa Tengah',
      'D.I. Yogyakarta',
      'Jawa Timur',
      'Banten',
      'Bali',
      'Sumatra Utara',
      'Sumatra Barat',
      'Riau',
      'Kepulauan Riau',
      'Sumatra Selatan',
      'Lampung',
      'Kalimantan Timur',
      'Kalimantan Barat',
      'Sulawesi Selatan',
      'Sulawesi Utara',
      'Nusa Tenggara Barat',
      'Papua'
    ],
    cities: [
      'Jakarta Selatan', 'Jakarta Barat', 'Jakarta Pusat', 'Jakarta Timur', 'Jakarta Utara',
      'Bandung', 'Bekasi', 'Bogor', 'Depok', 'Tangerang', 'Tangerang Selatan',
      'Surabaya', 'Semarang', 'Yogyakarta', 'Solo (Surakarta)', 'Malang',
      'Denpasar', 'Medan', 'Palembang', 'Padang', 'Pekanbaru', 'Batam', 'Bandar Lampung',
      'Balikpapan', 'Samarinda', 'Pontianak', 'Makassar', 'Manado', 'Mataram'
    ],
    streets: [
      'Jl. Sudirman', 'Jl. Gatot Subroto', 'Jl. Asia Afrika', 'Jl. Diponegoro',
      'Jl. Ahmad Yani', 'Jl. Raden Intan', 'Jl. Pahlawan', 'Jl. Gajah Mada',
      'Jl. Hayam Wuruk', 'Jl. Malioboro', 'Jl. R.E. Martadinata', 'Jl. M.H. Thamrin',
      'Jl. Pemuda', 'Jl. Veteran', 'Jl. Cenderawasih', 'Jl. Anggrek Raya',
      'Jl. Merdeka Utama', 'Jl. Flamboyan Indah', 'Jl. Kebon Jeruk', 'Jl. Raya Bogor'
    ],
    firstNamesMale: [
      'Budi', 'Rizky', 'Ahmad', 'Aditya', 'Eko', 'Bayu', 'Fajar', 'Diki', 'Gilang',
      'Hendra', 'Irfan', 'Joko', 'Kevin', 'Lutfi', 'Muhammad', 'Nugroho', 'Pratama',
      'Rahmat', 'Satria', 'Taufik', 'Wahyu', 'Yudi', 'Zaenal'
    ],
    firstNamesFemale: [
      'Siti', 'Dewi', 'Rina', 'Putri', 'Anisa', 'Ayu', 'Bella', 'Citra', 'Diah',
      'Eka', 'Fitri', 'Gita', 'Indah', 'Lestari', 'Maya', 'Nabila', 'Nurmala',
      'Rahma', 'Sari', 'Tania', 'Wulan', 'Yulia', 'Zahra'
    ],
    lastNames: [
      'Santoso', 'Pratama', 'Setiawan', 'Wijaya', 'Kusuma', 'Saputra', 'Hidayat',
      'Nugraha', 'Syahputra', 'Wibowo', 'Firmansyah', 'Ginting', 'Siregar', 'Subagyo',
      'Purnama', 'Wahyudi', 'Utamo', 'Kurniawan', 'Ramadhan', 'Laksana'
    ],
    postalFormat: '#####',
    latRange: [-6.2088, -6.1751],
    lngRange: [106.8229, 106.8650]
  }
};

