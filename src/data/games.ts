export interface Game {
  id: string;
  name: string;
  image: string;
  developer: string;
  fields: {
    id: string;
    label: string;
    placeholder: string;
    type: 'text' | 'number';
  }[];
  items: {
    id: string;
    name: string;
    price: number;
    originalPrice?: number;
    icon?: string;
    isBestSeller?: boolean;
    rewards?: number;
  }[];
}

export const games: Game[] = [
  {
    id: 'mobile-legends',
    name: 'Mobile Legends',
    developer: 'Moonton',
    image: 'https://image2url.com/r2/bucket1/images/1775995924275-e8997752-6cd8-4ece-b5cb-ee015869e5e8.jpg',
    fields: [
      { id: 'userId', label: 'User ID', placeholder: 'Masukkan User ID', type: 'number' },
      { id: 'zoneId', label: 'Zone ID', placeholder: 'Masukkan Zone ID', type: 'number' },
    ],
    items: [
      { id: 'ml-1', name: '5 Diamonds', price: 901, originalPrice: 1802 },
      { id: 'ml-2', name: '12 Diamonds', price: 1802, originalPrice: 2973, isBestSeller: true, rewards: 9 },
      { id: 'ml-3', name: '50 Diamonds', price: 7207, originalPrice: 11261 },
      { id: 'ml-4', name: '70 Diamonds', price: 9009, originalPrice: 13514 },
      { id: 'ml-5', name: '140 Diamonds', price: 18018, originalPrice: 27027 },
      { id: 'ml-6', name: '355 Diamonds', price: 45045, originalPrice: 67568, isBestSeller: true, rewards: 225 },
      { id: 'ml-7', name: '720 Diamonds', price: 90090, originalPrice: 135135 },
      { id: 'ml-8', name: '1450 Diamonds', price: 180180, originalPrice: 270270 },
      { id: 'ml-9', name: '2180 Diamonds', price: 270270, originalPrice: 405405 },
      { id: 'ml-10', name: '3640 Diamonds', price: 450450, originalPrice: 630631 },
      { id: 'ml-11', name: '7290 Diamonds', price: 900901 },
      { id: 'ml-12', name: '36500 Diamonds', price: 4504505 },
      { id: 'ml-13', name: '73100 Diamonds', price: 9009009 },
    ],
  },
  {
    id: 'free-fire',
    name: 'Free Fire',
    developer: 'Garena',
    image: 'https://image2url.com/r2/bucket1/images/1775995743850-2632aad8-b166-4050-8cb4-0898b6eb71ae.jpg',
    fields: [
      { id: 'userId', label: 'Player ID', placeholder: 'Masukkan Player ID', type: 'number' },
    ],
    items: [
      { id: 'ff-1', name: '3 Diamonds', price: 1171, originalPrice: 1300, rewards: 5 },
      { id: 'ff-2', name: '5 Diamonds', price: 1423, originalPrice: 1575, isBestSeller: true, rewards: 7 },
      { id: 'ff-3', name: '12 Diamonds (11 + 1 Bonus)', price: 3323, originalPrice: 5000, rewards: 16 },
      { id: 'ff-4', name: '19 Diamonds (17 + 2 Bonus)', price: 5223, originalPrice: 5775, rewards: 26 },
      { id: 'ff-5', name: '28 Diamonds (25 + 3 Bonus)', price: 7600, originalPrice: 11450, rewards: 38 },
      { id: 'ff-6', name: '44 Diamonds (40 + 4 Bonus)', price: 11400, originalPrice: 12600, rewards: 57 },
      { id: 'ff-7', name: '59 Diamonds (53 + 6 Bonus)', price: 15200, originalPrice: 22900, rewards: 76 },
      { id: 'ff-8', name: '85 Diamonds (77 + 8 Bonus)', price: 21850, originalPrice: 32900, rewards: 109 },
      { id: 'ff-9', name: '170 Diamonds (154 + 16 Bonus)', price: 43700, originalPrice: 65800, rewards: 218 },
      { id: 'ff-10', name: '240 Diamonds (217 + 23 Bonus)', price: 61750, originalPrice: 68250, rewards: 308 },
      { id: 'ff-11', name: '296 Diamonds (256 + 40 Bonus)', price: 76000, originalPrice: 114300, isBestSeller: true, rewards: 380 },
      { id: 'ff-12', name: '408 Diamonds (367 + 41 Bonus)', price: 104500, originalPrice: 115500, rewards: 522 },
      { id: 'ff-13', name: '568 Diamonds (503 + 65 Bonus)', price: 142500, originalPrice: 157500, rewards: 712 },
      { id: 'ff-14', name: '875 Diamonds (774 + 101 Bonus)', price: 218500, originalPrice: 328300, rewards: 1092 },
      { id: 'ff-15', name: '2010 Diamonds (1708 + 302 Bonus)', price: 475000, originalPrice: 525000, rewards: 2375 },
      { id: 'ff-16', name: '4830 Diamonds (4003 + 827 Bonus)', price: 1140000, originalPrice: 1260000 },
    ],
  },
  {
    id: 'pubg-mobile',
    name: 'PUBG Mobile',
    developer: 'Tencent Games',
    image: 'https://image2url.com/r2/bucket1/images/1775996414909-4a5a0e6a-94f7-4cc9-8c81-340c621b4c2a.jpg',
    fields: [
      { id: 'userId', label: 'Character ID', placeholder: 'Masukkan Character ID', type: 'number' },
    ],
    items: [
      { id: 'pubg-1', name: '60 UC', price: 17200, isBestSeller: true },
      { id: 'pubg-2', name: '325 UC', price: 86000 },
      { id: 'pubg-3', name: '660 UC', price: 172000 },
      { id: 'pubg-4', name: '1800 UC', price: 430000 },
      { id: 'pubg-5', name: '3850 UC', price: 860000 },
      { id: 'pubg-6', name: '8100 UC', price: 1720000, isBestSeller: true },
    ],
  },
  {
    id: 'roblox',
    name: 'Roblox',
    developer: 'Roblox Corporation',
    image: 'https://image2url.com/r2/bucket3/images/1775995833060-80524e4d-76cc-47ca-8741-29b5a6bb87a8.jpg',
    fields: [
      { id: 'username', label: 'Username', placeholder: 'Masukkan Username', type: 'text' },
    ],
    items: [
      { id: 'rbx-1', name: '400 Robux', price: 80000, originalPrice: 100000 },
      { id: 'rbx-2', name: '800 Robux', price: 150000, originalPrice: 180000 },
      { id: 'rbx-3', name: '1700 Robux', price: 320000, originalPrice: 350000 },
      { id: 'rbx-4', name: '4500 Robux', price: 800000, originalPrice: 900000 },
    ],
  },
];
