export interface RegionData {
  province: string;
  cities: {
    name: string;
    kecamatan: {
      name: string;
      kelurahan: {
        name: string;
        postalCode: string;
      }[];
    }[];
  }[];
}

export const INDONESIA_REGIONS: RegionData[] = [
  {
    province: 'D.K.I. Jakarta',
    cities: [
      {
        name: 'Jakarta Selatan',
        kecamatan: [
          {
            name: 'Kebayoran Baru',
            kelurahan: [
              { name: 'Senayan', postalCode: '12190' },
              { name: 'Pulo', postalCode: '12160' },
              { name: 'Melawai', postalCode: '12160' },
              { name: 'Gandaria Utara', postalCode: '12140' },
            ]
          },
          {
            name: 'Cilandak',
            kelurahan: [
              { name: 'Cilandak Barat', postalCode: '12430' },
              { name: 'Pondok Labu', postalCode: '12450' },
              { name: 'Lebak Bulus', postalCode: '12440' },
            ]
          },
          {
            name: 'Pancoran',
            kelurahan: [
              { name: 'Kalibata', postalCode: '12740' },
              { name: 'Duren Tiga', postalCode: '12760' },
              { name: 'Pengadegan', postalCode: '12770' },
            ]
          }
        ]
      },
      {
        name: 'Jakarta Pusat',
        kecamatan: [
          {
            name: 'Menteng',
            kelurahan: [
              { name: 'Menteng', postalCode: '10310' },
              { name: 'Cikini', postalCode: '10330' },
              { name: 'Pegangsaan', postalCode: '10320' },
            ]
          },
          {
            name: 'Tanah Abang',
            kelurahan: [
              { name: 'Karet Tengsin', postalCode: '10220' },
              { name: 'Gelora', postalCode: '10270' },
              { name: 'Kebon Kacang', postalCode: '10240' },
            ]
          }
        ]
      },
      {
        name: 'Jakarta Barat',
        kecamatan: [
          {
            name: 'Kebon Jeruk',
            kelurahan: [
              { name: 'Kebon Jeruk', postalCode: '11530' },
              { name: 'Kedoya Selatan', postalCode: '11520' },
              { name: 'Duri Kepa', postalCode: '11510' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'Jawa Barat',
    cities: [
      {
        name: 'Kota Bandung',
        kecamatan: [
          {
            name: 'Coblong',
            kelurahan: [
              { name: 'Dago', postalCode: '40135' },
              { name: 'Lebak Siliwangi', postalCode: '40132' },
              { name: 'Sadang Serang', postalCode: '40133' },
            ]
          },
          {
            name: 'Sumur Bandung',
            kelurahan: [
              { name: 'Braga', postalCode: '40111' },
              { name: 'Kebon Pisang', postalCode: '40112' },
            ]
          }
        ]
      },
      {
        name: 'Kota Bekasi',
        kecamatan: [
          {
            name: 'Bekasi Barat',
            kelurahan: [
              { name: 'Kranji', postalCode: '17135' },
              { name: 'Kota Baru', postalCode: '17133' },
            ]
          },
          {
            name: 'Bekasi Selatan',
            kelurahan: [
              { name: 'Pekayon Jaya', postalCode: '17148' },
              { name: 'Jatibening', postalCode: '17412' },
            ]
          }
        ]
      },
      {
        name: 'Kota Bogor',
        kecamatan: [
          {
            name: 'Bogor Tengah',
            kelurahan: [
              { name: 'Paledang', postalCode: '16122' },
              { name: 'Babakan', postalCode: '16128' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'Jawa Tengah',
    cities: [
      {
        name: 'Kota Semarang',
        kecamatan: [
          {
            name: 'Semarang Selatan',
            kelurahan: [
              { name: 'Pleburan', postalCode: '50241' },
              { name: 'Wonodri', postalCode: '50242' },
            ]
          }
        ]
      },
      {
        name: 'Kota Surakarta (Solo)',
        kecamatan: [
          {
            name: 'Banjarsari',
            kelurahan: [
              { name: 'Manahan', postalCode: '57139' },
              { name: 'Kestalan', postalCode: '57133' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'D.I. Yogyakarta',
    cities: [
      {
        name: 'Kota Yogyakarta',
        kecamatan: [
          {
            name: 'Gondomanan',
            kelurahan: [
              { name: 'Prawirodirjan', postalCode: '55121' },
              { name: 'Ngupasan', postalCode: '55122' },
            ]
          },
          {
            name: 'Danurejan',
            kelurahan: [
              { name: 'Bausasran', postalCode: '55211' },
              { name: 'Suryatmajan', postalCode: '55213' },
            ]
          }
        ]
      },
      {
        name: 'Kabupaten Sleman',
        kecamatan: [
          {
            name: 'Depok',
            kelurahan: [
              { name: 'Caturtunggal', postalCode: '55281' },
              { name: 'Condongcatur', postalCode: '55283' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'Jawa Timur',
    cities: [
      {
        name: 'Kota Surabaya',
        kecamatan: [
          {
            name: 'Gubeng',
            kelurahan: [
              { name: 'Gubeng', postalCode: '60281' },
              { name: 'Air Langga', postalCode: '60286' },
            ]
          },
          {
            name: 'Tegalsari',
            kelurahan: [
              { name: 'Wonorejo', postalCode: '60263' },
              { name: 'Kedungdoro', postalCode: '60261' },
            ]
          }
        ]
      },
      {
        name: 'Kota Malang',
        kecamatan: [
          {
            name: 'Lowokwaru',
            kelurahan: [
              { name: 'Jatimulyo', postalCode: '65141' },
              { name: 'Mojolangu', postalCode: '65142' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'Bali',
    cities: [
      {
        name: 'Kota Denpasar',
        kecamatan: [
          {
            name: 'Denpasar Selatan',
            kelurahan: [
              { name: 'Sanur', postalCode: '80228' },
              { name: 'Panjer', postalCode: '80225' },
              { name: 'Sidakarya', postalCode: '80224' },
            ]
          }
        ]
      },
      {
        name: 'Kabupaten Badung',
        kecamatan: [
          {
            name: 'Kuta Utara',
            kelurahan: [
              { name: 'Canggu', postalCode: '80361' },
              { name: 'Kerobokan', postalCode: '80361' },
              { name: 'Tibubeneng', postalCode: '80361' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'Sumatra Utara',
    cities: [
      {
        name: 'Kota Medan',
        kecamatan: [
          {
            name: 'Medan Baru',
            kelurahan: [
              { name: 'Padang Bulan', postalCode: '20155' },
              { name: 'Babura', postalCode: '20154' },
            ]
          }
        ]
      }
    ]
  },
  {
    province: 'Sulawesi Selatan',
    cities: [
      {
        name: 'Kota Makassar',
        kecamatan: [
          {
            name: 'Panakkukang',
            kelurahan: [
              { name: 'Masale', postalCode: '90231' },
              { name: 'Karampuang', postalCode: '90231' },
            ]
          }
        ]
      }
    ]
  }
];

export const MALE_FIRST_NAMES_ID = [
  'Budi', 'Ahmad', 'Rizky', 'Muhammad', 'Aditya', 'Eko', 'Bayu', 'Fajar', 
  'Hendra', 'Agus', 'Dicky', 'Aris', 'Dwi', 'Giri', 'Indra', 'Joko', 'Kevin',
  'Lutfi', 'Mahendra', 'Naufal', 'Pratama', 'Rafi', 'Satria', 'Tri', 'Wahyu',
  'Yudi', 'Zulham', 'Andi', 'Rian', 'Fikri', 'Bagus', 'Irfan', 'Bambang'
];

export const FEMALE_FIRST_NAMES_ID = [
  'Siti', 'Ayu', 'Rina', 'Dewi', 'Fitri', 'Nur', 'Indah', 'Novi', 'Maya',
  'Laras', 'Nabila', 'Putri', 'Rahma', 'Sari', 'Tri', 'Utami', 'Wulan',
  'Yulia', 'Zahra', 'Anisa', 'Citra', 'Diah', 'Eka', 'Gita', 'Hani',
  'Intan', 'Kartika', 'Lestari', 'Megawati', 'Nadia', 'Pratiwi', 'Rini'
];

export const LAST_NAMES_ID = [
  'Santoso', 'Pratama', 'Wibowo', 'Hidayat', 'Kusuma', 'Saputra', 'Setiawan',
  'Kurniawan', 'Nugroho', 'Wijaya', 'Siregar', 'Nasuha', 'Harahap', 'Nasution',
  'Permana', 'Utama', 'Arifin', 'Firmansyah', 'Ginting', 'Sembiring', 'Lubis',
  'Mulyadi', 'Raharjo', 'Syahputra', 'Tanjung', 'Wicaksono', 'Yulianto'
];

export const STREET_NAMES_ID = [
  'Jl. Jenderal Sudirman', 'Jl. MH Thamrin', 'Jl. Gatot Subroto', 'Jl. HR Rasuna Said',
  'Jl. Asia Afrika', 'Jl. Diponegoro', 'Jl. Gajah Mada', 'Jl. Hayam Wuruk',
  'Jl. Kebon Jeruk Raya', 'Jl. Radio Dalam', 'Jl. Kemang Raya', 'Jl. Panglima Polim',
  'Jl. Raya Bogor', 'Jl. Margonda Raya', 'Jl. Ahmad Yani', 'Jl. Pemuda',
  'Jl. Pahlawan', 'Jl. Veteran', 'Jl. Malioboro', 'Jl. Solo', 'Jl. Kaliurang',
  'Jl. Dipati Ukur', 'Jl. R.E. Martadinata', 'Jl. Prof. Dr. Soepomo', 'Jl. Pajajaran'
];

export const HOUSING_COMPLEXES_ID = [
  'Komp. Permata Hijau', 'Perum. Bumi Serpong Damai', 'Komp. Pondok Indah',
  'Perum. Graha Raya', 'Komp. Bintaro Jaya', 'Perum. Kota Wisata',
  'Perum. Grand Galaxy', 'Komp. Taman Anggrek', 'Perum. Puri Indah',
  'Komp. Bukit Palma', 'Griya Asri', 'Perum. Citra Land'
];

export const APARTMENTS_ID = [
  'Apartemen Sudirman Suites', 'Apartemen Taman Rasuna', 'Apartemen Kalibata City',
  'Apartemen Green Pramuka', 'Apartemen Podomoro City', 'Apartemen Cervino Village',
  'Apartemen Silkwood Residence', 'Apartemen Grand Dhika City'
];

export const LANDMARKS_ID = [
  'Dekat Indomaret Fresh', 'Samping Alfamart 24 Jam', 'Depan Masjid Al-Ikhlas',
  'Seberang Puskesmas Kecamatan', 'Samping Lapangan Bulutangkis', 'Seberang Pos Ronda',
  'Dekat SD Negeri 01', 'Belakang Kantor Kelurahan', 'Dekat Bank BCA Branch',
  'Dekat Halte Busway/Trans', 'Sebelah Warung Makan Sederhana', 'Dekat Gapura Masuk RT 03'
];
