import { Address, AddressType, FilterOptions, CountryCode } from '../types';
import { 
  INDONESIA_REGIONS, 
  MALE_FIRST_NAMES_ID, 
  FEMALE_FIRST_NAMES_ID, 
  LAST_NAMES_ID, 
  STREET_NAMES_ID, 
  HOUSING_COMPLEXES_ID, 
  APARTMENTS_ID, 
  LANDMARKS_ID 
} from '../data/indonesiaData';
import { COUNTRIES_DATA } from '../data/internationalData';

function getRandomElement<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function formatNumberPattern(pattern: string): string {
  return pattern.replace(/#/g, () => getRandomInt(0, 9).toString())
                .replace(/\?/g, () => String.fromCharCode(65 + getRandomInt(0, 25)));
}

export function generateSingleAddress(options: FilterOptions): Address {
  const { gender = 'all', addressType = 'residential', province: targetProvince } = options;

  // Determine Gender
  const actualGender: 'male' | 'female' = gender === 'all' ? (Math.random() > 0.5 ? 'male' : 'female') : gender;

  // Generate Indonesia Address
  const firstNameList = actualGender === 'male' ? MALE_FIRST_NAMES_ID : FEMALE_FIRST_NAMES_ID;
  const name = `${getRandomElement(firstNameList)} ${getRandomElement(LAST_NAMES_ID)}`;

  // Phone Number format: 0812-xxxx-xxxx or +62 813-xxxx-xxxx
  const prefix = getRandomElement(['0812', '0813', '0821', '0852', '0857', '0878', '0896', '0882', '0838', '0858']);
  const phone = `${prefix}-${getRandomInt(1000, 9999)}-${getRandomInt(1000, 9999)}`;

  // Pick Region
  let region = INDONESIA_REGIONS.find(r => targetProvince && r.province.toLowerCase().includes(targetProvince.toLowerCase()));
  if (!region) {
    region = getRandomElement(INDONESIA_REGIONS);
  }

  const city = getRandomElement(region.cities);
  const kecamatan = getRandomElement(city.kecamatan);
  const kelurahan = getRandomElement(kecamatan.kelurahan);

  // Pick Street / Building
  const actualAddressType: AddressType = addressType === 'all' ? getRandomElement(['residential', 'office', 'shop', 'apartment', 'village']) : addressType;

  let street = '';
  let buildingNo = `No. ${getRandomInt(1, 150)}${Math.random() > 0.7 ? 'B' : ''}`;
  let rtRw = `RT 00${getRandomInt(1, 9)} / RW 00${getRandomInt(1, 9)}`;

  if (actualAddressType === 'apartment') {
    street = `${getRandomElement(APARTMENTS_ID)}, Lt. ${getRandomInt(1, 28)} Unit ${getRandomElement(['A', 'B', 'C', 'D'])}-${getRandomInt(101, 999)}, ${getRandomElement(STREET_NAMES_ID)}`;
  } else if (actualAddressType === 'office') {
    street = `Gedung Menara ${getRandomElement(['Gading', 'Kencana', 'Mandiri', 'Prima', 'BTPN', 'Sinar Mas'])}, Lt. ${getRandomInt(2, 20)}, ${getRandomElement(STREET_NAMES_ID)}`;
  } else if (actualAddressType === 'shop') {
    street = `Ruko ${getRandomElement(['Permata', 'Mutiara', 'Mas', 'Puri', 'Gading', 'Kencana'])}, Blok ${getRandomElement(['A', 'B', 'C', 'D', 'E'])} ${buildingNo}, ${getRandomElement(STREET_NAMES_ID)}`;
  } else if (actualAddressType === 'village') {
    street = `Dusun ${getRandomElement(['Krajan', 'Kebon', 'Tanjung', 'Suka Murni', 'Tegal', 'Sido Mulyo'])}, Gang ${getRandomElement(['Mawar', 'Melati', 'Anggrek', 'Kamboja', 'Dahlia'])} ${buildingNo}`;
    rtRw = `RT 00${getRandomInt(1, 5)} / RW 00${getRandomInt(1, 3)}`;
  } else {
    // Residential
    const isComplex = Math.random() > 0.4;
    if (isComplex) {
      street = `${getRandomElement(HOUSING_COMPLEXES_ID)}, Jl. ${getRandomElement(['Mawar', 'Melati', 'Cendana', 'Pinus', 'Cempaka', 'Bougainvillea'])} ${buildingNo}`;
    } else {
      street = `${getRandomElement(STREET_NAMES_ID)} ${buildingNo}`;
    }
  }

  const landmark = getRandomElement(LANDMARKS_ID);

  // Random Lat Lng centered around Indonesia
  const lat = Number((-6.15 - Math.random() * 0.2).toFixed(6));
  const lng = Number((106.78 + Math.random() * 0.25).toFixed(6));

  const fullAddress = `${street}, ${rtRw}, Kel. ${kelurahan.name}, Kec. ${kecamatan.name}, ${city.name}, ${region.province} ${kelurahan.postalCode}`;
  
  const addressOnly = `${street}, ${rtRw}, Kel. ${kelurahan.name}, Kec. ${kecamatan.name}${landmark ? ` (Patokan: ${landmark})` : ''}`;

  const shippingFormat = `Penerima: ${name} (${phone})
Alamat Saja: ${addressOnly}
Kota: ${city.name}
Provinsi: ${region.province}
Kode Pos: ${kelurahan.postalCode}`;

  return {
    id: 'addr_' + Math.random().toString(36).substr(2, 9),
    name,
    gender: actualGender,
    phone,
    street,
    buildingNo,
    rtRw,
    kelurahan: kelurahan.name,
    kecamatan: kecamatan.name,
    city: city.name,
    province: region.province,
    postalCode: kelurahan.postalCode,
    country: 'Indonesia',
    countryCode: 'ID',
    landmark,
    addressType: actualAddressType,
    latitude: lat,
    longitude: lng,
    fullAddress,
    shippingFormat,
    addressOnly,
    createdAt: new Date().toISOString()
  };
}

export function generateBatchAddresses(count: number, options: FilterOptions): Address[] {
  const result: Address[] = [];
  for (let i = 0; i < count; i++) {
    result.push(generateSingleAddress(options));
  }
  return result;
}

// Call Gemini AI Endpoint for custom prompts
export async function generateAIAddress(promptText: string, countryCode: CountryCode = 'ID'): Promise<Address> {
  try {
    const res = await fetch('/api/generate-address', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ prompt: promptText, countryCode })
    });

    if (!res.ok) {
      throw new Error('Gagal menghubungi AI Server');
    }

    const data = await res.json();
    if (data.address) {
      return {
        ...data.address,
        id: 'ai_' + Math.random().toString(36).substr(2, 9),
        isAiGenerated: true,
        createdAt: new Date().toISOString()
      };
    }
    throw new Error('Format respon AI tidak valid');
  } catch (err) {
    console.warn('Fallback to local offline generator due to AI error:', err);
    // Graceful fallback to offline generator with prompt keywords applied
    const fallback = generateSingleAddress({ countryCode, gender: 'all', addressType: 'all' });
    fallback.landmark = `(AI Prompt: "${promptText.slice(0, 30)}...")`;
    return fallback;
  }
}
